// Write a Playwright `run-code` snippet that runs axe-core on the current page.
// The snippet embeds the axe-core source and injects it with page.evaluate, so a
// strict Content-Security-Policy on the app does not block it, and the scan runs
// in the flow's own browser session (login, form state, open dialogs).
//
// Usage:
//   node axe-snippet.mjs [--axe <axe.min.js>] [--out <file>] [--best-practice] [--include <css>]
// Prints the snippet path. Then run:
//   playwright-cli -s=<session> --raw run-code --filename=<snippet> > <setup folder>/scan/<n>-<screen>.json

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const candidates = [
  opt("--axe"),
  process.env.AXE_CORE_PATH,
  join(homedir(), ".cache/access-test/playwright/node_modules/axe-core/axe.min.js"),
].filter(Boolean);
const axePath = candidates.find((p) => existsSync(p));
if (!axePath) {
  console.error(
    "axe-core not found. Checked:\n  " +
      candidates.join("\n  ") +
      "\nInstall it through access-test-setup, or pass --axe <path to axe.min.js>.",
  );
  process.exit(1);
}

const source = readFileSync(axePath, "utf8");
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
if (args.includes("--best-practice")) tags.push("best-practice");
const include = opt("--include") ?? null;
const out = opt("--out") ?? join(tmpdir(), "access-test-axe-snippet.js");

const snippet = `async page => {
  const AXE = ${JSON.stringify(source)};
  const TAGS = ${JSON.stringify(tags)};
  const INCLUDE = ${JSON.stringify(include)};
  const frameErrors = [];
  // Inject into every frame. Main frame last, so child frames can answer it.
  for (const frame of [...page.frames()].reverse()) {
    try {
      await frame.evaluate(src => { if (!window.axe) (0, eval)(src); }, AXE);
    } catch (e) {
      frameErrors.push({ frame: frame.url(), error: String(e.message || e).slice(0, 200) });
    }
  }
  const raw = await page.evaluate(async ({ tags, include }) => {
    return await window.axe.run(include || document, {
      runOnly: { type: "tag", values: tags },
      resultTypes: ["violations", "incomplete"],
    });
  }, { tags: TAGS, include: INCLUDE });
  const pick = rules => rules.map(r => ({
    id: r.id,
    impact: r.impact,
    help: r.help,
    helpUrl: r.helpUrl,
    tags: r.tags.filter(t => /^wcag\\d|^best-practice$/.test(t)),
    count: r.nodes.length,
    examples: r.nodes.slice(0, 5).map(n => ({
      target: n.target,
      html: n.html.slice(0, 200),
      summary: (n.failureSummary || n.any.concat(n.all, n.none).map(c => c.message).join("; ")).slice(0, 400),
    })),
  }));
  return {
    url: page.url(),
    title: await page.title(),
    viewport: page.viewportSize(),
    axe: raw.testEngine.version,
    tags: TAGS,
    include: INCLUDE,
    violations: pick(raw.violations),
    needsReview: pick(raw.incomplete),
    frameErrors,
  };
}
`;

writeFileSync(out, snippet);
console.log(out);
