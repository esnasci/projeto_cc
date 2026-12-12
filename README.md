# projeto-1

Aplicação web full-stack com **Next.js (App Router)**, **React** e **TypeScript**, estilizada com **TailwindCSS**.

> **Estado atual:** projeto em fase inicial. A estrutura base está configurada e a página principal (`app/page.tsx`) ainda é a tela padrão do `create-next-app`.

## Tecnologias

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | 16.5.1 | Framework (App Router e Turbopack) |
| [React](https://react.dev) | 19.3.1 | Interface, com Server Components por padrão |
| [TypeScript](https://www.typescriptlang.org) | 5 | Tipagem estática |
| [TailwindCSS](https://tailwindcss.com) | 4.3.3 | Estilização |
| [ESLint](https://eslint.org) | 10 | Análise de código |

A fonte [Geist](https://vercel.com/font) é carregada com `next/font`, e há suporte a tema escuro conforme a preferência do sistema.

### Planejadas (ainda não instaladas)

- [shadcn/ui](https://ui.shadcn.com) para os componentes de interface
- [React Hook Form](https://react-hook-form.com) e [Zod](https://zod.dev) para formulários e validação
- [Supabase](https://supabase.com) para autenticação

## Pré-requisitos

- Node.js 20.9 ou superior
- npm

## Como rodar

```bash
git clone https://github.com/esnasci/projeto_cc.git
cd projeto_cc
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Executa o build de produção |
| `npm run lint` | Roda o ESLint |

## Estrutura

```
.
├── app/                # Rotas (App Router)
│   ├── layout.tsx      # Layout raiz
│   ├── page.tsx        # Página inicial
│   └── globals.css     # Estilos globais e tema do Tailwind
├── public/             # Arquivos estáticos
├── .claude/            # Regras e skills do Claude Code
├── next.config.ts      # Configuração do Next.js
├── CLAUDE.md           # Instruções do projeto para o Claude Code
└── AGENTS.md           # Instruções para agentes de IA
```

O `next.config.ts` ativa `cacheComponents` e `partialPrefetching`.

## Convenções

- Server Components por padrão; `'use client'` somente quando houver hooks, eventos ou APIs do navegador
- Cada página organiza seu código em `_components/`, `_actions/` (Server Actions) e `_data-access/` (leitura de dados)
- Componentes reutilizáveis ficam em `components/`
- Sem `any` explícito e sem CSS inline
- Nomes de arquivo em kebab-case e componentes em PascalCase
- Branches `feat/`, `fix/` ou `chore/`, com commits em inglês no imperativo

Segredos ficam em `.env.local`, que não é versionado. Somente variáveis com o prefixo `NEXT_PUBLIC_` chegam ao navegador.
