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

As fotos estão em `src/assets/`: a logo (`mais-burguinho-logo.png`) e duas fotos de comida
(`hero-mini-burgers.jpg` e `rodizio-mesa.jpg`). **As duas fotos de comida foram geradas por
computador e não são pratos reais da casa** — vale trocar por fotos da loja.

## Publicar

Este pacote funciona em qualquer hospedagem que rode Node, como a Vercel:
build `npm run build`, saída automática, nenhuma variável de ambiente.
