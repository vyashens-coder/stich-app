---
name: Paw AI Pet OS
colors:
  surface: '#fdf9e9'
  surface-dim: '#dedacb'
  surface-bright: '#fdf9e9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f4e4'
  surface-container: '#f2eede'
  surface-container-high: '#ece8d9'
  surface-container-highest: '#e6e3d3'
  on-surface: '#1c1c13'
  on-surface-variant: '#504441'
  inverse-surface: '#323126'
  inverse-on-surface: '#f5f1e1'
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
  tertiary: '#5f1700'
  on-tertiary: '#ffffff'
  tertiary-container: '#802b0d'
  on-tertiary-container: '#ff9c7e'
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
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#ffb59e'
  on-tertiary-fixed: '#3a0b00'
  on-tertiary-fixed-variant: '#7f2a0d'
  background: '#fdf9e9'
  on-background: '#1c1c13'
  surface-variant: '#e6e3d3'
typography:
  display-pet:
    fontFamily: Quicksand
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Quicksand
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  section-gap: 32px
  card-padding: 24px
  container-margin: 20px
---

## Brand & Style

The design system is centered on an "ultra-cute" and nurturing aesthetic tailored for Gulshan's Pet Shop. The brand personality is empathetic, playful, and highly responsive, evoking a sense of warmth and reliability for pet owners.

The design style is **Tactile-Soft Minimalist**. It utilizes deep, organic browns against a soft cream canvas to create a premium yet approachable atmosphere. Key traits include:
- **Playful Ornamentation:** Subtle paw print textures used as low-opacity patterns within containers.
- **Voice-First Interaction:** High visibility for "Paw AI" voice commands, featuring fluid pulse animations and prominent mic iconography.
- **Hyper-Roundedness:** Every element feels soft to the touch, removing any visual "sharpness" to reinforce the pet-friendly theme.

## Colors

The palette is anchored in a "Mocha & Cream" harmony.
- **Primary (#5D4037):** A rich Dark Brown used for critical actions, branding, and core typography to ensure grounding and warmth.
- **Neutral (#FFFBEB):** A warm Cream used as the global background to reduce eye strain and provide a "paper-like" tactile quality.
- **Secondary (#D7CCC8):** A soft taupe for secondary buttons and disabled states.
- **Accent (#FF8A65):** A muted coral used sparingly for highlights or "joy" moments, such as a pet's birthday or health alerts.

## Typography

This design system employs a dual-font strategy:
- **Plus Jakarta Sans:** Used for all functional data, interface labels, and instructional text. It provides a modern, clean, and highly readable foundation.
- **Quicksand:** Reserved for pet names and "cute" callouts. Its rounded terminals mirror the "Paw AI" physical shape language.

For pet names, use `display-pet` to create a focal point. All data-heavy screens should prioritize `Plus Jakarta Sans` for clarity.

## Layout & Spacing

The layout follows a **Fluid-Safe** model. It avoids rigid grids in favor of generous whitespace and "bubble" containers that float within the cream canvas.

- **Mobile:** Single column with 20px side margins. Elements are stacked with 16px vertical gaps.
- **Desktop/Tablet:** A centered container model with a maximum width of 1200px.
- **The "Paw Print" Rhythm:** Spacing should always be multiples of 8px. Use 32px gaps between major sections to maintain a sense of "air" and calm, preventing the UI from feeling cluttered.

## Elevation & Depth

Hierarchy is established through **Tonal Stacking** rather than heavy shadows:
- **Level 0 (Background):** The Cream (#FFFBEB) base layer.
- **Level 1 (Cards):** Pure white surfaces with a very soft, 5% opacity Dark Brown shadow (blur: 20px, y: 8px). These contain a subtle, repeated paw print SVG pattern at 3% opacity.
- **Level 2 (Active Modals/Voice Pulse):** Elements float higher with a more pronounced shadow. 

The voice interface uses a "Glow" effect—a soft, primary-colored outer blur that pulses to indicate "Paw AI" is listening to Gulshan's commands.

## Shapes

The shape language is **Organic and Bulbous**.
- **Corner Radii:** A minimum of 24px is applied to all standard buttons and widgets. Large cards use 32px or 40px to create a "squishy" feel.
- **Iconography:** Icons must have rounded caps and corners. Avoid sharp angles.
- **Input Fields:** Fully pill-shaped (capsule) containers.

## Components

### Buttons
Buttons are "chunky" and pill-shaped. The **Primary Button** is Dark Brown with White text. **Secondary Buttons** use the Soft Taupe background. On press, they should physically scale down slightly (0.98x) to mimic a tactile "click."

### Voice Mic Icon
The central interaction point for Gulshan. It is a large, circular button containing a mic icon. When active, it emits three concentric rings of varying opacity that pulse outward.

### Paw-Cards
Standard cards used for pet profiles or health stats. They feature a white background and a "hidden" paw print pattern in the bottom right corner. 

### Receipts
Receipts are designed with a playful "scalloped" top and bottom edge, mimicking a torn paper strip. They include a small row of paw prints as a divider line between items and the total price.

### Chips & Tags
Small, highly rounded (pill) tags used for pet traits (e.g., "Vaccinated," "Hungry"). Use the Secondary color with Primary text.

### Progress Bars
Thick, rounded tracks where the "filled" portion ends in a small paw icon, acting as the progress indicator.