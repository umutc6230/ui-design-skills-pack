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
  return [...new Set(requested)];
}

function copyDirectory(source, destination) {
  fs.rmSync(destination, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.cpSync(source, destination, { recursive: true });
}

function createPlan(options) {
  if (!TARGETS[options.target]) {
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

function applyPlan(plan) {
  if (plan.action === "uninstall") {
    for (const operation of plan.operations) {
      fs.rmSync(operation.destination, { recursive: true, force: true });
    }
    if (fs.existsSync(plan.installStatePath)) {
      try {
        const state = JSON.parse(fs.readFileSync(plan.installStatePath, "utf8"));
        const remaining = (state.skills || []).filter((s) => !plan.selectedSkills.includes(s));
        if (remaining.length === 0) {
          fs.rmSync(plan.installStatePath, { force: true });
        } else {
          state.skills = remaining;
          state.updatedAt = new Date().toISOString();
          fs.writeFileSync(plan.installStatePath, JSON.stringify(state, null, 2));
        }
      } catch {
        fs.rmSync(plan.installStatePath, { force: true });
      }
    }
    return plan;
  }

  for (const operation of plan.operations) {
    copyDirectory(operation.source, operation.destination);
  }

  fs.mkdirSync(plan.installRoot, { recursive: true });
  fs.writeFileSync(plan.installStatePath, JSON.stringify({
    packageId: plan.packageId,
    target: plan.target,
    nested: plan.nested,
    installedAt: new Date().toISOString(),
    skills: plan.selectedSkills
  }, null, 2));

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
    if (options.dryRun) {
      if (options.json) {
        console.log(JSON.stringify({ dryRun: true, plan }, null, 2));
      } else {
        printPlan(plan, true);
      }
      return;
    }

    const result = applyPlan(plan);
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
