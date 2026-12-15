<!-- One pull request does one thing. Larger changes: open an issue first. See CONTRIBUTING.md. -->

## Why

<!-- The problem this solves. Link the issue: Fixes #... -->

## What changes for users

<!-- Before and after, as a user or an agent sees it: tokens, components, rules, illustrations. Attach before/after images in light and dark mode for visual changes. -->

## Verification actually run

<!-- Commands and results. Write "not run" for anything you skipped; never present it as passed. -->

- [ ] `pnpm verify` passes
- [ ] Visual changes checked by eye in light and dark mode (attach images)

## Risk

<!-- What could break, for whom, and how to back it out. Mention token value changes and ink engine output if they are touched. -->

## AI disclosure

<!-- Required. "None", or the tool and model and what it did. -->

## Checklist

- [ ] Commit titles follow Conventional Commits
- [ ] Values changed only in `tokens.json`, generated files rebuilt with `pnpm tokens`
- [ ] `skill/SKILL.md` and `skill/references/` updated for any user-facing change
- [ ] No Anthropic logo, font files or traced illustrations
- [ ] No local paths, accounts, credentials or private images committed
