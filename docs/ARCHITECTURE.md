# Architecture: ETA Technology (إيتا للتقنية)

## Overview

ETA Technology is a statically prerendered bilingual (English LTR / Arabic RTL) React 19 + TypeScript + Vite 8 + Tailwind CSS 4 corporate website with full Content Security Policy (CSP) compliance, Light/Dark theming, interactive scoping/architecture tools, and container/Vercel hosting configurations.

## Routing & Localization

- Languages: `en` (LTR) and `ar` (RTL), defined in `src/config.ts`.
- Shared route slugs under `/en` and `/ar`: `home`, `about`, `services`, `work`, `contact`, `privacy-policy`, and `terms-of-service`.
- Bare root `/` reads saved browser preference (`eta-language`), falls back to `navigator.languages`, then English.
- Language switching preserves the current page, query string, and hash fragment via `alternateLocation()`.
- Arabic brand name is standardized to **إيتا** (`إيتا للتقنية`).

## Theme System (`src/theme.ts`)

The coloring schema uses an `as const` enum object to remain compatible with TypeScript's `erasableSyntaxOnly` compiler setting:

```ts
export const ColorScheme = {
  System: 'system',
  Light: 'light',
  Dark: 'dark',
} as const
```

- `ColorScheme.System` is **strictly the default initial state** resolved from `prefers-color-scheme`. It is never presented as a choice in the UI.
- The header toggle exposes **Light (`Sun`)** and **Dark (`Moon`)** only.
- `public/theme-init.js` executes as a CSP-safe external script (`script-src 'self'`) before first paint to set `data-theme` and `<meta name="theme-color">` with zero flash of the wrong theme.
- CSS also provides `@media (prefers-color-scheme: dark)` fallback rules for `:root:not([data-theme])`.

## UI Primitives (`src/components/ui/`)

Accessible, zero-extra-dependency shadcn-pattern components styled exclusively with semantic CSS tokens:

- `button.tsx`, `badge.tsx`, `card.tsx`, `switch.tsx`, `label.tsx`, `separator.tsx`, `alert.tsx`
- `collapsible.tsx` (smooth grid-row height + opacity expansion)
- `tabs.tsx` (roving tabindex + RTL-aware arrow-key navigation)
- `dialog.tsx` (native `<dialog>` with backdrop & Escape support)
- `table.tsx`, `tooltip.tsx`, `empty.tsx`, `spinner.tsx`, `skeleton.tsx`
- `reveal.tsx` (cinematic `fade`, `blur`, `scale`, `mask` scroll reveals with SSR/reduced-motion safety)
- `image-with-fade.tsx` (fade reveal with broken-image fallback)
- `animated-number.tsx` (smooth count-up transitions honoring `prefers-reduced-motion`)

## Security & CSP

Both `vercel.json` and `docker/nginx.conf` apply:

- `Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- `Strict-Transport-Security: max-age=31536000`
