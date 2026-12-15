# Contributing to paperlight

Thanks for helping. Found a security problem? Do not open a public issue; report it privately as described in [SECURITY.md](SECURITY.md).

## Issues

- Search existing issues first, including closed ones. One issue, one problem.
- For a bug, include the paperlight version or commit, your agent and its version, the sentence you gave your agent, and a screenshot or rendered frame of what went wrong. Remove local paths and private content first.
- For an idea, describe the page, video or picture you want before the solution.

## Pull requests

- Small fixes (typos, docs, clear bugs) can go straight to a pull request. New components, presets or illustrations, and any change to token values: open an issue first so we can agree on the direction.
- One pull request does one thing. Unrelated changes mixed together will be asked to split.
- Fill in the pull request template: why, what changes for users, the verification you actually ran, and the risk.
- Do not commit local paths, accounts, credentials, or private images.

## Local setup

You need Node 22.18 or later (it runs the TypeScript ink engine directly) and pnpm 12.

```sh
pnpm install
pnpm verify    # tokens up to date, then typecheck, then test
```

Other scripts:

| Script | What it does |
| --- | --- |
| `pnpm tokens` | Regenerates `tokens.css`, `tokens.ts` and the starter's token block from `skill/assets/tokens.json` |
| `pnpm pack:skill` | Writes `release/paperlight-skill-v<version>.zip` |

## Things to keep true

- **One source of values.** Every color, size, radius, spring and ink setting lives in `skill/assets/tokens.json`. Generated files are never edited by hand, and `pnpm verify` fails when they are stale.
- **Restraint is the style.** One accent per view, no pure white or pure black pages, no nested outlines, no opacity-dimmed text. A change that adds decoration needs a reason the style itself supports.
- **Deterministic ink.** The same path, options and seed always give the same stroke, so Remotion frames are reproducible. Illustration paths use absolute `M`, `L`, `C`, `Z` only.
- **Original artwork only.** No Anthropic logo, font files or traced illustrations. New illustrations are original subjects in the same technique: ink strokes plus one pale fill.
- **Docs follow behavior.** When you change a token, component or rule, update `skill/SKILL.md` and the matching file in `skill/references/` in the same pull request.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) with an English title, such as `fix(ink): reject relative path commands instead of drawing them wrong`. Write a body when the reason or the verification is not obvious from the title.

## Using AI

AI tools are welcome, but say so in the pull request: name the tool and model, and what it did (finding the problem, writing code, writing tests, writing text). You are responsible for every line: read the whole change, run it, look at the result, and report only checks you actually ran. Undisclosed or unverified AI-generated pull requests will be closed.

## Code of conduct

Taking part means following the [Code of Conduct](CODE_OF_CONDUCT.md).
