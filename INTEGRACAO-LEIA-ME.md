# Integração VOAREXPERES + Ao Infinito e Além

## Executar

1. `npm install`
2. Terminal 1: `npm run server` (JSON Server em `http://localhost:3000`)
3. Terminal 2: `npm run dev` (Vite)

## Rotas
- `/` — página inicial existente com identidade visual preservada
- `/comprar` — catálogo integrado à interface escura/dourada, filtros e carrinho
- `/carrinho` — gerenciamento de quantidades e total
- `/cadastro` — formulário de cadastro via POST na API local

## Organização
- `src/context/CarrinhoContext.jsx`: estado compartilhado e funções adicionar, reduzir, remover e total com `reduce`
- `src/components/CardPasseios.jsx`: card reutilizável
- `src/components/Carrinho.jsx`: interface reutilizável
- `src/utils/passeios.js`: preço numérico e moeda brasileira
- `public/img`: imagens importadas do VOAREXPERES

A interface HTML foi adaptada para componentes React, não inserida como HTML estático. É uma integração inicial funcional e pode ser refinada visualmente.
