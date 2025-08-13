# Mia Ajuda

Projeto React + TypeScript inicializado com Vite, Tailwind CSS e React Router seguindo boas práticas.

## Tecnologias

- React 18
- TypeScript 5
- Vite 5
- Tailwind CSS 3
- React Router 6
- ESLint + Prettier
- Vitest

## Scripts

- `yarn dev` – Ambiente de desenvolvimento
- `yarn build` – Build de produção
- `yarn preview` – Servir build local
- `yarn lint` – Lint
- `yarn format` – Formatador
- `yarn typecheck` – Checagem de tipos
- `yarn test` – Testes

## Estrutura

```
src/
  main.tsx          // Entrada
  routes/           // Definições de rotas
  ui/               // Componentes e páginas
  utils/            // Utilidades
```

## Tailwind Tokens

Configurados em `tailwind.config.cjs`:

```
colors: primaria (#4B8AB9), preto (#353535), background (#F2F2F7)
```

## Próximos Passos Sugeridos

- Implementar autenticação real (OAuth / email) e estado global
- Adicionar testes e2e (Playwright ou Cypress)
- Configurar CI (GitHub Actions)
- Adicionar rota protegida

## Como iniciar

```bash
yarn install
yarn dev
```

Abra http://localhost:5173.
