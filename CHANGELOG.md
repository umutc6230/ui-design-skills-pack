# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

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
