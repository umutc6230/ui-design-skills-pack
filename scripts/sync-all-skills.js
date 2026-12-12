#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const skillsDir = path.join(root, "skills");
const outPath = path.join(root, "ALL_SKILLS.md");

const skills = fs.readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const header = `# Desktop UI Design Skills Pack - All Skills

This file bundles all ${skills.length} skills from \`./skills/\` into a single Markdown document for context-only AI workflows.

Generated automatically by \`node scripts/sync-all-skills.js\`.

---

`;

const parts = skills.map((skill) => {
  const raw = fs.readFileSync(path.join(skillsDir, skill, "SKILL.md"), "utf8").replace(/^\uFEFF/, "");
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, "").trim();
  return body;
});

const bundle = header + parts.join("\n\n---\n\n") + "\n";
if (require.main === module) {
  fs.writeFileSync(outPath, bundle, "utf8");
  console.log("Generated ALL_SKILLS.md");
}
module.exports = bundle;
