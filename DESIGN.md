---
name: Heritage Hearth
colors:
  surface: '#fff8f5'
  surface-dim: '#e1d8d4'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf2ed'
  surface-container: '#f5ece7'
  surface-container-high: '#efe6e2'
  surface-container-highest: '#e9e1dc'
  on-surface: '#1e1b18'
  on-surface-variant: '#554336'
  inverse-surface: '#34302c'
  inverse-on-surface: '#f8efea'
  outline: '#887364'
  outline-variant: '#dbc2b0'
  surface-tint: '#8f4e00'
  primary: '#8f4e00'
  on-primary: '#ffffff'
  primary-container: '#ff9933'
  on-primary-container: '#693800'
  inverse-primary: '#ffb77a'
  secondary: '#b22b1d'
  on-secondary: '#ffffff'
  secondary-container: '#fe624e'
  on-secondary-container: '#650000'
  tertiary: '#60603e'
  on-tertiary: '#ffffff'
  tertiary-container: '#b5b48b'
  on-tertiary-container: '#464626'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc2'
  primary-fixed-dim: '#ffb77a'
  on-primary-fixed: '#2e1500'
  on-primary-fixed-variant: '#6d3a00'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#8f0f07'
  tertiary-fixed: '#e6e5b9'
  tertiary-fixed-dim: '#cac99f'
  on-tertiary-fixed: '#1d1d03'
  on-tertiary-fixed-variant: '#484828'
  background: '#fff8f5'
  on-background: '#1e1b18'
  surface-variant: '#e9e1dc'
typography:
  display-lg:
    fontFamily: Source Serif 4
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Source Serif 4
    fontSize: 28px
    fontWeight: '600'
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
  price-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 24px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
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
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-padding: 80px
---

## Brand & Style
The brand personality of the design system is a harmonious blend of traditional Maharashtrian hospitality and modern professional culinary standards. It aims to evoke the warmth of a home kitchen (*Sanjyot Kitchen*) while maintaining the reliability of a high-end food service. The target audience includes families, professionals seeking authentic regional cuisine, and event planners looking for a soulful catering experience.

The design style follows a **Modern-Heritage** approach. It utilizes clean, generous whitespace (the warm cream base) to allow vibrant food photography to stand out, while incorporating rich, tactile accents of saffron and maroon. The aesthetic is "Authentic & Grounded," avoiding overly digital or clinical looks in favor of soft shadows and elegant typography that feels curated and artisanal.

## Colors
The palette is rooted in the cultural visual language of Maharashtra.
- **Deep Saffron (#FF9933):** Used as the primary action color. It represents energy, fire (cooking), and auspiciousness. It is reserved for primary buttons, active states, and highlights.
- **Rich Maroon (#800000):** Used for secondary accents, high-level headings, and deep borders. It provides a grounded, sophisticated contrast to the saffron.
- **Warm Cream (#FFFDD0):** The foundational surface color. It replaces pure white to provide a softer, more "edible" and inviting backdrop that feels like a home environment.
- **Charcoal Neutral (#2D2926):** Used for body text and labels to ensure maximum readability against the cream background.

## Typography
The typography strategy pairings reflect the "Modern-Heritage" theme. 
- **Source Serif 4** is used for headlines and editorial moments. Its sturdy yet elegant serifs provide a sense of tradition and authority, perfect for dish names and brand storytelling.
- **Plus Jakarta Sans** provides a friendly, contemporary contrast for body copy and UI elements. Its high x-height ensures excellent legibility on mobile screens during the ordering process.
- **Pricing:** Menu prices are treated with a specific semantic style (`price-display`) using the secondary Maroon color to ensure they are distinct and easy to locate within a menu grid.

## Layout & Spacing
The design system uses a **Fixed Grid** model for desktop to maintain an editorial, cookbook-like feel, while transitioning to a fluid single-column layout on mobile.

- **Grid:** A 12-column grid on desktop with wide 24px gutters to allow for "breathable" food photography. 
- **Rhythm:** Spacing follows a 4px baseline. Use `stack-lg` (32px) to separate different food categories (e.g., Starters vs. Main Course) and `stack-sm` (8px) for internal card elements like dish names and descriptions.
- **Safe Areas:** On mobile, a 16px margin is enforced to prevent content from touching the edges of the screen, ensuring a premium feel.

## Elevation & Depth
Depth in the design system is achieved through **Tonal Layers** rather than heavy shadows.
- **Surface Level 0:** Warm Cream (#FFFDD0) used for the main page background.
- **Surface Level 1:** Pure White (#FFFFFF) used for cards and floating elements to create a subtle lift.
- **Shadows:** When necessary, use extremely soft, diffused "Ambient Shadows." These should have a slight Saffron or Maroon tint (e.g., `rgba(128, 0, 0, 0.05)`) to maintain the warmth of the palette rather than using neutral grays.
- **Borders:** Thin, 1px strokes in a lightened version of Maroon or Saffron can be used for secondary containers to provide structure without adding visual weight.

## Shapes
A **Rounded** shape language (0.5rem base) is applied across the system to evoke the softness and approachability of home cooking. 
- **Cards & Inputs:** 0.5rem (8px) corner radius.
- **Large Hero Images:** 1rem (16px) corner radius to create a soft, framed window effect for food photography.
- **Buttons:** Fully rounded (pill-shaped) options can be used for "Add to Cart" functions to make them feel more tactile and friendly.

## Components
- **Primary Buttons:** High-contrast Saffron (#FF9933) with white or Maroon text. These should have a subtle hover state that deepens the saffron saturation.
- **Food Cards:** White background, 8px rounded corners, with a full-bleed image at the top. The dish title should be in Maroon (Source Serif 4) and the price in bold Jakarta Sans at the bottom right.
- **Chips / Tags:** Use for dietary markers (e.g., "Veg", "Spicy", "Chef's Special"). Use a soft Saffron tint background with Maroon text.
- **Input Fields:** Creamy white background with a 1px Maroon border on focus. Labels should be in the `label-sm` style.
- **Quantity Pickers:** Circular buttons with "+" and "-" icons, using Saffron for the active elements to make the ordering process intuitive and inviting.
- **Featured Dish Section:** Use a large 16px rounded image container with an overlapping text box to create depth and focus on high-margin or signature items.