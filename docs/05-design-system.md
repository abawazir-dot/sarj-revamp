# 05 — Current design system (sarj.ai)

Extracted from the production stylesheet (`snapshot/assets/site.css`, Tailwind v4 `@theme` tokens)
and the screenshots. Several tokens have two values because the CSS defines a light theme (default)
and a dark theme.

## Look and feel

- Editorial and calm: a serif display face on an off-white canvas, thin hairline grid borders,
  hatched gutters at the page edges, and an "eyebrow" label (a small square plus uppercase text) above each section.
- Saudi landscape photography (desert, dunes, acacia, wildflowers) treated with a **dither/halftone**
  effect, with a "drift" animation in the hero.
- Product visuals are floating glass UI cards (call pills, CRM cards, data-extraction flows) over blurred photography.
- The footer ends with a huge dithered bilingual wordmark ("سرج sarj.ai").
- Calls to action are understated (small white pill button "Talk to a Human") rather than saturated buttons.

## Color tokens

| Token | Light | Dark |
|---|---|---|
| `--color-page` | `#fff` | `#111014` (`--color-page-dark`) |
| `--color-canvas` | `#fff` | `#111014` |
| `--color-surface` | `#faf9f6` | `#17161b` |
| `--color-panel` | `#fbfaf8` | `#17161b` |
| `--color-ink` | `#292929` | `#fff` |
| `--color-ink-strong` | `#242424` / `#292929` | `#fff` |
| `--color-ink-active` | `#353535` | = ink |
| `--color-ink-soft` | `#666` | `#9a9aa0` |
| `--color-ink-muted` | `#707070` | `#888889` |
| `--color-ink-dim` | `#777` | `#9a9aa0` |
| `--color-line` | `#e3e2df` | `#ffffff14` |
| `--color-hatch` | `#bcbcbc` | `#4444` |
| `--color-accent` | `#692bff` (violet) | `#2b165e` |
| `--color-nav-cta` | `#5a35c4` | `#2b165e` |
| `--color-bullet` | `#4959e4` | |
| `--color-industry-progress` | `#9c73ff` | |
| `--color-signal` | `#dd4040` (red: problem icons) | |
| `--color-scrim-navy` | `#002e4f` | |
| `theme-color` meta | `#6352A2` | |

## Typography

| Role | Family | Notes |
|---|---|---|
| Display | `displayFace` (self-hosted custom serif, `844a01f20a0ffa3d.p.woff2`) → Times New Roman fallback | Headlines; in Arabic it falls back to Noto Sans Arabic |
| Sans / UI | **Geist** (variable 100–900) | Body, nav, cards |
| Arabic | **Noto Sans Arabic** (variable 100–900) | `/ar` |
| Mono | ui-monospace stack | |

Type scale tokens:

| Token | Size | Line-height | Tracking |
|---|---|---|---|
| `display-xl` | `clamp(2rem, 4.44vw, 4rem)` | 1.1 | −0.06em (EN) / 0 (AR) |
| `display-lg` | 4rem | 1.1 | −0.06em / 0 |
| `display-md` | 2.75rem | 1.2 | −0.06em / 0 |
| `display-sm` | 2rem | 1.2 | −0.06em / 0 |
| `card-title` | 1.5rem | 1.4 | |
| `footer-blurb` | 1.5rem | 1.3 | −0.06em |
| `body` | 1rem | 1.5 | |
| `cta` | 1rem | 0.75 | |
| `action` / `card` / `eyebrow` / `attrib` | 0.875rem | | 0.01–0.04em |
| `card-sm` | 0.8125rem | 1.2 | 0.01em |

Arabic resets negative letter-spacing to 0. That is the right call; keep it in the revamp.

## Layout, motion, misc

- Containers: `canvas` **1440px**, `hero-copy` 683px, `marquee` 840px, `xl` 36rem, `3xl` 48rem, `4xl` 56rem
- Spacing base `--spacing: .25rem` (Tailwind default)
- Radius: `--radius-sm: .25rem`. Cards are mostly square-edged with hairline borders.
- Easing: `ease-out-expo cubic-bezier(.16,1,.3,1)`, `ease-in-out-quart cubic-bezier(.76,0,.24,1)`
- `--shadow-sara-sphere`, `--spacing-sara-sphere: 150px`, `--color-sara-scrim`, `--container-sara-card: 400px` point to a **"Sara"** voice-orb component (the purple sphere in the product visuals), likely the assistant's visual identity.
- Icons: custom line icons (SVG) per card. Problem tiles use red icons; other icons are ink.
- Logo: bilingual wordmark "سرج / sarj.ai" (`wordmark.78ee9313.svg`). Favicons and an apple-touch icon are under `/`.

## Imagery inventory (homepage)

`hero-desert.jpg` (+ dither webp) · `landscape` (dunes + acacia, + dither) · `bg-gradient`, `bg-dither` ·
panel art: `cut-support-costs`, `increase-revenue`, `structure-unstructured-data`, `custom-automation` ·
integration pills: Salesforce, Oracle, SAP, Banking · source icons: handwritten, voice, WhatsApp, email, chat ·
customer logos: Abyan, SiFi, Mrsool, Vision Bank, Manafa, Jadwa. All are under `https://sarj.ai/_next/static/media/`.

## Sub-site styles (inconsistent)

- **Journal**: plain light template, "S Sarj" text logo, theme toggle (◐), no brand fonts or imagery.
- **Information Desk** and **Blog** (Astro): their own editorial template, uppercase labels ("ALL ARTICLES", "BACK TO TOP ↑"), illustrated product-UI cover cards per article.
- **Docs**: Mintlify default theme.
