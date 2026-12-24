import { GOOGLE_REVIEWS } from '../data/reviews.js';

/**
 * Seção de avaliações: monta os cards a partir de data/reviews.js.
 * Sem avaliações cadastradas, a seção continua oculta.
 */
function starsElement(value) {
  const wrap = document.createElement('span');
  wrap.className = 'reviews__stars';
  const rounded = Math.round(value);
  wrap.setAttribute('role', 'img');
  wrap.setAttribute('aria-label', `${String(value).replace('.', ',')} de 5 estrelas`);
  for (let i = 1; i <= 5; i += 1) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', i <= rounded ? 'icon' : 'icon is-empty');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-star');
    svg.append(use);
    wrap.append(svg);
  }
  return wrap;
}

export function initReviews() {
  const section = document.querySelector('[data-reviews]');
  const { items, rating, total, profileUrl, writeReviewUrl } = GOOGLE_REVIEWS;
  if (!section || !items.length) return;

  const list = section.querySelector('[data-reviews-list]');
  items.forEach((review, index) => {
    const li = document.createElement('li');
    li.className = 'review';
    li.dataset.reveal = '';
    li.style.setProperty('--i', String(index % 3));

    li.append(starsElement(review.stars));

    const quote = document.createElement('blockquote');
    const p = document.createElement('p');
    p.textContent = review.text;
    quote.append(p);
    li.append(quote);

    const footer = document.createElement('footer');
    const cite = document.createElement('cite');
    cite.textContent = review.name;
    const meta = document.createElement('span');
    meta.className = 'review__meta';
    meta.textContent = review.date ? `Avaliação no Google · ${review.date}` : 'Avaliação no Google';
    footer.append(cite, meta);
    li.append(footer);

    list.append(li);
  });

  if (rating) {
    const summary = section.querySelector('[data-reviews-summary]');
    section.querySelector('[data-reviews-score]').textContent = String(rating).replace('.', ',');
    section.querySelector('[data-reviews-stars]').replaceWith(starsElement(rating));
    section.querySelector('[data-reviews-count]').textContent = total
      ? `no Google, com base em ${total} avaliações`
      : 'no Google';
    summary.hidden = false;
  }

  [['[data-reviews-all]', profileUrl], ['[data-reviews-write]', writeReviewUrl]].forEach(([selector, url]) => {
    if (!url) return;
    const link = section.querySelector(selector);
    link.href = url;
    link.hidden = false;
  });

  section.hidden = false;
}
