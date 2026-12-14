# Daret Frontend (`daret-fe`)

Angular 21 frontend for **Daret**, a Moroccan rotating-savings (tontine) application, structured using **Domain-Driven Design (DDD)** with strict inward dependency boundaries.

## Stack

- **Angular 21** (standalone components, signals, zoneless change detection, `@if`/`@for` control flow, strict TypeScript, SCSS)
- **Angular Material 21**: Chosen over Tailwind because it provides accessible, cohesive form fields, sidenav/toolbar shell, cards, chips, and snackbars out of the box—well suited for a structured financial dashboard without heavy custom CSS.
- **HttpClient** with functional interceptors (`authInterceptor`, `errorInterceptor`) and functional route guards (`authGuard`, `guestGuard`)
- **Vitest** (`@angular/build:unit-test`) for unit testing
- **ESLint + Prettier** with `eslint-plugin-boundaries` and `no-restricted-imports`

## Architecture & Dependency Rules

```text
src/app
 ├── core/                         # App shell, HTTP interceptors, route guards, config, 404
 ├── shared/                       # Generic UI components/pipes (no business rules)
 └── features/<bounded-context>/   # identity, groups (extensible to rounds, contributions)
      ├── domain/                  # Entities, value objects (Money), repository ports (pure TS)
      ├── application/             # Use cases, signal facades, DI tokens, view-model mappers
      ├── infrastructure/          # HTTP adapters implementing domain ports, API DTOs
      └── presentation/            # Smart/dumb standalone components & lazy routes
```

### Dependency Rules (Enforced by ESLint)

1. **`domain` is pure TypeScript**: Never imports from `application`, `infrastructure`, `presentation`, `core`, `shared`, `@angular/*`, or `rxjs`.
2. **`application` depends only inward**: Imports from its own `domain`, `shared`, and `core`. Exposes `InjectionToken`s for domain ports.
3. **`infrastructure` implements `domain` ports**: Imports from its own `domain`, `core`, and `shared`. Wired in `app.config.ts` via DI tokens (`AUTH_REPOSITORY`, `TOKEN_STORAGE`, `GROUP_REPOSITORY`).
4. **`presentation` talks only to `application`**: Imports facades, commands, and view models from `application` (plus `shared`/`core`). Never calls `HttpClient` or `infrastructure` directly.
5. **Cross-feature isolation**: Features do not import each other's internals directly (only `core` orchestrates app-level wiring).

These rules are enforced automatically in [`eslint.config.mjs`](./eslint.config.mjs) using `eslint-plugin-boundaries` (`boundaries/element-types`) and `no-restricted-imports`.

## Path Aliases

Configured in [`tsconfig.json`](./tsconfig.json):

- `@core/*` -> `src/app/core/*`
- `@shared/*` -> `src/app/shared/*`
- `@features/*` -> `src/app/features/*`

## Getting Started

1. Ensure the Spring Boot backend is running at `http://localhost:8080`.
2. Install dependencies and start the dev server (uses `proxy.conf.json` to forward `/api` to `http://localhost:8080`):

```bash
npm install
npm start
```

3. Open http://localhost:4200.

## Scripts

```bash
npm start         # Dev server on :4200 with API proxy
npm run build     # Production build
npm test          # Run Vitest unit tests
npm run lint      # Check TypeScript, Angular templates, and DDD boundaries
npm run format    # Format with Prettier
```
