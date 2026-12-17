# VoiceOver and NVDA setup

Use [access-test-voice-over](../../access-test-voice-over/SKILL.md) on macOS or [access-test-nvda](../../access-test-nvda/SKILL.md) on Windows. The real reader and a tool that controls it and captures speech are required. A DOM snapshot or virtual reader is insufficient.

Detect the host OS first. Prepare VoiceOver on macOS or NVDA on Windows as part of setup. Check what already exists with read-only commands. Install, configure, or start nothing until the user approves it in the [setup plan](../SKILL.md). Reuse working tools. A password, OS permission grant, or manual setting requires the user's action. Report any remaining blocker with its exact error when available.

## Guidepup dependencies

Reuse the existing reader tool when available. Otherwise, after the user approves, create a runtime folder outside the user's app repository with the host's shell. For example, use `~/.cache/access-test/screen-reader` on macOS or `%LOCALAPPDATA%\access-test\screen-reader` on Windows. From that folder, run:

```sh
npm init -y
npm install @guidepup/guidepup @guidepup/playwright @playwright/test
```

Use a Node version supported by the installed packages. Install the browser used by the flow: `npx playwright install webkit` for the default VoiceOver flow, or `npx playwright install chromium` for NVDA.

On macOS, VoiceOver is built in; configure its automation with Guidepup's `npx @guidepup/setup setup` or the manual permission steps below. After package installation, run only the matching asset command from the runtime folder: `npx @guidepup/setup install voiceover` on macOS or `npx @guidepup/setup install nvda` on Windows. Repeat asset installation after a Guidepup upgrade. See the [official machine setup guide](https://www.guidepup.dev/docs/guides/machine-setup).

## Permissions and control

For VoiceOver, check **Allow VoiceOver to be controlled with AppleScript** in VoiceOver Utility. The actual terminal or IDE that launches the test needs its own macOS permissions. An `EPERM` error or a keystroke timeout can indicate a host permission or sandbox problem; record the evidence before choosing a fix.

See [setup and error details](setup-and-ci.md#agent-host-apps) for host permissions and common errors. Use the installed Guidepup API and the flow skill's navigation reference to control the reader. Optional API notes are in [api.md](screen-reader/api.md).

## Verify

Complete the shared demo goal with the actual reader, then check validation and recovery. Capture speech during actions and for a short period afterward. If speech capture cannot observe an announcement, mark the check unverified. Record the reader, browser, OS, and relevant settings in the readiness report.
