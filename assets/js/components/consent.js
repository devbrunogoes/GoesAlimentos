import { SITE } from '../config.js';

/**
 * Consentimento de cookies (LGPD).
 * - Mostra um aviso na primeira visita, com "Aceitar todos", "Recusar opcionais" e "Personalizar"
 *   (os botões de aceitar e recusar têm o mesmo peso visual).
 * - Guarda a escolha no localStorage (categoria essencial) por 12 meses.
 * - Scripts opcionais (SITE.consentScripts) só são carregados depois do consentimento da categoria.
 * - O link "Preferências de cookies" do rodapé reabre o aviso a qualquer momento.
 */

const STORAGE_KEY = 'goes-consent';
const VERSION = 1;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

function readConsent() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data && data.v === VERSION && Date.now() - data.ts < MAX_AGE_MS) return data;
  } catch {
    /* sem armazenamento disponível: tratamos como sem escolha */
  }
  return null;
}

function writeConsent(analytics) {
  const data = { v: VERSION, analytics, ts: Date.now() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* a escolha vale só para esta visita */
  }
  return data;
}

let analyticsLoaded = false;

function loadOptionalScripts(category) {
  const scripts = SITE.consentScripts?.[category] ?? [];
  scripts.forEach((item) => {
    const el = document.createElement('script');
    if (item.src) el.src = item.src;
    if (item.inline) el.textContent = item.inline;
    if (item.async !== false && item.src) el.async = true;
    document.head.append(el);
  });
  if (scripts.length) analyticsLoaded = true;
}

function applyConsent(consent) {
  if (consent.analytics && !analyticsLoaded) loadOptionalScripts('analytics');
}

const BANNER_HTML = `
  <h2 class="consent__title" id="consent-title" tabindex="-1">Sua privacidade em primeiro lugar</h2>
  <p class="consent__text" id="consent-desc">
    Para melhorar o site, podemos usar cookies de análise. Eles ficam desativados e só são ativados com a sua
    permissão. Saiba mais na <a href="politica-de-privacidade.html#cookies">Política de Privacidade</a>.
  </p>
  <div class="consent__panel" data-consent-panel hidden>
    <label class="consent__option">
      <input type="checkbox" checked disabled />
      <span><strong>Essenciais</strong> Sempre ativas. Guardam a sua escolha sobre cookies neste navegador.</span>
    </label>
    <label class="consent__option">
      <input type="checkbox" data-consent-analytics />
      <span><strong>Análise e desempenho</strong> Ajudam a entender como o site é usado. Desativadas por padrão.</span>
    </label>
  </div>
  <div class="consent__actions">
    <button type="button" class="btn btn--gold btn--sm" data-consent-accept>Aceitar todos</button>
    <button type="button" class="btn btn--beige btn--sm" data-consent-reject>Recusar opcionais</button>
    <button type="button" class="consent__link" data-consent-customize aria-expanded="false">Personalizar</button>
  </div>
`;

export function initConsent() {
  const banner = document.createElement('section');
  banner.className = 'consent';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-modal', 'false');
  banner.setAttribute('aria-labelledby', 'consent-title');
  banner.setAttribute('aria-describedby', 'consent-desc');
  banner.hidden = true;
  banner.innerHTML = BANNER_HTML;

  // logo depois do link "pular para o conteúdo": teclado chega nele cedo, sem prender o foco
  const skip = document.querySelector('.skip-link');
  if (skip) skip.after(banner);
  else document.body.prepend(banner);

  const panel = banner.querySelector('[data-consent-panel]');
  const analyticsBox = banner.querySelector('[data-consent-analytics]');
  const customize = banner.querySelector('[data-consent-customize]');
  let opener = null;

  const setPanelOpen = (open) => {
    panel.hidden = !open;
    customize.setAttribute('aria-expanded', String(open));
    customize.textContent = open ? 'Salvar escolhas' : 'Personalizar';
  };

  const show = ({ fromUser = false } = {}) => {
    const current = readConsent();
    analyticsBox.checked = Boolean(current?.analytics);
    setPanelOpen(fromUser);
    banner.hidden = false;
    requestAnimationFrame(() => banner.classList.add('is-visible'));
    if (fromUser) banner.querySelector('.consent__title').focus();
  };

  const hide = () => {
    banner.classList.remove('is-visible');
    window.setTimeout(() => { banner.hidden = true; }, 250);
    if (opener) {
      opener.focus();
      opener = null;
    }
  };

  const choose = (analytics) => {
    const wasOn = analyticsLoaded;
    const consent = writeConsent(analytics);
    applyConsent(consent);
    hide();
    // scripts já carregados não podem ser descarregados: recarregar garante que parem de rodar
    if (wasOn && !analytics) window.location.reload();
  };

  banner.querySelector('[data-consent-accept]').addEventListener('click', () => choose(true));
  banner.querySelector('[data-consent-reject]').addEventListener('click', () => choose(false));
  customize.addEventListener('click', () => {
    if (panel.hidden) setPanelOpen(true);
    else choose(analyticsBox.checked);
  });

  banner.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && readConsent()) hide();
  });

  document.querySelectorAll('[data-consent-open]').forEach((button) => {
    button.addEventListener('click', () => {
      opener = button;
      show({ fromUser: true });
    });
  });

  const saved = readConsent();
  if (saved) applyConsent(saved);
  else show();
}
