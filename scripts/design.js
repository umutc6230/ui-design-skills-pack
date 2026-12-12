const fs = require("node:fs");
const path = require("node:path");
const { skills } = require("../manifests/skills.json");
const memory = ".ui-design.json";
const words = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  .replaceAll("ı", "i").split(/[^a-z0-9]+/).filter(w => w.length > 1);
const read = skill => fs.readFileSync(path.join(__dirname, "..", "skills", skill.id, "SKILL.md"), "utf8");
function find(id) {
  const item = skills.find(s => s.id === id || s.id.startsWith(String(id).padStart(2, "0") + "-"));
  if (!item) throw Error("Unknown style: " + id);
  return item;
}
function route(query) {
  const terms = [...new Set(words(query))];
  const ranked = skills.map(skill => {
    const title = words(skill.name + " " + skill.category);
    const desc = words(read(skill).split("\n")[2]);
    const score = terms.reduce((n, t) => n + (title.includes(t) ? 4 : desc.includes(t) ? 1 : 0), 0);
    return { id: skill.id, score };
  }).filter(s => s.score).sort((a,b) => b.score - a.score);
  if (!ranked.length) throw Error("No keyword match. Specify a workflow or style.");
  return ranked.slice(0,3);
}

function contrast(a,b) {
  function luminance(hex) {
    const rgb = hex.slice(1).match(/../g).map(pair => parseInt(pair,16)/255)
      .map(c => c <= .04045 ? c/12.92 : ((c+.055)/1.055)**2.4);
    return rgb[0]*.2126 + rgb[1]*.7152 + rgb[2]*.0722;
  }
  const x = luminance(a), y = luminance(b);
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}

function palette(skill) {
  const colors = read(skill).split("## Renk paleti")[1].split("###")[0].match(/#[\da-f]{6}/gi);
  const best = background => [...colors].sort((a,b) => contrast(b,background)-contrast(a,background))[0];
  const canvas = colors[0];
  const text = best(canvas);
  const accent = colors.find(c => c !== text && contrast(c,canvas) >= 3 &&
    contrast(c,best(c)) >= 4.5) || text;
  return { canvas, text, accent, onAccent: best(accent) };
}

function format(tokens, type = "json") {
  const entries = Object.entries(tokens);
  switch (type) {
    case "json": return JSON.stringify(tokens,null,2);
    case "css": return ":root {\n" + entries.map(([k,v]) => "  --ui-"+k+": "+v+";").join("\n")+"\n}";
    case "tailwind": return "module.exports = { theme: { extend: { colors: "+JSON.stringify(tokens)+" } } };";
    case "flutter": return "import 'dart:ui';\n"+entries.map(([k,v])=>"const ui"+k[0].toUpperCase()+k.slice(1)+" = Color(0xFF"+v.slice(1)+");").join("\n");
    case "wpf": return '<ResourceDictionary xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">\n'+entries.map(([k,v])=>'  <SolidColorBrush x:Key="'+k+'" Color="'+v+'"/>').join("\n")+"\n</ResourceDictionary>";
    default: throw Error("Unknown output format");
  }
}
function mix(primary, visual) {
  const layout = find(primary);
  const theme = find(visual || primary);
  const typography = read(theme).split("## Tipografi")[1].split("## Yerleşim sistemi")[0].trim();
  return {layout: layout.id, theme: theme.id, typography, tokens: palette(theme)};
}
module.exports = function design([cmd, ...args]) {
  let result;
  switch(cmd) {
    case "route": result = route(args.join(" ")); break;
    case "tokens": result = format(palette(find(args[0])),args[1]); break;
    case "mix": result = mix(...args); break;
    case "save":
      result = mix(...args);
      fs.writeFileSync(memory, JSON.stringify(result,null,2)+"\n",{flag:"wx"});
      break;
    case "recall": {
      const state = JSON.parse(fs.readFileSync(memory,"utf8"));
      result = mix(state.layout,state.theme);
      break;
    }
    case "audit":
      result = skills.filter(s => !args.length || s === find(args[0])).map(s => {
        const p = palette(s);
        const text = contrast(p.text,p.canvas), label = contrast(p.onAccent,p.accent), control = contrast(p.accent,p.canvas);
        return {id:s.id, text, label, control, pass:text>=4.5 && label>=4.5 && control>=3};
      });
      if (result.some(r => !r.pass)) process.exitCode = 1;
      break;
    case undefined:
    case "--help":
      result = "design route <brief> | mix <layout> <theme> | tokens <id> [css|json|tailwind|flutter|wpf] | save <layout> [theme] | recall | audit [id]";
      break;
    default: throw Error("Unknown design command");
  }
  console.log(typeof result === "string" ? result : JSON.stringify(result,null,2));
};
