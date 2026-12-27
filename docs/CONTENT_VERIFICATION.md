# Content Guidelines and Maintenance

## Editorial Rules

1. **Direct, confident voice**: Use strong, specific verbs describing what ETA builds, delivers, maintains, and supports.
2. **Concise titles**: Every page `<title>` and heading stays brief and clear with no `LONG - ` prefixes.
3. **Arabic brand name**: Always use **إيتا** or **إيتا للتقنية**.
4. **Clean punctuation**: Avoid em dashes and middle dots between words.
5. **Post-launch commitment**: Emphasize full maintainability, direct engineering access, and responsive customer service after handover.

## Updating Client Ratings and Reviews

Edit `serviceFeedbackConfig` in `src/data.ts` to adjust numeric scores, review counts, and linked project IDs. Update matching quote text and author details in `src/locales/en.ts` and `src/locales/ar.ts`.

## Time Savings Calculator Inputs (`src/data.ts`)

- `weeksPerYear`: `50`
- `reductionRatio`: `0.45`
- `assumedHourlyRateUsd`: `12`

## LaTeX Development Cycle Diagram

Source lives at `docs/diagrams/development-cycle.tex` with generous vertical clearance on the `S4 -> S3` feedback arrow. Compile locally with:

```sh
pdflatex -output-directory=docs/diagrams docs/diagrams/development-cycle.tex
```
