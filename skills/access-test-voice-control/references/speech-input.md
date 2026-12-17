# Speech input and observation

Use the real macOS Voice Control service. Synthetic speech can reach it through BlackHole, or use another working speech-input tool. Keep the visible browser window in front. Do not replace speech activation with Playwright clicks or field filling.

The existing `scripts/vc-lib.mjs` module supplies optional helpers for a persistent Node/browser session:

```js
const { speak, commandCounts, diffCounts } = await import("<skill dir>/scripts/vc-lib.mjs");
const before = commandCounts();
speak("Click Continue", { device: "BlackHole 2ch", voice: "Samantha", rate: 170 });
// Wait for the expected page effect with the browser tool before reading the result.
const recognized = diffCounts(before, commandCounts());
```

`<skill dir>` is the installed Voice Control skill folder. Reuse the working device and voice from setup. The helper speaks through macOS `say`; it does not need the umbrella or a custom browser driver. Use the browser tools to observe the resulting URL, focused field, value, or visible state.

Counters are diagnostic evidence, not proof that the intended control acted. `Dictation.*` can be expected when entering text. Empty counters do not prove the page is defective. Compare the phrase, page effect, and a known good command.

Use a desktop screenshot tool to inspect Voice Control's numbers, names, or grid. A page screenshot does not capture system overlays. If desktop capture is unavailable, report that limit rather than guessing an overlay target.

Record pointer or keyboard recovery explicitly. Do not call a forced click, direct field fill, or programmatic focus a speech action. If speech routing or foreground control is unavailable, report the blocker and point to [setup](../../access-test-setup/SKILL.md).
