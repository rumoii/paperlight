# Changelog

All notable changes are recorded here, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/); while the version is 0.x, minor versions may change token values and rules.

## [Unreleased]

### Added

- Agent skill (`skill/SKILL.md`) for a warm editorial style across web pages, Remotion videos and stills, triggered only when the user names it.
- Tokens in `skill/assets/tokens.json` with generated `tokens.css` and `tokens.ts`: warm surfaces in light and dark, `claude` and `custom` presets, type pairing, radii, four spring presets, illustration fills, and two ink hands (`felt`, `steady`).
- `web-starter.html` single-file template and `specimen.html` interactive specimen.
- DOM-free seeded ink engine for Remotion, five original illustrations and an `<InkIllustration>` component.
- Release zip (`pnpm pack:skill`) and `pnpm verify` checks.

### Fixed

- The ink path parser rejects arcs, quadratic curves and relative commands instead of silently drawing them wrong.

[Unreleased]: https://github.com/rumoii/paperlight/commits/main
