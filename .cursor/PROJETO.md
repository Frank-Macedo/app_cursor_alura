# code-connect — visão e uso

Monorepo em **pnpm** com duas aplicações: **frontend** (`web`) e **backend** (`api`).

## Requisitos

- **Node** 18 ou superior
- **pnpm** (recomendado: `corepack enable` e `corepack prepare pnpm@9.15.0 --activate`, alinhado a `packageManager` na raiz)

## Estrutura

| Caminho        | Conteúdo |
|----------------|----------|
| `package.json` | Scripts de atalho na raiz (dev, build, lint, etc.) |
| `pnpm-workspace.yaml` | Define pacotes em `apps/*` |
| `apps/web`     | React + Vite + TypeScript, entrada `src/main.tsx` |
| `apps/api`     | NestJS, ponto de entrada `src/main.ts` |

## Instalar dependências

Na **raiz** do repositório:

```bash
pnpm install
```

## Comandos úteis (sempre na raiz)

| Objetivo | Comando |
|----------|--------|
| Desenvolver o frontend | `pnpm dev:web` |
| Desenvolver a API (modo watch) | `pnpm dev:api` |
| Build do frontend (TypeScript + Vite) | `pnpm build:web` |
| Build da API | `pnpm build:api` |
| Lint do frontend | `pnpm lint:web` |
| Lint da API | `pnpm lint:api` |
| Pré-visualizar build do Vite | `pnpm preview:web` |
| Testes unitários (Nest) | `pnpm test:api` |
| Correr **qualquer** script do `package.json` do `web` | `pnpm run web -- <script>` (ex.: `pnpm run web -- typecheck`) |
| Idem para a API | `pnpm run api -- <script>` (ex.: `pnpm run api -- test`) |

Forma explícita com filtro: `pnpm -F web dev` e `pnpm -F api start:dev`.

## Convenções (resumo)

- **Git**: [Conventional Commits](https://www.conventionalcommits.org/) (ex. `feat(web): …`, `fix(api): …`); detalhes em [`.cursor/rules/code-connect.mdc`](.cursor/rules/code-connect.mdc).
- **Web**: atomic design, **Tailwind**, e teste de uso essencial por componente — ver [`.cursor/rules/web-frontend.mdc`](.cursor/rules/web-frontend.mdc).
- **API**: alinhamento a **REST** (recursos, métodos, status, DTOs) — ver [`.cursor/rules/api-rest.mdc`](.cursor/rules/api-rest.mdc).

## Frontend — tema Tailwind (`apps/web`)

O **`web`** usa **Tailwind CSS v4**: o tema vive em [`apps/web/src/index.css`](apps/web/src/index.css) dentro de `@theme { … }`. **Não** espalhar hexadecimais nem cores soltas em classes de componentes; usar sempre os tokens declarados aí.

### Paleta (referência Figma — Code Connect)

| Token CSS | Utilitários (ex.) | Uso |
|-----------|---------------------|-----|
| `--color-bg` | `bg-bg` | Fundo geral da página |
| `--color-surface` | `bg-surface` | Cartões / painel do auth |
| `--color-border` | `border-border` | Contornos e divisores |
| `--color-input` | `bg-input` | Fundo dos campos |
| `--color-input-text` | `text-input-text`, `placeholder:text-input-text/…` | Texto e placeholder nos inputs |
| `--color-text` | `text-text` | Texto principal |
| `--color-text-muted` | `text-text-muted` | Texto secundário |
| `--color-accent` | `bg-accent`, `text-accent`, `outline-accent` | Verde destaque |
| `--color-accent-hover` | `hover:bg-accent-hover` | Hover do botão primário |
| `--color-on-accent` | `text-on-accent` | Texto **sobre** o fundo accent (verde petróleo) |
| `--color-grafite` | `text-grafite` | Grafite (#00090E); reservado para ênfases escuras |
| `--color-danger` | `text-danger` | Mensagens de erro |
| `--color-danger-bright` | `border-danger-bright` | Borda de campo inválido |

Comentário no `index.css` resume os hex de origem (offwhite, cinzas, verdes Figma).

### Tamanhos e escala

- **Tipografia**: preferir utilitários da escala Tailwind (`text-sm`, `text-xl`, `text-3xl`, `leading-snug`, etc.). Escolher o **tamanho mais próximo** do desenho em vez de valores arbitrários (`text-[22px]`, etc.), salvo acordo explícito.
- **Alturas/layout**: preferir tokens do tema quando existirem (ex. `min-h-auth-shell`, `sm:min-h-auth-shell-sm` para o cartão de login/cadastro) ou classes da escala padrão (`min-h-11`, `size-8`). Evitar `min-h-[32rem]` e similares se já houver token equivalente no `@theme`.

### Assets de design

Ícones sociais e banners alinhados ao Figma ficam em `apps/web/src/assets/` (ex. `social-github.svg`, `social-google.svg`, `banner-register.png`). Preferir export do Figma ou SVG do projeto a URLs temporárias da API MCP.

## Cursor no repositório

- **Regras do agente**: ficheiros `.mdc` em [`.cursor/rules/`](.cursor/rules/) (`code-connect` aplica-se sempre; `web-frontend` e `api-rest` com `globs` por app).
- Podes ajustar ou acrescentar ficheiros `.mdc` (ver [documentação de rules do Cursor](https://docs.cursor.com/context/rules)).

## Notas

- A API Nest lê `process.env.PORT` em `main.ts`; se não estiver definida, usa `3000`.
- O Vite em desenvolvimento usa normalmente a porta `5173`; o output de `pnpm dev:web` indica a URL exata.
