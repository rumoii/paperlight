# Motion

Read this before animating anything, on the web or in Remotion.

## Springs

Motion comes from springs with mass, stiffness and damping, not from easing curves. The values are in `assets/tokens.ts` as `springs`.

| Name | Stiffness / damping / mass | Overshoot | Use for | Not for |
| --- | --- | --- | --- | --- |
| `release` | 320 / 28 / 1 | about 2% | Default. Cards and blocks entering, drag release, segmented thumb | — |
| `micro` | 600 / 30 / 1 | about 9% | Buttons and icons popping in or out, a press rebound | Large blocks: the pop looks cheap at size |
| `panel` | 1200 / 80 / 0.1 | 0% | Panel width, drawers, a composer sliding up | Anything that should feel alive |
| `playful` | 380 / 18 / 1 | about 19% | One celebratory moment, if any | General entrances. This value is not from Claude. |

`release`, `micro` and `panel` were observed in the Claude client. `playful` was added by the open-claude-ui author.

## Timing rules

- Related elements enter 3–6 frames (100–200ms) apart, in reading order.
- A short title stays still for at least 30 frames (1s) before anything moves it again.
- Enter with a small offset and a fade: `y` 16–40px to 0, opacity 0 to 1 over the first 60% of the spring.
- One orchestrated moment per scene beats many scattered effects. Do not give every card a hover lift or every section the same slide-up.
- Avoid linear motion, bounce on everything, and CSS `ease` defaults for movement.

## Web (Framer Motion)

```ts
import { springs } from "./tokens";
<motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
  transition={{ type: "spring", ...springs.release }} />
```

## Web (no library)

Use `springAt(k, c, m, t)` from `assets/web-starter.html` with `requestAnimationFrame`: it gives the analytic step response from 0 to 1. Use CSS transitions only for color and background changes.

## Remotion

```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const p = spring({ frame: frame - start, fps, config: springs.release });
<div style={{ opacity: interpolate(p, [0, 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `0px ${interpolate(p, [0, 1], [24, 0])}px` }} />
```

- A press is a quick dip followed by a spring back. Dip with `interpolate` over 3 frames using `Easing.bezier(0.32, 0.72, 0, 1)`, then return with `springs.micro`.
- For non-spring progress such as a draw-on, use `interpolate` with `Easing.inOut(Easing.cubic)`, never the default linear.
- Every value must derive from `frame`. Do not use CSS transitions, CSS animations, timers, or `Math.random()`.
