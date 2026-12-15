<div align="center">

# paperlight

**Warm paper, one accent, hand-drawn ink: a quiet editorial style for web pages and Remotion videos, as an agent skill.**

[![CI](https://github.com/rumoii/paperlight/actions/workflows/ci.yml/badge.svg)](https://github.com/rumoii/paperlight/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[中文](README.zh-CN.md) · [Skill instructions](skill/SKILL.md) · [Tokens](skill/references/tokens.md) · [Illustration](skill/references/illustration.md)

</div>

| ![A greeting card with a hand-drawn lamp and cup, light mode](docs/showcase/greeting-light.png) | ![Five ink spot illustrations in dark mode](docs/showcase/illustrations-dark.png) |
| --- | --- |
| Light mode with a swapped accent: warm paper, hairline layers, a serif heading over sans body, and ink spot illustrations in the cards. | Dark mode: the same ink engine, with lines lifted and pale fills dimmed so they stay quiet. |

Install paperlight into a coding agent such as Claude Code or Codex, then name the style: *"用温润编辑风做一个周报卡片"*, *"Claude 风格的片头，Remotion"*, *"warm editorial landing page"*. The agent writes a short token plan, starts from the bundled templates, builds, and checks its own screenshots or frames before handing back.

The style is restraint more than decoration, and that is where the name comes from: light on paper.

- **Surfaces**: warm off-white and warm near-black pages, layers that differ by 1–3% lightness, 0.5px hairlines, and one closed border per container.
- **Type**: serif headings over sans body text, letter-spacing left at zero.
- **One accent**: the `custom` preset picks it from the subject; the `claude` preset is for content about Claude only.
- **Motion**: four spring presets with real stiffness, damping and mass values that work in CSS, Framer Motion and Remotion's `spring()`.
- **Ink illustrations**: a small engine that turns plain SVG paths into hand-drawn strokes with varying width, tapered ends and an offset pale fill. It is seeded, so a Remotion frame renders the same every time. Two hands: `felt` (default, jittery) and `steady` (even and heavier).

It triggers only when you name it. A plain "make this look better" stays with your usual frontend skill.

## Install

Download `paperlight-skill-v<version>.zip` from [Releases](https://github.com/rumoii/paperlight/releases) and unzip it into your agent's skills folder. It contains a single `paperlight/` folder.

| Agent | Unzip into |
| --- | --- |
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.codex/skills/` |

Or link `skill/` from a clone, so edits take effect right away.

## What is inside

| Path | What it holds |
| --- | --- |
| `skill/SKILL.md` | The workflow the agent follows, the tells to fix, and when to stop and ask |
| `skill/references/` | Tokens, components, motion, illustration and Remotion notes, each saying when to read it |
| `skill/assets/tokens.json` | The single source of every value; `tokens.css` and `tokens.ts` are generated from it |
| `skill/assets/web-starter.html` | A single-file page template with the tokens, base components and the ink engine |
| `skill/assets/specimen.html` | The full specimen: open it in a browser to try modes, accents, springs and the ink controls |
| `skill/assets/remotion/` | DOM-free ink engine, five original illustrations and an `<InkIllustration>` component |

To change a value, edit `skill/assets/tokens.json` and run `node skill/scripts/build_tokens.mjs`. Never edit the generated files by hand.

## Not affiliated with Anthropic

paperlight is an independent study of a visual style. It is not made, endorsed or reviewed by Anthropic. It ships no Anthropic logo, font files or illustrations: every illustration here is original, and the fonts are open Noto Serif SC and Noto Sans SC. The skill declines requests to copy Anthropic's artwork or to brand work as Claude or Anthropic.

The research behind the token values started from [open-claude-ui](https://github.com/Caho1/open-claude-ui) (MIT, Caho1), an unofficial reverse-engineering of the Claude desktop app's design system.

## Contributing

Issues and pull requests are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). Report security problems privately as described in [SECURITY.md](SECURITY.md).

```sh
pnpm install
pnpm verify    # tokens up to date, typecheck, tests
```

## License

MIT, see [LICENSE](LICENSE).
