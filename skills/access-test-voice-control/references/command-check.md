## Command check

`<skill dir>` is the `access-test-voice-control` folder. Use the umbrella's assigned output folder and window size. Assume Voice Control, audio routing, speech generation, and desktop permissions are already set up. If setup fails, stop and report a setup blocker with the exact error when available. Point to [access-test-setup](../../access-test-setup/SKILL.md); do not troubleshoot setup or count the blocker as an app defect.

Write the phrases a real user says, from the **visible** text on screen. Never copy the accessible name from the code: that hides the bug this skill finds.

```json
[
  { "say": "Click Sign in", "expect": { "click": "button[type=submit]" } },
  { "say": "jane at example dot com", "sayFirst": ["Click Email"], "expect": { "value": { "selector": "#email", "contains": "example" } } },
  { "say": "Click Pricing", "expect": { "click": "a", "url": "/pricing" } }
]
```

| Field | Meaning |
| --- | --- |
| `say` | The phrase under test |
| `sayFirst` | Phrases spoken before it, not under test (for example "Click Email" to focus a field) |
| `label` | Row name in the report. Set it when two rows say the same phrase. |
| `setup` | `{ "focus": "#id" }` or `{ "click": "#id" }` done by Playwright before speaking |
| `expect.click`, `expect.focus` | Element id (when the page has that id) or CSS selector that must get the event |
| `expect.value` | `{ selector, contains }`: the field value after dictation |
| `expect.key` | The page got that key, for example `"Tab"` |
| `expect.url` | Regex on the page URL after the command. Add `click` too so `--simulate` can test it. |
| `expect.counter` | Regex on Voice Control counter names, for overlays and other commands with no page effect |
| `expect.heard` | `true`: only require that Voice Control counted a command |

```sh
node <skill dir>/scripts/vc-check.mjs --url <page> --commands <setup folder>/commands.json --tries 3 --out <setup folder>/check
```

Options: `--width 1280 --height 800` (laptop default), `--tries` (3), `--state <storageState.json>` (signed in), `--browser chromium` (clicks work; dictation lands in Chromium's address bar), `--device`, `--voice`, `--rate` (`say -v '?'` for voices), `--settle` (2500 ms), `--simulate --headless` (Playwright does the expected action and nothing is spoken: test the command file first). Each try reloads the URL and takes 6–8 s: tell the user the length first.

| Verdict | Meaning |
| --- | --- |
| `acted` | The expected effect happened |
| `wrong` | Something else happened (another element, another command) |
| `heard` | Voice Control ran a command, but the page did not change |
| `dictated` | Voice Control took the phrase as text: it found no control with that name |
| `not-heard` | Nothing changed |
| `skipped` | `--simulate` only: the check needs real Voice Control |

Synthetic speech gives some false failures. A command passes when most tries act. When a command fails, run a control command on a good element in the same run ("Click Pricing"). When the control works, the failure belongs to the page.

**Done when** every command has its tries and `report.md` is written. Report actual phrases, page effects, recognition evidence, and limits. A simulated result does not prove that Voice Control works.
