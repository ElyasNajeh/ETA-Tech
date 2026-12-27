# Motion System: ETA Technology (إيتا للتقنية)

## Design Philosophy

Instead of sliding content panels around continuously, ETA uses deliberate, restrained motion built on **opacity crossfades, blur-to-focus headings, scale-and-focus reveals, progressive SVG line drawing, and smooth vertical scrolling**.

The single signature brand moment is the **eagle arrival animation** in the homepage hero.

## Motion Language & Timings

| Element | Effect | Timing |
| --- | --- | --- |
| Vertical navigation & anchors | Smooth CSS scroll (`scroll-behavior: smooth`) | Browser native |
| Page route transitions | Crossfade + slight scale | 320 ms |
| Page headings (`<h1>`) | Blur-to-focus | 540 ms |
| Scroll sections & cards | Fade, blur, scale, or mask reveal (`Reveal`) | 460 ms (once) |
| Images | Opacity fade on load (`ImageWithFade`) | 380 ms |
| Eagle hero introduction | Curved flight arc + wing line-draw + landing + light sweep | 1.9 s |
| Rotating capability statement | Crossfade + subtle scale | 4.4 s interval |
| Statistics & ROI numbers | Smooth cubic count-up (`AnimatedNumber`) | 550 ms |
| Collapsibles (Values, FAQ, LaTeX) | Controlled `grid-template-rows` height + opacity | 300 ms |
| Client logo marquee | Continuous linear marquee (pauses on hover/focus/button) | 34 s loop |
| Micro-interactions | Color, border, directional arrow translate | 180–220 ms |

## Eagle Motif Continuity

- `HeroEagleArrival` (`src/components/EagleMotion.tsx`) animates a geometric eagle silhouette flying along an SVG arc toward the center circular ETA logo, draws the outer wing crest, and passes a single subtle sheen across the emblem.
- `EagleWingDivider` reuses a minimal geometric wing silhouette as a calm horizontal section divider.
- `HeroNetworkBackground` renders a low-intensity canvas constellation responding gently to pointer movement.

## Reduced Motion & Accessibility

Under `@media (prefers-reduced-motion: reduce)`:

- `html { scroll-behavior: auto; }`
- All animations and transitions collapse to `0s`.
- Decorative flying eagle, arc, and sheen hide cleanly.
- The client marquee switches to a static wrapped logo grid.
- `Reveal`, `AnimatedNumber`, and `HeroNetworkBackground` immediately display final static states.
- The client marquee always includes a visible **Pause / Play** button (WCAG 2.2 AA 2.2.2).
