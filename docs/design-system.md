# Atlas Design System

Atlas is the single source of truth for the Utopia Customs interface. It translates the brand qualities—elegant, editorial, precise, assured and premium—into reusable engineering constraints.

## Principles

1. **Semantic before visual.** Components request `primary`, `surface`, or `danger`; they do not embed pigment names.
2. **Purpose before decoration.** A variation must communicate hierarchy, interaction, status, or content type.
3. **Mobile first.** Base styles serve small screens. Enhancements use only Tailwind's default `sm`, `md`, `lg`, `xl`, and `2xl` breakpoints.
4. **Accessible by default.** Text contrast targets WCAG AA, focus is visible, controls have 44px minimum targets, and motion respects user preferences.
5. **Editorial restraint.** Obsidian space, ivory typography, champagne detail and intentional motion create luxury without visual noise.
6. **Open composition first.** Marketing pages prefer architectural grids, rules and image-led modules over repeated cards, pills and shadows.

## Source of truth

- Runtime token values and Tailwind mappings: `src/app/globals.css`
- Typed token contracts: `src/design-system/tokens.ts`
- Typography API: `src/design-system/typography.ts`
- Motion presets: `src/design-system/motion.ts`
- Visual reference: `/design-system` (marked `noindex`)

Raw colour values are allowed only in the token declaration block in `globals.css`. Components must use semantic Tailwind utilities such as `bg-surface`, `text-foreground`, `border-border`, and `text-danger`.

## Colour tokens

| Token                  | Responsibility            | Typical use                                |
| ---------------------- | ------------------------- | ------------------------------------------ |
| `background`           | Obsidian site canvas      | Page backgrounds and immersive sections    |
| `surface`              | Charcoal canvas           | Menus and functional grouping              |
| `surface-subtle`       | Tonal dark separation     | Quiet grouped content                      |
| `foreground`           | Soft ivory                | Headings and body text                     |
| `primary`              | Champagne emphasis        | Main CTA, active focus, selective detail   |
| `primary-foreground`   | Obsidian on champagne     | Primary-button label/icon                  |
| `secondary`            | Ivory action surface      | Light editorial sections and secondary CTA |
| `secondary-foreground` | Dark content on ivory     | Content displayed on ivory                 |
| `accent`               | Antique-gold highlight    | Selection and rare emphasis                |
| `accent-foreground`    | Content on accent         | Text displayed on accent surfaces          |
| `muted`                | De-emphasised information | Helper copy and metadata                   |
| `muted-foreground`     | Content on muted          | Inverse muted surfaces                     |
| `border`               | Structural separation     | Dividers, controls, card boundaries        |
| `success`              | Confirmed positive state  | Form success and completion                |
| `warning`              | Caution state             | Notices requiring attention                |
| `danger`               | Error/destructive state   | Validation and destructive warnings        |
| `inverse`              | Premium dark surface      | Dark cards, footer, focused campaigns      |
| `inverse-foreground`   | Content on inverse        | Dark-surface copy                          |
| `focus`                | Keyboard focus indicator  | Focus ring and control border              |

Status colours are never used alone: state is also communicated through text, iconography, or native semantics.

## Typography

Cormorant Garamond is used for display and heading styles because its high-contrast forms create an elegant editorial voice. Manrope is used for body and interface copy because it remains precise and highly legible at small sizes. Both are loaded through `next/font`, self-hosted by the build, exposed through CSS variables, and rendered with `font-display: swap` behavior.

| Style         | Family             | Size           | Weight | Line height | Letter spacing | Use                              |
| ------------- | ------------------ | -------------- | ------ | ----------- | -------------- | -------------------------------- |
| Display XL    | Cormorant Garamond | Fluid 68–160px | 500    | 0.78        | -0.055em       | Cinematic campaign statement     |
| Display Large | Cormorant Garamond | Fluid 61–128px | 500    | 0.84        | -0.05em        | Page hero statement              |
| H1            | Cormorant Garamond | Fluid 52–96px  | 500    | 0.9         | -0.045em       | Page title                       |
| H2            | Cormorant Garamond | Fluid 44–76px  | 500    | 0.94        | -0.04em        | Major section title              |
| H3            | Cormorant Garamond | Fluid 32–52px  | 500    | 1.0         | -0.03em        | Subsection title                 |
| H4            | Cormorant Garamond | Fluid 24–32px  | 500    | 1.08        | -0.02em        | Content group title              |
| Body Large    | Manrope            | Fluid 16–19px  | 400    | 1.75        | -0.012em       | Lead copy                        |
| Body          | Manrope            | 15.6px         | 400    | 1.75        | -0.008em       | Standard prose                   |
| Small         | Manrope            | 13.1px         | 500    | 1.55        | 0.015em        | Helper and supporting copy       |
| Caption       | Manrope            | 10.9px         | 600    | 1.4         | 0.2em          | Eyebrows and metadata; uppercase |
| Button        | Manrope            | 11.5px         | 650    | 1.0         | 0.14em         | Action labels; uppercase         |

Typography classes use the `type-*` prefix. Heading classes style appearance only; semantic heading elements still follow document hierarchy.

## Spacing

Atlas uses a strict 4px base unit. Tailwind numeric spacing utilities map to this base. The supported scale deliberately excludes irregular values.

| Token | Value | Typical use              |
| ----- | ----- | ------------------------ |
| `0`   | 0px   | Reset                    |
| `1`   | 4px   | Optical micro-adjustment |
| `2`   | 8px   | Tight icon/text gap      |
| `3`   | 12px  | Compact control gap      |
| `4`   | 16px  | Standard internal gap    |
| `5`   | 20px  | Button horizontal rhythm |
| `6`   | 24px  | Standard card padding    |
| `8`   | 32px  | Generous card padding    |
| `10`  | 40px  | Group separation         |
| `12`  | 48px  | Small section separation |
| `16`  | 64px  | Mobile section rhythm    |
| `20`  | 80px  | Standard section rhythm  |
| `24`  | 96px  | Large section rhythm     |

Do not use Tailwind arbitrary spacing values in production components. Exception: values required by a media ratio or mathematically derived data visualisation.

## Responsive breakpoints

Only Tailwind defaults are permitted:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Base styles are the mobile implementation. Avoid breakpoint-specific exceptions when normal grid wrapping or fluid typography can solve the problem.

## Border radius

| Token  | Value         | Use                                               |
| ------ | ------------- | ------------------------------------------------- |
| `sm`   | 2px           | Buttons and precise controls                      |
| `md`   | 4px           | Menus and functional surfaces                     |
| `lg`   | 8px           | Rare grouped content                              |
| `xl`   | 12px          | Exceptional large media                           |
| `pill` | Fully rounded | Circular geometry only; not general-purpose cards |

Radius is deliberately minimal. Marketing compositions should prefer square media, hairline rules and open grids.

## Elevation

| Token    | Responsibility          | Use                                     |
| -------- | ----------------------- | --------------------------------------- |
| `low`    | Hairline separation     | Controls and subtle boundaries          |
| `medium` | Floating utility layer  | Menus and temporary overlays            |
| `high`   | Focused overlay         | Rare modal or cinematic media treatment |
| `focus`  | Input modality feedback | Keyboard focus and active form controls |

Elevation uses neutral black transparency rather than coloured glows. Marketing sections should prefer contrast and rules over shadows. Hover movement is limited to 4px and removed with reduced-motion preferences.

## Buttons

Implementation: `src/components/ui/button.tsx`

Variants:

- **Primary:** the single dominant CTA in a context.
- **Secondary:** an ivory supporting action for strong dark/light contrast.
- **Outline:** neutral action with visible boundary.
- **Ghost:** low-emphasis action, typically inside navigation or tool areas.
- **Text:** inline action without a container.

Sizes:

- **Small:** 40px height for compact groups.
- **Medium:** 48px default and mobile-safe target.
- **Large:** 56px for prominent conversion points.

Buttons support start/end icons, loading state with `aria-busy`, disabled state, full width, keyboard focus, and reduced motion. Loading disables duplicate submission while preserving the action label.

## Cards

Implementation: `src/components/ui/card.tsx`

- **Standard:** neutral content grouping.
- **Interactive:** hover/focus-ready linked or actionable content.
- **Dark:** premium inverse section.
- **Feature:** elevated priority content.
- **Service:** quieter categorisation surface.
- **Portfolio:** high-contrast media/content treatment.

`CardHeader`, `CardContent`, and `CardFooter` establish predictable content rhythm for functional interfaces. Marketing pages should not default to repeated card grids when an open editorial composition can communicate the same hierarchy.

## Forms

Implementation:

- `src/components/forms/field.tsx`
- `src/components/forms/controls.tsx`

Controls include input, textarea, native select, checkbox and radio. Native semantics are preferred because they provide reliable keyboard, assistive-technology and mobile behavior with minimal JavaScript.

Rules:

1. Every control has a persistent visible label.
2. Helper and validation copy is connected with `aria-describedby`.
3. Invalid controls use `aria-invalid="true"` plus a written error.
4. Successful controls use `data-state="success"` plus confirmation copy when useful.
5. Disabled states remain legible and cannot imply interactivity.
6. Focus uses the shared `focus` and `shadow-focus` tokens.
7. Placeholder copy never replaces a label.

## Motion

Implementation:

- Tokens and variants: `src/design-system/motion.ts`
- React primitives: `src/components/motion/reveal.tsx`

| Preset     | Duration | Use                                      |
| ---------- | -------- | ---------------------------------------- |
| Quick      | 180ms    | Button/control feedback                  |
| Standard   | 420ms    | Small interface and hover transitions    |
| Deliberate | 900ms    | Section reveal and larger composition    |
| Cinematic  | 1250ms   | Masked typography and hero media reveals |

All presets use premium deceleration curves. Standard section entrances may combine opacity with up to 28px movement; campaign typography uses clipped mask reveals. `ParallaxMedia` allows a restrained 8% scroll range, and the hero uses a slow ambient image drift. Motion must reinforce hierarchy and atmosphere—not decorate empty space.

`Reveal`, `StaggerGroup`, `MaskReveal`, and `ParallaxMedia` use `useReducedMotion`. Global CSS also reduces CSS animation and transition durations under `prefers-reduced-motion: reduce`. Content remains visible and complete when JavaScript is unavailable.

## Component contribution checklist

Before adding or changing a component:

- Use semantic colour utilities only.
- Use the documented typography, spacing, radius, shadow, and motion tokens.
- Start with mobile layout and use only default breakpoints.
- Preserve native semantics and keyboard operation.
- Include visible focus, disabled and validation states where applicable.
- Avoid client components unless interaction requires them.
- Verify the component in `/design-system` before using it on a marketing page.
