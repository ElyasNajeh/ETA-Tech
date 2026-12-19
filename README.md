# ETA Technology website

The corporate website for Effective Technology Area. It presents the company, four software development services, eight client projects, and approved contact channels in English and Arabic. It uses React, TypeScript, Vite, Tailwind CSS 4, Lucide, React Router, and i18next. Vercel serves the built static files.

## Local development

Use Node.js 22.13 or later within the 22.x line. Run all commands from `ETATechUI`.

```sh
npm ci
npm run dev
```

On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks the script shims.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with live reload |
| `npm run typecheck` | Check application, test, and configuration types |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest and React Testing Library once |
| `npm run build` | Check types, build assets, and prerender to `dist` |
| `npm run preview` | Serve `dist` with local equivalents of the Vercel routes and headers |
| `npm run test:e2e` | Run the browser suites against the latest production build |
| `npm audit` | Check the installed dependency graph against npm advisories |

Install the browser engines once with `npx playwright install chromium firefox webkit`. Run `npm run build` before `npm run test:e2e`. Playwright starts its own preview server on port 4173. Set `PLAYWRIGHT_BROWSERS_PATH` consistently for installation and execution if you use a custom browser cache.

The browser suite covers direct requests, refreshes, localized navigation, query and fragment preservation, contact and project destinations, image loads, keyboard interactions, and HTTP status codes. Chromium, Firefox, and WebKit each run axe checks and the bilingual viewport matrix from 320 to 1920 pixels. For a Lighthouse spot check, start `npm run preview` and run `npx lighthouse http://127.0.0.1:4173/en` or use the `/ar` route. Use an indexable build to measure the production SEO configuration.

## Project structure and content

| Path | Contents |
| --- | --- |
| `src/config.ts` | Company details, contact channels, route slugs, and language preference |
| `src/data.ts` | Typed service and project records, image dimensions, and public project URLs |
| `src/locales/en.ts` and `src/locales/ar.ts` | Page content, project descriptions, legal copy, accessible labels, and SEO descriptions |
| `src/pages/` and `src/components/` | Page layouts and shared navigation, footer, links, and portfolio components |
| `src/index.css` | Tailwind entry point, design tokens, local fonts, and responsive layouts |
| `src/seo.ts`, `src/prerender.tsx`, and `scripts/prerender.mjs` | Metadata, structured data, and static HTML generation |
| `vercel.json` and `scripts/preview.mjs` | Hosting configuration and local production preview |
| `src/test/` and `tests/` | Unit, integration, browser, and accessibility tests |

Update the company name, email, phone number, and social links in `src/config.ts`. The contact components, footer, and organization metadata use these values. Update the matching entries in both locale files when changing page copy or SEO descriptions. English and Arabic share route slugs under `/en` and `/ar`. The URL determines the language and direction. The bare root uses browser storage, then supported browser languages, then English. Changing language preserves the current page, query, and fragment.

To update a project, edit its record in `src/data.ts` and its text in both locales. For a new project, extend the project ID type and add its text to both locales. Keep original assets under `src/assets/brand` or `src/assets/clients`. Store browser-ready derivatives under `src/assets/optimized` with an extension that matches the actual format. Import the derivative into the project record and set its intrinsic width and height. Keep logos at their original proportions. Project-specific backgrounds and optical logo sizes are set in `src/index.css` using the project ID. The Anesa Kids Center artwork is sourced from the owner-provided local asset. The Flock360 record sets `isPrivate` and omits a public URL.

To add an approved screenshot later, place an optimized image under `src/assets/projects`, import it, and set the optional `screenshot` field with its intrinsic dimensions. The portfolio uses that image while the client showcase continues to use the logo. Keep private system screenshots and URLs out of this public repository.

## UI states

| State | Where it applies |
| --- | --- |
| Loading | Pages and translations ship with the site, and prerendered HTML is available while the browser loads JavaScript. Offscreen project and client images use native lazy loading. Intrinsic dimensions and reserved media frames keep their layout stable. Page spinners, skeletons, and lazy-route fallbacks are unnecessary for these bundled routes. |
| Empty | The portfolio displays a localized message when there are no projects. The homepage omits its optional portfolio and client sections in that case. Projects without media remain text-only, and the client showcase uses the project name when its logo is unavailable. An absent public URL leaves the visit action out. Private projects have an explicit designation. |
| Error | A failed project screenshot falls back to the client logo and then the localized project name. A failed brand image uses the ETA wordmark in the existing frame. The localized render error boundary moves focus to the error heading and offers reload. It also offers a link home when another page fails. Unknown routes retain their localized HTTP 404 pages. There are no dynamically imported route chunks to retry. |
| Success | Successful rendering displays the page and its assets normally. Navigation and language changes are apparent from the active links, URL, and content. The website has no submissions or backend operations. Email, WhatsApp, and external links hand off to other apps or websites, so the site cannot confirm their outcomes. |

## SEO and production URL

The build generates meaningful initial HTML for all 14 content routes, plus the language entry page and a 404 document for each language. When a canonical origin is known, the build includes page-specific canonicals, reciprocal `hreflang`, Open Graph and Twitter metadata, and JSON-LD. It generates `sitemap.xml` and `robots.txt` on every build. Only the localized content pages belong in the sitemap.

| Build setting | Behavior |
| --- | --- |
| `VITE_SITE_URL` | Optional override for the canonical HTTPS origin. Supply the origin alone, with no path, query, or fragment. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Vercel’s assigned production domain. Used when the override is unset. Enable automatic exposure of system environment variables. |
| `VERCEL_ENV` | Vercel sets this automatically. Preview builds produce a robots exclusion and page-level `noindex`. |

A local build with neither URL set uses `noindex` and leaves the sitemap empty. A Vercel production build requires a canonical origin from one of the two URL settings. Set `VITE_SITE_URL` in an ignored `.env.local` for realistic local SEO checks, or in Vercel’s Production environment for a custom domain. [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)

## Security and privacy

Vercel applies a self-hosted Content Security Policy, frame denial, content type enforcement, referrer policy, disabled camera, microphone, geolocation, payment, and USB permissions, and HSTS on HTTPS. Hashed assets have immutable caching. HTML and crawler metadata revalidate. The router serves rendered localized 404 documents with HTTP 404 and keeps the static file mappings ahead of the fallback.

The site loads fonts and visual assets locally, uses browser storage for the language preference, and sends inquiries through approved direct links. Review the English and Arabic legal pages before publishing. Update both translations and the last-updated date in `src/pages/UtilityPages.tsx` whenever functionality or data handling changes.

## Deploy to Vercel

1. Push the project to GitHub.
2. Import that repository in Vercel and select a plan suitable for commercial use, such as Pro. [Vercel fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)
3. Set the root directory to `ETATechUI` if the repository contains the parent workspace. If you pushed from inside `ETATechUI`, use the repository root.
4. Select the **Vite** framework preset and **22.x** for Node.js.
5. Use `npm ci` as the install command, `npm run build` as the build command, and `dist` as the output directory.
6. Enable Vercel system environment variables. For the initial Vercel subdomain, leave `VITE_SITE_URL` unset unless you already know the exact HTTPS canonical origin you want to use.
7. Deploy the production branch and confirm the assigned production `.vercel.app` subdomain.
8. Compare the canonical in a localized HTML page and the sitemap URLs with that subdomain. If necessary, set the exact origin in `VITE_SITE_URL` for Production and redeploy. [Vercel environment variable changes](https://vercel.com/docs/environment-variables/managing-environment-variables)
9. Verify both language homepages, nested routes and refreshes, 404 statuses, the sitemap, robots directives, response headers, and approved contact links on the live site.
10. When you acquire a custom domain, add it in Vercel, follow the DNS instructions, and wait for HTTPS to be active. Set the preferred HTTPS origin as `VITE_SITE_URL` for Production and redeploy. Verify the new origin in canonicals, social previews, and the sitemap. [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain)

## Production readiness checklist

### Implemented and validated locally

- [x] Production build, TypeScript, ESLint, and unit and integration tests
- [x] Bilingual static HTML, localized metadata, sitemap generation, and route handling
- [x] Responsive layout, keyboard navigation, and automated accessibility checks
- [x] Approved contact destinations and public project links
- [x] Production security headers in the local preview and npm dependency audit
- [x] Original ETA and client artwork preserved with browser-ready copies

### Owner steps

- [ ] Approve the English and Arabic Privacy Policy and Terms of Service for publication
- [ ] Select a commercial Vercel plan and deploy the production branch
- [ ] Verify the production URL, canonical metadata, crawler files, headers, and HTTP statuses on Vercel
- [ ] Connect a future custom domain, update the canonical origin, and redeploy
