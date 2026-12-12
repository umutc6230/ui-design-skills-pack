#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const skillsDir = path.join(root, "skills");
const demoDir = path.join(root, "demo");
const manifestPath = path.join(root, "manifests", "skills.json");
const allSkillsPath = path.join(root, "ALL_SKILLS.md");

function fail(message) {
  console.error(`validate: ${message}`);
  process.exitCode = 1;
}

const skills = fs.readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

if (!skills.length) fail("empty skill catalog");
for (const page of ["README.md", "index.html", "playground.html"]) {
  const content = fs.readFileSync(path.join(root,page), "utf8");
  if (!content.includes(skills.length + " ")) fail("stale count in " + page);
  for (const skill of skills) {
    const id = Number(skill.split("-")[0]);
    const expected = page === "index.html" ? JSON.stringify(skill.slice(3)) :
      page === "README.md" ? skill + "-register.html" : null;
    if (expected ? !content.includes(expected) : !new RegExp('"?id"?: *'+id+',').test(content)) {
      fail("missing " + skill + " in " + page);
    }
  }
}

const requiredSections = [
  "## Amaç",
  "## Ne zaman kullanılmalı?",
  "## Görsel kimlik",
  "## Renk paleti",
  "### Renk kullanım kuralları",
  "## Tipografi",
  "### Hiyerarşi",
  "## Yerleşim sistemi",
  "### Responsive masaüstü davranışı",
  "## Bileşenler",
  "### Bileşen üretim kuralları",
  "### Spacing standardı",
  "## Etkileşim kuralları",
  "## Yap",
  "## Yapma",
  "## Derinleştirme kontrol listesi",
  "## Uygulama iskeleti önerisi",
  "## AI üretim promptu",
  "## Kabul kriterleri"
];

for (const skill of skills) {
  const file = path.join(skillsDir, skill, "SKILL.md");
  if (!fs.existsSync(file)) {
    fail(`missing ${file}`);
    continue;
  }

  const text = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
  if (!/^---\r?\n[\s\S]*?\r?\n---/.test(text)) {
    fail(`${skill} is missing frontmatter`);
  }
  if (!/^name:\s*\S+/m.test(text)) {
    fail(`${skill} is missing frontmatter name`);
  }
  if (!/^description:\s+.+/m.test(text)) {
    fail(`${skill} is missing frontmatter description`);
  }
  if (!text.includes("prefers-reduced-motion")) fail(skill + " lacks motion guidance");
  for (const heading of requiredSections) {
    if (!text.includes(heading)) {
      fail(`${skill} is missing section "${heading}"`);
    }
  }

  const demoFile = path.join(demoDir, `${skill}-register.html`);
  if (!fs.existsSync(demoFile)) {
    fail(`missing demo file ${path.relative(root, demoFile)}`);
  }
}

if (!fs.existsSync(manifestPath)) {
  fail("missing manifests/skills.json");
} else {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const manifestIds = manifest.skills.map((skill) => skill.id).sort();
  if (manifestIds.length !== skills.length) {
    fail(`manifest has ${manifestIds.length} skills, directory has ${skills.length}`);
  }
  for (const skill of skills) {
    if (!manifestIds.includes(skill)) {
      fail(`manifest missing ${skill}`);
    }
  }
}

// Version consistency check
const versionFile = path.join(root, "VERSION");
const expectedVersion = fs.existsSync(versionFile)
  ? fs.readFileSync(versionFile, "utf8").trim()
  : null;

if (!expectedVersion) {
  fail("missing VERSION file");
} else {
  const versionSources = [
    ["package.json", JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).version],
    [".claude-plugin/plugin.json", JSON.parse(fs.readFileSync(path.join(root, ".claude-plugin", "plugin.json"), "utf8")).version],
    [".codex-plugin/plugin.json", JSON.parse(fs.readFileSync(path.join(root, ".codex-plugin", "plugin.json"), "utf8")).version],
    ["manifests/skills.json", JSON.parse(fs.readFileSync(manifestPath, "utf8")).version]
  ];
  for (const [label, version] of versionSources) {
    if (version !== expectedVersion) {
      fail(`version mismatch in ${label}: expected ${expectedVersion}, found ${version}`);
    }
  }
}

// Stale URL check
const staleFiles = [
  "README.md",
  "package.json",
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  "playground.html"
];
for (const rel of staleFiles) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    const content = fs.readFileSync(full, "utf8");
    if (content.includes("palamut62/desktop-ui-design-skills-pack")) {
      fail(`stale repo URL found in ${rel}`);
    }
  }
}

// ALL_SKILLS.md check
if (!fs.existsSync(allSkillsPath)) {
  fail("missing ALL_SKILLS.md");
} else {
  const allSkillsText = fs.readFileSync(allSkillsPath, "utf8");
  if (allSkillsText.replace(/\r\n/g,"\n") !== require("./sync-all-skills").replace(/\r\n/g,"\n")) fail("Run node scripts/sync-all-skills.js");
  for (const skill of skills) {
    const num = skill.slice(0, 2);
    if (!allSkillsText.includes(`Skill ${num}`)) {
      fail(`ALL_SKILLS.md is missing Skill ${num}`);
    }
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
}

console.log(`validate: ok (${skills.length} skills, version ${expectedVersion})`);
