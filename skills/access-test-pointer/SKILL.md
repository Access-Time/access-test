---
name: access-test-pointer
description: Use Playwright to try a goal with a pointer and normal typing, then explore errors and recovery. This is the default flow when no input method is requested. Report issues and any recovery briefly.
---

# Access Test Pointer

Use Playwright to test the user's goal with a pointer and normal typing. Try the happy path first, then explore errors and recovery. Use **Chromium** unless another browser is specified. Use a **1280 × 800 browser viewport** unless another size is specified. Apply touch and text-size profiles as described in [sizes.md](../access-test-scenario/references/sizes.md).

1. Open the start URL. To operate the browser, use the `playwright-cli` skill when installed, or the available Playwright tools. The rules in this skill take priority. Use the supplied goal and test data. Ask only for missing information needed to proceed.
2. Try the happy path with valid data first. Choose controls by visible labels and roles. Click, hover, scroll, and enter data as a user would. Use normal typing and keys when needed. Do not force clicks or bypass controls through page scripts or APIs.
3. Inspect the page after each transition. Check control reachability, loading feedback, errors, retained values, and the next state. At a non-default size or text scale, also check layout and text. Read [common-issues.md](references/common-issues.md) for relevant checks and WCAG mappings. On each new screen state, also run the automated scan in [access-test-scan](../access-test-scan/SKILL.md), unless the caller turned the scan off. The scan only reads the page. It is not a page script that bypasses controls.
4. If stuck, try normal recovery such as retry, back, or cancel. If a control cannot be reached or activated with the pointer, record the failure as an issue. Use the keyboard to recover when possible, record the action, then resume pointer testing. Continue testing the remaining path when possible. A keyboard workaround does not make the pointer interaction pass.
5. After the happy-path attempt, revisit reachable screens for a short exploratory stress test. Try relevant cases: empty required fields, invalid input, correction, cancel and reopen, or back and forward. Check error clarity, retained values, and recovery. Stay within the user's agreed scope and side-effect limits. Record any checks blocked by the app or missing access.
6. Confirm suspected issues with a safe repeat or captured evidence. Give a short result: whether the goal was reached, any keyboard workarounds, confirmed issues, and testing limits. Use [issue-template.md](references/issue-template.md) for the result header and each issue. Add the confirmed scan issues with the scan issue block. If no issues were found, say so for the tested path.

For a focused fix, reproduce the failure before the change and repeat the same actions afterward.

Capture a screenshot when it helps show an issue, and link it in that issue. Write evidence and helper files only in the setup folder, or in the output folder in a direct run. Run browser tools from that folder, because some tools write helper files to the current folder. Do not change or delete files outside it; other runs can use the same goal folder. Keep secrets out of evidence. If browser tools or test data are unavailable, report the limit; do not claim an app failure.

**Done when** the happy path and a short exploratory pass are attempted, reached screen states are scanned or the scan limit is recorded, blockers and recovery actions are recorded, and the short report is delivered.
