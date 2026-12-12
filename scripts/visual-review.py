"""Optional local browser review. Requires Playwright for Python and Pillow."""
import argparse
import json
from pathlib import Path

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("page", help="Trusted HTML file or local development URL")
parser.add_argument("output", type=Path)
parser.add_argument("--before", type=Path)
parser.add_argument("--channel", help="e.g. msedge or chrome")
args = parser.parse_args()
url = args.page if args.page.startswith(("http://localhost:", "http://127.0.0.1:")) else Path(args.page).resolve(strict=True).as_uri()
args.output.mkdir(parents=True, exist_ok=True)
if args.before and args.before.resolve() == args.output.resolve():
    parser.error("Keep before and after directories separate")

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel=args.channel)
    report = {}
    for width, height in [(390, 844), (1440, 900)]:
        name = f"{width}.png"
        page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.goto(url)
        page.evaluate("document.fonts.ready")
        page.screenshot(path=args.output / name, animations="disabled")
        issues = page.evaluate("""() => {
          const visible = s => [...document.querySelectorAll(s)].filter(el => el.getClientRects().length);
          const named = el => el.innerText?.trim() || el.getAttribute('aria-label') ||
            el.getAttribute('aria-labelledby') || el.labels?.length || el.title || el.querySelector('img[alt]');
          return {
            horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
            unnamedControls: visible('button,a[href],input,select,textarea').filter(el => !named(el)).length,
            missingAlt: visible('img:not([alt])').length,
            clippedText: visible('h1,h2,h3,p,button,label').filter(el =>
              el.clientWidth && el.scrollWidth > el.clientWidth+1 && getComputedStyle(el).overflowX === 'hidden').length
          };
        }""")
        page.keyboard.press("Tab")
        issues["noTabStop"] = page.evaluate("document.activeElement === document.body")
        issues["scriptErrors"] = errors
        result = {"checks": issues, "passed": sum(not v for v in issues.values()), "total": len(issues)}
        if args.before:
            old = Image.open(args.before / name).convert("RGB")
            new = Image.open(args.output / name).convert("RGB")
            if old.size != new.size:
                raise ValueError("Viewport sizes differ")
            diff = ImageChops.difference(old, new)
            diff.save(args.output / ("diff-" + name))
            result["changedBounds"] = diff.getbbox()
            pair = Image.new("RGB", (2 * width, height))
            pair.paste(old)
            pair.paste(new, (width, 0))
            pair.save(args.output / ("compare-" + name))
        report[width] = result
        page.close()
    browser.close()
text = json.dumps(report, indent=2)
(args.output / "audit.json").write_text(text, encoding="utf-8")
print(text)
