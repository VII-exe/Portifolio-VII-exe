---
name: VII Portfolio
description: A scroll-driven descent through near-black ink, grainy wine mist and extruded VII slabs, for a front-end and UI/UX craftsperson.
colors:
  ink: "#030206"
  ink-2: "#0a0710"
  wine: "#aa0235"
  wine-hi: "#ff5c86"
  bordo: "#69021e"
  navy: "#021233"
  magenta: "#710755"
  bone: "#efe8e4"
  bone-dim: "#b4a9ae"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 8.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque Variable, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 2.9vw, 2.9rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-lg: "40px"
  section-sm: "112px"
  section-lg: "160px"
components:
  button-solid:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-solid-hover:
    backgroundColor: "{colors.bordo}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  tag:
    textColor: "{colors.bone-dim}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
---

# Design System: VII Portfolio

## Overview

**Creative North Star: "The Descent"**

The page is a descent, not a stack of sections. The visitor starts at the surface in near-black ink lit by grainy wine, magenta and navy mist, then is pulled forward through a pinned 3D tunnel of five projects, and surfaces at a contact line. Depth is the organizing idea: parallax, z-travel, extruded slabs and receding wine rings carry hierarchy where a conventional site would use cards and boxes.

The material is film-like and dark. Ink is the ground, bone is the only light, and wine is the single live accent. Color arrives as fog (radial mist gradients under a static grain), never as flat fills behind content. Type is large, tight and confident; the monospace voice stays small and quiet and labels metadata only. The system refuses the card-grid developer portfolio.

**Key Characteristics:**
- Near-black ink ground with wine, magenta and navy mist and a static film-grain overlay.
- Bone type on ink; wine reserved for action, focus, progress and the live accent.
- Square-cornered, hairline-ruled, no cards; structure comes from 1px bone rules and depth.
- VII signature as the flat Logo mark (header, footer) and a ghost "VII" in Contact. The extruded 3D glyph was removed from the hero.
- Motion is scroll-linked and exponential-out; only transform and opacity animate.

## Colors

A near-black ground with one hot accent family: wine for action, a lighter wine-hi for small text on dark, and deep bordo, magenta and navy used only as fog and depth.

### Primary
- **Wine** (#aa0235): the one live accent. Solid button fill, focus outline, text selection, active progress bar, hover color on links and skill names, the availability dot, the receding tunnel rings (at 70% alpha), and the second skills band.
- **Wine Hi** (#ff5c86): the legible-on-ink wine for small text (project category, "em breve" state). Never a fill.

### Secondary
- **Bordo** (#69021e): hover state of the solid button, scrollbar thumb, the "/" separators in skills bands, and the ghost VII in Contact (25% alpha).

### Tertiary
- **Magenta** (#710755): mist only, the lower-left bloom.
- **Navy** (#021233): mist only, the bottom floor of every mist field, and the middle I slab of the glyph.

### Neutral
- **Ink** (#030206): page ground, header fade, mobile menu.
- **Ink 2** (#0a0710): reserved raised ink.
- **Bone** (#efe8e4): all primary text, hairline rules at 15% alpha, ghost outlines at 25 to 55% alpha.
- **Bone Dim** (#b4a9ae): secondary text, nav links, metadata, tag text.

### Named Rules
**The Fog Rule.** Wine, magenta and navy appear as blurred radial mist at 50 to 90% alpha under grain, never as flat blocks behind text. Flat wine is for the button, the dot and the rule only.

**The Bone Is Light Rule.** Text is bone or bone-dim. Wine text is allowed only as wine-hi at small mono sizes, or wine on 2xl+ display type in the skills band.

## Typography

**Display Font:** Bricolage Grotesque Variable (with system-ui, sans-serif)
**Body Font:** Geist Variable (with system-ui, sans-serif)
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, monospace)

**Character:** Bricolage brings an expressive, slightly quirky grotesque with tight negative tracking for headlines; Geist keeps reading text neutral; Geist Mono is the small instrument voice for counters, categories and tags.

### Hierarchy
- **Display** (600, clamp(2.4rem, 8.4vw, 6rem), 0.95): hero headline and the Contact headline (up to 6rem), set at max 14 to 16ch, balanced wrap, -0.035em tracking.
- **Headline** (600, clamp(2rem, 4.4vw, 3.6rem), 1.02): section titles such as Skills. Skills band words go larger (clamp(3.4rem, 10vw, 8rem)) as decorative display.
- **Title** (600, clamp(1.8rem, 2.9vw, 2.9rem), 1): project names in the tunnel; social rows use 500 at 1.5 to 1.875rem.
- **Body** (400, 1rem to 1.125rem, 1.6): paragraphs in bone-dim, capped at 40 to 52ch.
- **Label** (400, 0.75rem, 0.08em, uppercase): counters ("01 / 05"), project category, tags, social handles, hero signature line.

### Named Rules
**The Two Voices Rule.** Display is large and tight; mono is small and spaced. Nothing sits between them in size or personality. Never set body copy in Display or Mono.

**The Outline Numeral Rule.** Oversized project indices and the alternate skills band use a 1px bone stroke at roughly 55% alpha with transparent fill, so they read as ghosts behind solid type.

## Layout

A single wide column, max 1600px (tunnel panels 1500px), with 20px side gutters on mobile and 40px from md up. Section rhythm is generous: 112px vertical padding on mobile, 160px from md in Skills; Contact opens with 128 to 192px of top space. Heroes anchor type bottom-left; the right side is left to the global backdrop light.

Projects use a 12-column grid inside the tunnel: art spans 7 columns, copy spans 4, alternating sides per project. On mobile the pinned tunnel is replaced by an editorial stack (ProjectsStack). The tunnel is pinned for 0.95 viewport heights per project with a 0.6s scrub. Lists (Skills groups, social links) are built from 1px bone rules at 15% alpha, not boxes. Navigation hides its links below md and swaps to a full-screen ink menu with mist.

## Elevation & Depth

Depth is spatial rather than shadowed. Layers are separated by perspective (1200px, origin 50% 46%), z-translation, opacity falloff, and extruded slabs, plus a static grain and mist stack. The one conventional shadow is under project art: a long, soft black drop (`0 50px 100px -40px rgb(0 0 0 / 0.95)`) that seats a panel into the dark. Surfaces are flat at rest everywhere else.

### Shadow Vocabulary
- **Panel seat** (`box-shadow: 0 50px 100px -40px rgb(0 0 0 / 0.95)`): project art only.
- **Grain** (SVG fractal noise tile, 18% opacity, `mix-blend-mode: overlay`): over hero, skills and contact sections.
- **Header fade** (ink to transparent, 112px): keeps nav legible over content.

### Named Rules
**The Depth Not Boxes Rule.** Separate content with distance, fog and hairlines. Never wrap content in a bordered, shadowed card.

## Shapes

Hard geometry. Buttons, tags, art panels and rules are square (0 radius). The only round forms are the 8px availability dot and the thin scrollbar thumb. Rules are 1px; ring frames in the tunnel are 1px wine squares scaled in z. The VII glyph supplies the one distinctive silhouette: stacked slabs with a clipped V and two vertical I bars, each carrying a gradient face and a darker side.

## Components

### Buttons
- **Shape:** square, no radius; 14px by 24px padding; 0.95rem at weight 500; trailing 18px arrow-up-right icon.
- **Solid:** wine fill, bone text. Hover shifts fill to bordo.
- **Line:** 1px bone at 25% alpha, bone text; hover raises border to 70%.
- **Behavior:** magnetic on mouse only (follows pointer at 0.18 by 0.28), arrow nudges up-right 2px on hover, press scales to 0.97, 300ms on `cubic-bezier(0.16, 1, 0.3, 1)`.

### Tags
- **Style:** square, 1px bone border at 15% alpha, bone-dim mono text, 10px by 4px padding.

### Navigation
- **Style:** fixed header over an ink fade; logo left, links in 0.875rem bone-dim. Hover and current state turn text to bone and draw a 1px wine underline from the left (500ms expo).
- **Extras:** pulsing wine availability dot with mono text on lg; social icons on md and up; mobile gets a full-screen ink menu with mist.

### Link rows (Contact)
- **Style:** full-width rows between 1px bone-15% rules; Display-family label at 1.5 to 1.875rem; mono handle right-aligned; icon turns wine on hover and the row indents 16px (500ms expo).

### Tunnel progress
- **Style:** a row of 1px lines, 24px bone-30% inactive, 48px wine active; counter "01 / 05" in mono top right.

### Backdrop (global background)
Fixed WebGL2 layer at z-index 0 behind `.app-layer` (`Backdrop.tsx`, parameters in `lib/config.ts`). One fragment shader: ink base, bordo/wine/magenta/navy regions, a diffuse light that follows scroll, contour lines of the same noise field, and fine grain modulated at low frequency. A luminance cap (0.055) is applied last, so the worst-case background stays dark enough for 7:1 text. Cursor influence (mouse only) displaces the field locally and decays when the pointer stops. Reduced motion renders one static frame; without WebGL2 a dark CSS gradient remains.

### Motion
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo) for every transition and reveal; page scroll via Lenis (lerp 0.1), hash scroll 1.4s quartic out.
- **Entrance:** headline split-reveal at 0.35s delay, then supporting lines staggered 0.95, 1.1, 1.25, 1.4s, each 18px rise and fade over 0.9s.
- **Rule:** animate only transform and opacity; `prefers-reduced-motion` collapses all CSS animation and transition durations.

## Do's and Don'ts

### Do:
- **Do** use ink (#030206) as ground and bone (#efe8e4) for text; keep wine (#aa0235) for action, focus and progress.
- **Do** let the global Backdrop carry color; sections stay transparent.
- **Do** keep corners square and structure to 1px bone rules at 15% alpha.
- **Do** use `cubic-bezier(0.16, 1, 0.3, 1)` for all motion and animate only transform and opacity.
- **Do** use wine-hi (#ff5c86) when wine text must be small on ink.
- **Do** keep the 2px wine focus outline with 4px offset.

### Don't:
- **Don't** put project or skill content in bordered cards or card grids.
- **Don't** fill large areas with flat wine, magenta or navy.
- **Don't** introduce a fourth typeface or set body in Display or Mono.
- **Don't** add rounded corners to buttons, tags or art.
- **Don't** add drop shadows other than the long panel seat.
