---
name: Precision Automation
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#4c4546'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1c19'
  on-tertiary-container: '#848480'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#e3e3de'
  tertiary-fixed-dim: '#c7c7c2'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#464744'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  surface-cream: '#FDFCF8'
  status-success: '#10B981'
  status-error: '#EF4444'
  status-warning: '#F59E0B'
  border-subtle: '#E2E8F0'
typography:
  headline-lg:
    fontFamily: Noto Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Noto Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Noto Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Noto Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Noto Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  sidebar-width: 260px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

This design system is engineered for **AutoGT Pro**, a high-performance automation dashboard. The brand personality is **Technical, Utilitarian, and Premium**. It balances the clinical precision of e-commerce automation with a "Pro" aesthetic that evokes reliability and expert-grade power. 

The target audience consists of power users and e-commerce professionals who require high information density without cognitive overload. The UI should evoke a sense of **calm control and systematic efficiency**.

The design style is **Corporate / Modern** with a focus on functional minimalism. It utilizes a structured grid, subtle depth, and a high-contrast palette to ensure that data remains the hero while brand accents provide a sophisticated, professional finish.

## Colors

The palette is anchored in high-contrast neutrals to ensure maximum legibility for data-heavy tasks. 

- **Primary & Neutral:** Black (`#000000`) is used for primary text and structural UI elements to provide a grounded, authoritative feel. Soft grays are used for secondary metadata.
- **Brand Accents:** Gold (`#D4AF37`) is used sparingly for high-level branding, active states, or premium features, ensuring it remains an accent rather than a distraction.
- **Surface Strategy:** The background uses a "Soft Cream" (`#FDFCF8`) to reduce eye strain compared to pure white, while primary cards and containers use pure White (`#FFFFFF`) to pop against the background.
- **Functional Colors:** A strict semantic system is applied to job statuses: Green for success, Red for failure, and Amber for active/warning states. These must maintain high saturation to be instantly recognizable at a glance.

## Typography

The system utilizes **Noto Sans** (with Thai support) as the primary typeface for its exceptional clarity and neutral character. 

- **Hierarchy:** Headlines use tighter letter spacing and heavier weights to establish clear section boundaries. Body text prioritizes a comfortable line height (1.5x) for reading logs and product descriptions.
- **Technical Data:** For Job IDs, JSON Debug views, and Live Logs, the system switches to **JetBrains Mono**. This monospaced font ensures that alphanumeric strings are easy to parse and align vertically.
- **Thai Support:** All Noto Sans implementations must ensure proper line-height adjustments to prevent clipping of Thai tone marks and vowels.

## Layout & Spacing

The dashboard uses a **fixed-fluid hybrid grid**. The sidebar is a fixed width, while the main content area utilizes a fluid 12-column grid that conforms to a maximum width of 1440px.

- **Master-Detail Pattern:** Views are often split into a 2-column layout (e.g., Queue Items on the left at 40% width, Settings/Logs on the right at 60%).
- **Rhythm:** An 8px base unit governs all padding and margins. 
- **Responsiveness:** 
  - **Desktop (1024px+):** Full sidebar and multi-column card layouts.
  - **Tablet (768px - 1023px):** Sidebar collapses to icons; cards stack into a single column.
  - **Mobile (<768px):** Navigation moves to a top bar with a hamburger menu; padding reduces to 16px.

## Elevation & Depth

This design system uses **Tonal Layering** combined with **Ambient Shadows** to define hierarchy. 

- **Base Layer:** The "Soft Cream" background acts as the lowest level (Level 0).
- **Cards & Panels:** Primary content containers are Level 1, using white backgrounds and a subtle 1px border (`#E2E8F0`). 
- **Interactive Depth:** On hover, cards lift slightly using a soft, diffused shadow (0px 4px 12px rgba(0,0,0,0.05)) to indicate clickability.
- **Modals & Overlays:** Use a higher elevation (Level 3) with a more pronounced shadow and a 20% opacity black backdrop blur to focus the user on critical logs or settings.

## Shapes

The shape language is disciplined and professional. 

- **Primary Radius:** A consistent 8px (`0.25rem` / Soft) radius is applied to cards, input fields, and primary buttons. This provides a modern feel without appearing overly "bubbly" or casual.
- **Pills:** Status indicators (Success/Error/Warning) and tags use a fully rounded (Pill) shape to distinguish them from interactive buttons.
- **Avatars:** User profiles and platform icons (TikTok/Shopee) use circular crops to provide visual variety against the predominantly rectangular grid.

## Components

- **Buttons:** Primary buttons use a Black background with White text. Secondary buttons use a White background with a Black border. "Running" states must include a localized spinner icon and 50% opacity.
- **Cards:** Product and Job cards must have a 1px border. The entire surface area of the card is a trigger for selection. Use a "Gold" left-border accent to indicate a "selected" or "active" card.
- **Input Fields:** Use a subtle cream background with an 8px radius. On focus, the border shifts to Black with a 1px thickness.
- **Status Pills:** Small, uppercase labels using **JetBrains Mono**. Success uses white text on `status-success` background; Errors use `status-error`.
- **Sidebar Navigation:** Use dark backgrounds or high-contrast white with gold active-state indicators. Icons should be line-art style for a clean look.
- **Data Tables/Lists:** Use zebra-striping with the Soft Cream color for every second row to improve scanability in high-density data views.