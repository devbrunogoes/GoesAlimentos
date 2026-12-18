/**
 * Mapa da seção "Onde estamos".
 * O iframe do Google Maps envia dados do visitante ao Google, então ele só é carregado
 * quando a pessoa clica em "Mostrar mapa" (veja a seção 5 da Política de Privacidade).
 * O endereço do mapa fica em data-map-src, no index.html.
 */
export function initMap() {
  const map = document.querySelector('[data-map]');
  const button = map?.querySelector('[data-map-load]');
  if (!map || !button) return;

  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = map.dataset.mapSrc;
    iframe.title = 'Mapa com a localização da Goes Alimentos, em Jales/SP';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');
    map.querySelector('[data-map-placeholder]').replaceWith(iframe);
    iframe.focus();
  }, { once: true });
}
