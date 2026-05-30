---
name: Paw AI
colors:
  surface: '#fff8f6'
  surface-dim: '#e0d8d6'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2f0'
  surface-container: '#f4ecea'
  surface-container-high: '#efe6e4'
  surface-container-highest: '#e9e1df'
  on-surface: '#1e1b1a'
  on-surface-variant: '#504441'
  inverse-surface: '#33302e'
  inverse-on-surface: '#f7efed'
  outline: '#827470'
  outline-variant: '#d4c3be'
  surface-tint: '#77574d'
  primary: '#442a22'
  on-primary: '#ffffff'
  primary-container: '#5d4037'
  on-primary-container: '#d4ada1'
  inverse-primary: '#e7bdb1'
  secondary: '#655d5a'
  on-secondary: '#ffffff'
  secondary-container: '#ece0dc'
  on-secondary-container: '#6b6360'
  tertiary: '#323126'
  on-tertiary: '#ffffff'
  tertiary-container: '#48473c'
  on-tertiary-container: '#b8b5a7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#e7bdb1'
  on-primary-fixed: '#2c160e'
  on-primary-fixed-variant: '#5d4037'
  secondary-fixed: '#ece0dc'
  secondary-fixed-dim: '#cfc4c0'
  on-secondary-fixed: '#201a18'
  on-secondary-fixed-variant: '#4c4542'
  tertiary-fixed: '#e6e3d3'
  tertiary-fixed-dim: '#cac7b8'
  on-tertiary-fixed: '#1c1c13'
  on-tertiary-fixed-variant: '#48473c'
  background: '#fff8f6'
  on-background: '#1e1b1a'
  surface-variant: '#e9e1df'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 32px
  bento-gap: 20px
  stack-sm: 12px
  stack-md: 24px
---

## Brand & Style

The design system embodies the "Cozy Pet Haven" narrative—a fusion of high-end boutique aesthetics and cutting-edge AI assistance. It is specifically tailored for Gulshan ji, prioritizing warmth and accessibility over corporate sterility.

The style is **Tactile Minimalism**. It utilizes heavy roundedness and soft, pill-like shapes to evoke the "squishy" and friendly nature of pets, while maintaining professional rigor through a structured bento-grid layout. The visual language should feel like a premium physical space: inviting, organized, and high-end. 

**Key Visual Identifiers:**
- **Bento-Grid Architecture:** Content is organized into distinct, rounded modules that allow for a dense yet legible display of management data.
- **Subtle Ornamentation:** Low-opacity paw print patterns (using the primary color at 5% opacity) are used as background textures for cards and page headers.
- **Voice-First Indicators:** Soft pulse animations and glowing glows around input fields to indicate active AI listening.

## Colors

The palette is anchored in an earthy, sophisticated "Chocolate and Cream" scheme. 

- **Primary (#5D4037):** Used for typography, iconography, and high-emphasis buttons to ensure readability and professional "weight."
- **Secondary (#D7CCC8):** Used for borders, inactive states, and decorative strokes.
- **Tertiary/Surface (#FFFBEB):** The foundational background color. It provides a warm, paper-like warmth that is easier on the eyes than pure white.
- **Functional Accents:** Status colors are muted to match the cozy aesthetic; greens and reds should be slightly desaturated to avoid breaking the "soft" visual harmony.

## Typography

The design system exclusively uses **Plus Jakarta Sans** for its friendly, modern, and highly legible characteristics. 

- **Headlines:** Use Bold weights with slight negative letter-spacing to create a "contained" and modern look.
- **Body Text:** Standard weights are used for all management data to ensure Gulshan ji can read stock levels and customer names at a glance.
- **Labels:** Uppercase styling is reserved only for very small labels (like table headers or tags) to maintain a gentle tone of voice.

## Layout & Spacing

This design system follows a **Bento-Grid Fixed Layout** for desktop and a **Fluid Single Column** for mobile.

- **The Bento Logic:** Information is grouped into containers with fixed 24px corner radii. On a standard 1440px desktop, the layout should utilize a 12-column grid with a 20px gutter between "bento boxes."
- **Rhythm:** A base-8 spacing system is applied. Margins within containers are generous (32px) to prevent the UI from feeling cramped or "data-heavy."
- **Adaptive Reflow:** On tablet/mobile, bento boxes stack vertically. Primary action buttons (Voice Input) remain floating or pinned at the bottom center for easy thumb access.

## Elevation & Depth

To achieve the "tactile" feel, this design system moves away from flat design in favor of **Soft Neomorphism and Ambient Shadows**.

- **Bento Containers:** Use a very thin, 1px border (#D7CCC8) combined with a soft, diffused shadow (10% opacity of the primary color) with a large blur radius (20px). This makes boxes feel like they are resting on a plush surface.
- **Tactile Buttons:** Primary buttons should use a subtle inner glow or a bottom-heavy shadow (2px offset) to appear "pressable."
- **Interactive Layers:** Modals and overlays use a backdrop blur (8px) to maintain the "haven" feel without losing the context of the shop management screen behind it.

## Shapes

The shape language is the core of the "cute" and "cozy" vibe. 

- **Primary Radius:** 24px (defined as `rounded-xl` or Level 3) is applied to all main bento boxes, cards, and input fields.
- **Pill Shapes:** Smaller elements like Chips, Badges, and the "Voice Assistant" trigger are fully rounded (pill-shaped) to differentiate them from structural containers.
- **In-set Elements:** Profile pictures for pets and customers should be circular or "squircle" (super-ellipse) to maintain the organic theme.

## Components

### Buttons
- **Primary:** Dark Brown (#5D4037) background with Cream text. Heavy 24px rounding. On hover, the button should slightly scale up (1.02x) for a tactile response.
- **Voice-Assistant Button:** A floating action button (FAB) that is always present. Use a soft tan background with a Primary Brown microphone icon. When active, it should have a "breathing" outer glow.

### Input Fields
- Fields are "hollow" with a 2px Soft Tan (#D7CCC8) border. The background should be slightly lighter than the main surface to guide the eye.

### Cards (Bento Boxes)
- Each card should feature a heading in `title-md`. If the card contains a list (e.g., "Daily Appointments"), use 12px vertical spacing between list items.

### Lists & Tables
- Avoid harsh horizontal lines. Instead, use alternating row backgrounds in a very faint cream or use rounded container "strips" for each entry to maintain the bento-box aesthetic.

### Empty States
- When a bento box is empty, use a subtle "paw print" illustration in the center with a friendly message in `body-md`.

### Status Chips
- Rounded pills for "In-Stock," "Grooming," or "Vaccinated." Use desaturated tones to ensure they don't clash with the brown/cream palette.