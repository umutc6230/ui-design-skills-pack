const {test} = require("node:test");
const assert = require("node:assert/strict");
const {spawnSync} = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const cli = path.resolve(__dirname,"install-apply.js");
const [first, second] = require("../manifests/skills.json").skills.map(s => s.id);
function setup(t) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),"ui-pack-")));
  t.after(() => fs.rmSync(cwd,{recursive:true,force:true}));
  const root = path.join(cwd,".cursor","skills");
  const record = path.join(root,".desktop-ui-design-skills-state.json");
  function run(...args) {
    const fail = args[0] === "fail";
    if (fail) args.shift();
    if (args[0] !== "design") args.unshift("--target","cursor");
    const result = spawnSync(process.execPath,[cli,...args],{cwd,encoding:"utf8"});
    assert.equal(result.status,fail ? 1 : 0,result.stderr);
    return result.stdout;
  }
  return {run,root,record,state:()=>JSON.parse(fs.readFileSync(record,"utf8"))};
}
test("selective installs merge and uninstall retains the rest", t=>{
  const {run,state,record,root} = setup(t);
  run("--dry-run","--skills","01");
  assert.ok(!fs.existsSync(root));
  run("--skills","1");
  run("--skills","02,02");
  run("--skills","1");
  assert.deepEqual(state().skills,[first,second]);
  run("--uninstall","--skills","1");
  assert.deepEqual(state().skills,[second]);
  run("--uninstall");
  assert.ok(!fs.existsSync(record));
});
test("preflight protects unrelated folders even during full uninstall", t=>{
  const {run,root} = setup(t);
  const file = path.join(root,second,"custom.txt");
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,"mine");
  run("fail","--skills","1,2");
  assert.ok(!fs.existsSync(path.join(root,first)));
  run("--uninstall");
  assert.equal(fs.readFileSync(file,"utf8"),"mine");
});
test("local edits and damaged records fail closed", t=>{
  const {run,root,record} = setup(t);
  run("--skills","1");
  const file = path.join(root,first,"SKILL.md");
  fs.writeFileSync(file,"custom");
  run("fail","--uninstall");
  run("fail","--skills","1");
  fs.writeFileSync(record,"{");
  run("fail","--uninstall");
  assert.equal(fs.readFileSync(file,"utf8"),"custom");
});
test("rejects linked destinations and empty selections", t=>{
  const {run,root} = setup(t);
  run("fail","--skills",",");
  fs.mkdirSync(root,{recursive:true});
  fs.symlinkSync(root,path.join(root,first),"junction");
  run("fail","--skills","1");
});
test("additional files block removal and preserve the original record", t=>{
  const {run,root,state} = setup(t);
  run("--skills","1");
  fs.writeFileSync(path.join(root,first,"notes.md"),"mine");
  run("fail","--uninstall");
  assert.deepEqual(state().skills,[first]);
});
test("all installer targets support isolated dry runs", t=>{
  const {run} = setup(t);
  for (const target of ["claude-project","codex-project","cursor"]) {
    const plan = JSON.parse(run("--target",target,"--json","--dry-run")).plan;
    assert.equal(plan.target,target);
    assert.equal(plan.selectedSkills.length,require("../manifests/skills.json").skills.length);
    assert.ok(!fs.existsSync(plan.installRoot));
  }
});
test("nested and flat targets are independent", t=>{
  const {run,state} = setup(t);
  run("--skills","01");
  run("--nested","--skills","2");
  run("--nested","--uninstall");
  assert.deepEqual(state().skills,[first]);
});
test("route, mix, save, recall and color exports", t=>{
  const {run} = setup(t);
  const design = (...args)=>run("design",...args);
  assert.match(JSON.parse(design("route","GIS harita"))[0].id,/^40-/);
  const mix = JSON.parse(design("mix","9","36"));
  assert.match(mix.layout,/^09-/);
  assert.match(mix.theme,/^36-/);
  design("save","9","36");
  assert.deepEqual(JSON.parse(design("recall")),mix);
  run("fail","design","save","1");
  for(const [type,expected] of Object.entries({css:"--ui-",flutter:"Color(",wpf:"ResourceDictionary",tailwind:"module.exports"})) {
    assert.ok(design("tokens","2",type).includes(expected));
  }
  assert.ok(JSON.parse(design("audit")).every(r=>r.pass));
});
