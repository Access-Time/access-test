# Access Test

Agent skills that test a running web app through a user scenario. Give the agent a goal and a start URL. It tests the flow, checks negative cases, and reports issues with evidence.

Flows default to a **1280 × 800 browser viewport**. The scenario skill selects sizes; the umbrella passes them to each flow and stores the results. Pointer input is the default when no input method is named.

## Purpose and limits

These skills do not replace human testers. They help a team find additional issues and stop changes from adding new ones. For example:

- Run a scenario after a change or before a release to catch regressions.
- Check that a fix works with each input method.
- Find issues early, before a manual review.

An agent follows the scenario and these instructions. It does not use assistive technology the way an experienced user does. It can miss issues, and it can report issues that are not real. A person must review each report. A run with no issues does not show that the app is accessible or conforms to WCAG.

Continue to test with people, including people who use assistive technology every day, and to get expert accessibility audits.

## Skills

| Skill | Responsibility |
| --- | --- |
| [access-test](skills/access-test/SKILL.md) | Run the agreed scenario across input methods and sizes. |
| [access-test-scenario](skills/access-test-scenario/SKILL.md) | Clarify the goal one question at a time and prepare the scenario and route. |
| [access-test-report](skills/access-test-report/SKILL.md) | Gather reports, group issues, merge confirmed duplicates, and write the combined report. |
| [access-test-pointer](skills/access-test-pointer/SKILL.md) | Complete the scenario with a pointer and normal typing. |
| [access-test-scan](skills/access-test-scan/SKILL.md) | Run axe-core and contrast checks on each screen state that a flow reaches. |
| [access-test-keyboard](skills/access-test-keyboard/SKILL.md) | Complete the scenario with keys. Check control keys and focus. |
| [access-test-voice-control](skills/access-test-voice-control/SKILL.md) | Complete the scenario with real macOS Voice Control. Check spoken commands and dictation. |
| [access-test-voice-over](skills/access-test-voice-over/SKILL.md) | Test with real VoiceOver on macOS. Check spoken output and recovery. |
| [access-test-nvda](skills/access-test-nvda/SKILL.md) | Test with real NVDA on Windows. Check spoken output, browse/focus modes, and recovery. |
| [access-test-setup](skills/access-test-setup/SKILL.md) | Prepare the platform screen reader, then verify methods on the demo website. |

Every flow first tries to finish with valid data (happy pass). A short exploratory pass on reachable screens then tests required fields, invalid input, correction, and relevant cancel or back actions. Reports present confirmed issues and relevant limits, without negative-check tables or successful-check summaries. Deeper error simulation follows the user's scope and side-effect limits. There is no separate stress skill.

The pointer flow also runs `access-test-scan` on each screen state it reaches. The scan runs axe-core in the same browser session, so it also covers screens behind a login or an earlier step. It then checks the contrast cases that axe cannot decide, and non-text contrast. Automated rules find only part of the possible issues, so the scan does not replace the flow skills.

## Install and setup

1. Install the skills:

   ```sh
   npx skills add Access-Time/access-test
   ```

2. Ask the agent to run `access-test-setup`. It guides you through the setup and asks permission before it makes changes.

The flow skills work best with Microsoft's [Playwright CLI skill](https://github.com/microsoft/playwright-cli). It is recommended, not required. Setup offers to install it.

## Sizes and results

| Profile | Viewport |
| --- | --- |
| Laptop (default; `desktop` is a compatible alias) | 1280 × 800 |
| Tablet | 810 × 1080 |
| Mobile | 393 × 659 |
| Large text | 1280 × 800, 200% text |
| Mobile, large text | 393 × 659, 200% text |

Request Quick for pointer layout and text-size checks on reached screens. Request Full for the scenario across devices and input methods. A narrow desktop screen reader window tests that layout; it does not simulate a mobile screen reader.

Run files use this layout:

```text
~/.access-test/<project>/<YYYY-MM-DD>/
├── audit.md               # only when several scenarios are combined
└── <goal-slug>/           # goal folder
    ├── scenario.md        # from access-test-scenario
    ├── report.md          # combined report from access-test-report
    └── <method>-<size>/   # one setup folder per flow run, for example keyboard-laptop
        ├── report.md      # flow report
        ├── scan/          # axe-core result files, when the scan ran
        └── <evidence>
```

A user-supplied output folder replaces the goal folder. The umbrella creates the setup folders. Direct flow skills use the output folder supplied by the user or caller. Run files stay outside the app repository by default.

| Path | Contents |
| --- | --- |
| `~/.cache/access-test/playwright` | Shared Playwright runtime and axe-core |
| `~/.cache/access-test/screen-reader` | Local Guidepup packages, when needed |

## Reports

Each flow supplies its short report and evidence. `access-test-report` gathers these reports, groups related findings, and merges only confirmed duplicates. It preserves evidence from each affected method and size. Audits produce a combined scenario report with compact Coverage counts, unique issues ordered by severity, reproduction steps, evidence, limits, and next steps. Shared issues appear once and name all affected setups. Each issue embeds its screenshots and links its other evidence with paths relative to the goal folder. Evidence stays in the setup folders, so you can share the goal folder as one unit. The report skill writes the combined `report.md` to the goal folder. If separate scenario reports are requested, `audit.md` links them and records audit-wide unique issue counts.

Each flow uses its short Markdown issue template. The report skill uses the [combined report template](skills/access-test-report/references/report-template.md). Keep exploratory records and full walkthroughs out of the combined report unless they explain a finding or material limit.

## Contribute

See the [contribution guide](CONTRIBUTING.md) for bug reports, development setup, checks, and pull requests.

Negative-check sources are listed in [credits](skills/access-test-scenario/references/negative-scenarios-credits.md).

## License

[MIT](LICENSE)
