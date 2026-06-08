---
name: NeutroLoop Energy
colors:
  surface: '#f9f9f7'
  surface-dim: '#dadad8'
  surface-bright: '#f9f9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f1'
  surface-container: '#eeeeec'
  surface-container-high: '#e8e8e6'
  surface-container-highest: '#e2e3e0'
  on-surface: '#1a1c1b'
  on-surface-variant: '#414845'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#717975'
  outline-variant: '#c1c8c4'
  surface-tint: '#41655a'
  primary: '#001812'
  on-primary: '#ffffff'
  primary-container: '#062e25'
  on-primary-container: '#71978b'
  inverse-primary: '#a8cfc1'
  secondary: '#006d37'
  on-secondary: '#ffffff'
  secondary-container: '#6bfe9c'
  on-secondary-container: '#00743a'
  tertiary: '#0b1700'
  on-tertiary: '#ffffff'
  tertiary-container: '#192e00'
  on-tertiary-container: '#6b9e28'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c3ebdd'
  primary-fixed-dim: '#a8cfc1'
  on-primary-fixed: '#002019'
  on-primary-fixed-variant: '#294d43'
  secondary-fixed: '#6bfe9c'
  secondary-fixed-dim: '#4ae183'
  on-secondary-fixed: '#00210c'
  on-secondary-fixed-variant: '#005228'
  tertiary-fixed: '#baf474'
  tertiary-fixed-dim: '#9fd75b'
  on-tertiary-fixed: '#102000'
  on-tertiary-fixed-variant: '#2f4f00'
  background: '#f9f9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e0'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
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
  container-margin: 24px
  gutter: 24px
---

## Brand & Style
The design system for NeutroLoop Energy embodies a premium, modern sustainability-tech visual identity. The brand personality is professional, innovative, and deeply rooted in ecological stewardship. It aims to evoke a sense of "clean progress"—where high-end technology meets environmental responsibility.

The design style is a sophisticated blend of **Corporate Modern** and **Glassmorphism**. It utilizes generous white space to create a sense of breathability, paired with high-fidelity glass surfaces to represent transparency and high-tech precision. The interface should feel expensive yet accessible, grounded by a very subtle background grid pattern (1px strokes at 2% opacity) that suggests engineering and structural integrity.

## Colors
The palette is anchored by **Deep Forest Green**, providing an authoritative and premium foundation. This is contrasted by **Bright Eco Green** for primary actions and a **Lime Green Gradient** for high-energy accents and progress indicators. 

**Light Mint** serves as the primary background color for section containers to prevent the UI from feeling sterile, while **Charcoal** is reserved for high-contrast typography. Use the gradient sparingly to highlight innovation—such as data visualizations, primary CTA hovers, or "active" status states.

## Typography
The system utilizes **Inter** exclusively to maintain a functional, systematic, and clean aesthetic. Headings are bold and confident, utilizing slight negative letter-spacing to appear tighter and more impactful at larger scales. 

Body text remains neutral and highly readable with a generous line height (1.6) to ensure clarity in data-dense reports. Labels use a slightly increased letter-spacing and semi-bold weight to distinguish themselves from body copy.

## Layout & Spacing
The design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile. A strict 8px spacing power-of-two scale ensures vertical rhythm.

Layouts should favor high-padding "breathable" containers. On desktop, section margins should be generous (80px+) to emphasize the premium nature of the brand. Information-heavy dashboards should use a fixed-width sidebar (280px) with a fluid content area, utilizing `md` (24px) gutters between data cards.

## Elevation & Depth
Depth is achieved through a combination of **Glassmorphism** and **Ambient Shadows**. 

1.  **Surface Layers:** Use a "Light Mint" background as the base.
2.  **Glass Cards:** Elevated containers use a white semi-transparent fill (80% opacity) with a `24px` backdrop blur and a thin `1px` white border (20% opacity) to simulate frosted glass.
3.  **Shadows:** Shadows are highly diffused and tinted with the primary Deep Forest Green (`rgba(6, 46, 37, 0.08)`) to avoid a "muddy" look. Use low-offset, high-blur shadows for floating elements like dropdowns or active cards.

## Shapes
The shape language is defined by modern, soft geometry. Standard UI elements (inputs, small cards) follow a `0.5rem` (8px) radius. However, signature brand elements follow specific rules:
- **Major Cards:** Use a consistent `24px` corner radius to create a soft, approachable technical feel.
- **Buttons & Badges:** Use a fully rounded "Pill" shape (100px) to contrast against the structured grid and suggest fluid energy.

## Components
- **Buttons:** Primary buttons use the Lime Green Gradient with white text. Secondary buttons use a Deep Forest Green outline with a subtle 10% opacity fill on hover.
- **Glass Cards:** Primary containers for metrics and content. Must feature the 24px corner radius, backdrop blur, and thin border stroke.
- **Form Inputs:** Clean, white backgrounds with a 1px "Soft Grey" border. Upon focus, the border transitions to "Bright Eco Green" with a soft outer glow.
- **Status Badges:** Small pill-shaped tags. Use "Bright Eco Green" for positive states, "Charcoal" for neutral/inactive, and a soft amber for warnings.
- **Progress Bars:** Use the Lime Green Gradient for the fill, set against a "Soft Grey" track. 
- **Subtle Grid:** A repeating CSS linear-gradient background should be applied to the main body to reinforce the "tech-sustainability" engineering theme.