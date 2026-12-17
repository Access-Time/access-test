---
name: access-test-voice-control
description: Use real macOS Voice Control to try a goal by speech, then explore errors and recovery. Report spoken commands, dictation, issues, and any pointer or keyboard recovery briefly.
---

# Access Test Voice Control

Test the user's goal by speech through real macOS Voice Control. Try the happy path first, then explore errors and recovery. Use **Playwright WebKit** unless another browser is specified. Use a **1280 × 800 browser viewport** unless another size is specified. Playwright WebKit is not Safari; record the actual browser.

1. Use the supplied goal and test data. Ask only for missing information needed to proceed. Assume Voice Control, audio routing, speech generation, and desktop permissions are already set up. Keep the tested window in front and run desktop-control methods one at a time.
2. Open the start URL in a visible browser window. To operate the browser, use the `playwright-cli` skill when installed, or the available Playwright tools. The rules in this skill take priority. If the browser tools cannot open a visible window in that browser, stop and report a setup blocker. Use available speech tools to send commands and dictation to Voice Control. Read [speech-input.md](references/speech-input.md) for speech helpers and observation. Browser tools may inspect the page, but must not perform the actions under test.
3. Try the happy path with valid data. Speak visible labels, such as “Click Continue”. Do not substitute a hidden accessible name. Focus fields by speech, then dictate their values separately. Verify the actual value; “Type <text>” may not insert text. Read [commands.md](references/commands.md) for observed phrase examples.
4. If a command fails, try a known good command to check recognition. Try “Show numbers continuously” or “Show grid” and inspect the actual overlay before speaking its target. Record these speech workarounds and hide overlays afterward. If speech cannot continue, record the failure as an issue, use the minimum pointer or keyboard action needed to recover, then resume speech testing. That step is not success through speech alone.
5. After the happy-path attempt, revisit reachable screens for a short exploratory pass. Try relevant empty or invalid input, correction, cancel and reopen, or back and forward. Check that errors identify the affected field and that speech can reach it and correct the value. Stay within the agreed scope and side-effect limits.
6. Confirm suspected issues with captured evidence or a safe repeat. Give a short result: goal reached by speech or with another input method, confirmed issues, and testing limits. Use [issue-template.md](references/issue-template.md) for the result header and each issue. Record the phrase, page effect, and available recognition evidence. Do not infer an app defect from recognition failure alone.
7. Stop only test sessions started for this run. Restore audio routing changed for the test. Link screenshots and recordings in the issues they show. Write evidence and helper files only in the setup folder, or in the output folder in a direct run. Run browser tools from that folder, because some tools write helper files to the current folder. Do not change or delete files outside it; other runs can use the same goal folder. Keep secrets out of recordings and logs; dictate a code only with the user's agreement.

If macOS, Voice Control, speech input, or required permissions are unavailable or fail, stop and report a setup blocker with the exact error when available. Point to [access-test-setup](../access-test-setup/SKILL.md). Do not troubleshoot setup during the flow or count it as an app defect.

For an optional isolated command check, use [command-check.md](references/command-check.md).

**Done when** the happy path and short exploratory pass are attempted, or a setup blocker is explained, and the report records issues, workarounds, and testing limits.
