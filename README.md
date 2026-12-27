# DevLink

Agregador de links pessoal, no estilo do Linktree: uma página pública com os seus links e redes sociais, e uma área restrita para gerenciar esse conteúdo.

Projeto de estudos desenvolvido durante as aulas do curso [Sujeito Programador](https://sujeitoprogramador.com).

## Funcionalidades

- Página pública com a lista de links e ícones do YouTube, Facebook e Instagram
- Login com email e senha
- Cadastro de links com nome, URL, cor de fundo, cor do texto e pré-visualização
- Listagem em tempo real e exclusão de links
- Cadastro das URLs das redes sociais
- Rotas protegidas para a área administrativa
- Página 404

## Tecnologias

- [React 19](https://react.dev) e [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) e [React Icons](https://react-icons.github.io/react-icons/)
- [React Router 6](https://reactrouter.com)
- [Firebase](https://firebase.google.com) (Authentication e Firestore)

## Rotas

| Rota            | Descrição                | Acesso    |
| --------------- | ------------------------ | --------- |
| `/`             | Página pública com links | Público   |
| `/login`        | Login                    | Público   |
| `/admin`        | Gerenciamento dos links  | Protegido |
| `/admin/social` | Gerenciamento das redes  | Protegido |
| `*`             | Página não encontrada    | Público   |

## Como executar

É preciso ter o Node.js na versão LTS indicada no `.nvmrc` (Krypton, 24).

```bash
git clone https://github.com/Pedro-Castr/devlink.git
cd devlink
nvm use
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:5173`.

### Configuração do Firebase

Para usar o seu próprio banco de dados:

1. Crie um projeto no [console do Firebase](https://console.firebase.google.com).
2. Em **Authentication**, ative o provedor de email e senha e crie um usuário. A aplicação não tem tela de cadastro.
3. Crie um banco **Firestore**.
4. Substitua o `firebaseConfig` em `src/services/firebaseConnection.ts` pelas credenciais do seu projeto.
5. Configure as regras do Firestore para permitir leitura pública e escrita apenas pelo seu usuário.

### Estrutura dos dados

| Caminho       | Campos                                             |
| ------------- | -------------------------------------------------- |
| `links/{id}`  | `name`, `url`, `background`, `color`, `created_at` |
| `social/link` | `facebook`, `instagram`, `youtube`                 |

## Scripts

| Comando                | O que faz                                |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Inicia o servidor de desenvolvimento     |
| `npm run build`        | Verifica os tipos e gera o build         |
| `npm run preview`      | Serve o build localmente                 |
| `npm run lint`         | Executa o ESLint                         |
| `npm run format`       | Formata o código com o Prettier          |
| `npm run format:check` | Verifica a formatação                    |
| `npm run commit`       | Cria um commit assistido pelo Commitizen |

## Padrões

Os commits seguem o [Conventional Commits](https://www.conventionalcommits.org/pt-br), validados pelo commitlint. Antes de cada commit, o Husky executa o lint-staged com Prettier e ESLint.

## Deploy

O arquivo `vercel.json` redireciona todas as rotas para a raiz, para que o React Router funcione na Vercel.
