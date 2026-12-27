# ETA Technology (إيتا للتقنية)

Bilingual (English LTR / Arabic RTL) corporate website for Effective Technology Area. Built with React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide, React Router, and i18next. Deployable as static prerendered HTML to **Vercel** or via **Docker (Nginx)**.

## Highlights

- **Bilingual mirroring**: Native English (`ETA`) and Arabic (`إيتا`) routes under `/en` and `/ar` with full RTL/LTR mirroring, typography (`Plus Jakarta Sans Variable` + `Readex Pro Variable`), authentic Facebook and Instagram icons across navbar/sidebar/footer, scroll-preserving language switching, and a custom reading-edge mobile sidebar drawer.
- **Light & Dark coloring schema**: Defaults to `ColorScheme.System` (follows OS preference automatically); the header toggle exposes **Light** and **Dark** only with `Sun` / `Moon` icons and zero flash via `public/theme-init.js`.
- **Refined motion system**: Smooth vertical scrolling, scroll progress indicator, signature eagle arrival animation in the hero, blur-to-focus headings, crossfade page transitions, progressive line-drawing diagram connectors, continuous client logo marquee with Pause/Play control, and full `prefers-reduced-motion` support.
- **Interactive engineering & scoping tools**:
  - Dedicated **Problems We Solve** grid + interactive **Solution Finder**
  - **Before-and-After Workflow Toggle** (labeled illustrative operational model)
  - **Time/Cost Savings Estimator** with transparent formula assumptions
  - **Interactive System Architecture Blueprint** (click any layer to inspect role & controls)
  - **Interactive LaTeX/TikZ Development Cycle** (`docs/diagrams/development-cycle.tex`)
  - **Collapsible "Our Values"** & **FAQ** accordions
  - **Service Star Rating & Feedback** cards with transparent verification status
  - **Filterable Portfolio** with Case Study detail modals and complexity badges
  - **"What Happens After You Contact Us"** 3-step timeline on Contact
- **Shadcn-pattern UI library**: Accessible, zero-extra-dependency primitives in `src/components/ui/`.
- **Optimized media**: All WebP brand and client assets compressed cleanly while preserving exact intrinsic dimensions.

## Local development

Use Node.js 22.x:

```sh
npm ci
npm run dev
```

On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks `.ps1` shims.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run typecheck` | Run strict TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit & integration tests |
| `npm run build` | Type-check, build assets, and prerender all static HTML routes |
| `npm run preview` | Serve `dist` with local equivalents of Vercel routes & security headers |
| `npm run test:e2e` | Run Playwright browser & axe accessibility suites against `dist` |

## Documentation

- [Architecture & Theme System](docs/ARCHITECTURE.md)
- [Motion System & Reduced Motion](docs/MOTION_SYSTEM.md)
- [Content Specificity & Verification Guide](docs/CONTENT_VERIFICATION.md)
- [Docker Build & Deployment](docs/DOCKER.md)
- [LaTeX/TikZ Development Cycle Source](docs/diagrams/development-cycle.tex)

## Project structure

| Path | Contents |
| --- | --- |
| `src/config.ts` | Company details, Arabic/English brand names (`إيتا` / `ETA`), routes, language helpers |
| `src/theme.ts` & `public/theme-init.js` | `ColorScheme` enum (`System` default, `Light`/`Dark` UI toggle) & CSP-safe pre-paint loader |
| `src/data.ts` | Services, projects, complexity metadata, ROI defaults, and verification config |
| `src/locales/en.ts` & `src/locales/ar.ts` | Concrete, bilingual content with honest evidence labeling |
| `src/components/ui/` | Reusable shadcn-pattern accessible UI components |
| `src/components/` | Hero eagle motion, LaTeX cycle diagram, interactive proof tools, marquee, layout |
| `src/pages/` | Home, About, Services, Work, Contact, Legal, and 404 pages |
| `src/index.css` | Light/dark design tokens, motion keyframes, RTL/LTR styles, responsive layouts |
| `Dockerfile`, `docker/nginx.conf`, `docker-compose.yml` | Production multi-stage container setup matching `vercel.json` headers |
| `src/test/` & `tests/` | Vitest unit/integration tests and Playwright E2E + axe WCAG 2.2 AA suites |

## Deploy

- **Vercel**: Connect repository, Node 22.x, install `npm ci`, build `npm run build`, output `dist`, optional `VITE_SITE_URL` env variable for canonical origin.
- **Docker**: See [docs/DOCKER.md](docs/DOCKER.md) for `docker compose up --build -d`.

## Production checklist

- [x] Bilingual EN/AR (`إيتا`) copy with no generic buzzwords or `LONG - ` title prefixes
- [x] Light/Dark theme with `ColorScheme.System` default (not a UI option) and CSP-safe initialization
- [x] Compressed WebP assets with verified intrinsic dimensions
- [x] Production Docker + Nginx security header configuration
- [x] Markdown documentation and LaTeX/TikZ diagram source
- [ ] Approve and populate verified client star ratings & quotes in `src/data.ts` and locale files
- [ ] Approve English & Arabic Privacy Policy and Terms before public launch
- [ ] Configure canonical `VITE_SITE_URL` in production hosting
