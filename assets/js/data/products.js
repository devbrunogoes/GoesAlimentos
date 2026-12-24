/**
 * Catálogo de produtos.
 * Somente informações presentes no projeto original e nos rótulos das fotos:
 * descrições do site anterior, pesos e dizeres impressos nas embalagens.
 * Para incluir um produto, basta adicionar um item aqui (e a foto em assets/img/optimized).
 * A ordem desta lista é a ordem na vitrine. `featured: true` mostra a etiqueta "Carro-chefe".
 * `image: null` mostra a logo da Goes no lugar da foto.
 * `newPackaging: true` mostra a etiqueta "Embalagem nova" (e o produto entra no destaque da vitrine).
 */

export const CATEGORIES = [
  { id: 'torresmo', label: 'Pururuca' },
  { id: 'temperos', label: 'Temperos' },
  { id: 'conservas', label: 'Pimentas e conservas' },
];

const IMG = 'assets/img/optimized/';

export const PRODUCTS = [
  {
    id: 'torresmo-100g',
    category: 'torresmo',
    name: 'Pururuca Goes 100g',
    description:
      'Pequena no tamanho, gigante no sabor. Perfeito para um lanche rápido ou para levar na bolsa. Crocância irresistível e tempero equilibrado.',
    presentation: '100 g',
    featured: true,
    newPackaging: true,
    facts: ['Sem conservantes', 'Zero carboidrato', 'Frita na gordura de porco', 'Não contém glúten', 'Não contém aromatizante'],
    image: IMG + 'torresmo-100g-v2.webp',
    imageAlt: 'Pacote de 100 g da Pururuca Goes Alimentos, na nova embalagem com o mascote da Goes',
  },
  {
    id: 'torresmo-200g',
    category: 'torresmo',
    name: 'Pururuca Goes 200g',
    description:
      'A porção prática, sem abrir mão do sabor. Crocante na medida certa e feita com o mesmo padrão de qualidade da versão tradicional. Ótimo para acompanhar uma bebida gelada ou dar um toque especial às receitas.',
    presentation: '200 g',
    featured: true,
    newPackaging: true,
    facts: ['Sem conservantes', 'Zero carboidrato', 'Frita na gordura de porco', 'Não contém glúten', 'Não contém aromatizante'],
    image: IMG + 'torresmo-200g-v2.webp',
    imageAlt: 'Pacote de 200 g da Pururuca Goes Alimentos, na nova embalagem com o mascote da Goes',
  },
  {
    id: 'torresmo-50g',
    category: 'torresmo',
    name: 'Pururuca Goes 50g',
    description:
      'A menor porção da linha Goes, com o mesmo preparo artesanal: crocante, sem conservantes e frita na gordura de porco. Prática para experimentar, levar na bolsa ou vender no balcão.',
    presentation: '50 g',
    newPackaging: true,
    facts: ['Sem conservantes', 'Zero carboidrato', 'Frita na gordura de porco', 'Não contém glúten', 'Não contém aromatizante'],
    image: IMG + 'torresmo-50g.webp',
    imageAlt: 'Pacote de 50 g da Pururuca Goes Alimentos, na nova embalagem com o mascote da Goes',
  },
  {
    id: 'torresmo-1kg',
    category: 'torresmo',
    name: 'Pururuca Goes 1kg',
    description:
      'Ideal para eventos, bares, revendas e para quem não abre mão de quantidade e qualidade. Feita sob encomenda, para um produto sempre fresco, crocante e padronizado.',
    presentation: '1 kg',
    facts: ['Sem conservantes', 'Zero carboidrato', 'Frita na gordura de porco', 'Sob encomenda'],
    image: IMG + 'torresmo-1kg.webp',
    imageAlt: 'Pacote de 1 kg da Pururuca Goes Alimentos',
  },
  {
    id: 'torresmo-pre-frito-1kg',
    category: 'torresmo',
    name: 'Pururuca Goes 1kg Pré-frita',
    description:
      'Preparada artesanalmente e vendida sob encomenda, para chegar mais fresca. Basta finalizar na hora para ter crocância perfeita em poucos minutos, com sabor marcante e padronização ideal para bares, eventos e revendas.',
    presentation: '1 kg',
    facts: ['Sem conservantes', 'Zero carboidrato', 'Frita na gordura de porco', 'Pré-frita', 'Sob encomenda'],
    image: IMG + 'torresmo-pre-frito-1kg.webp',
    imageAlt: 'Pacote de 1 kg da Pururuca Pré-frita Goes Alimentos',
  },
  {
    id: 'tempero-caseiro-500g',
    category: 'temperos',
    name: 'Tempero Caseiro',
    description:
      'Receita exclusiva da família Goes, feita com ingredientes selecionados para realçar o sabor de carnes, arroz, feijão e muito mais.',
    presentation: '500 g',
    facts: ['Artesanal', 'Não contém glúten'],
    image: IMG + 'tempero-caseiro-500g.webp',
    imageAlt: 'Pote de 500 g do Tempero Caseiro Goes Alimentos',
  },
  {
    id: 'pimenta-biquinho',
    category: 'conservas',
    name: 'Pimenta Biquinho',
    description:
      'Leve, aromática e saborosa, para quem gosta de um toque especial sem exagerar na picância. Ideal para churrascos, petiscos e pratos do dia a dia.',
    presentation: 'Peso líquido 290 g',
    facts: ['Peso drenado 180 g', 'Não contém glúten'],
    image: IMG + 'pimenta-biquinho.webp',
    imageAlt: 'Vidro de Pimenta Biquinho em conserva Goes Alimentos',
  },
  {
    id: 'pimenta-dedo-de-moca',
    category: 'conservas',
    name: 'Pimenta Dedo de Moça (sem semente)',
    description:
      'Sabor marcante e picância equilibrada, preparada com ingredientes selecionados. Perfeita para dar personalidade a molhos, carnes e receitas especiais.',
    presentation: 'Peso líquido 350 g',
    facts: ['Peso drenado 200 g', 'Sem semente', 'Não contém glúten'],
    image: IMG + 'pimenta-dedo-de-moca.webp',
    imageAlt: 'Vidro de Pimenta Dedo de Moça sem semente Goes Alimentos',
  },
  {
    id: 'alho-curtido-azeite',
    category: 'conservas',
    name: 'Alho em Conserva Curtido no Azeite',
    description:
      'Alho selecionado e curtido no azeite, com sabor marcante e textura macia. Perfeito para acompanhar petiscos e churrascos e dar mais sabor às receitas.',
    presentation: 'Peso líquido 370 g',
    facts: ['Peso drenado 270 g', 'Não contém glúten'],
    image: IMG + 'alho-curtido-azeite.webp',
    imageAlt: 'Vidro de Alho em Conserva curtido no azeite Goes Alimentos',
  },
  {
    id: 'gengibre-conserva',
    category: 'conservas',
    name: 'Gengibre em Conserva',
    description:
      'Gengibre preparado em conserva, com aroma fresco e leve picância. Ideal para carnes, saladas, molhos e até drinks especiais.',
    presentation: 'Peso líquido 290 g',
    facts: ['Peso drenado 180 g', 'Não contém glúten'],
    image: IMG + 'gengibre-conserva.webp',
    imageAlt: 'Vidro de Gengibre em Conserva Goes Alimentos',
  },
];
