---
name: Modern Pet Care OS
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#584237'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#8c7164'
  outline-variant: '#e0c0b1'
  surface-tint: '#9d4300'
  primary: '#9d4300'
  on-primary: '#ffffff'
  primary-container: '#f97316'
  on-primary-container: '#582200'
  inverse-primary: '#ffb690'
  secondary: '#006a63'
  on-secondary: '#ffffff'
  secondary-container: '#99efe5'
  on-secondary-container: '#006f67'
  tertiary: '#944a00'
  on-tertiary: '#ffffff'
  tertiary-container: '#e5812c'
  on-tertiary-container: '#522700'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbca'
  primary-fixed-dim: '#ffb690'
  on-primary-fixed: '#341100'
  on-primary-fixed-variant: '#783200'
  secondary-fixed: '#9cf2e8'
  secondary-fixed-dim: '#80d5cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#00504a'
  tertiary-fixed: '#ffdcc5'
  tertiary-fixed-dim: '#ffb783'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
  background-cream: '#FFFBEB'
  surface-white: '#FFFFFF'
  dark-surface: '#334155'
  status-success: '#10B981'
  status-warning: '#F59E0B'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  pet-name:
    fontFamily: Quicksand
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  container-max: 1440px
---

## Brand & Style

The design system embodies a "Premium Veterinary Boutique" aesthetic merged with high-performance SaaS efficiency. It targets pet shop owners and clinical managers who require professional-grade tools that don't feel cold or clinical. 

The style is **Modern / Tactile Minimalism**. It leverages the clean, functional density of tools like Linear while infusing the warmth of the pet care industry through cream-based backgrounds and terracotta accents. The emotional response is one of "Professional Compassion"—reliable enough to manage a business, yet friendly enough to reflect the care provided to animals. Design elements should feel breathable, high-end, and intentional, using subtle textures and glassmorphism to signify "AI-powered" intelligence.

## Colors

The palette balances clinical precision with organic warmth. 
- **Primary (Terracotta):** Used for primary actions, branding, and active pet status. It communicates energy and warmth.
- **Secondary (Deep Teal):** Used for medical data, inventory management, and grounding elements. It provides the "trustworthy" clinic feel.
- **Background & Surface:** The system uses a "Cream over Slate" hierarchy in light mode to reduce eye strain and provide a premium, paper-like quality. 
- **AI Accents:** Use the secondary teal or translucent variations for AI-driven insights (Jarvis suggestions).

## Typography

Typography is used to distinguish between business data and the "living" subjects of the shop. 
- **Headlines:** Plus Jakarta Sans provides a modern, geometric clarity for navigation and section headers.
- **Body & Data:** Inter is the workhorse for inventory lists, pricing, and Hinglish phrases (e.g., "Boliye kya bika"). 
- **Pet Identity:** Quicksand is used exclusively for Pet Names or breed descriptions to add a soft, friendly touch to animal profiles. 
- **Localization:** Ensure line heights are generous to accommodate Hindi characters without clipping.

## Layout & Spacing

The design system utilizes a **Fluid-Fixed Hybrid Grid**. The sidebar and navigation remain fixed, while content areas expand up to a 1440px container. 

- **Grid:** 12-column layout for desktop with 24px gutters.
- **Rhythm:** An 8px base grid drives all component spacing. 
- **Mobile:** Transition to a single-column stack with 16px side margins. 
- **Density:** High density for inventory tables (Linear-inspired), but low density (high whitespace) for AI insights and Pet Profiles to maintain the premium feel.

## Elevation & Depth

This design system uses **Tonal Layering** combined with **Ambient Shadows** to create a sophisticated hierarchy:

1.  **Level 0 (Base):** `#FFFBEB` Cream background.
2.  **Level 1 (Cards):** `#FFFFFF` White surfaces with a very soft, tinted shadow: `0 4px 20px rgba(249, 115, 22, 0.08)`. This "amber-glow" shadow connects the surface to the brand.
3.  **Level 2 (Jarvis/AI):** Glassmorphism. Semi-transparent white (`rgba(255, 255, 255, 0.7)`) with a 12px backdrop-blur. This is reserved for AI suggestions and floating action panels.
4.  **Overlays:** High-contrast slate or deep teal for modals to ensure focus.

## Shapes

The shape language is "Optimistically Rounded." 
- **Standard UI:** 0.5rem (8px) for buttons and inputs.
- **Containers:** 1rem (16px) for cards and main content areas to evoke a modern, app-like feel.
- **Interactive Elements:** Use `rounded-xl` (24px) for specific "Jarvis" AI interaction bubbles to distinguish human-input fields from AI-output fields.
- **Textures:** Subtle, low-opacity (2%) paw-print patterns may be used as background masks on secondary surfaces.

## Components

- **Buttons:** Primary buttons use the Terracotta color with white text, bold weight, and soft shadows. Secondary buttons use a Deep Teal outline.
- **AI Suggestion Cards:** Use the Glassmorphism style with a thin 1px border in `primary-color` at 20% opacity. Headers in these cards should use "Jarvis" branding.
- **Inputs:** Use white backgrounds with 1px slate-200 borders. On focus, the border transitions to Deep Teal with a soft amber outer glow.
- **Chips/Status:** Rounded pills. For example, "Healthy" (Teal/Green), "In Stock" (Amber), or "High Priority" (Red).
- **Lists:** Clean, horizontal rows with Inter 14px text. Use the "Pet Name" (Quicksand) style for the primary column if the list involves animals.
- **Language Integration:** Use conversational Hindi/English labels. Instead of "Transactions," use "Boliye kya bika" (Speak what's sold) for the AI voice input trigger. Use "Rahul ji, swagat hai" for personalized greetings.