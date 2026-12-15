# Ink illustrations

Read this before drawing a spot illustration, a small mark, or animating one.

## Contents
- The look
- Drawing a new subject
- The engine
- Animation
- Dark mode

## The look

These are small spot illustrations of the kind that sit at the top-left of a greeting card. They are not icons and not full scenes.

- **Black ink lines.** Each stroke wobbles slightly, varies in width, and tapers at both ends, like a felt pen.
- **One pale fill per illustration.** Choose coral, heather, cactus or oat. The fill sits slightly offset from the lines and does not trace them exactly.
- **Few strokes.** Use 4–8 strokes for the object, plus 1–3 accent marks such as steam, rays or motion lines. Make each accent mark at least about 8 units long in the 96 viewBox; shorter marks shrink to stray ticks at 96px. Leave out shading, hatching and gradients.
- **Size.** Draw them at 64–96px in interfaces and 150–200px in 1080p video. The same drawing must still read at 32px.
- **The mark.** A small brand mark is one solid shape in the accent color plus a single ink stroke.

Why: one quiet color keeps the illustration from competing with the single interface accent, and the imperfect line adds the warmth that the flat surfaces lack.

## Drawing a new subject

- **Original subjects only.** Do not trace or recreate Anthropic's illustrations, such as the apple on a book or the magnifier over a page, or any other artist's work. Pick an object from the content: a notebook, a cup, a plane, a lamp.
- **Canvas.** Use a 96×96 viewBox for illustrations and 48×48 for a mark. Leave about 8 units of margin.
- **Paths.** Use absolute `M`, `L`, `C` and `Z` commands only. The Remotion port parses only these. Write circles as four cubic curves, as the lamp joint in `assets/remotion/illustrations.ts` does.
- **Strokes.** One stroke is one pen movement. Split an outline into the pieces a hand would draw: a cup is its rim, its body, its handle and its saucer.
- **Fills.** Give the fill shape the main body only, not every part.
- **Avoid** perfect symmetry, ruler-straight parallel lines and heavy detail, all of which kill the hand-drawn feel.

## The engine

`inkStroke(path, options, seed, progress)` samples the path at equal arc length. It then jitters the centerline with seeded value noise, varies the width with a second noise channel, and tapers both ends. The result is one filled outline. `inkFill` offsets and wobbles the fill shape.

The defaults live in `inkDefaults`:

| Option | Default | Effect |
| --- | --- | --- |
| `width` | 1.8 | Base stroke width |
| `variation` | 0.45 | How much the width swells and thins |
| `wobble` | 0.7 | How far the centerline drifts |
| `taper` | 0.7 | How thin the ends get |
| `offset` | 2.5 | How far the fill sits off the lines |

The mark (48 viewBox) scales width and wobble by 0.55.

There are two hands, both in `inkHands`:
- **felt** (the default): real jitter, the width swells and thins like a felt pen, and boil works.
- **steady**: an even, heavier line with width 2.6 and no variation or wobble. It is calmer, but boil has no visible effect.

In the web engine, pass the hand's values as the options. In Remotion, use `<InkIllustration hand="steady" />`.

Check after any change to the engine: two different seeds must produce visibly different strokes, and the same seed must produce identical output. An earlier version overflowed in its integer hash and returned a constant, so every seed drew the same line. The engine now uses `Math.imul`.

The same seed always gives the same drawing, so a video frame renders identically every time. Change the seed to get "another take" of the same drawing.

There are two implementations:
- **Web:** `assets/web-starter.html` (the INK ENGINE section), which uses the browser's `getPointAtLength`.
- **Remotion and Node:** `assets/remotion/ink.ts`, which has no DOM dependency.

## Animation

- **Draw-on.** Strokes draw in order, with progress shared out by stroke length. The fill fades in once the strokes are past half way. Run progress from 0 to 1 over 1.4–2s with an in-out cubic curve.
- **Boil (optional).** After the drawing is complete, cycle 2–3 seeds every 3 frames (8–12 times a second) so the line looks hand-animated. Derive the seed from the frame, for example `Math.floor(frame / 3) % 3`. Use boil in video for idle holds. On interface pages, keep it to hero illustrations at most.
- **Reduced motion.** Draw the final state at once.

## Dark mode

- Ink switches to `#ECE9E1`.
- Pale fills are dimmed with `filter: brightness(.78) saturate(1.1)`. The `.ill-fill` class does this on the web; pass `fillDim={0.78}` in Remotion.
- The solid mark is not dimmed.
