# Changelog

All notable changes are recorded here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/); while the version is 0.x, minor versions may change token values and rules.

## [Unreleased]

## [0.1.0] - 2026-12-15

First public release. See [docs/releases/0.1.0.md](docs/releases/0.1.0.md).

### Added

- Agent skill (`skill/SKILL.md`) for a warm editorial style across web pages, Remotion videos and stills, triggered only when the user names it.
- Tokens in `skill/assets/tokens.json` with generated `tokens.css` and `tokens.ts`: warm surfaces in light and dark, `claude` and `custom` presets, type pairing, radii, four spring presets, illustration fills, and two ink hands (`felt`, `steady`).
- `web-starter.html` single-file template and `specimen.html` interactive specimen.
- DOM-free seeded ink engine for Remotion, five original illustrations and an `<InkIllustration>` component. Its path parser accepts absolute `M`, `L`, `C`, `Z` only and rejects anything else instead of drawing it wrong.
- Release zip (`pnpm pack:skill`) and `pnpm verify` checks.

[Unreleased]: https://github.com/rumoii/paperlight/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/rumoii/paperlight/releases/tag/v0.1.0
