# Guidepup setup, CI, and errors

Explain the proposed changes and follow the [setup permission step](../SKILL.md) before running these commands. Apply only changes covered by the user's approval.

Checked on 2026-12-16 against `@guidepup/setup` 0.30.0. Docs: https://www.guidepup.dev/docs/guides/machine-setup and https://www.guidepup.dev/docs/getting-started/ci-cd

## CLI

| Command | When | What it does |
| --- | --- | --- |
| `npx @guidepup/setup setup [--ci] [--macos-ignore-tcc-db] [--macos-record]` | Once per machine | Configures the OS for automation |
| `npx @guidepup/setup install [voiceover\|nvda\|orca]` | Once per project, and after each `@guidepup/guidepup` upgrade | Downloads the screen reader assets that the installed `@guidepup/guidepup` version needs |

- `install` fails with `No local installation of '@guidepup/guidepup' was found` when the package is not installed in the current folder.
- Asset cache: `~/Library/Caches/guidepup/` (macOS), `~/.cache/guidepup/` (Linux), `%USERPROFILE%\AppData\Local\guidepup\` (Windows). `GUIDEPUP_SCREEN_READERS_PATH` overrides it. `HTTPS_PROXY` sets a proxy.
- `install` deletes assets that no project uses any more.
- `--macos-record` writes `./recordings/macos-guidepup-setup-*.mov`. It needs `@guidepup/record`.

## macOS (VoiceOver)

`setup` writes TCC permission entries, enables AppleScript control of VoiceOver, disables the VoiceOver welcome screen, and with `--ci` turns on Do Not Disturb.

Manual setup, when `setup` cannot write permissions:

1. Open VoiceOver Utility.
2. On the General tab, select "Allow VoiceOver to be controlled with AppleScript".
3. Open System Settings > Privacy & Security > Accessibility.
4. Add the terminal or IDE that runs the tests, and turn it on.
5. When macOS asks, allow Automation, Screen Recording, and Microphone for the same app.

`--macos-ignore-tcc-db` skips the TCC writes. Use it only when the permissions come from the manual steps or from a managed profile.

## Agent host apps

macOS checks permissions for the **responsible app**: the `.app` that started the process tree, not the shell. A test started from Terminal.app uses Terminal's grants, which `setup` writes. A test started by an agent inside T3 Code, Claude Desktop, Cursor, VS Code, or iTerm uses that app's grants, which `setup` never writes (`@guidepup/setup` 0.30.0 `updateTccDb.js`).

| Host app needs | Why | Symptom when missing |
| --- | --- | --- |
| Full Disk Access | VoiceOver `start()` links Guidepup preferences into `~/Library/Group Containers/group.com.apple.VoiceOver/Library/Preferences` | `EPERM: operation not permitted, symlink … com.apple.VoiceOver4.portable.scrd` |
| Accessibility | Keystrokes to VoiceOver and the browser | Commands time out; nothing is spoken |
| Automation (VoiceOver, System Events) | AppleScript control of VoiceOver | macOS prompt on the first run, or AppleEvent errors |

- macOS applies Full Disk Access and Accessibility only when the app launches. The user quits the host app with Cmd+Q and opens it again.
- The agent's own command sandbox can still block the folder after the grants. The user decides whether to allow the command outside the sandbox; the other route is to run the test from Terminal.app.

## Windows (NVDA)

`setup` does nothing on Windows. `install nvda` downloads a portable NVDA (2026.3.2 for guidepup 0.41.0). Official CI runners: `windows-2022`, `windows-2025`, with Chromium and Firefox.

## Linux (Orca)

Ubuntu 26.04+ or Debian 13+ only. `setup` installs `dbus-x11 dconf-cli libglib2.0-bin orca pulseaudio python3-dasbus x11-utils xauth xdotool xvfb` with apt (it uses sudo when it is not root). Run tests in one X display and one D-Bus session:

```sh
xvfb-run dbus-run-session -- npm run test:sr
```

Docker image: `ghcr.io/guidepup/guidepup:<guidepup-version>-ubuntu-resolute-node24` (also `-debian-trixie-`, `-node26`). It runs as root with assets in `/root/.cache/guidepup` and has no browser; install one in your image. Official CI uses `ubuntu-26.04` with Firefox.

## GitHub Actions

Run screen reader tests as their own job. This follows the official repos' order: setup, dependencies, browser, assets, tests.

```yaml
screen-reader:
  runs-on: macos-15            # NVDA: windows-2025. Orca: ubuntu-26.04
  timeout-minutes: 30
  steps:
    - uses: actions/checkout@v7
    - uses: actions/setup-node@v7
      with:
        node-version: 24
        cache: npm
    - run: npx -y @guidepup/setup setup --ci     # add --macos-record to debug setup
    - run: npm ci
    - run: npx playwright install webkit          # NVDA: chromium. Orca: firefox
    - run: npx -y @guidepup/setup install
    # Add the build steps and env vars that the main CI job uses, when Playwright webServer starts the app.
    - run: npm run test:sr                        # Orca: xvfb-run dbus-run-session -- npm run test:sr
    - uses: actions/upload-artifact@v7
      if: always()
      with:
        name: screen-reader-results
        path: |
          test-results/
          playwright-report/
          recordings/
```

- The action versions match the official Guidepup workflows (December 2026). Keep the project's own pins when they are newer.
- The official workflows call `npx -y --min-release-age=0 --ignore-scripts=false @guidepup/setup@<version> …`. Add these flags when npm refuses a just-published version, or when `--macos-record` cannot find ffmpeg.
- The docs' CI page runs the tests before `setup` and `install`. That order fails; use the order above.
- To cache assets, cache the asset folder with the `@guidepup/guidepup` version in the key.
- `guidepup/setup-action` is archived. Do not add it.

## Errors

| Error | Fix |
| --- | --- |
| `Unable to setup environment without manual user interaction … 'Allow VoiceOver to be controlled with AppleScript'` | Locally: do the manual macOS steps. CI: use a GitHub-hosted macOS runner, which allows the TCC writes. |
| `Timed out waiting for 'Allow VoiceOver to be controlled with AppleScript' to be enabled` | Select the VoiceOver Utility option while `setup` waits. |
| `Unable to write to the user TCC database …` / `Unable to write to the VoiceOver database file …` | Use the manual steps with `--macos-ignore-tcc-db`. Disabling SIP is the user's decision, not the agent's. |
| `Failed to mount Guidepup preferences` / `NVDA is not installed` / `Orca is not installed` / `Failed to load Guidepup settings` | Run `setup` once and `install` in the project. Run `install` again after a guidepup upgrade. |
| `No local installation of '@guidepup/guidepup' was found` | Install `@guidepup/guidepup` in the folder, then run `install`. |
| `Unsupported Linux OS …` | Use Ubuntu 26.04+, Debian 13+, or the Docker image. |
| `VoiceOver already running` / `NVDA is already running` | Another test is using the reader. Run one worker; never run two suites at the same time. |
| `Timed out waiting for NVDA to quit (an NVDA dialog may be open)` | Close the NVDA dialog. |
| `Unable to find "web content" in the VoiceOver Item Chooser…` | Set VoiceOver to English (#51). Otherwise add a readiness wait before `navigateToWebContent()` and use retries. |
| `EPERM: operation not permitted, symlink '/Volumes/GuidepupVoiceOverPreferences/…' -> '…/group.com.apple.VoiceOver/…'` | The host app lacks Full Disk Access, or the agent sandbox blocks the folder. See [Agent host apps](#agent-host-apps). |
| `Unable to focus the application window …` | Another window took focus. Turn on Do Not Disturb, close other apps. Orca: install `xdotool` and give the page a `<title>`. |
| `Browser <name> is not recognised.` | Use a Playwright browser: chromium, chrome, msedge, firefox, or webkit. |
| `No supported screen reader` / `No available supported screen readers` | The OS has no supported reader. Run on macOS, Windows, or supported Linux. |
| `Could not find a matching spoken phrase after navigation attempts: N` | Raise `maxNavigationAttempts`, or use a RegExp; a string matcher must equal the whole phrase. |
| `orca.navigateToWebContent()` throws with guidepup 0.40+ | guidepup-playwright#54. Pin `@guidepup/guidepup@0.39.0`. |
| NVDA capture returns an empty string | guidepup#212: NVDA was busy for more than 1 s. Use retries. |
