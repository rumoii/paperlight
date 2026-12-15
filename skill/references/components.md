# Components (web)

Read this when building page markup. Start from `assets/web-starter.html`: its BASE and COMPONENTS styles already implement everything below.

## Contents
- Layering
- Single-stroke rule
- Buttons
- Focus
- Composer and inputs
- Small rules

## Layering

| Layer | Class in starter | Look |
| --- | --- | --- |
| page | `body` | `page` color |
| in-flow card | `.card-flat` | `surface-0`, radius 24, no border, no shadow |
| panel | `.panel` | `surface-2`, radius 18, `0 0 0 .5px var(--border)` ring |
| raised | `.raised` | `surface-3`, soft two-layer shadow plus ring |

At most two raised heights may share a screen. A third level means the content belongs in a dialog.

## Single-stroke rule

A container that has an outline holds borderless children. Buttons and chips inside a composer, card or toolbar get no border and no shadow; on hover they show an `alpha-1` background only.

Why: nested outlines double the line density and make the calm layout look like a form builder.

## Buttons

| Size | Height | Padding-x | Font | Radius |
| --- | --- | --- | --- | --- |
| XS | 20 | 6 | 11 | 4 |
| SM | 24 | 8 | 12 | 6 |
| MD | 28 | 10 | 13 | 8 |
| LG | 32 | 12 | 14 | 8 |
| XL | 40 | 16 | 16 | 10 |

The variants:
- `btn-primary`: neutral `fill-strong`, for the user's own main action.
- `btn-accent`: the accent fill. Use at most one per view. In the `claude` preset it is only for Claude's actions.
- `btn-secondary`: `surface-3` with a 0.5px `border-strong` ring. This is the default choice.
- `btn-ghost`: transparent, `alpha-1` on hover.

All buttons get `:active { transform: scale(.98) }`. When unsure which variant to use, pick the quieter one.

## Focus

Draw focus as a double ring: an inner ring in the page color, then the accent at 80%, then a soft glow. The starter's `--focus-ring` already does this. Show it only on `:focus-visible`.

## Composer and inputs

- The composer has radius 16, `surface-3`, and a soft shadow plus a 1px inset `border`. On focus, the ring switches to `border-strong`.
- Icons inside it are 1.5–1.6px stroke line icons with round caps and no fill.
- The send button is the only filled control.

## Composition

The style is mostly empty space, so where the content sits matters more than usual.

- **Center the content** in one column (`max-width` 640–760px, `margin: 0 auto`) and give it top padding. A single card left in the page corner reads as unfinished. When the page holds one short card, also center it vertically (`min-height: 100vh` with grid `place-items: center`), so it does not float high above an empty lower half. Self-check the screenshot at a normal desktop width.
- **Keep the spacing rhythm:** the eyebrow and timestamp sit about 8px above a title, the title about 8px above the body, and blocks are 16–24px apart.
- **Show data quietly.** Progress bars and meters are 4px tall on an `alpha-1` track, filled with `text-secondary`. Use the accent only when the bar is the single highlighted thing in the view. A full-black bar is the loudest element on the page, and it should not be.

## Small rules

- **Line icons** use a 1.5px stroke, round caps and joins, and no fill. Their weight should match the illustration ink at the same size.
- **Scroll fade:** fade scroll edges with the 7-stop mask in `assets/specimen.html` (search `fade-box`), not a single linear gradient.
- **Code blocks** sit on a near-black background (`#0d0d0c`) with radius 12, in light mode too.
- **Motion on the web:** use the springs in `motion.md`. CSS transitions are fine for color and hover changes only.
- **Reduced motion:** respect `prefers-reduced-motion` by drawing the final state at once.
