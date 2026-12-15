# paperlight: notes for coding agents

Human contributors: see [CONTRIBUTING.md](CONTRIBUTING.md). This file is the short version for agents working in this repository.

## Checks

- Run `pnpm verify` (tokens up to date, typecheck, tests) before saying a change is done. It is what CI runs.
- Visual changes also need eyes: open `skill/assets/specimen.html` or `web-starter.html` in light and dark mode, or render Remotion stills, and look.

## Layout

| Path | What it holds |
| --- | --- |
| `skill/` | The agent skill as shipped: `SKILL.md`, `references/`, `assets/`, `scripts/build_tokens.mjs`. Everything here goes into the release zip |
| `skill/assets/tokens.json` | The single source of values. `tokens.css`, `tokens.ts` and the token block of `web-starter.html` are generated from it |
| `skill/assets/remotion/` | DOM-free ink engine (`ink.ts`), illustration paths, `<InkIllustration>` |
| `evals/` | With-skill versus without-skill cases in the skill-creator format; not shipped |
| `scripts/pack-skill.mjs` | Writes `release/paperlight-skill-v<version>.zip` |
| `test/` | `node:test` suites: ink engine, tokens, `SKILL.md` rules, the release zip |
| `docs/showcase/` | README images |

## Rules

- Change values only in `tokens.json`, then run `pnpm tokens`. Never edit generated files.
- The ink engine must stay deterministic: same path, options and seed give the same output. Illustration paths use absolute `M`, `L`, `C`, `Z` only; the parser rejects anything else.
- `noise1` must cover [-1, 1] (`test/ink.test.mjs`). A hash that overflows to a constant silently removes all wobble and boil.
- No Anthropic name, logo, font files or traced illustrations anywhere in the repository. New illustrations are original subjects drawn with the same technique.
- `SKILL.md` keeps to the agent skill rules checked in `test/skill.test.mjs`: name without claude or anthropic, a description of at most 100 words that fires only when the style is named, under 500 lines, and every reference linked with when to read it.
- Docs, code comments and `SKILL.md` are English. Chinese appears only as user phrases in `SKILL.md`, the Chinese README, the specimen's UI copy, eval prompts and the bilingual issue forms.
- New behavior gets a test that fails before the change.
- Commits use Conventional Commits with English titles.
