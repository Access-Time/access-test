// Speech helpers for Voice Control walkthroughs and vc-check.mjs: speech, Voice Control's counters, and window focus.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";

// Playwright from the current folder first, then the shared runtime (~/.cache/access-test/playwright).
export const RUNTIME = process.env.ACCESS_TEST_PLAYWRIGHT ?? join(homedir(), ".cache", "access-test", "playwright");
export function loadPlaywright() {
  for (const base of [process.cwd(), RUNTIME]) {
    const require = createRequire(join(base, "noop.js"));
    for (const name of ["playwright", "@playwright/test"]) {
      try {
        return require(name);
      } catch {}
    }
  }
  throw new Error(`Playwright not found in ${process.cwd()} or ${RUNTIME}. Use access-test-setup for the install steps.`);
}

export const hasDevice = (device) => execFileSync("say", ["-a", "?"]).toString().toLowerCase().includes(String(device).toLowerCase());

// Speak into the audio device. The time limit keeps a missing or stuck device from blocking the caller.
export function speak(text, { device = "BlackHole 2ch", voice = "Samantha", rate = 170 } = {}) {
  execFileSync("say", ["-a", String(device), "-v", String(voice), "-r", String(rate), text], { timeout: 30_000 });
}

// Voice Control's per-command counters. They go up when it runs a command (System.PressItem) or types (Dictation.*).
const PREFS = "com.apple.speech.recognition.AppleSpeechRecognition.prefs";
export function commandCounts() {
  try {
    const xml = execFileSync("defaults", ["export", PREFS, "-"], { timeout: 10_000 });
    return JSON.parse(execFileSync("plutil", ["-extract", "DictationIMCommandCounts", "json", "-o", "-", "-"], { input: xml, timeout: 10_000 }).toString());
  } catch {
    return {};
  }
}
export const diffCounts = (before, after) =>
  Object.fromEntries(Object.entries(after).filter(([k, v]) => v !== (before[k] ?? 0)).map(([k, v]) => [k, v - (before[k] ?? 0)]));

// Bring the browser window to the front. WebKit starts through a shell script (pw_run.sh), so the window
// belongs to a child process. Needs Accessibility permission for the agent's host app.
export function bringToFront(rootPid) {
  if (!rootPid) return false;
  let children = [];
  try {
    children = execFileSync("pgrep", ["-P", String(rootPid)], { encoding: "utf8", timeout: 5000 }).split("\n").filter(Boolean);
  } catch {}
  for (const pid of [rootPid, ...children]) {
    try {
      execFileSync("osascript", ["-e", `tell application "System Events" to set frontmost of (first process whose unix id is ${pid}) to true`], { stdio: "ignore", timeout: 5000 });
      return true;
    } catch {}
  }
  return false;
}

// Chromium only: after Playwright opens about:blank, macOS focus stays in the address bar, so dictation lands
// there. A real click on the page's lower-left corner moves it into the page. WebKit does not need this.
export async function focusPageNatively(page) {
  const point = await page.evaluate(() => ({
    x: Math.round(window.screenX + 10),
    y: Math.round(window.screenY + (window.outerHeight - window.innerHeight) + window.innerHeight - 10),
  }));
  try {
    execFileSync("osascript", ["-e", `tell application "System Events" to click at {${point.x}, ${point.y}}`], { stdio: "ignore", timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}
