---
name: Kinetic Care
colors:
  surface: '#fdf9ee'
  surface-dim: '#dddacf'
  surface-bright: '#fdf9ee'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3e8'
  surface-container: '#f1eee3'
  surface-container-high: '#ece8dd'
  surface-container-highest: '#e6e2d8'
  on-surface: '#1c1c15'
  on-surface-variant: '#584237'
  inverse-surface: '#31312a'
  inverse-on-surface: '#f4f1e6'
  outline: '#8c7164'
  outline-variant: '#e0c0b1'
  surface-tint: '#9d4300'
  primary: '#9d4300'
  on-primary: '#ffffff'
  primary-container: '#f97316'
  on-primary-container: '#582200'
  inverse-primary: '#ffb690'
  secondary: '#545f73'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f8'
  on-secondary-container: '#586377'
  tertiary: '#006591'
  on-tertiary: '#ffffff'
  tertiary-container: '#09a4e8'
  on-tertiary-container: '#003650'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbca'
  primary-fixed-dim: '#ffb690'
  on-primary-fixed: '#341100'
  on-primary-fixed-variant: '#783200'
  secondary-fixed: '#d8e3fb'
  secondary-fixed-dim: '#bcc7de'
  on-secondary-fixed: '#111c2d'
  on-secondary-fixed-variant: '#3c475a'
  tertiary-fixed: '#c9e6ff'
  tertiary-fixed-dim: '#89ceff'
  on-tertiary-fixed: '#001e2f'
  on-tertiary-fixed-variant: '#004c6e'
  background: '#fdf9ee'
  on-background: '#1c1c15'
  surface-variant: '#e6e2d8'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  container-max: 1280px
---

## Brand & Style

The design system is built on the concept of **Energetic Professionalism**. It balances the high-octane vitality required for the pet industry with the rigorous precision of a premium SaaS platform. The goal is to evoke an immediate emotional response of warmth and reliability, positioning the product as a tech-forward leader in pet management.

The aesthetic leans into a **Modern Editorial** style: 
- **High-Contrast Clarity:** Deep navy structural elements provide a grounded, authoritative framework for the vibrant primary energy.
- **Breathable Sophistication:** Generous whitespace and a warm neutral canvas prevent the high-energy palette from becoming overwhelming.
- **Tech-Forward Precision:** Sharp layouts and systematic spacing convey a sense of efficiency and data-driven care.

## Colors

This design system utilizes a high-contrast palette to differentiate between action and information architecture.

- **Primary (Vibrant Orange):** Reserved for primary actions, progress indicators, and brand-heavy moments. It represents vitality and heat.
- **Secondary (Deep Navy):** Used for typography, navigation bars, and structural borders. It provides the "professional" weight to the identity.
- **Neutral (Warm Cream):** Replaces harsh whites to create a more inviting, organic feel that aligns with domestic pet care environments.
- **Supportive Accents:** A tertiary blue is introduced specifically for utility-driven data (like health charts) to provide visual relief from the high-warmth primary palette.

## Typography

The typography system relies exclusively on **Plus Jakarta Sans** to maintain a cohesive, contemporary voice. The scale is intentionally aggressive in weight to stand up against the bold primary colors.

- **Headlines:** Use Bold and ExtraBold weights with tight letter-spacing to create an impactful, editorial feel. 
- **Body Text:** Set with generous line-heights (1.6) to ensure maximum legibility for complex pet health records and instructions.
- **Labels:** Utilize semi-bold weights and slight tracking for micro-copy and metadata to maintain a clean, organized hierarchy.

## Layout & Spacing

The layout philosophy follows a **Rigid Editorial Grid** that allows for high-density information without clutter.

- **Grid:** A 12-column fluid grid system on desktop, collapsing to a single column on mobile.
- **Rhythm:** An 8px linear scale governs all padding and margins. 
- **Whitespace:** Emphasize vertical rhythm. Use large 64px+ gaps between major sections to emphasize the "Premium" nature of the brand.
- **Alignment:** Content is generally center-aligned in containers for marketing views, while management dashboards should use left-aligned, high-density layouts with fixed sidebars.

## Elevation & Depth

To maintain a "tech-forward" feel, depth is achieved through **Tonal Layering** and **Soft Ambient Shadows** rather than heavy borders.

- **Surface Tiers:** Use the Warm Cream as the base. Elevated cards use pure white (#FFFFFF) to pop against the cream background.
- **Shadows:** Use extremely soft, navy-tinted shadows (e.g., `rgba(30, 41, 59, 0.08)`) with high blur radii (20px+) to create a sense of lightness and approachability.
- **Interactions:** On hover, elements should lift slightly (y-offset shift) rather than changing color, simulating a tactile, physical response.

## Shapes

The shape language is defined by **Moderate Geometry**. We avoid hyper-circular "playful" shapes to maintain professional credibility, but use enough rounding to feel friendly and safe.

- **Primary Radius:** 12px (0.75rem) for standard components like buttons and inputs.
- **Container Radius:** 16px to 24px (1rem to 1.5rem) for large cards and modals to create a "contained" and secure feeling.
- **Icons:** Should feature slightly rounded terminals to match the typography's soft spurs.

## Components

### Buttons
- **Primary:** Vibrant Orange background with White text. Bold weight. No border.
- **Secondary:** Deep Navy background with White text for high-importance utility actions.
- **Tertiary:** Transparent background with Navy text and a subtle 1px border.

### Cards
- Pure White background on the Warm Cream canvas. 
- 16px corner radius. 
- Subtle 1px Navy border at 5% opacity to define edges without adding visual weight.

### Input Fields
- Soft Cream background (slightly darker than the page background) to indicate "fillability."
- 12px radius.
- Focus state: 2px Vibrant Orange ring with 0% offset.

### Chips & Tags
- Used for pet categories (e.g., "Vaccinated," "Active").
- Low-saturation versions of the primary/secondary colors to prevent them from competing with Buttons.

### Special Components
- **Health Trackers:** Utilize the tertiary blue for progress bars to denote medical/scientific data.
- **Pet Profile Avatars:** Always circular with a 4px white border and the ambient navy shadow to make the pet the focal point of the UI.