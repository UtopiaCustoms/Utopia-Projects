# Atlas Design System

Atlas is the single source of truth for the Utopia Customs interface. It translates the brand qualities—professional, modern, creative, reliable, premium, approachable and confident—into reusable engineering constraints.

## Principles

1. **Semantic before visual.** Components request `primary`, `surface`, or `danger`; they never request a pigment such as orange or teal.
2. **Purpose before decoration.** A variation must communicate hierarchy, interaction, status, or content type.
3. **Mobile first.** Base styles serve small screens. Enhancements use only Tailwind's default `sm`, `md`, `lg`, `xl`, and `2xl` breakpoints.
4. **Accessible by default.** Text contrast targets WCAG AA, focus is visible, controls have 44px minimum targets, and motion respects user preferences.
5. **Restrained expression.** Strong typography, whitespace and selective accents create premium character without visual noise.

## Source of truth

- Runtime token values and Tailwind mappings: `src/app/globals.css`
- Typed token contracts: `src/design-system/tokens.ts`
- Typography API: `src/design-system/typography.ts`
- Motion presets: `src/design-system/motion.ts`
- Visual reference: `/design-system` (marked `noindex`)

Raw colour values are allowed only in the token declaration block in `globals.css`. Components must use semantic Tailwind utilities such as `bg-surface`, `text-foreground`, `border-border`, and `text-danger`.

## Colour tokens

| Token                  | Responsibility              | Typical use                                |
| ---------------------- | --------------------------- | ------------------------------------------ |
| `background`           | Warm site canvas            | Page backgrounds                           |
| `surface`              | Elevated neutral canvas     | Cards, forms, menus                        |
| `surface-subtle`       | Quiet content grouping      | Service cards, disabled controls           |
| `foreground`           | Primary ink                 | Headings and body text                     |
| `primary`              | Highest-priority action     | Main CTA, active focus, selective emphasis |
| `primary-foreground`   | Content on primary          | Primary-button label/icon                  |
| `secondary`            | Trust and supporting action | Secondary CTA and brand support            |
| `secondary-foreground` | Content on secondary        | Secondary-button label/icon                |
| `accent`               | Warm highlight              | Eyebrows, selection, small emphasis        |
| `accent-foreground`    | Content on accent           | Text displayed on accent surfaces          |
| `muted`                | De-emphasised information   | Helper copy and metadata                   |
| `muted-foreground`     | Content on muted            | Inverse muted surfaces                     |
| `border`               | Structural separation       | Dividers, controls, card boundaries        |
| `success`              | Confirmed positive state    | Form success and completion                |
| `warning`              | Caution state               | Notices requiring attention                |
| `danger`               | Error/destructive state     | Validation and destructive warnings        |
| `inverse`              | Premium dark surface        | Dark cards, footer, focused campaigns      |
| `inverse-foreground`   | Content on inverse          | Dark-surface copy                          |
| `focus`                | Keyboard focus indicator    | Focus ring and control border              |

Status colours are never used alone: state is also communicated through text, iconography, or native semantics.

## Typography

Space Grotesk is used for display and heading styles because its geometric construction feels contemporary and confident. Inter is used for body and interface copy because it remains highly legible at small sizes. Both are loaded through `next/font`, self-hosted by the build, exposed through CSS variables, and rendered with `font-display: swap` behavior.

| Style         | Family        | Size           | Weight | Line height | Letter spacing | Use                              |
| ------------- | ------------- | -------------- | ------ | ----------- | -------------- | -------------------------------- |
| Display XL    | Space Grotesk | Fluid 56–120px | 650    | 0.92        | -0.055em       | Rare campaign-level statement    |
| Display Large | Space Grotesk | Fluid 48–96px  | 650    | 0.95        | -0.05em        | Page hero statement              |
| H1            | Space Grotesk | Fluid 40–72px  | 650    | 1.0         | -0.045em       | Page title                       |
| H2            | Space Grotesk | Fluid 32–56px  | 650    | 1.04        | -0.04em        | Major section title              |
| H3            | Space Grotesk | Fluid 24–36px  | 600    | 1.12        | -0.025em       | Subsection title                 |
| H4            | Space Grotesk | Fluid 20–24px  | 600    | 1.2         | -0.015em       | Card/group title                 |
| Body Large    | Inter         | 18px           | 400    | 1.7         | -0.01em        | Lead copy                        |
| Body          | Inter         | 16px           | 400    | 1.65        | -0.005em       | Standard prose                   |
| Small         | Inter         | 14px           | 400    | 1.5         | 0              | Helper and supporting copy       |
| Caption       | Inter         | 12px           | 600    | 1.4         | 0.08em         | Eyebrows and metadata; uppercase |
| Button        | Inter         | 15px           | 650    | 1.0         | -0.005em       | Action labels                    |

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

| Token  | Value         | Use                                           |
| ------ | ------------- | --------------------------------------------- |
| `sm`   | 6px           | Compact controls and tags                     |
| `md`   | 10px          | Buttons and form controls                     |
| `lg`   | 16px          | Standard cards                                |
| `xl`   | 24px          | Feature panels and large media                |
| `pill` | Fully rounded | Badges and intentionally pill-shaped controls |

Radius communicates scale. It must not be chosen arbitrarily per component.

## Elevation

| Token    | Responsibility          | Use                                     |
| -------- | ----------------------- | --------------------------------------- |
| `low`    | Barely separated        | Standard cards and controls             |
| `medium` | Clearly elevated        | Interactive cards and menus             |
| `high`   | Focused/premium         | Portfolio media and overlays            |
| `focus`  | Input modality feedback | Keyboard focus and active form controls |

Elevation uses neutral charcoal transparency rather than coloured glows. Hover elevation may move up by at most 4px and must be removed with reduced-motion preferences.

## Buttons

Implementation: `src/components/ui/button.tsx`

Variants:

- **Primary:** the single dominant CTA in a context.
- **Secondary:** a strong supporting action using the trust colour.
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

`CardHeader`, `CardContent`, and `CardFooter` establish predictable content rhythm while remaining composition-friendly.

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

| Preset     | Duration | Use                                   |
| ---------- | -------- | ------------------------------------- |
| Quick      | 180ms    | Button/control feedback               |
| Standard   | 320ms    | Card and small UI transitions         |
| Deliberate | 520ms    | Section reveal and larger composition |

All presets use the same premium deceleration curve. Entrances combine opacity with no more than 16px movement. Motion should clarify appearance, hierarchy or state—not decorate empty space.

`Reveal` and `StaggerGroup` use `useReducedMotion`. Global CSS also reduces CSS animation and transition durations under `prefers-reduced-motion: reduce`. Content remains visible and complete when JavaScript is unavailable.

## Component contribution checklist

Before adding or changing a component:

- Use semantic colour utilities only.
- Use the documented typography, spacing, radius, shadow, and motion tokens.
- Start with mobile layout and use only default breakpoints.
- Preserve native semantics and keyboard operation.
- Include visible focus, disabled and validation states where applicable.
- Avoid client components unless interaction requires them.
- Verify the component in `/design-system` before using it on a marketing page.
