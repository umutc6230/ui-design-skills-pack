# Contributing to UI Design Skills Pack

Thank you for your interest in contributing to **UI Design Skills Pack**.

## Workflow

1. Fork the repository and create a topic branch (`feature/<name>`, `fix/<name>`, or `docs/<name>`).
2. Make your changes inside `skills/`, `demo/`, or `scripts/`.
3. If you edit any `skills/*/SKILL.md`, regenerate `ALL_SKILLS.md`:
   ```bash
   node scripts/sync-all-skills.js
   ```
4. Run the validation suite before committing:
   ```bash
   npm test
   ```
5. Open a pull request with a clear description of what changed and why.

## Skill Standards

Every skill under `skills/<nn>-<slug>/SKILL.md` must include:
- YAML frontmatter with `name` and bilingual (English + Turkish) `description`.
- All required design sections verified by `scripts/validate.js`.
- A matching interactive demo file at `demo/<nn>-<slug>-register.html`.
- An entry in `manifests/skills.json`.
