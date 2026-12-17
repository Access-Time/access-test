---
name: access-test-voice-over
description: Use real VoiceOver on macOS to try a goal, then explore errors and recovery. Report spoken evidence, issues, and any pointer recovery briefly.
---

# Access Test VoiceOver

Test the user's goal with real VoiceOver on macOS. Try the happy path first, then explore errors and recovery. Use **Playwright WebKit** unless another browser is specified. Use a **1280 × 800 browser viewport** unless another size is specified. Playwright WebKit is not Safari; name the actual browser in the report.

1. Use the supplied goal and test data. Ask only for missing information needed to proceed. Assume reader control, speech capture, and desktop permissions are already set up. Run desktop-control methods one at a time.
2. Open the start URL in a visible browser window and keep it in front. VoiceOver acts on the focused window. To operate the browser, use the `playwright-cli` skill when installed, or the available Playwright tools. The rules in this skill take priority. If the browser tools cannot open a visible window in that browser, stop and report a setup blocker. Control VoiceOver through Guidepup or another available tool that operates the real reader and captures its output. Use the explicit `voiceOver` instance or `voiceOverTest` fixture, not an OS-default reader. Read [navigation.md](references/navigation.md) before testing.
3. Try the happy path with valid data first. Navigate, activate controls, and enter text through VoiceOver and normal keyboard input. Check names, roles, states, reading order, focus, and announcements. Do not use direct field filling, programmatic focus, or page scripts to complete the goal.
4. If stuck, try normal reader navigation and keyboard recovery first. If the reader cannot continue, record the failure as an issue. Use the minimum pointer action needed to recover, record that action, then resume reader testing. Completion with pointer recovery is not success through VoiceOver alone.
5. After the happy-path attempt, revisit reachable screens for a short exploratory stress test. Try relevant empty or invalid input, correction, cancel and reopen, or back and forward. Check error announcements, retained values, focus, and recovery. Stay within the user's agreed scope and side-effect limits. Read [common-issues.md](references/common-issues.md) for relevant checks.
6. Confirm suspected issues with a safe repeat or captured evidence. Quote actual reader output; a DOM snapshot does not prove an announcement. Give a short result: whether the goal was reached with VoiceOver alone or pointer recovery, confirmed issues, and testing limits. Use [issue-template.md](references/issue-template.md) for the result header and each issue.
7. Stop only the reader session and browser processes started for this test. Restore settings changed for the test and remove temporary credentials unless the user wants them kept.

Link speech logs and screenshots in the issues they show. Write evidence and helper files only in the setup folder, or in the output folder in a direct run. Run browser tools from that folder, because some tools write helper files to the current folder. Do not change or delete files outside it; other runs can use the same goal folder. Keep secrets out of speech logs and screenshots. If macOS, VoiceOver control, or speech capture is unavailable or fails, stop and report a setup blocker with the exact error when available. Point to [access-test-setup](../access-test-setup/SKILL.md) for resolution. Do not troubleshoot setup or count the blocker as an app defect. Do not substitute another reader or invent spoken evidence. If no issues were found, say so for the tested path.

**Done when** the happy path and a short exploratory pass are attempted, or a setup blocker prevents testing, and the short report records issues, recovery actions, and testing limits.
