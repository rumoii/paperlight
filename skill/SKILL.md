---
name: paperlight
description: Applies Paperlight, a warm editorial visual style (warm paper surfaces, one accent, hairline layering, serif headings, spring motion, hand-drawn ink spot illustrations), to web pages, Remotion videos and stills. Use only when the user names the style ("温润编辑风", "Claude 风格", "像 Claude 那样", "warm editorial", "paperlight"). It covers visual design only, not writing or coding style. Do not use for a generic "make it look better" request or for Claude-themed content that does not name the style; use the general frontend design skill instead.
---

# Paperlight (温润编辑风)

This style is quiet, warm and restrained, and the restraint is what makes it look good. It comes from removing things, so follow the values exactly and spend freedom on composition and content.

## Modes

| Output | Start from | Read before building |
| --- | --- | --- |
| Web page or component | `assets/web-starter.html` | `references/tokens.md`, `references/components.md`, `references/motion.md` |
| Remotion video or still | `assets/tokens.ts` and `assets/remotion/` | `references/tokens.md`, `references/motion.md`, `references/remotion.md` |
| Illustration or mark only | `assets/remotion/illustrations.ts` (path format) | `references/illustration.md` |

Any output that contains an illustration also needs `references/illustration.md`. Open `assets/specimen.html` in a browser for the full visual reference: layering, buttons, the spring playground, and the illustration controls.

## Presets

- **`claude`** is for content about Claude only. It uses the Clay accent `#D97757`, reserved for Claude's own actions (send, generate, the mark), with neutral blue links. Never present the work as Anthropic's: no Anthropic name, logo, font files or traced illustrations.
- **`custom`** is for everything else. Pick one accent from the subject, as `references/tokens.md` explains, and do not use Clay. A warm cream page with a clay accent and a serif display face is a known AI-default look, so outside Claude-themed work the accent has to be chosen for the subject. Choosing it is what makes the result read as designed rather than generated.

## Workflow

1. **Token plan.** Before writing code, state:
   - the preset and the mode (light, dark, or both);
   - the accent hex and why it fits the subject;
   - the fonts;
   - the one moment of motion, if any;
   - the illustration subject or subjects.

   Check: each choice traces to the subject or to the user's words.
2. **Start from the asset.** Copy the starter or the Remotion files.
   - **FIXED:** token values, the type pairing, the spring values, the ink engine, and component styles.
   - **VARIABLE:** layout, copy, illustration subjects, the accent (custom preset only), and which components appear.

   Change a value in `assets/tokens.json`, then run `node scripts/build_tokens.mjs`. Never edit the generated `tokens.css`, `tokens.ts`, or the token block of the starter.
3. **Build.** Use role names, not hex. Keep one accent per view. Use springs from `motion.md`. Draw illustrations with the ink engine.
4. **Self-check.** Look at the output:
   - **Pages:** take a screenshot in light and dark mode.
   - **Video:** render stills at the first frame, the largest spring peak, half-drawn, and the last frame.

   Headless browsers may not advance `requestAnimationFrame`, so emulate `prefers-reduced-motion: reduce` to screenshot the final state. Go through the tells below and fix any you find before reporting.

## Tells to fix

Each item breaks the style for the reason given:

- **Pure white page or pure black dark page.** The surface layering disappears.
- **Cool or neutral grays.** They look dirty next to the warm page.
- **Two accents, or a colored structural border.** The accent stops meaning anything.
- **Outlined buttons or chips inside an outlined container.** Nested outlines double the line density.
- **Secondary text dimmed with `opacity`.** It changes shade on each surface; use `text-secondary`.
- **Heavy shadows on in-flow cards.** Only the raised layer casts a shadow.
- **Content stranded in a corner, a mostly empty video frame, or a title that wraps and leaves one character alone.** Quiet only works with deliberate placement; see the composition sections.
- **Solid black bars or heavy data marks.** Data should be the quietest element, so it does not compete with the title.
- **Bold or letter-spaced serif headings, all-caps labels.** The pairing already carries the identity.
- **Linear motion, a bounce on everything, or the same slide-up on every section.** Motion should be one orchestrated moment.
- **Illustrations with several fill colors, outlines of even width, gradients, emoji or icon-font glyphs.** These replace the ink look the style depends on.
- **In Remotion: `Math.random()`, CSS transitions or animations, or timers.** Frames stop being reproducible.

## Stop and ask

- A new npm package or other dependency seems necessary. The style needs none.
- The user asks to copy Anthropic's illustrations, logo or fonts. Offer original drawings in the same technique instead.
- The request is to brand something as Claude or Anthropic. This is impersonation, so decline that part.

## Report

When handing back, state:
- the preset, mode and accent;
- the files created or changed;
- which assets were used;
- the self-check result: screenshots or frames looked at, and tells found and fixed.
