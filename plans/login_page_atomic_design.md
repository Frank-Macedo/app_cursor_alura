# Login page atomic design

> Implementar a página de login com Atomic Design + Tailwind, preparando o layout base (banner + formulário) para reuso na futura página de cadastro, e ligar a um endpoint stub `POST /auth/login` no NestJS.

## Todos

- [ ] **deps** — Instalar dependências em `apps/web`: `tailwindcss` + `@tailwindcss/vite`, `react-router-dom`, `vitest` + RTL + `jsdom` + `jest-dom` + `user-event`.
- [ ] **tailwind-setup** — Configurar Tailwind v4 (plugin no `vite.config.ts`, `@import` + `@theme` em `src/index.css` com tokens de cor).
- [ ] **test-setup** — Configurar Vitest (bloco `test` no `vite.config.ts`, `src/test/setup.ts` com `jest-dom`, script `test` no `package.json`).
- [ ] **assets** — Copiar banner de login para `apps/web/src/assets/login-banner.png` e adicionar logo Code Connect.
- [ ] **atoms** — Criar atoms: `Button`, `Input`, `Label`, `Checkbox`, `TextLink`, `Heading`, `Text`, `Logo`, `SocialIcon` (cada um com seu `.test.tsx`).
- [ ] **molecules** — Criar molecules: `FormField`, `RememberForgot`, `DividerWithText`, `SocialProviderButton` (com testes).
- [ ] **organisms** — Criar organisms: `AuthBanner`, `SocialProvidersGroup`, `AuthFooter`, `LoginForm` (com testes).
- [ ] **template** — Criar template `AuthLayout` (card responsivo, dois slots) com teste.
- [ ] **service** — Criar `src/services/auth.ts` com `loginRequest` (`POST /auth/login`) usando `VITE_API_URL`.
- [ ] **pages** — Criar `LoginPage` compondo `AuthLayout` + organisms; criar `RegisterPage` placeholder reusando `AuthLayout`.
- [ ] **router** — Criar `src/routes/AppRouter.tsx` (`/`, `/login`, `/register`) e atualizar `main.tsx`.
- [ ] **api-stub** — Criar `AuthModule`/`Controller`/`Service` no NestJS com `POST /auth/login` mock + spec, habilitar CORS.
- [ ] **cleanup** — Remover demo Vite (`App.css` + conteúdo antigo de `App.tsx`) e atualizar `index.html` (`lang="pt-BR"`, `title`).
- [ ] **verify** — Rodar lint, typecheck, vitest e jest da API; corrigir falhas.

## Visão geral da arquitetura

Layout reutilizável `AuthLayout` (template) com dois slots: `banner` e `content`. A `LoginPage` injeta um `AuthBanner` específico + `LoginForm` + `SocialProvidersGroup` + `AuthFooter`. A futura `RegisterPage` reutiliza `AuthLayout`, `Heading`, `Text`, `FormField`, `Button` e `AuthFooter`, trocando banner e o organism do formulário.

```mermaid
flowchart LR
    LoginPage --> AuthLayout
    RegisterPage -. futuro .-> AuthLayout
    AuthLayout --> AuthBanner
    AuthLayout --> ContentSlot
    LoginPage --> LoginForm
    LoginPage --> SocialProvidersGroup
    LoginPage --> AuthFooter
    LoginForm --> FormField
    LoginForm --> RememberForgot
    LoginForm --> Button
    FormField --> Label
    FormField --> Input
    SocialProvidersGroup --> DividerWithText
    SocialProvidersGroup --> SocialProviderButton
```

## Stack e dependências a instalar (em `apps/web`)

- `tailwindcss` + `@tailwindcss/vite` (Tailwind v4, plugin Vite, sem `tailwind.config.js`; tokens via `@theme` no CSS).
- `react-router-dom` (v7) para `/login` e `/register` (placeholder).
- Dev: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `@vitest/ui`.

Atualizações em [`apps/web/vite.config.ts`](../apps/web/vite.config.ts) (adicionar plugin Tailwind + config Vitest com `environment: 'jsdom'` e `setupFiles`), [`apps/web/package.json`](../apps/web/package.json) (script `test`), [`apps/web/tsconfig.app.json`](../apps/web/tsconfig.app.json) (incluir `vitest/globals` se necessário) e novo `apps/web/src/test/setup.ts` com `@testing-library/jest-dom`.

## Design tokens (Tailwind v4 via `@theme`)

Definidos em [`apps/web/src/index.css`](../apps/web/src/index.css) (substituindo o conteúdo de demo):

```css
@import "tailwindcss";

@theme {
  --color-bg: #0a0b0d;
  --color-surface: #16181c;
  --color-input: #4a4d53;
  --color-border: #2a2c30;
  --color-text: #e7e8ea;
  --color-text-muted: #9aa0a6;
  --color-accent: #7af08a;
  --color-accent-hover: #6be07c;
}
```

Cores extraídas do mockup (fundo escuro, card mais claro, botão verde neon, inputs cinza médio).

## Estrutura de pastas (atomic design)

```
apps/web/src/
  assets/
    login-banner.png        (copiar de .cursor/.../assets/image-24913871-...png)
    code-connect-logo.svg   (logo "code connect" usado dentro do banner)
  components/
    atoms/
      Button/                (primary verde, suporta ícone à direita)
      Input/                 (text/password, dark bg)
      Label/
      Checkbox/              (custom verde)
      TextLink/              (sublinhado accent)
      Heading/               (h1/h2)
      Text/                  (paragraph muted ou default)
      Logo/                  (svg "code connect")
      SocialIcon/            (github | gmail; svg inline)
    molecules/
      FormField/             (Label + Input + erro; associa id/htmlFor)
      RememberForgot/        (Checkbox "Lembrar-me" + TextLink "Esqueci a senha")
      DividerWithText/       (linha-texto-linha)
      SocialProviderButton/  (SocialIcon + label vertical)
    organisms/
      AuthBanner/            (img + Logo sobreposto; props: src, alt)
      SocialProvidersGroup/  (DividerWithText + N x SocialProviderButton)
      AuthFooter/            (Text + TextLink + ícone; props: question, ctaLabel, to)
      LoginForm/             (FormFields + RememberForgot + Button submit; emite onSubmit({user,password,remember}))
  templates/
    AuthLayout/              (card centralizado, dois slots responsivos: banner | content)
  pages/
    LoginPage/               (compõe AuthBanner + LoginForm + SocialProvidersGroup + AuthFooter)
    RegisterPage/            (placeholder mínimo: "Em breve" reusando AuthLayout)
  services/
    auth.ts                  (loginRequest({user, password}) → fetch POST /auth/login)
  routes/
    AppRouter.tsx            (BrowserRouter, redirect / → /login)
```

Cada componente vive em pasta com `index.tsx`, `Component.tsx`, `Component.test.tsx` (co-localizado, conforme a regra `apps/web/**`).

## Composição da `LoginPage`

- `AuthLayout` recebe `banner={<AuthBanner src={loginBanner} alt="..." />}` e `content={...}`.
- `content`:
  - `<Heading level={1}>Login</Heading>`
  - `<Text>Boas-vindas! Faça seu login.</Text>`
  - `<LoginForm onSubmit={handleSubmit} />`
  - `<SocialProvidersGroup providers={[{id:'github',...},{id:'gmail',...}]} />`
  - `<AuthFooter question="Ainda não tem conta?" ctaLabel="Crie seu cadastro!" to="/register" />`

`handleSubmit` chama `services/auth.ts` → `loginRequest`. Em sucesso, `console.log` do retorno; em erro, exibe mensagem no formulário (estado local). Sem persistência de sessão nesta entrega (escopo do stub).

## Reuso pensado para a página de cadastro (futuro)

- `AuthLayout`, `AuthBanner`, `Heading`, `Text`, `Button`, `FormField`, `AuthFooter`, todos os atoms/molecules: 100% reutilizados.
- O que muda: prop `src`/`alt` do `AuthBanner` (banner diferente) e o organism do formulário (`RegisterForm` com campos nome/email/senha/confirmar). `AuthFooter` aceita props já genéricas (`question`, `ctaLabel`, `to`), então inverte para "Já tem conta? Faça login" sem mudança.
- `LoginForm` e o futuro `RegisterForm` ficam separados por terem campos e validações distintos — o que é coerente com Atomic Design (organisms podem ser específicos do contexto, mas suas peças internas são compartilhadas).

## API stub (em `apps/api`)

Novo módulo `auth`:

- `apps/api/src/auth/auth.controller.ts`: `@Post('login')` recebe `{ user: string; password: string }`, delega ao service.
- `apps/api/src/auth/auth.service.ts`: valida que ambos não são vazios; retorna `{ token: 'mock-jwt-token', user: { username } }`. Caso contrário, lança `UnauthorizedException`.
- `apps/api/src/auth/dto/login.dto.ts`: tipos.
- Registrar `AuthModule` em [`apps/api/src/app.module.ts`](../apps/api/src/app.module.ts).
- Habilitar CORS em [`apps/api/src/main.ts`](../apps/api/src/main.ts) para `http://localhost:5173`.
- Spec: `auth.controller.spec.ts` cobrindo o caso feliz e o `Unauthorized` (Jest, padrão atual da API).

URL do front configurável via `import.meta.env.VITE_API_URL` (default `http://localhost:3000`).

## Roteamento

`apps/web/src/main.tsx` passa a renderizar `<AppRouter />`:

- `/` → `<Navigate to="/login" replace />`
- `/login` → `<LoginPage />`
- `/register` → `<RegisterPage />` (placeholder reusando `AuthLayout`).

## Testes (mínimo essencial, por componente — regra obrigatória)

- Atoms: `Button` (render + onClick), `Input` (value/onChange + type=password), `Checkbox` (toggle), `TextLink` (href).
- Molecules: `FormField` (label associado ao input via htmlFor/id), `RememberForgot` (toggle e link).
- Organisms: `LoginForm` (preenche, submete, propaga values; erro quando vazio), `AuthFooter` (renderiza pergunta/cta corretos), `AuthBanner` (alt e src).
- Template: `AuthLayout` (renderiza ambos os slots).
- Page: `LoginPage` (com `MemoryRouter` e `fetch` mockado: caminho feliz e erro 401 mostrando mensagem).
- API: `auth.controller.spec.ts` (sucesso e Unauthorized).

## Notas

- O CSS atual em [`apps/web/src/App.css`](../apps/web/src/App.css) (demo Vite) é descartado; `App.tsx` é substituído pelo router. `index.css` passa a importar Tailwind e definir tokens.
- O banner do login será copiado de `/home/franklin/.cursor/projects/.../assets/image-24913871-5783-442b-a2a8-664d6de05f69.png` para `apps/web/src/assets/login-banner.png`.
- Acessibilidade: cada `Input` tem `id` e `Label` com `htmlFor`; botão de submit anuncia estado de loading; ícones decorativos com `aria-hidden`.
