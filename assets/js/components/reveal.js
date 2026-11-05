/**
 * Entrada suave dos elementos marcados com [data-reveal] (opacidade + leve deslocamento).
 * Sem JS ou com prefers-reduced-motion, o conteúdo aparece normalmente.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let observer;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
  );
  return observer;
}

export function initReveal(root = document) {
  const targets = [...root.querySelectorAll('[data-reveal]:not(.is-visible)')];
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = getObserver();
  targets.forEach((el) => io.observe(el));
}
