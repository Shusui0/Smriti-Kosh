# Design System Specification

## 1. Color Palette & Accessibility Modes
* **Default Warm Cultural Palette**:
  - Background Primary: `#FAF7F2` (Warm Parchment / Cream)
  - Surface Card: `#FFFFFF`
  - Text Primary: `#1C1917` (Deep Obsidian / Earth Charcoal)
  - Accent Earth: `#8B4513` (Saddle Brown / Terracotta)
  - Accent Botanical: `#2E5A44` (Deep Heritage Green)
  - Interactive Focus Outline: `#005FCC` (Accessible High-Contrast Blue)

* **High Contrast Accessibility Mode**:
  - Background: `#000000` (Pure Pitch Black)
  - Surface Card: `#121212` with 2px `#FFFFFF` outline
  - Text Primary: `#FFFF00` (High contrast yellow) & `#FFFFFF`
  - Accent: `#00FFFF` (Cyan interactive targets)

## 2. Typography & Readability
* **Heading Font**: `Cinzel`, `Georgia`, or system serif for cultural feel.
* **Body Font**: `Atkinson Hyperlegible` / `Inter` / System Sans-Serif for high legibility.
* **Dyslexic-Friendly Toggle**: Support for OpenDyslexic / clean high-spacing typography fallback.
* **Touch Targets**: Minimum 48x48px with generous padding and 16px+ base font size.

## 3. Layout & Mobile UX
* Mobile-first single-column layout optimized for thumb interaction.
* Floating accessible voice input button always visible at bottom for one-tap listening.
* Clear icon-supplemented badges for Regions (Earth, Lotus, Sun, Wave) and Categories (Herbal Medicine, Myths, Rituals).
