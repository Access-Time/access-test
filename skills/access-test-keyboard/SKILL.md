---
name: access-test-keyboard
description: Use Playwright to try a goal with keyboard input, then explore errors and recovery. Report issues and any pointer recovery briefly. Also use for keyboard page walks or focused keyboard fixes.
---

# Access Test Keyboard

Use Playwright to test the user's goal with the keyboard. Try the happy path first, then explore errors and recovery. Use **Chromium** unless another browser is specified. Use a **1280 × 800 browser viewport** unless another size is specified.

1. Open the start URL. To operate the browser, use the `playwright-cli` skill when installed, or the available Playwright tools. The rules in this skill take priority. Use the supplied goal and test data. Ask only for missing information needed to proceed.
2. Try the happy path with valid data first. Navigate with Tab, Shift+Tab, and arrow keys. Activate controls with Enter or Space. Type into the focused field. Use commands that act on the focused element, such as `press` and `type` in the Playwright CLI or `browser_press_key` in Playwright MCP. Do not use `fill` or other commands that target an element. Reserve pointer input for recovery as described below. Do not use direct field filling, programmatic focus, or page scripts to complete the goal.
3. Check focus visibility, focus order, control behavior, and errors along the way. Read [page-check.md](references/page-check.md) for expected keys, common issues, and WCAG mappings. When the caller asks for the automated scan, run [access-test-scan](../access-test-scan/SKILL.md) on each new screen state. The scan only reads the page; it does not move focus or complete the goal.
4. If stuck, try the control's expected keys and keyboard recovery first. If keyboard input cannot continue, record the failure as an issue. Use the minimum pointer action needed to recover, record that action, then resume keyboard testing. Continue testing the remaining path when possible. Completion with pointer recovery is not keyboard-only success.
5. After the happy-path attempt, revisit reachable screens for a short exploratory stress test with the keyboard. Try relevant cases: empty required fields, invalid input, correction, reverse navigation, Escape, cancel and reopen, or back and forward. Check error clarity, retained values, focus, and recovery. Stay within the user's agreed scope and side-effect limits. Record any checks blocked by the app or missing access.
6. Confirm suspected issues with a safe repeat or captured evidence. Give a short result: whether the goal was reached with keyboard alone or pointer recovery, confirmed issues, and testing limits. Use [issue-template.md](references/issue-template.md) for the result header and each issue. If no issues were found, say so for the tested path.

For a page walk, check the relevant controls in order. For a focused fix, reproduce the failure before the change and repeat the same keys afterward.

Capture a screenshot when it helps show an issue, and link it in that issue. Write evidence and helper files only in the setup folder, or in the output folder in a direct run. Run browser tools from that folder, because some tools write helper files to the current folder. Do not change or delete files outside it; other runs can use the same goal folder. Keep secrets out of evidence. If browser tools or test data are unavailable, report the limit; do not claim an app failure.

**Done when** the happy path and a short exploratory pass are attempted, blockers and pointer recoveries are recorded, and the short report is delivered.
