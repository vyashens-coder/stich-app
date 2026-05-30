---
name: Elevated Organic Modernism
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#504441'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#827470'
  outline-variant: '#d4c3be'
  surface-tint: '#77574d'
  primary: '#442a22'
  on-primary: '#ffffff'
  primary-container: '#5d4037'
  on-primary-container: '#d4ada1'
  inverse-primary: '#e7bdb1'
  secondary: '#675c5c'
  on-secondary: '#ffffff'
  secondary-container: '#efdfdf'
  on-secondary-container: '#6d6262'
  tertiary: '#1c3433'
  on-tertiary: '#ffffff'
  tertiary-container: '#334b49'
  on-tertiary-container: '#a0bab7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#e7bdb1'
  on-primary-fixed: '#2c160e'
  on-primary-fixed-variant: '#5d4037'
  secondary-fixed: '#efdfdf'
  secondary-fixed-dim: '#d2c3c3'
  on-secondary-fixed: '#221a1a'
  on-secondary-fixed-variant: '#4e4445'
  tertiary-fixed: '#cde8e5'
  tertiary-fixed-dim: '#b1ccc9'
  on-tertiary-fixed: '#061f1e'
  on-tertiary-fixed-variant: '#334b49'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: -0.01em
  headline-sm:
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
    lineHeight: '1'
    letterSpacing: 0.05em
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

The design system embodies a sophisticated blend of organic warmth and professional precision. By moving away from traditional cream tones toward a "Cloud White" foundation, the aesthetic shifts from rustic to a contemporary, editorial-grade experience. It targets a discerning audience that values both efficiency and emotional resonance.

The style is **Modern Corporate** with a **Tactile** edge. It utilizes generous whitespace, high-quality typography, and subtle depth to create a UI that feels reliable yet approachable. The emotional response should be one of "calm clarity"—a workspace or service that feels curated, intentional, and high-end.

## Colors

The palette is anchored by **Dark Brown (#5D4037)**, providing a grounding, authoritative presence for primary actions and brand elements. **Dusty Rose (#D7C8C8)** serves as a soft, sophisticated secondary accent for supportive highlights and decorative UI elements.

The background shifts to **Cloud White (#FDFDFD)** to maximize brightness and perceived "airiness." To provide structure without the weight of heavy borders, **Surface Cool Grey (#F1F3F4)** is used for container backgrounds and section dividers. This combination maintains the warmth of the brand through the brown and rose tones while ensuring the interface feels crisp and modern.

## Typography

The design system exclusively utilizes **Plus Jakarta Sans** to leverage its friendly yet professional geometry. The typography strategy relies on significant scale contrast and tight letter-spacing for headlines to create an editorial feel.

- **Headlines:** Use Bold and Semi-Bold weights in Dark Brown to establish clear hierarchy.
- **Body Text:** Use Regular weight in a deep charcoal (Text Main) rather than pure black to maintain the "Cloud White" softness.
- **Labels:** Small caps or increased letter-spacing should be applied to labels to differentiate them from body content.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a 12-column structure for desktop and a 4-column structure for mobile. A 8px base unit drives all spatial decisions.

- **Desktop:** 64px outer margins with 24px gutters. Use wide "Cloud White" gutters to emphasize the minimalist aesthetic.
- **Mobile:** 16px outer margins. Elements should stack vertically, utilizing "Surface Cool Grey" cards to separate content blocks.
- **Vertical Rhythm:** Use generous `lg` (48px) and `xl` (80px) spacing between major sections to let the design breathe.

## Elevation & Depth

Depth is achieved through **Tonal Layering** and **Soft Ambient Shadows**. Instead of harsh borders, the design system uses subtle shifts in surface color.

1.  **Level 0 (Background):** Cloud White (#FDFDFD).
2.  **Level 1 (Surface):** Surface Cool Grey (#F1F3F4) used for cards and inset sections.
3.  **Level 2 (Floating):** White (#FFFFFF) surfaces with an ultra-diffused shadow: `0px 4px 20px rgba(93, 64, 55, 0.06)`. Note the shadow is slightly tinted with the Primary Dark Brown to maintain warmth.
4.  **Interaction:** On hover, cards should slightly lift with an increased shadow spread and a subtle scale transform (1.02x).

## Shapes

The shape language is consistently **Rounded**, reflecting the approachable nature of Plus Jakarta Sans. 

- **Standard Elements:** 0.5rem (8px) for buttons, inputs, and small chips.
- **Containers:** 1rem (16px) for cards, modals, and large surface areas.
- **Special Elements:** 1.5rem (24px) for featured hero sections or large call-to-action banners.
- **Icons:** Use a rounded corner style for iconography to match the UI's radius.

## Components

- **Buttons:** Primary buttons use Dark Brown with white text. Secondary buttons use Dusty Rose with Dark Brown text. All buttons feature 0.5rem rounding and medium-weight labels.
- **Input Fields:** Use a Cloud White fill with a 1px Surface Cool Grey border. On focus, the border transitions to Dark Brown.
- **Chips:** Small, Pill-shaped (rounded-xl) tags using Dusty Rose at 20% opacity with Dark Brown text for high legibility and a soft look.
- **Cards:** White background on the Cool Grey surface. Use Level 2 elevation (Soft Ambient Shadows) to denote interactivity. No borders.
- **Lists:** Clean, borderless list items separated by 1px horizontal lines in Surface Cool Grey.
- **Checkboxes/Radios:** Use Dark Brown for the "checked" state to ensure high contrast against the light background.