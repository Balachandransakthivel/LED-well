# LEDwell Frontend Architecture

## Design direction

### Considered styles

- **Nocturne Gallery** (0.78): an editorial architectural-lighting showroom with black planes, exact photography, amber light, and deliberate asymmetry.
- **Soft Industrial** (0.13): a warmer material-led catalogue with stone neutrals and more visible product metadata.
- **Technical Atelier** (0.09): a precise lighting laboratory with cool grey panels, diagrammatic labels, and denser controls.

### Chosen movement: Nocturne Gallery

LEDwell is treated as a night-time gallery for architectural light: the page is mostly charcoal and near-black, with warm light sources doing the emotional work. Content arrives as if the visitor is walking through a sequence of lit spaces, not paging through a template.

### Core principles

1. **Light is the content.** Keep images large, let dark negative space frame them, and use amber only as a signal or glow.
2. **Quiet confidence.** Thin rules, restrained typography, and no heavy shadows or decorative clutter.
3. **Progressive disclosure.** Menus, quote actions, search, accordions, and product hotspots open only when requested and always have a clear close path.
4. **Motion follows the eye.** Fade, parallax, and crossfade are slow and purposeful; reduced motion removes anything non-essential.

### Color philosophy

`#0b0b0c` and `#161618` create a gallery black that allows the supplied LEDwell photography to carry contrast. `#f5f3ef` is a warm paper white rather than a cold digital white. `#e8a64c` is used as the ownable signature light color for focus, active states, and small illuminations—not as a surface fill everywhere.

### Layout paradigm

Use a sequence of wide cinematic bands with offset content columns: hero copy sits in a left rail over imagery, category cards form a modular field, and the featured-products sequence alternates image and text. The visualizer behaves like an architectural elevation with pinned hotspots.

### Signature elements

- Amber micro-line and glow around active navigation and controls.
- Small uppercase eyebrow labels with generous tracking.
- Large image windows with a subtle dark veil and editorial captions anchored to a baseline.

### Interaction philosophy

Hover is an enhancement, never the only route. Product and category actions are buttons or links that work with tap, keyboard, and pointer. Open states use an opaque scrim, clear close control, Escape support, focus return, and body scroll lock. Quote actions are explicit enquiry actions and never imply purchase or price.

### Animation

- Hero crossfade: 800ms, autoplay every 5s, pause automatically for reduced motion.
- Scroll reveal: `opacity + translateY(24px)` over 600ms with 80ms staggered delays.
- Header: 96px to 68px over 300ms after the first scroll; hide on downward scroll and restore on upward scroll.
- Images: scroll parallax capped at 0.05–0.15 translate range; no motion under reduced motion.
- Menus: dropdown fade/drop 250ms; full drawer 450ms; quote/search overlay 350ms.

### Typography system

Use Raleway for display and body copy, with system sans-serif fallback. Headings are light-weight and generously tracked; control text is uppercase at 12–13px with `0.14em` letter spacing. Product identifiers use semibold uppercase with a slightly tighter rhythm.

### Brand essence

Precision architectural light for designers, specifiers, and people shaping premium spaces. Personality: **precise, atmospheric, assured**.

### Brand voice

Headlines are short, confident, and spatial. CTAs are direct and useful. Example lines: “Experience the brighter side of life.” and “Select a light for your next space.”

### Wordmark and signature color

Use the supplied white LEDwell logo file in the header and footer. The signature brand color is **Warm Amber `#e8a64c`**, used like a lit filament: sparingly, clearly, and with a soft glow.

## Frontend structure

- `client/src/pages/Home.tsx`: page data, interaction state, semantic sections, overlays, and focus/scroll behavior.
- `client/src/index.css`: design tokens, responsive layout, overlay transitions, scroll reveal, reduced-motion overrides, and responsive breakpoints.
- `public/assets/`: locally committed copies of the supplied/public LEDwell image set.
- `public/manus-routes.json`: route manifest for the home route.
