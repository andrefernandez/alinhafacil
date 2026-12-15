# Alinha Face — Site Institucional

Reconstrução do site da **Alinha Face** (Especialistas em ATM, Cirurgia Ortognática e Siso) seguindo o sistema de design **Magentix Studio (`DESIGN.md`)** com estrutura editorial de alta confiança e ilustrações isométricas exclusivas.

## Como editar os textos e dados reais

Todo o conteúdo (contatos, WhatsApp, endereço, procedimentos, métricas, planos, depoimentos e perguntas da avaliação rápida) está centralizado em um único arquivo:

- `src/data/siteContent.ts`

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

Os arquivos estáticos finais são gerados em `dist/` com caminhos relativos (`base: './'`), prontos para publicação em GitHub Pages, Vercel, Netlify ou hospedagem tradicional.
