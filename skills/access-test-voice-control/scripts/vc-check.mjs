#!/usr/bin/env node
// Speak Voice Control commands into a virtual microphone and record what happened.
//
//   say -a <device> "<command>"  →  BlackHole  →  Voice Control (mic set to BlackHole)  →  the front app
//
// Usage (Playwright from the current folder or ~/.cache/access-test/playwright):
//   node vc-check.mjs [--url <page>] [--commands <file.json>] [--tries 3] [--device "BlackHole 2ch"]
//     [--voice Samantha] [--rate 170] [--settle 2500] [--out <dir>] [--browser webkit] [--executable <path>]
//     [--width 1280] [--height 800] [--state <storageState.json>] [--simulate] [--headless]
//
// --url defaults to the bundled access-test-voice-control/fixtures/command-check.html.
// --device "MacBook Pro Speakers" plays aloud instead; Voice Control on its Automatic mic may then hear the
//   speakers. That needs no BlackHole, but a quiet room.
// --simulate does the expected action with Playwright instead of speaking. It tests this harness, not Voice Control.
//
// --state loads a Playwright storage state (a saved login) for the app under test.
// The script injects its own event logger into every page, so any app works (no test hooks needed).
//
// Each command: { "say": "Click Continue", "expect": { "click": "continue" } , "setup": { "focus": "#name" } }
//   expect.click / expect.focus: element id ("continue", when the page has that id) or CSS selector ("a", "button[type=submit]")
//     that must get the event
//   expect.url: regex the page URL must match after the command (links, route changes). Add "click" too
//     if --simulate should press it.
//   expect.input: { "target": "name", "value": "hello" }
//   expect.value: { "selector": "#name", "contains": "hello" } — read the field value (typing, dictation)
//   expect.counter: regex on Voice Control counter names, e.g. "PressItem" or "HideLabels"
//   expect.key: "Tab" — the page got that key (keydown). Where focus goes next depends on macOS keyboard settings.
//   expect.heard: true — only require that Voice Control counted a command
//   sayFirst: ["Click Name"] — spoken before the command, not under test
//   setup: { "focus": "#id" } (DOM focus only) or { "click": "#id" } (Playwright click)
// Verdict per try:
//   acted      the page shows the expected event
//   wrong      the page changed, but not as expected
//   heard      Voice Control counted a command, but the page did not change
//   dictated   Voice Control took the words as dictation, not as a command (no target matched)
//   not-heard  nothing changed
//   skipped    --simulate only: the check needs real Voice Control
// Voice Control's command counters (DictationIMCommandCounts in its preferences) show which command kind it ran.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { bringToFront as front, commandCounts, diffCounts, focusPageNatively, hasDevice, loadPlaywright, speak as say } from "./vc-lib.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return fallback;
  return argv[i + 1] === undefined || argv[i + 1].startsWith("--") ? true : argv[i + 1];
};

const DEFAULT_COMMANDS = [
  { say: "Click Continue", expect: { click: "continue" } },
  { say: "Click Pricing", expect: { click: "pricing" } },
  { say: "Click Name", expect: { focus: "name" } },
  // Dictation: focus the field by voice, then say the text alone. ("Type hello" inserts nothing.)
  { say: "hello world", label: "4. Dictate into Name", sayFirst: ["Click Name"], expect: { value: { selector: "#name", contains: "hello" } } },
  { say: "Press Tab key", sayFirst: ["Click Name"], expect: { key: "Tab" } },
  // Label not in name: a real speech user says "Click Send". Expect a failure on this page (WCAG 2.5.3).
  { say: "Click Send", expect: { click: "send" } },
  // Not a real control: Voice Control may offer no command for it.
  { say: "Click Open card", expect: { click: "card" } },
  // "Show numbers" alone opens the Numbers app when it is installed. "Show numbers continuously" is safe.
  { say: "Show numbers continuously", expect: { counter: "ShowElementNumbers" } },
  { say: "Hide numbers", sayFirst: ["Show numbers continuously"], expect: { counter: "HideLabels" } },
];

const url = opt("url", new URL("../fixtures/command-check.html", import.meta.url).href);
const commands = opt("commands") ? JSON.parse(readFileSync(resolve(opt("commands")), "utf8")) : DEFAULT_COMMANDS;
const tries = Number(opt("tries", 3));
const device = opt("device", "BlackHole 2ch");
const voice = opt("voice", "Samantha");
const rate = String(opt("rate", 170));
const settle = Number(opt("settle", 2500));
const simulate = opt("simulate") === true;
if (!simulate && !hasDevice(device)) {
  console.error(`Audio device "${device}" not found (say -a '?'). Install BlackHole or pass --device. Nothing was spoken.`);
  process.exit(1);
}
const out = resolve(opt("out", join(tmpdir(), "access-test-voice-control", `check-${Date.now()}`)));
mkdirSync(join(out, "shots"), { recursive: true });

const pw = loadPlaywright();
const browserName = opt("browser", "webkit");
const browserType = pw[browserName];
const headless = opt("headless") === true;
// launchServer gives the browser's process id, so the window can be brought to the front.
const server = await browserType.launchServer({ headless, executablePath: opt("executable") });
const browser = await browserType.connect(server.wsEndpoint());
const context = await browser.newContext({ viewport: { width: Number(opt("width", 1280)), height: Number(opt("height", 800)) }, storageState: opt("state") || undefined });

// Page events go to Node through a binding, so they survive navigations (a link that loads a new page).
let events = [];
await context.exposeBinding("__vcPush", (_source, entry) => events.push(entry));
await context.addInitScript(() => {
  if (window.__vcInstalled) return;
  window.__vcInstalled = true;
  const describe = (el) => {
    if (!el || !el.tagName) return "document";
    if (el.id) return el.id;
    const text = (el.getAttribute("aria-label") || el.innerText || el.value || "").trim().replace(/\s+/g, " ").slice(0, 30);
    return `${el.tagName.toLowerCase()}${text ? ` "${text}"` : ""}`;
  };
  const push = (type, el, extra) => {
    const entry = { at: Date.now(), type, target: describe(el), hit: !!el?.closest?.("[data-vc-expect]"), ...extra };
    window.__vcPush?.(entry);
    window.__vcOnEvent?.(entry);
  };
  document.addEventListener("click", (e) => push("click", e.target.closest("a,button,input,select,textarea,label,[role],[id]") || e.target), true);
  document.addEventListener("focusin", (e) => push("focus", e.target), true);
  document.addEventListener("input", (e) => push("input", e.target, { value: e.target.value }), true);
  document.addEventListener("keydown", (e) => push("key", e.target, { key: e.key }), true);
});
const page = await context.newPage();

// A target is an element id when the page has that id ("continue"), otherwise a CSS selector ("a", "button[type=submit]").
const toSelector = async (target) =>
  (await page.evaluate((t) => /^[A-Za-z][\w-]*$/.test(t) && !!document.getElementById(t), target)) ? `#${target}` : target;
async function markExpected(expect) {
  const target = expect.click ?? expect.focus;
  if (!target) return;
  const count = await page.locator(await toSelector(target)).evaluateAll((els) => {
    els.forEach((el) => el.setAttribute("data-vc-expect", ""));
    return els.length;
  });
  if (!count) console.error(`No element matches ${target}; this try can only be "wrong" or worse.`);
}

const bringToFront = () => (headless ? undefined : front(server.process()?.pid));

async function simulateExpected(expect) {
  if (expect.value) await page.locator(expect.value.selector).pressSequentially(expect.value.contains);
  else if (expect.click) await page.click(await toSelector(expect.click));
  else if (expect.focus) await page.focus(await toSelector(expect.focus));
  else if (expect.input) await page.keyboard.type(expect.input.value);
  else if (expect.key) await page.keyboard.press(expect.key);
}

function verdict(expect, events, heardCounts, value, url) {
  // Simulate mode cannot fake Voice Control's counters, and a URL needs a click to change.
  if (simulate && (expect.counter || expect.heard || (expect.url && !expect.click))) return "skipped";
  const kinds = Object.keys(heardCounts);
  const heard = kinds.length > 0;
  const dictatedOnly = heard && kinds.every((k) => k.startsWith("Dictation."));
  if (expect.value) {
    if ((value ?? "").toLowerCase().includes(expect.value.contains.toLowerCase())) return "acted";
    return value ? "wrong" : dictatedOnly ? "dictated" : heard ? "heard" : "not-heard";
  }
  if (expect.counter) return kinds.some((k) => new RegExp(expect.counter).test(k)) ? "acted" : dictatedOnly ? "dictated" : heard ? "wrong" : "not-heard";
  if (expect.heard) return heard ? "acted" : "not-heard";
  if (expect.url) {
    if (new RegExp(expect.url).test(url)) return "acted";
    return events.length ? "wrong" : dictatedOnly ? "dictated" : heard ? "heard" : "not-heard";
  }
  const ok = events.some((e) => {
    if (expect.click) return e.type === "click" && e.hit;
    if (expect.focus) return e.type === "focus" && e.hit;
    if (expect.key) return e.type === "key" && e.key === expect.key;
    if (expect.input) return e.type === "input" && e.target === expect.input.target && e.value?.toLowerCase().includes(expect.input.value.toLowerCase());
    return false;
  });
  if (ok) return "acted";
  if (events.length) return "wrong";
  return dictatedOnly ? "dictated" : heard ? "heard" : "not-heard";
}

const results = [];
let stopped = null;
try {
for (const [index, command] of commands.entries()) {
  const label = command.label ?? `${index + 1}. ${command.say}`;
  for (let t = 1; t <= tries; t++) {
    await page.goto(url, { waitUntil: "load" });
    bringToFront();
    // Chromium keeps macOS focus in its address bar; WebKit does not need the click (it could hit the page).
    if (browserName === "chromium" && !headless && !simulate && !(await focusPageNatively(page))) {
      console.error("Could not click into the page (Accessibility permission for the host app?). Dictation may go to the address bar.");
    }
    // The first command after launch was missed once (window not settled yet).
    if (results.length === 0) await page.waitForTimeout(1500);
    if (command.setup?.focus) await page.focus(command.setup.focus);
    if (command.setup?.click) await page.click(command.setup.click);
    const speak = (text) => say(text, { device, voice, rate });
    // Steps a real user speaks first (for example "Click Name"). They are not under test.
    for (const first of command.sayFirst ?? []) {
      if (!simulate) speak(first);
      await page.waitForTimeout(settle);
    }
    await markExpected(command.expect);
    await page.waitForTimeout(400);
    events = [];
    const before = commandCounts();
    const startedAt = Date.now();
    if (simulate) await simulateExpected(command.expect);
    else speak(command.say);
    await page.waitForTimeout(settle);
    const seen = events.filter((e) => e.at >= startedAt);
    const heardCounts = diffCounts(before, commandCounts());
    const value = command.expect.value ? await page.inputValue(command.expect.value.selector).catch(() => null) : undefined;
    const shot = join(out, "shots", `${results.length + 1}.png`);
    await page.screenshot({ path: shot }).catch(() => undefined);
    const result = { command: label, said: command.say, try: t, verdict: verdict(command.expect, seen, heardCounts, value, page.url()), heardCounts, value, events: seen.map(({ at, hit, ...e }) => e), url: page.url(), screenshot: shot };
    results.push(result);
    console.log(`${result.verdict.padEnd(9)} ${label.padEnd(22)} try ${t}  counters: ${JSON.stringify(heardCounts)}  events: ${result.events.map((e) => `${e.type}:${e.target}`).join(" ") || "-"}`);
  }
}
} catch (error) {
  // Keep the tries that ran: the results and report below are written either way.
  stopped = error.message.split("\n")[0];
  console.error(`Stopped early: ${stopped}`);
}

const summary = commands.map((c, index) => {
  const label = c.label ?? `${index + 1}. ${c.say}`;
  const rows = results.filter((r) => r.command === label);
  return { command: label, acted: rows.filter((r) => r.verdict === "acted").length, skipped: rows.filter((r) => r.verdict === "skipped").length, tries: rows.length, verdicts: rows.map((r) => r.verdict) };
});
writeFileSync(join(out, "results.json"), JSON.stringify({ url, browser: browserName, device, voice, rate, settle, simulate, stopped, at: new Date().toISOString(), summary, results }, null, 2));
console.log("\nSummary");
const score = (s) => (s.skipped === s.tries && s.tries ? "skipped" : `${s.acted}/${s.tries - s.skipped}`);
for (const s of summary) console.log(`  ${score(s).padEnd(7)} ${s.command}  (${s.verdicts.join(", ")})`);
const md = [
  `# Voice Control check`,
  ``,
  `${url} · ${browserName} · voice ${voice} at ${rate} · device ${device} · settle ${settle} ms${simulate ? " · SIMULATED (harness test, not Voice Control)" : ""}`,
  ...(stopped ? [``, `**Stopped early:** ${stopped}`] : []),
  ``,
  `| Command | Acted | Verdicts | Voice Control ran |`,
  `| --- | --- | --- | --- |`,
  ...summary.map((s) => {
    const ran = [...new Set(results.filter((r) => r.command === s.command).flatMap((r) => Object.keys(r.heardCounts)))].join(", ") || "-";
    return `| ${s.command} | ${score(s)} | ${s.verdicts.join(", ")} | ${ran} |`;
  }),
  ``,
  `Screenshots: shots/<n>.png, in run order. Details: results.json.`,
].join("\n");
writeFileSync(join(out, "report.md"), md + "\n");
console.log(`\n${join(out, "results.json")}\n${join(out, "report.md")}`);
await browser.close();
await server.close();
