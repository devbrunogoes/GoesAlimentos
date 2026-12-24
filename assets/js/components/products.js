import { SITE, WHATSAPP_MESSAGES } from '../config.js';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import { whatsappUrl } from '../lib/whatsapp.js';
import { initReveal } from './reveal.js';

/**
 * Vitrine de produtos: renderiza os cards a partir de data/products.js,
 * aplica filtros por categoria e publica os dados estruturados (JSON-LD).
 */
export function initProducts() {
  const grid = document.querySelector('[data-product-grid]');
  const filters = document.querySelector('[data-product-filters]');
  const template = document.querySelector('#product-card-template');
  const status = document.querySelector('[data-product-status]');
  if (!grid || !filters || !template) return;

  /* Cards */
  const fragment = document.createDocumentFragment();
  PRODUCTS.forEach((product, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.category = product.category;
    card.dataset.reveal = '';
    card.style.setProperty('--i', String(index % 3));

    const img = card.querySelector('[data-img]');
    if (product.image) {
      img.src = product.image;
      img.alt = product.imageAlt;
    } else {
      // sem foto ainda: logo da Goes no lugar
      img.src = 'assets/img/optimized/logo-goes-dourado.webp';
      img.alt = product.imageAlt;
      img.closest('.product-card__media').classList.add('product-card__media--placeholder');
    }
    if (product.featured) card.querySelector('[data-badge]').hidden = false;
    if (product.newPackaging) card.querySelector('[data-badge-new]').hidden = false;

    card.querySelector('[data-name]').textContent = product.name;
    card.querySelector('[data-presentation]').textContent = product.presentation;
    card.querySelector('[data-description]').textContent = product.description;

    const facts = card.querySelector('[data-facts]');
    product.facts.forEach((fact) => {
      const li = document.createElement('li');
      li.textContent = fact;
      facts.append(li);
    });

    const link = card.querySelector('[data-whatsapp]');
    link.href = whatsappUrl(WHATSAPP_MESSAGES.product(product.name));
    link.setAttribute('aria-label', `Solicitar informações sobre ${product.name} pelo WhatsApp`);

    fragment.append(card);
  });
  grid.replaceChildren(fragment);
  grid.removeAttribute('aria-busy');

  /* Filtros */
  const cards = [...grid.children];
  const options = [{ id: 'todos', label: 'Todos' }, ...CATEGORIES];
  const countOf = (id) => (id === 'todos' ? cards.length : cards.filter((c) => c.dataset.category === id).length);

  filters.replaceChildren(
    ...options.map((option, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.dataset.filter = option.id;
      button.setAttribute('aria-pressed', String(index === 0));
      button.innerHTML = `${option.label} <span class="chip__count">${countOf(option.id)}</span>`;
      return button;
    }),
  );

  const apply = (id) => {
    cards.forEach((card) => {
      const match = id === 'todos' || card.dataset.category === id;
      const wasHidden = card.hidden;
      card.hidden = !match;
      if (match && wasHidden) {
        card.classList.remove('is-entering');
        void card.offsetWidth; // reinicia a animação
        card.classList.add('is-entering');
      }
    });
    filters.querySelectorAll('.chip').forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === id));
    });
    const label = options.find((o) => o.id === id).label;
    if (status) {
      status.textContent = `${countOf(id)} ${countOf(id) === 1 ? 'produto exibido' : 'produtos exibidos'}: ${label}.`;
    }
  };

  filters.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (chip) apply(chip.dataset.filter);
  });

  grid.addEventListener('animationend', (event) => event.target.classList.remove('is-entering'));

  initReveal(grid);
  publishStructuredData();
}

function publishStructuredData() {
  const absolute = (path) => new URL(path, SITE.url).href;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Produtos Goes Alimentos',
    itemListElement: PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.name,
        description: product.description,
        ...(product.image ? { image: absolute(product.image) } : {}),
        category: CATEGORIES.find((c) => c.id === product.category)?.label,
        brand: { '@type': 'Brand', name: SITE.name },
        url: `${SITE.url}#produtos`,
      },
    })),
  };
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.append(script);
}
