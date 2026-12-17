---
name: access-test
description: Coordinate an agreed scenario across input methods and sizes. Use access-test-scenario to prepare it and access-test-report to consolidate the results.
---

# Access Test

Run the agreed scenario through the selected flow skills. Keep preparation in [access-test-scenario](../access-test-scenario/SKILL.md) and report consolidation in [access-test-report](../access-test-report/SKILL.md).

1. Reuse the agreed `scenario.md`, or use `access-test-scenario` to prepare it. Take the methods, sizes, data, reset method, and side-effect limits from that handoff. Do not repeat a settled interview or completed walkthrough. If preparation is blocked, report the reason before starting dependent runs.
2. Use the goal folder that holds `scenario.md`: `~/.access-test/<project>/<YYYY-MM-DD>/<goal-slug>/` by default, or the user's output folder. In it, create one setup folder per method and size, named `<method>-<size>` (for example `keyboard-laptop`). Run each flow skill as a subagent. In its prompt, state the goal, success evidence, start URL and state, scope, test data, side-effect limits, reset method, selected exploratory cases, browser, size, and the setup folder for evidence. Tell it to write evidence and helper files only in its setup folder and to link evidence with paths relative to that folder. Save its returned short report as `<setup folder>/report.md` with its evidence. The combined report goes to `<goal folder>/report.md`. Keep secrets outside reports.
3. Run only the agreed methods, in order: **pointer → keyboard → requested screen reader → Voice Control**. A single-method request starts there. Finish the current method before starting the next. Use the assigned size and starting state. Reuse any preparation walkthrough only when its evidence qualifies as that method's happy pass. Pointer runs include the automated scan in [access-test-scan](../access-test-scan/SKILL.md) at each size. If pointer is not an agreed method, ask the first keyboard run to do the scan. Skip the scan only when the user turned it off.
4. Review each outcome before continuing. Stop progression only when the app prevents a method from completing the happy path (Result **blocked** with an `app:` reason). A happy path completed through pointer recovery counts as completed; continue to the next method, and keep the recovery as a reported issue. When you stop, record the reason and mark all pending setups **not checked**. Keep goal completion through a workaround distinct from success through the tested method.
5. If tools fail, mark that method **blocked** with a `setup:` reason, record the setup blocker, and point to [access-test-setup](../access-test-setup/SKILL.md). A setup blocker does not stop later methods. Do not silently install or configure tools. Run desktop-control methods one at a time and use existing approval when it covers the test. Obtain desktop takeover approval before live control if still needed.
6. Give `access-test-report` the goal folder, the scenario, all source reports, evidence, and outcomes, including blocked or not-checked setups. Return the combined report path and a brief outcome to the user.

| Method | Skill |
| --- | --- |
| Pointer and normal typing | [access-test-pointer](../access-test-pointer/SKILL.md) |
| Keyboard | [access-test-keyboard](../access-test-keyboard/SKILL.md) |
| VoiceOver, macOS | [access-test-voice-over](../access-test-voice-over/SKILL.md) |
| NVDA, Windows | [access-test-nvda](../access-test-nvda/SKILL.md) |
| Voice Control, macOS | [access-test-voice-control](../access-test-voice-control/SKILL.md) |

**Done when** every requested setup has an outcome or a not-checked reason, and the combined report is delivered.
