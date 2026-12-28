---
name: "CodeCraft Design System"
description: "A tactical, dark-first competitive coding arena design system inspired by Chess.com's structured sidebar navigation and CodeCraft's cyan-to-violet circuit identity."
---

## Overview

CodeCraft is a competitive learn-to-code platform combining structured Python, Lua, and Block coding lessons with 826 randomized puzzles, 1v1 ELO-ranked coding fights, and 12 AI coding bots. The interface evokes a focused tactical arena: deep navy-slate surfaces reduce eye strain during code reading, while electric cyan and violet accents highlight active challenges, ELO progression, and live match states.

## Colors

The palette is anchored by deep navy-slate surfaces (`#0C1321` to `#2E3544`) that match the CodeCraft emblem, paired with a high-visibility cyan primary (`#6CD3F7` in dark mode) for primary actions and a violet secondary (`#D2BBFF` in dark mode) for competitive 1v1 fights and bot challenges. Warm amber (`#FFB873`) marks ELO ratings, streaks, and hints.

```yaml
colors:
  success: "#34D399"
  on-success: "#022C22"
  warning: "#FBBF24"
  on-warning: "#451A03"
  light:
    primary: "#00647C"
    on-primary: "#FFFFFF"
    primary-container: "#007F9D"
    on-primary-container: "#FAFDFF"
    secondary: "#712AE2"
    on-secondary: "#FFFFFF"
    secondary-container: "#8A4CFC"
    on-secondary-container: "#FFFBFF"
    tertiary: "#894E00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A86516"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9FF"
    on-background: "#151C2A"
    surface: "#F9F9FF"
    surface-dim: "#D3DAEE"
    surface-bright: "#F9F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F3FF"
    surface-container: "#E9EDFF"
    surface-container-high: "#E1E8FC"
    surface-container-highest: "#DCE2F6"
    on-surface: "#151C2A"
    surface-variant: "#D9E4EA"
    on-surface-variant: "#3E484D"
    outline: "#6E797E"
    outline-variant: "#BDC8CE"
  dark:
    primary: "#6CD3F7"
    on-primary: "#003543"
    primary-container: "#269DBE"
    on-primary-container: "#00212B"
    secondary: "#D2BBFF"
    on-secondary: "#3F008E"
    secondary-container: "#6001D1"
    on-secondary-container: "#C9AEFF"
    tertiary: "#FFB873"
    on-tertiary: "#4B2800"
    tertiary-container: "#C98031"
    on-tertiary-container: "#301800"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0C1321"
    on-background: "#DCE2F6"
    surface: "#0C1321"
    surface-dim: "#0C1321"
    surface-bright: "#323949"
    surface-container-lowest: "#070E1C"
    surface-container-low: "#151C2A"
    surface-container: "#19202E"
    surface-container-high: "#232A39"
    surface-container-highest: "#2E3544"
    on-surface: "#DCE2F6"
    surface-variant: "#3E484D"
    on-surface-variant: "#BDC8CE"
    outline: "#879298"
    outline-variant: "#3E484D"
```

## Typography

CodeCraft pairs **Sora** for geometric, technical headings with **Ubuntu** for clean, legible interface copy and **Source Code Pro** for code snippets, puzzle IDs, and tabular ELO figures.

```yaml
typography:
  display-lg:
    fontFamily: "Sora"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Sora"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Sora"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Sora"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Sora"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Ubuntu"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Ubuntu"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Ubuntu"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Ubuntu"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Ubuntu"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  code-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  code-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a persistent 240px left navigation sidebar (inspired by Chess.com) paired with a fluid main arena canvas capped at 1280px and a 2-column or 3-column CSS Grid for mode cards and live panels. All spacing follows an 8px base rhythm with a 4px half-step for compact badges and controls.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is communicated through tonal surface stepping (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) and crisp 1px `outline-variant` borders rather than heavy drop shadows. Interactive cards lift subtly with a brighter container step on hover.

## Shapes

Panels, cards, and interactive controls use clean, modern corners that balance technical precision with approachable playfulness.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are snappy and tactile. Button hovers and tab switches respond in 120ms, while modals and drawers enter smoothly over 220ms. Only `transform`, `opacity`, and color properties animate, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is direct, encouraging, and game-like—never corporate or wordy. Action buttons name concrete outcomes (`Find 1v1 Match`, `Solve Random Puzzle`, `Challenge ไซนับ`, `Use Hint`). Numerical stats (826 puzzles, 200 ELO, ±8 ELO, 113 ELO floor, First to 4 wins) always render in `tabular-nums` monospace or crisp label styles.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
