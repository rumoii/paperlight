# Remotion

Read this when the output is a Remotion composition or still. It covers only what this style adds; general Remotion rules come from the project's own Remotion skill or docs.

## Files to copy into the project

Copy these into `src/<project>/` and keep their relative layout:

| From the skill | Purpose |
| --- | --- |
| `assets/tokens.ts` | Colors (`palette(mode, preset, accent)`), fonts, type scale, radii, springs, ink defaults |
| `assets/remotion/ink.ts` | The DOM-free ink engine |
| `assets/remotion/illustrations.ts` | Path data. Add new subjects here |
| `assets/remotion/InkIllustration.tsx` | `<InkIllustration name size progress seed ink fillDim />` |

`illustrations.ts` and `InkIllustration.tsx` import `../tokens`. Either place them one folder below `tokens.ts`, or change that import. The files need no new npm dependency.

## Scale

- 1080p is about 2x the web sizes: display 76, card title 32, body 28, caption 22.
- Card radius is about 44. The hairline is a 1px `box-shadow` ring.
- Illustrations are 150–200px inside cards, and 280–400px as the hero of a title card.

## Composition in the frame

A quiet style needs deliberate placement, or the frame just looks empty.

- **Title cards and intros:** give the title display size 96–120px. Then either set the illustration at 280–400px opposite the text block, or center both with the illustration above. Do not leave more than half the frame empty by accident.
- **Line breaks in titles:** a display title must not wrap by accident. Size the text column for the title, or break it by hand at a natural point (`Agent 开发` / `第 02 期`), and never leave one character alone on a line. Chinese text wraps between any two characters, so check the rendered still rather than the code.
- **Explainer frames:** keep the 2x web layout, with cards and panels in a centered column or a balanced two-column grid.
- **Before handing back,** check one held frame. The eye should land on the title first and the illustration second.

## Fonts

- Name the installed fonts directly in `fontFamily`, using `fonts.serif` and `fonts.sans` from `tokens.ts`. Rendering uses the machine's system fonts.
- If the project renders on another machine, load the fonts through the project's usual font loading instead.

## Determinism

- Every visual value must come from `useCurrentFrame()`: draw-on progress, boil seed, springs.
- The ink engine is pure, so `(path, seed, progress)` always produces the same SVG.

## Checks before handing back

- Run the project's lint and type check.
- Render stills with `npx remotion still <entry> <id> out.png --frame=N`. Pick these frames:
  - the first frame;
  - the peak of the largest spring;
  - a drawing at half progress;
  - the last frame.
- Render one frame with boil on twice and compare the file hashes. They must be identical.
- Render two frames with different boil seeds and confirm they differ. Identical frames mean the noise is broken and the lines are not really hand-drawn.
