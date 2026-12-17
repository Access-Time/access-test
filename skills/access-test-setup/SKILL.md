---
name: access-test-setup
description: Prepare the platform screen reader—VoiceOver on macOS or NVDA on Windows—then verify input methods on a local demo website. Checks first and asks permission before any install or setting change. Report readiness and remaining blockers.
---

# Access Test Setup

Prepare the platform screen reader and check that the flow tools work before testing the user's app. Use the bundled demo website and the normal flow skills. Use each flow skill's default browser and size unless another setup is requested.

**Ask before every change.** A request to run setup is not permission to change anything. A change is any command that installs, updates, or removes software; changes system, app, or reader settings or permissions; or creates or changes files outside a temporary folder. Before the user approves a change, run read-only checks only. Recommended tools are offers, not defaults.

1. Run read-only checks. Detect the host OS. By default, check pointer, keyboard, the platform reader (**VoiceOver on macOS** or **NVDA on Windows**), and **Voice Control on macOS**. Respect an explicitly narrower scope. Mark methods that need another OS as unavailable; do not install or substitute them. Find which tools, packages, browsers, and settings already exist. Use the [browser tools](references/browser-tools.md), [VoiceOver and NVDA](references/screen-reader.md), and [Voice Control](references/voice-control.md) references.
2. Explain the plan in plain language. List what already works. List each proposed change with its exact command, what it changes, and where files go. Mark optional changes, such as the recommended Playwright CLI skill. Explain the live checks, including desktop takeover, audio routing, and system settings. Ask for permission and wait for an explicit answer. The user can approve some changes and decline others.
3. Make only the approved changes. Reuse working tools. If a password, OS permission grant, or manual setting is required, explain the exact step for the user to do. If the user declines a change, skip it and report what it leaves unchecked.
4. Start the demo server and use the local URL it prints:
   ```sh
   node <skill dir>/fixtures/server.mjs
   ```
   `<skill dir>` is this skill's folder. The demo needs no account, sends no messages, and stores no data.
5. Set the goal: create a demo profile with Name `Alex Demo`, Email `alex@example.com`, and demo updates selected. Review the values and confirm. Success is the heading **Profile complete** and the message **Thanks, Alex Demo. Your demo profile is complete.**
6. Use each requested flow skill below on the same URL and goal. Reload the page before each method. Before live speech or reader control, confirm desktop takeover is authorized if it is not already. Run desktop-control methods one at a time.

   | Method | Skill | Check |
   | --- | --- | --- |
   | Pointer | `access-test-pointer` | Click controls, enter values, select the checkbox, and finish. |
   | Scan | `access-test-scan` | Runs with the pointer check; scan each screen state and get result files. |
   | Keyboard | `access-test-keyboard` | Finish with keys alone; check visible focus and control reachability. |
   | VoiceOver | `access-test-voice-over` | Use real VoiceOver; capture labels, checkbox state, and completion output. |
   | NVDA | `access-test-nvda` | Use real NVDA; capture labels, checkbox state, and completion output. |
   | Voice Control | `access-test-voice-control` | Name controls by speech, dictate values, select the checkbox, and finish. |

7. Make a short exploratory pass with each method. Open and close **Help**. Submit empty fields, try an invalid email, then correct both. Check error identification, retained values, and recovery. Use **Edit details** from review, then finish. With a reader, capture actual error output and focus recovery.
8. If a method fails, report the failed action and exact error when available. State what dependency or permission appears missing and why; distinguish an observed cause from a guess. Propose a fix. If the fix is a change that the user has not approved, explain it and ask before you make it. Retry the failed check after the fix. If a fix needs user action or cannot be completed, report the remaining blocker. Continue with independent methods when possible.
9. Give a short readiness report with one row for each flow skill: pointer, scan, keyboard, VoiceOver, NVDA, and Voice Control. Give each a result, evidence or reason, and any next step. Use **ready** or **blocked** for a checked method, **unavailable** for a method that needs another OS, and **not checked** for a method that was out of scope, declined, or stopped. A workaround using another input method does not prove readiness. Browser snapshots and simulations do not prove real reader or speech operation. Keep secrets out of evidence. Stop only the server and test sessions started for this check.

Before each stage, briefly explain what will happen and why. Keep the user informed about results and the next step. If the user declines the changes or the live checks, stop and report what was not checked.

**Done when** the platform reader is prepared and verified, or its remaining setup blocker is explained, and each flow skill has a readiness result with evidence or a reason.
