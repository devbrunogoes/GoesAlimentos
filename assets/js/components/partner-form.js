import { BUSINESS_TYPES } from '../config.js';
import { whatsappUrl } from '../lib/whatsapp.js';

/**
 * Formulário de parceria comercial.
 * Valida os campos, mostra feedback visual e envia o contato para o WhatsApp da Goes
 * (o site é estático, então o atendimento acontece pela conversa).
 */

const onlyDigits = (value) => value.replace(/\D/g, '');

/** Aceita DDD + 8 ou 9 dígitos, com ou sem o código do país (55). */
function normalizePhone(value) {
  let digits = onlyDigits(value);
  if (digits.length >= 12 && digits.startsWith('55')) digits = digits.slice(2);
  return digits;
}

function isValidPhone(value) {
  const digits = normalizePhone(value);
  if (digits.length !== 10 && digits.length !== 11) return false;
  if (!/^[1-9][1-9]/.test(digits)) return false; // DDD válido
  if (digits.length === 11 && digits[2] !== '9') return false; // celular começa com 9
  return true;
}

function formatPhone(value) {
  const digits = normalizePhone(value).slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

const RULES = {
  estabelecimento: (v) => (v.trim().length >= 2 ? '' : 'Informe o nome do estabelecimento.'),
  responsavel: (v) => (v.trim().length >= 2 ? '' : 'Informe o nome do responsável.'),
  cidade: (v) => (v.trim().length >= 2 ? '' : 'Informe a cidade.'),
  tipo: (v) => (v ? '' : 'Selecione o tipo de estabelecimento.'),
  telefone: (v) => {
    if (!v.trim()) return 'Informe um telefone ou WhatsApp.';
    return isValidPhone(v) ? '' : 'Digite um número válido com DDD, por exemplo (17) 99999-9999.';
  },
  mensagem: (v) => (v.length <= 500 ? '' : 'A mensagem pode ter no máximo 500 caracteres.'),
};

export function initPartnerForm() {
  const form = document.querySelector('[data-partner-form]');
  if (!form) return;

  const feedback = form.querySelector('[data-form-feedback]');
  const submit = form.querySelector('[data-form-submit]');
  const typeSelect = form.elements.tipo;

  /* Opções do select a partir da configuração */
  BUSINESS_TYPES.forEach((label) => {
    typeSelect.append(new Option(label, label));
  });

  const fieldOf = (input) => input.closest('.field');

  function setError(input, message) {
    const field = fieldOf(input);
    const error = field.querySelector('.field__error');
    field.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message;
  }

  function validate(input) {
    const rule = RULES[input.name];
    if (!rule) return true;
    const message = rule(input.value);
    setError(input, message);
    return !message;
  }

  const inputs = [...form.elements].filter((el) => RULES[el.name]);

  inputs.forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value || fieldOf(input).classList.contains('has-error')) validate(input);
    });
    input.addEventListener('input', () => {
      if (input.name === 'telefone') input.value = formatPhone(input.value);
      if (fieldOf(input).classList.contains('has-error')) validate(input);
      if (input.name === 'mensagem') updateCounter();
    });
  });

  const counter = form.querySelector('[data-counter]');
  function updateCounter() {
    if (counter) counter.textContent = `${form.elements.mensagem.value.length}/500`;
  }

  function showFeedback(kind, html) {
    feedback.className = `form-feedback form-feedback--${kind}`;
    feedback.innerHTML = html;
    feedback.hidden = false;
  }

  function buildMessage(data) {
    const lines = [
      'Olá! Quero ser parceiro comercial da Goes Alimentos.',
      '',
      `*Estabelecimento:* ${data.estabelecimento.trim()}`,
      `*Responsável:* ${data.responsavel.trim()}`,
      `*Cidade:* ${data.cidade.trim()}`,
      `*Tipo de estabelecimento:* ${data.tipo}`,
      `*Telefone/WhatsApp:* ${data.telefone.trim()}`,
    ];
    if (data.mensagem.trim()) lines.push('', `*Mensagem:* ${data.mensagem.trim()}`);
    return lines.join('\n');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = inputs.map((input) => ({ input, ok: validate(input) }));
    const firstInvalid = results.find((r) => !r.ok);
    if (firstInvalid) {
      showFeedback('error', '<strong>Revise os campos destacados</strong> para continuar.');
      firstInvalid.input.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const url = whatsappUrl(buildMessage(data));

    submit.classList.add('is-loading');
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');

    // 'noopener' na lista de recursos faria window.open devolver sempre null; zeramos o opener manualmente.
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    showFeedback(
      'success',
      `<strong>Tudo certo, ${escapeHtml(data.responsavel.trim().split(/\s+/)[0])}!</strong> ` +
        (opened
          ? 'Abrimos o WhatsApp com os dados do seu estabelecimento. Basta enviar a mensagem para nossa equipe.'
          : 'Seu navegador bloqueou a abertura automática.') +
        ` <a href="${url}" target="_blank" rel="noopener">Abrir conversa no WhatsApp</a>`,
    );

    window.setTimeout(() => {
      submit.classList.remove('is-loading');
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
    }, 1800);
  });

  form.addEventListener('reset', () => {
    inputs.forEach((input) => setError(input, ''));
    feedback.hidden = true;
    window.setTimeout(updateCounter, 0);
  });

  updateCounter();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
