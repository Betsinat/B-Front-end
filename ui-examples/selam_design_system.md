---
name: "Selam — Ethiopian GBV Education Design System"
description: "Calm, warm, dignified, and sunlight-legible mobile-first design system with Noto Sans Ethiopic typography and subtle tibeb-inspired geometry."
---

## Overview

Selam is an educational platform on Gender-Based Violence (GBV) built for communities across Ethiopia. The interface feels like a trusted, quiet conversation over buna—warm, dignified, unhurried, and completely free of judgment or alarm. Designed primarily for mobile phones used outdoors in bright sunlight, it relies on high-contrast dark ink on warm unbleached-cotton surfaces, generous line heights, and calm earthen greens, roasted clay, and warm ochre accents. Subtle *tibeb*-inspired woven geometric borders anchor key cards and headers without visual clutter.

## Colors

The palette draws from Ethiopian textiles and landscapes: deep highland cypress (`primary`) for trust and calm action, warm roasted clay (`secondary`) for human warmth and storytelling, and golden ochre (`tertiary`) for highlights and progress. Surfaces use warm unbleached cotton tones (`#FAF7F2` to `#FFFFFF`) so dark charcoal ink (`#191C1B`) stays crisp and legible in direct sunlight. **Alarm red is strictly excluded**—gentle feedback and sensitive topics use warm clay and ochre tones instead.

- **Primary:** Deep highland cypress (`#104337`) for primary actions, active navigation states, and key learning progress.
- **Secondary:** Warm roasted clay (`#835331`) for supportive prompts, scenario choices, and gentle emphasis.
- **Tertiary:** Golden tibeb ochre (`#614000` / `#D9A143`) for highlights, progress strips, and subtle woven accents.
- **Surfaces:** Warm cotton-white and soft sand tiers (`#FFFFFF`, `#FAF7F2`, `#F3EFE7`, `#EAE4D9`) providing clear hierarchy without harsh shadows.

```yaml
colors:
  tibeb-gold: "#D9A143"
  tibeb-clay: "#A06B47"
  tibeb-sage: "#508072"
  light:
    primary: "#104337"
    on-primary: "#FFFFFF"
    primary-container: "#D8EDE5"
    on-primary-container: "#0B3329"
    secondary: "#835331"
    on-secondary: "#FFFFFF"
    secondary-container: "#F7E1D3"
    on-secondary-container: "#4D2608"
    tertiary: "#614000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FBE8C2"
    on-tertiary-container: "#432C00"
    background: "#FAF7F2"
    on-background: "#191C1B"
    surface: "#FAF7F2"
    surface-dim: "#E3DDD2"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3EFE7"
    surface-container: "#EDE7DC"
    surface-container-high: "#E5DFD3"
    surface-container-highest: "#DDD6C8"
    on-surface: "#191C1B"
    surface-variant: "#E2E6E2"
    on-surface-variant: "#3D4642"
    outline: "#6B7470"
    outline-variant: "#C7C2B6"
    inverse-surface: "#2E3130"
    inverse-on-surface: "#F3EFE7"
    inverse-primary: "#9FD1C0"
  dark:
    primary: "#9FD1C0"
    on-primary: "#00382C"
    primary-container: "#2B5B4E"
    on-primary-container: "#D8EDE5"
    secondary: "#F9B98F"
    on-secondary: "#4D2608"
    secondary-container: "#683C1C"
    on-secondary-container: "#FFDCC7"
    tertiary: "#F8BC5B"
    on-tertiary: "#432C00"
    tertiary-container: "#704B00"
    on-tertiary-container: "#FFEEDB"
    background: "#141716"
    on-background: "#EDE7DC"
    surface: "#141716"
    surface-dim: "#101211"
    surface-bright: "#343836"
    surface-container-lowest: "#0E100F"
    surface-container-low: "#1B1E1D"
    surface-container: "#222624"
    surface-container-high: "#2C302E"
    surface-container-highest: "#363B39"
    on-surface: "#EDE7DC"
    surface-variant: "#3D4642"
    on-surface-variant: "#C7C2B6"
    outline: "#8A938E"
    outline-variant: "#454A47"
    inverse-surface: "#EDE7DC"
    inverse-on-surface: "#2E3130"
    inverse-primary: "#104337"
```

## Typography

**Noto Sans Ethiopic** is used across all headline and body roles, supporting both English and Ethiopic (Ge'ez) script seamlessly with balanced proportions and open counters. **Noto Sans Mono** is reserved for reading durations and tabular progress counts. Line heights are intentionally generous (`1.6`–`1.75` for body copy) to ensure effortless reading in bright outdoor light and on small mobile screens.

```yaml
typography:
  headline-lg:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Noto Sans Ethiopic"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Noto Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The web layout presents as a focused mobile app: a centered `max-width: 480px` container on desktop viewports over a soft warm neutral backdrop (`#EDE7DC`), with a persistent bottom navigation bar (`Home`, `Learn`, `Ask`, `Get Help`) anchored at the bottom of the app frame. A strict 4px/8px spacing rhythm ensures generous breathing room between cards and comfortable touch targets (`min-height: 48px`) for one-handed use.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **crisp 1px warm-sand borders** (`outline-variant`) rather than heavy drop shadows, ensuring elements remain distinct in bright sunlight. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) against the warm `surface` (`#FAF7F2`) canvas, with subtle *tibeb* geometric accent strips at top edges or card headers.

## Shapes

Corners are soft, approachable, and organic—like hand-woven baskets and rounded clay vessels—with `16px` (`lg`) for primary cards, `12px` (`md`) for interactive choice buttons, and `9999px` (`full`) for pills and progress indicators.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are calm, unhurried, and respectful. Interactive buttons and card flips respond smoothly without jarring bounces or urgent pulsing animations. All animations honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-flip:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, respectful, non-judgmental, and clear. Never blame, shame, or lecture. Frame choices as learning moments ("Here is what can happen..." rather than "Wrong answer").
- **Capitalisation:** Sentence case across all headings, cards, and buttons so copy feels conversational and approachable.
- **Clarity:** Short paragraphs (2–3 sentences max) with an optional "Explain it simply" toggle for complex concepts, plus audio playback on every lesson.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** wrap every screen in a centered `max-w-[480px]` mobile-app container with the 4-tab bottom navigation bar (`Home`, `Learn`, `Ask`, `Get Help`) or contextual back header on detail screens.
- **Do** use subtle *tibeb*-style geometric SVG/CSS border patterns and abstract Ethiopian illustrations (coffee ceremony, *iddir* gatherings, women supporting each other).
- **Do** maintain high contrast (WCAG AA/AAA) for outdoor sunlight readability.
- **Don't** use alarm red (`#FF0000`, `#BA1A1A`, `bg-red-*`) anywhere in the UI.
- **Don't** use graphic, distressing, or literal depictions of violence.
