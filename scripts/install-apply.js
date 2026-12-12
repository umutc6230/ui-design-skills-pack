#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const PACKAGE_ID = "desktop-ui-design-skills";
const PROJECT_ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(PROJECT_ROOT, "skills");

const TARGETS = {
  claude: {
    label: "Claude Code user install",
    root: () => path.join(os.homedir(), ".claude", "skills")
  },
  "claude-project": {
    label: "Claude Code project install",
    root: () => path.join(process.cwd(), ".claude", "skills")
  },
  codex: {
    label: "Codex user install",
    root: () => path.join(os.homedir(), ".codex", "skills")
  },
  "codex-project": {
    label: "Codex project install",
    root: () => path.join(process.cwd(), ".codex", "skills")
  },
  cursor: {
    label: "Cursor project install",
    root: () => path.join(process.cwd(), ".cursor", "skills")
  },
  opencode: {
    label: "OpenCode user install",
    root: () => path.join(os.homedir(), ".config", "opencode", "skills")
  },
  antigravity: {
    label: "Antigravity user install",
    root: () => path.join(os.homedir(), ".gemini", "antigravity", "skills")
  },
  agents: {
    label: "Universal agents user install",
    root: () => path.join(os.homedir(), ".agents", "skills")
  }
};

function usage() {
  return `
Desktop UI Design Skills installer

Usage:
  ui-design-skills --target <target> [--skills <ids>] [--nested] [--dry-run] [--json]
  ui-design-skills --target <target> --uninstall [--skills <ids>] [--nested] [--dry-run] [--json]
  ui-design-skills --list
  ui-design-skills design --help
  Product Owner: Umut Çelik | https://x.com/umutc6230 | https://github.com/umutc6230

Targets:
  claude          Install into ~/.claude/skills/<skill-id>
  claude-project  Install into ./.claude/skills/<skill-id>
  codex           Install into ~/.codex/skills/<skill-id>
  codex-project   Install into ./.codex/skills/<skill-id>
  cursor          Install into ./.cursor/skills/<skill-id>
  opencode        Install into ~/.config/opencode/skills/<skill-id>
  antigravity     Install into ~/.gemini/antigravity/skills/<skill-id>
  agents          Install into ~/.agents/skills/<skill-id>

Options:
  --skills <ids>  Comma-separated skill folder IDs or numbers.
                  Examples: 01-glassmorphism-dashboard,14-data-table-admin-ui
                  Examples: 1,14,16
  --nested        Install under a package subfolder (<target>/${PACKAGE_ID}/<skill-id>).
  --uninstall     Remove installed skills from the selected target.
  --dry-run       Print the plan without modifying files.
  --json          Emit machine-readable JSON.
  --list          List available skills.
  --help          Show this help.

Examples:
  ui-design-skills --target claude
  ui-design-skills --target codex --skills 4,15,16
  ui-design-skills --target antigravity --dry-run
  ui-design-skills --target claude --uninstall
`.trim();
}

function parseArgs(argv) {
  const args = argv.slice(2);
  const options = {
    target: "claude",
    skills: null,
    nested: false,
    uninstall: false,
    dryRun: false,
    json: false,
    list: false,
    help: false
  };

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--target") {
      options.target = args[++i];
    } else if (arg === "--skills") {
      const values = [];
      while (args[i + 1] && !args[i + 1].startsWith("--")) {
        values.push(args[++i]);
      }
      if (!values.length) {
        throw new Error("--skills requires at least one skill id");
      }
      options.skills = values.join(",");
    } else if (arg === "--profile") {
      const profile = args[++i];
      if (profile && profile !== "all") {
        throw new Error(`Unsupported profile "${profile}". Only "all" is available.`);
      }
    } else if (arg === "--nested") {
      options.nested = true;
    } else if (arg === "--uninstall" || arg === "--remove") {
      options.uninstall = true;
    } else if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--json") {
      options.json = true;
    } else if (arg === "--list") {
      options.list = true;
    } else if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return options;
}

function listSkills() {
  return fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function normalizeSkillId(input, available) {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (available.includes(trimmed)) return trimmed;

  const numeric = trimmed.padStart(2, "0");
  const match = available.find((skill) => skill.startsWith(`${numeric}-`));
  if (match) return match;

  throw new Error(`Unknown skill "${input}". Run --list to see available skills.`);
}

function selectSkills(skillArg, available) {
  if (!skillArg) return available;
  const requested = skillArg.split(",").map((item) => normalizeSkillId(item, available)).filter(Boolean);
  if (!requested.length) throw new Error("Empty skill selection");
  return [...new Set(requested)];
}

function createPlan(options) {
  if (!Object.hasOwn(TARGETS, options.target)) {
    throw new Error(`Unsupported target "${options.target}". Valid targets: ${Object.keys(TARGETS).join(", ")}`);
  }

  const available = listSkills();
  const selected = selectSkills(options.skills, available);
  const baseRoot = TARGETS[options.target].root();
  const installRoot = options.nested ? path.join(baseRoot, PACKAGE_ID) : baseRoot;
  const operations = selected.map((skill) => ({
    action: options.uninstall ? "remove" : "copy",
    skill,
    source: path.join(SKILLS_DIR, skill),
    destination: path.join(installRoot, skill)
  }));

  return {
    packageId: PACKAGE_ID,
    action: options.uninstall ? "uninstall" : "install",
    target: options.target,
    targetLabel: TARGETS[options.target].label,
    nested: options.nested,
    installRoot,
    selectedSkills: selected,
    operations,
    installStatePath: path.join(installRoot, `.${PACKAGE_ID}-state.json`)
  };
}

const crypto = require("node:crypto");
const legacy = require("../manifests/v0.2-hashes.json");
function digest(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n")).digest("hex");
}

function checkPath(file, directory) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return false;
  if (directory ? !stat.isDirectory() : !stat.isFile() || stat.nlink !== 1) {
    throw new Error("Unsafe path: " + file);
  }
  return true;
}

function prepare(plan) {
  for (let dir = plan.installRoot; dir !== path.dirname(dir); dir = path.dirname(dir)) {
    checkPath(dir, true);
  }
  const state = checkPath(plan.installStatePath, false)
    ? JSON.parse(fs.readFileSync(plan.installStatePath, "utf8"))
    : { packageId: PACKAGE_ID, target: plan.target, nested: plan.nested,
        installedAt: new Date().toISOString(), skills: [] };
  if (state.packageId !== PACKAGE_ID || state.target !== plan.target ||
      state.nested !== plan.nested || !Array.isArray(state.skills) ||
      state.skills.some(id => !listSkills().includes(id))) {
    throw new Error("Invalid install record. No changes made.");
  }
  if (state.hashes !== undefined && (!state.hashes || typeof state.hashes !== "object" || Array.isArray(state.hashes))) {
    throw new Error("Invalid hash record");
  }
  state.hashes ??= {};
  const owned = new Set(state.skills);
  plan.operations = plan.operations.filter(op => {
    const exists = checkPath(op.destination, true);
    if (!owned.has(op.skill)) {
      if (op.action === "remove") return false;
      if (exists) throw new Error("Unmanaged folder: " + op.destination);
    }
    if (exists) {
      const file = path.join(op.destination, "SKILL.md");
      if (!checkPath(file, false) || fs.readdirSync(op.destination).length !== 1 ||
          digest(file) !== (state.hashes[op.skill] ?? legacy[op.skill])) {
        throw new Error("Local changes protected: " + op.destination);
      }
    }
    op.exists = exists;
    if (op.action === "copy") op.hash = digest(path.join(op.source, "SKILL.md"));
    return true;
  });
  plan.selectedSkills = plan.operations.map(op => op.skill);
  return state;
}

function applyPlan(plan, state) {
  const owned = new Set(state.skills);
  for (const op of plan.operations) {
    const file = path.join(op.destination, "SKILL.md");
    if (op.action === "remove") {
      if (op.exists) {
        fs.unlinkSync(file);
        fs.rmdirSync(op.destination);
      }
      owned.delete(op.skill);
      delete state.hashes[op.skill];
    } else {
      fs.mkdirSync(op.destination, { recursive: true });
      const tmp = file + "." + crypto.randomUUID();
      fs.copyFileSync(path.join(op.source, "SKILL.md"), tmp, fs.constants.COPYFILE_EXCL);
      fs.renameSync(tmp, file);
      owned.add(op.skill);
      state.hashes[op.skill] = op.hash;
    }
    state.skills = [...owned].sort();
    state.updatedAt = new Date().toISOString();
    if (owned.size) {
      const tmp = plan.installStatePath + "." + crypto.randomUUID();
      fs.writeFileSync(tmp, JSON.stringify(state, null, 2), { flag: "wx" });
      fs.renameSync(tmp, plan.installStatePath);
    } else {
      fs.unlinkSync(plan.installStatePath);
    }
  }
  return plan;
}

function printPlan(plan, dryRun) {
  const modeLabel = plan.action === "uninstall"
    ? (dryRun ? "Dry-run uninstall plan" : "Applying uninstall plan")
    : (dryRun ? "Dry-run install plan" : "Applying install plan");

  console.log(`${modeLabel}:\n`);
  console.log(`Package: ${plan.packageId}`);
  console.log(`Target: ${plan.target} (${plan.targetLabel})`);
  console.log(`Install root: ${plan.installRoot}`);
  console.log(`Skills: ${plan.selectedSkills.length}`);
  console.log("\nFile operations:");
  for (const operation of plan.operations) {
    if (operation.action === "remove") {
      console.log(`- remove ${operation.destination}`);
    } else {
      console.log(`- ${operation.skill} -> ${operation.destination}`);
    }
  }
  if (!dryRun) {
    console.log(plan.action === "uninstall"
      ? `\nDone. Removed ${plan.selectedSkills.length} skill(s).`
      : `\nDone. Install-state written to ${plan.installStatePath}`);
  }
}

function main() {
  try {
    if (process.argv[2] === "design") return require("./design")(process.argv.slice(3));
    const options = parseArgs(process.argv);
    if (options.help) {
      console.log(usage());
      return;
    }

    if (options.list) {
      const skills = listSkills();
      if (options.json) {
        console.log(JSON.stringify({ skills }, null, 2));
      } else {
        console.log(skills.join("\n"));
      }
      return;
    }

    const plan = createPlan(options);
    const state = prepare(plan);
    if (options.dryRun) {
      if (options.json) {
        console.log(JSON.stringify({ dryRun: true, plan }, null, 2));
      } else {
        printPlan(plan, true);
      }
      return;
    }

    const result = applyPlan(plan, state);
    if (options.json) {
      console.log(JSON.stringify({ dryRun: false, result }, null, 2));
    } else {
      printPlan(result, false);
    }
  } catch (error) {
    process.stderr.write(`Error: ${error.message}\n\n${usage()}\n`);
    process.exit(1);
  }
}

main();
