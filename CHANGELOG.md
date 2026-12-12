# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.3.0] - 2026-12-12

- Protect unmanaged folders, local edits and linked paths. Merge selective installation records.
- Add ten styles, matching demos, a narrow-screen style picker and a Claude marketplace manifest.
- Add keyword routing, layout and theme mixing, local design decisions, color exports and contrast checks.
- Include browser comparisons, reduced-motion guidance, cross-platform CI and installer regression tests.

## [0.2.0] - 2026-12-09

### Added
- 14 new desktop UI/UX design skills (`20` through `33`), expanding the pack from 19 to 33 skills:
  - Aesthetic & design system styles: `20-liquid-glass-macos-ui`, `22-swiss-editorial-ui`, `23-material-expressive-ui`, `24-linear-precision-ui`, `30-tactile-hardware-ui`, `31-eink-paper-ui`, `32-blueprint-cad-ui`, `33-retro-pixel-os-ui`.
  - Professional desktop layout & workflow templates: `21-bento-grid-ui`, `25-node-editor-ui`, `26-timeline-daw-ui`, `27-canvas-inspector-ui`, `28-master-detail-ui`, `29-dense-telemetry-terminal-ui`.
- 14 matching standalone interactive HTML demos under `demo/`.
- `layer` metadata (`aesthetic`, `layout`, `hybrid`) in `manifests/skills.json` for composable style + layout prompting.
- 4 new live morph themes (`Liquid Glass`, `Swiss Editorial`, `Tactile Hardware`, `Blueprint CAD`) and full 33-skill catalog in `index.html`.
- All 14 new interactive style modules integrated into `playground.html` (UI Design Lab v3.0).

## [Unreleased]

### Added
- Support for `antigravity` (`~/.gemini/antigravity/skills`), `agents` (`~/.agents/skills`), and updated `opencode` (`~/.config/opencode/skills`) targets in `scripts/install-apply.js`.
- `--uninstall` and `--nested` flags in `scripts/install-apply.js`.
- `scripts/sync-all-skills.js` to regenerate `ALL_SKILLS.md` automatically from `skills/*/SKILL.md`.
- GitHub Actions CI workflow (`.github/workflows/validate.yml`).
- Real rendered screenshots under `docs/screenshots/` for `README.md` and `.codex-plugin/plugin.json`.
- `CONTRIBUTING.md`, `SECURITY.md`, and `CHANGELOG.md`.

### Changed
- Default skill install layout changed to flat (`<target>/<skill-id>/SKILL.md`) for automatic agent discovery.
- Standardized skills `11` through `19` with full Turkish headings and all 7 deep-dive sections matching skills `01` through `10`.
- Added bilingual (English + Turkish) trigger descriptions to all 19 `SKILL.md` frontmatters.
- Fixed stale repository URLs (`palamut62/desktop-ui-design-skills-pack` -> `umutc6230/ui-design-skills-pack`) across `README.md`, `package.json`, plugin manifests, and `playground.html`.
- Expanded `scripts/validate.js` to check required sections, demo parity, version consistency, `ALL_SKILLS.md` sync, and stale URLs.

## [0.1.0] - 2026-03-01

### Added
- Initial release with 19 desktop UI/UX design skills, interactive HTML demos, playground, and CLI installer.
