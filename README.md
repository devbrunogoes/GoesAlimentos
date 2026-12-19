# Goes Alimentos — site institucional

Site estático (HTML, CSS e JavaScript nativo, sem build e sem dependências), publicado em https://www.goesalimentos.com.br (hospedagem na Vercel, domínio na Cloudflare).

## Estrutura

```
index.html                    página única, com todas as seções
404.html  robots.txt  sitemap.xml
assets/
  css/base.css                fontes, tokens (paleta, tipografia), reset
  css/components.css          botões, cabeçalho, filtros, cards, formulário, WhatsApp flutuante
  css/sections.css            layout de cada seção
  js/config.js                contatos, mensagens de WhatsApp, campos a preencher
  js/data/products.js         catálogo de produtos
  js/components/*.js          cabeçalho, vitrine, formulário, animações
  fonts/                      Fraunces e Hanken Grotesk (próprias, latin)
  img/optimized/              imagens usadas no site (WebP/JPG/PNG redimensionados)
  img/originals/              arquivos originais, mantidos como matriz (não são carregados pelo site)
```

## Como editar

- **Produtos:** edite `assets/js/data/products.js` (nome, descrição, peso, foto). A vitrine e os dados estruturados (SEO) são gerados a partir dele. Coloque a foto otimizada (720×900, WebP) em `assets/img/optimized/`.
- **Contatos e textos de WhatsApp:** `assets/js/config.js`. Os links fixos do HTML (`wa.me/5517996327686`) também precisam ser atualizados se o número mudar.
- **Razão social, CNPJ e endereço:** `legalName`, `cnpj` e `address` em `config.js` (aparecem no rodapé e na Política de Privacidade).
- **Aviso de cookies:** `assets/js/components/consent.js`. Para ativar uma ferramenta de análise, coloque os scripts em `SITE.consentScripts.analytics` (`config.js`): eles só carregam depois do consentimento. **Atualize também a seção 6 da Política de Privacidade**, que hoje diz que nenhuma ferramenta de análise é usada.
- **Endereço no rodapé:** preencha `SITE.address` em `config.js`. Vazio = não aparece.
- **Seção "Onde estamos" (endereço, mapa e dados da empresa):** fica escrita no `index.html` (seção `#localizacao`), junto com os dados estruturados (SEO) no topo do arquivo. Se o endereço mudar, atualize os links "Como chegar" e "Abrir no Waze" e o `data-map-src` do mapa. O mapa do Google só carrega quando o visitante clica em "Mostrar mapa" (`assets/js/components/map.js`).
- **Fotos de fábrica / processo:** preencha `SITE.qualityGallery` em `config.js`. Vazio = a galeria não aparece.

## Testar localmente

Os scripts usam módulos ES, então abra por um servidor local (não por duplo clique no arquivo):

```
npx http-server -p 8080 .
```

ou use a extensão Live Server do VS Code.
