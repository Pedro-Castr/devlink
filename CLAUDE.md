# CLAUDE.md

DevLink é um agregador de links (estilo Linktree) feito como projeto de estudos do curso Sujeito Programador. React 19, TypeScript, Vite, Tailwind CSS 4, React Router 6 e Firebase (Auth e Firestore).

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: checagem de tipos (`tsc -b`) e build
- `npm run lint`: ESLint
- `npm run format` / `npm run format:check`: Prettier

Não há testes automatizados. Para validar uma mudança, rode `build`, `lint` e `format:check`.

## Estrutura

- `src/App.tsx`: definição das rotas (`createBrowserRouter`); exporta o router, usado em `src/main.tsx`
- `src/pages/<nome>/index.tsx`: uma pasta por página
- `src/components/<nome>/index.tsx`: componentes reutilizáveis
- `src/routes/Private.tsx`: proteção das rotas `/admin` e `/admin/social`
- `src/services/firebaseConnection.ts`: exporta `auth` e `db`

## Dados no Firestore

- `links/{id}`: `name`, `url`, `background`, `color`, `created_at`
- `social/link`: `facebook`, `instagram`, `youtube`

As regras de segurança do Firestore não estão no repositório. `Private` protege apenas a navegação, não os dados.

## Convenções

- Interface, mensagens e commits em português
- Componentes exportados com export nomeado (`export function Nome()`)
- Estilo com classes do Tailwind; `style` inline só para as cores escolhidas pelo usuário
- Prettier: ponto e vírgula, aspas simples, vírgula final, 80 colunas
- Imports só de tipo usam `type` (`verbatimModuleSyntax`)
- Commits no formato Conventional Commits (`feat:`, `style:`, `build:` etc.)
- Uma branch e um pull request por funcionalidade

## Contexto

Como é um projeto de aprendizado, prefira soluções simples e explique o motivo das mudanças. Não adicione bibliotecas sem necessidade.
