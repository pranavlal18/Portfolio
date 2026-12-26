---
version: alpha
name: PLKB Zine
description: Riso-print creative engineering portfolio on warm textured paper with cobalt blue bands, vermilion orange signals, acid-lime tape highlights, ink borders and halftone collage art.
colors:
  canvas: "#F3F0E8"
  surface: "#FAF8F2"
  surface-soft: "#EAE6DC"
  ink: "#0E0E10"
  ink-muted: "#57554D"
  primary: "#FF5719"
  on-primary: "#0E0E10"
  accent: "#163FE0"
  highlight: "#E3F545"
  hairline: "#C9C4B8"
  error: "#B83214"
  canvas-dark: "#111215"
  on-dark: "#F3F0E8"
  primary-dark: "#FF6226"
  on-primary-dark: "#0E0E10"
  error-dark: "#FF7B61"
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 72px
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: -0.01em
  body-md:
    fontFamily: Space Grotesk
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: IBM Plex Mono
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
  code:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: 3px
  md: 8px
  lg: 14px
  full: 9999px
spacing:
  sm: 8px
  md: 16px
  lg: 32px
motion:
  fast:
    duration: 140ms
    timingFunction: ease-out
  base:
    duration: 280ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  slow:
    duration: 600ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    height: 40px
    padding: 0 20px
    typography: "{typography.label}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 16px
---

# PLKB Zine Design System

Warm editorial risograph aesthetic built for Pranav Lal K B's creative software & applied-AI portfolio. Pairs tactile paper grain and ink-ruled geometry with full-bleed cobalt bands (`#163FE0`), vermilion action signals (`#FF5719`), and acid-lime masking tape / badge highlights (`#E3F545`).
