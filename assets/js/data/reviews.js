/**
 * Avaliações do Google exibidas na seção "O que dizem nossos clientes".
 *
 * Enquanto `items` estiver vazio, a seção não aparece no site.
 * Use apenas avaliações reais, copiadas do perfil da Goes no Google, e mostre o
 * primeiro nome e a inicial do sobrenome (ex.: 'Maria S.').
 *
 * Não marque estas avaliações em dados estruturados (JSON-LD): o Google não aceita
 * avaliações publicadas pela própria empresa no site dela.
 */
export const GOOGLE_REVIEWS = {
  // Link do perfil da Goes no Google (botão "Ver todas no Google").
  profileUrl: '',
  // Link para escrever uma avaliação (Perfil da Empresa no Google > "Pedir avaliações").
  writeReviewUrl: '',
  // Nota média e total de avaliações, como aparecem no Google (ex.: 4.9 e 37). null = não mostra.
  rating: null,
  total: null,

  // Formato: { name: 'Maria S.', stars: 5, text: 'Texto da avaliação', date: 'novembro de 2026' }
  items: [],
};
