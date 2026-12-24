import { SITE } from '../config.js';

/**
 * Preenche os trechos que dependem de dados que mudam (ano, endereço, galeria de qualidade).
 * Campos vazios em config.js simplesmente não aparecem.
 */
export function initSiteData() {
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll('[data-address]').forEach((el) => {
    if (SITE.address) {
      el.querySelector('[data-address-text]').textContent = SITE.address;
      el.hidden = false;
    }
  });

  [['legalName', '[data-legal-name]'], ['cnpj', '[data-cnpj]'], ['sispNumber', '[data-sisp-number]']].forEach(([key, selector]) => {
    if (!SITE[key]) return;
    document.querySelectorAll(selector).forEach((target) => {
      target.textContent = SITE[key];
      target.closest('[hidden]')?.removeAttribute('hidden');
    });
  });

  const gallery = document.querySelector('[data-quality-gallery]');
  if (gallery && SITE.qualityGallery.length) {
    const figures = SITE.qualityGallery.map((item) => {
      const figure = document.createElement('figure');
      figure.className = 'gallery__item';
      figure.dataset.reveal = '';
      const img = document.createElement('img');
      Object.assign(img, { src: item.src, alt: item.alt, loading: 'lazy', decoding: 'async' });
      if (item.width) img.width = item.width;
      if (item.height) img.height = item.height;
      figure.append(img);
      if (item.caption) {
        const caption = document.createElement('figcaption');
        caption.textContent = item.caption;
        figure.append(caption);
      }
      return figure;
    });
    gallery.replaceChildren(...figures);
    gallery.hidden = false;
  }
}
