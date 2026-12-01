# Como rodar o site do Mais Burguinho

O site é uma página só, em português, sem login e sem banco de dados.

## O que você precisa

- Node.js 22 ou mais novo (https://nodejs.org) — ou Bun, se preferir.

## Rodar no computador

```sh
npm install
npm run dev
```

Depois abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Gerar a versão final

```sh
npm run build
npm run preview
```

## Testes

```sh
npm test
```

Os testes conferem os preços do rodízio por dia da semana e os horários de funcionamento.

## Onde ficam os dados do restaurante

Endereço, telefones, WhatsApp, Instagram, horários e preços do rodízio estão todos em
`src/lib/business.ts`. Trocando ali, o site inteiro se atualiza.

As seções da página ficam em `src/components/site/` (topo, capa, rodízio, horários,
localização, aniversário, rodapé).

## A logo e as fotos

- `src/assets/mais-burguinho-logo.png` — a logo (1200 x 1200). Ela aparece no topo da
  página, no rodapé e no ícone da aba do navegador.
- `public/favicon.png` — o ícone da aba, uma cópia pequena da logo.
- `src/assets/hero-mini-burgers.jpg` e `src/assets/rodizio-mesa.jpg` — as duas fotos de
  comida. **Elas foram geradas por computador e não são pratos reais da casa** — vale
  trocar por fotos da loja.

### Trocar a logo

1. Salve a nova logo em `src/assets/mais-burguinho-logo.png`, com esse mesmo nome
   (quadrada, de preferência 1200 x 1200).
2. Rode `npm run dev` de novo — o topo e o rodapé já usam esse arquivo.
3. Para atualizar também o ícone da aba, gere um quadrado de 64 x 64 e salve em
   `public/favicon.png`.

Se a logo nova tiver outro nome de arquivo, troque a linha do `import` no começo de
`src/components/site/SiteHeader.tsx` e `src/components/site/SiteFooter.tsx`.

## Publicar

Este pacote funciona em qualquer hospedagem que rode Node. Na Vercel:

- Build: `npm run build`
- Node: 22
- Pasta de saída: deixar em branco (a Vercel detecta sozinha)
- Variáveis de ambiente: nenhuma

O arquivo `bun.lock` está no pacote: se você instalar com Bun (`bun install`), ele
resolve as mesmas versões; com `npm install` ele é apenas ignorado.
