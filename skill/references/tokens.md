# Tokens

Read this when writing the token plan or picking colors, type, or radii. The values live in `assets/tokens.json`; `assets/tokens.css` and `assets/tokens.ts` are generated from it. To change a value, edit the JSON and run `node scripts/build_tokens.mjs`.

## Contents
- Color roles
- Presets and the accent
- Illustration colors
- Type
- Radius and spacing

## Color roles

Components use role names, never raw hex. Dark mode swaps every role at once.

| Role | Light | Dark | Use for |
| --- | --- | --- | --- |
| `page` | `#FAF9F5` | `#151515` | Whole-page background |
| `surface-0` | `#F3F3F0` | `#1A1A19` | In-flow flat cards: shade only, no border, no shadow |
| `surface-2` | `#FFFFFF` | `#20201F` | Panels, with a hairline ring |
| `surface-3` | `#FFFFFF` | `#2C2C2A` | Raised layer (popover, composer): the only one with a shadow |
| `text-primary` | `#141413` | `#F0EFEC` | Headings, body |
| `text-secondary` | `#52514E` | `#C3C2B7` | Supporting copy |
| `text-muted` | `#898781` | `#898781` | Placeholders, timestamps, metadata only |
| `alpha-1` | 5% ink | 5% paper | Ghost hover, segmented track |
| `border` | 10% ink | 10% paper | Hairline |
| `border-strong` | 20% ink | 20% paper | Input outline, secondary button ring |
| `ink` | `#141413` | `#ECE9E1` | Illustration lines |
| `fill-strong` | `#141413` | `#F0EFEC` | Neutral primary button |

Why these values:
- The page is warm off-white because pure white makes every white panel disappear and the layering stops working.
- The grays are warm: a cool gray next to the warm page reads as dirty.
- Surfaces differ by 1–3% lightness, so hierarchy comes from shade and hairlines, not from heavy shadows.
- Dim text by switching to `text-secondary` or `text-muted`, never with `opacity`. Opacity multiplies with whatever sits behind the text, so the same label changes shade from surface to surface.

## Presets and the accent

There is one accent per view, used for one role.

| Preset | Accent | Links | When |
| --- | --- | --- | --- |
| `claude` | Clay `#D97757` | blue `#2A78D6` (dark `#6DA7EC`) | Content about Claude only. Clay marks Claude's own actions (send, generate, the mark). The user's own primary action uses `fill-strong`. |
| `custom` | chosen from the subject | follow the accent; in dark mode mix 30% white into it | All other work. Do not use Clay. |

How to pick a custom accent:
- Take it from the subject. Examples: ink blue `#3D6A99` for writing or study, olive `#788C5D` for food or nature, fig `#B5577A` for a personal brand, teal `#2F7F74` for tools.
- Keep it mid-dark, so white text on it passes 4.5:1.
- Derive the other states and do not invent extra colors: hover is `color-mix(in oklab, accent 86%, black)` and the tint is `color-mix(in oklab, accent 10%, page)`.

Structural borders are never colored. The accent appears on at most one filled button per view, plus links, the focus ring and small marks.

## Illustration colors

Use these only inside illustrations, never in the interface frame.

| Name | Value | Use |
| --- | --- | --- |
| coral | `#EBCECE` | pale fill |
| heather | `#CBCADB` | pale fill |
| cactus | `#BCD1CA` | pale fill |
| oat | `#E3DACC` | pale fill |
| clay | `#D97757` | solid fill for the small mark only |

## Type

- **Serif for headings and the voice; sans for interface and body.** This pairing is the identity, so keep letter-spacing at 0 and never fake bold. Serif headings use weight 330–500.
- **Fonts:** Anthropic's own fonts are commercial, so use the installed Noto Serif SC and Noto Sans SC. For Latin-only work, Georgia and the system sans are the fallbacks.

| Style | Family | Size / line-height / weight |
| --- | --- | --- |
| display | serif | 38 / 1.2 / 330 |
| title | serif | 28 / 1.3 / 500 |
| heading | serif | 24 / 1.3 / 500 |
| ui-xl | sans | 20 / 1.4 / 400 |
| body | sans | 16 / 1.5 / 400 |
| small | sans | 14 / 1.4 / 400 |
| caption | sans | 12 / 1.35 / 400 |

- These sizes are for 1x web. For 1080p video, multiply by about 2: display 76, body 28–32.
- Numbers that change (counters, timers, token counts, line numbers) get `font-variant-numeric: tabular-nums`.

## Radius and spacing

- **Radii:** xs 6 · base 8 · lg 10 · code 12 · composer 16 · card 18 · greeting card 24. At 2x video scale, double them.
- **Spacing:** use a 4px base and generous whitespace. Related items sit closer together than unrelated ones.
