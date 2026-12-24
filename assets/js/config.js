/**
 * Configuração central do site.
 * Tudo o que é dado da empresa (contatos, textos de atendimento, campos a preencher
 * no futuro) fica aqui, separado da apresentação.
 */
export const SITE = {
  name: 'Goes Alimentos',
  url: 'https://www.goesalimentos.com.br/',
  foundedYear: 2012,

  whatsapp: {
    number: '5517996327686',
    display: '(17) 99632-7686',
  },
  instagram: {
    handle: '@goes.alimentos',
    url: 'https://www.instagram.com/goes.alimentos',
  },
  email: 'contato@goesalimentos.com.br',

  serviceArea: 'Jales e toda a região',

  /**
   * CAMPOS PREPARADOS PARA PREENCHIMENTO POSTERIOR
   * Enquanto estiverem vazios, os blocos correspondentes não aparecem no site.
   */

  // Razão social e CNPJ (exibidos na Política de Privacidade quando preenchidos).
  legalName: '36.128.805 ELIANA CORREA DOS SANTOS',
  cnpj: '36.128.805/0001-62',

  // Número do registro no SISP (Serviço de Inspeção de São Paulo), como aparece no rótulo.
  // Vazio = a linha "Registro SISP nº" não aparece na seção Qualidade.
  sispNumber: '',

  // Endereço completo (número 510, informado pela empresa; o cartão do CNPJ traz 508). Exibido no rodapé e na Política de Privacidade.
  // A seção "Onde estamos" (index.html) e o mapa têm o endereço escrito no HTML: altere lá também.
  address: 'Rua Affonso Merotti, 510 — Parque Industrial III, Jales/SP — CEP 15700-598',

  /**
   * Scripts opcionais, carregados SOMENTE depois que o visitante consente com a categoria
   * (aviso de cookies). Hoje o site não usa nenhum. Ao incluir uma ferramenta de análise,
   * atualize também a seção 6 da Política de Privacidade.
   * Exemplo:
   *   analytics: [
   *     { src: 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX' },
   *     { inline: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-XXXXXXX');" },
   *   ]
   */
  consentScripts: {
    analytics: [],
  },

  // Fotos reais da fábrica / do processo. Exibidas na seção "Qualidade e produção".
  // Formato: { src: 'assets/img/optimized/arquivo.webp', alt: 'Descrição', caption: 'Legenda', width: 900, height: 600 }
  qualityGallery: [],
};

export const WHATSAPP_MESSAGES = {
  general: 'Olá! Gostaria de conhecer os produtos da Goes Alimentos.',
  partner: 'Olá! Tenho um estabelecimento e gostaria de ser parceiro comercial da Goes Alimentos.',
  product: (name) => `Olá! Tenho interesse no produto "${name}" e gostaria de mais informações.`,
};

/** Segmentos atendidos — usados na seção de parceiros e no campo "Tipo de estabelecimento". */
export const BUSINESS_TYPES = [
  'Supermercado',
  'Mercado ou mercearia',
  'Quitanda',
  'Bar ou restaurante',
  'Padaria',
  'Distribuidora de bebidas',
  'Loja de conveniência',
  'Outro tipo de estabelecimento',
];
