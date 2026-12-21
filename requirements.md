# LEDwell Frontend Requirements

## Product intent

Build a polished, quote-only LEDwell architectural lighting home experience that preserves the observed brand wording, category structure, hero imagery, and premium dark showroom direction while correcting the broken interaction states shown in the reference recording.

## Required interaction behavior

- The page uses normal browser scrolling; it must not hijack the wheel or snap whole sections.
- On scroll, the sticky header shrinks, hides while scrolling down, returns while scrolling up, and the page reveals headings, copy, cards, and imagery with calm fade-up motion.
- Respect `prefers-reduced-motion`; remove parallax, autoplay, and non-essential transitions when motion is reduced.
- PRODUCTS is a real button, not a hover-only affordance. Click, tap, Enter, and Space open/close its category dropdown. Escape and outside click close it.
- The menu button opens a full-height navigation drawer. Escape, the close button, and the scrim close it. Page scroll is locked while overlays are open.
- Product categories support keyboard focus and mobile tap. Category groups can expand/collapse without leaving the page.
- Search opens a focused overlay and closes with Escape, the close button, or the scrim.
- The quote cart opens from the header or from Add To Quote. Adding a product updates the count, changes the action to Added, and opens the drawer. There are no prices or payments.
- Building visualizer hotspots open a product tooltip; opening a second hotspot replaces the first; clicking outside closes the tooltip.
- Product cards respond to hover, tap, and keyboard. The image zoom is restrained and the quote action is available without hover-only dependency.
- Hero and feature sliders crossfade, autoplay at a calm interval, offer visible previous/next and dot controls, and support touch swipe.

## Content and visuals

- Hero messages: SPOT ON / Premium Architectural Lights; IBRO / Small in Size, Grand in Illumination!; SCAPELIGHT / Premium Lights For Your Landscape; ORCHID / Most Versatile COB Wall Washer.
- Brand copy begins: “At LEDwell, we strive to illuminate social, urban, work, and living spaces with perfect precision.”
- Category explorer includes COB Light, General Lights, Hanging Lights, Outdoor Lights, Profiles, Strip Lights, Surface Lights, Track Lights, and NXT Series.
- Featured spaces use LW-SL-622, LW-SL-618, LW-WL-456, LW-BL-410, and LW-WW-475.
- Keep the observed address, contact email, brochure links, and newsletter wording. Remove server-warning text, Lorem placeholders, zero pricing, and test SKU text.
- Use the provided/public LEDwell image set only for this review build; keep asset mapping in `public/assets/source-manifest.json`.

## Responsive and accessibility

- Support 360, 768, 1024, and 1440px layouts.
- Maintain a dark gallery-like palette with warm amber light, generous space, thin dividers, and square corners.
- Every actionable hover behavior must also work by keyboard and touch.
- Use semantic headings, labeled controls, visible focus styles, descriptive alt text, and `aria-expanded`/`aria-controls` for disclosure UI.
