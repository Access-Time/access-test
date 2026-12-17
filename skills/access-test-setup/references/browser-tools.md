# Browser tools

Run read-only checks first. Install or change nothing until the user approves it in the [setup plan](../SKILL.md).

Use the available Playwright browser tools. If they cannot open the demo, report the tool error and the missing browser or connection when known.

## Playwright CLI skill (recommended)

The flow skills operate the browser better with Microsoft's [Playwright CLI](https://github.com/microsoft/playwright-cli) and its skill. They are recommended, not required.

1. Check for the CLI with `playwright-cli --version`. Look for an installed `playwright-cli` skill.
2. If either is missing, offer these commands as an optional change in the setup plan. Run them only after the user approves:

   ```sh
   npm install -g @playwright/cli@latest
   playwright-cli install --skills --global
   ```

   `--skills` installs the skill for Claude Code. For other agents, use `--skills=agents`.
3. If the user declines, the flows use the available Playwright tools.

The CLI is at version 0.1, so its commands can change. Use `playwright-cli --help` for current options.

For a local Node-based Playwright runtime, install missing dependencies only within the setup plan the user approved. Keep dependencies outside the app repository:

```sh
mkdir -p ~/.cache/access-test/playwright
cd ~/.cache/access-test/playwright
npm init -y
npm install playwright axe-core
npx playwright install chromium webkit
```

## axe-core for the scan

The [access-test-scan](../../access-test-scan/SKILL.md) skill needs axe-core in the shared runtime.

1. Check for `~/.cache/access-test/playwright/node_modules/axe-core/axe.min.js`.
2. If it is missing, offer this change in the setup plan. Run it only after the user approves:

   ```sh
   cd ~/.cache/access-test/playwright && npm install axe-core
   ```

3. To check it, run `node <scan skill dir>/scripts/axe-snippet.mjs`. It prints a snippet path when it finds axe-core. Then scan the demo start page. The demo gives no violations with the default WCAG rule tags.

The bundled demo server needs Node. Use a Node version supported by the installed Playwright version. Browser launch proves only that the browser opens; complete the demo with pointer and keyboard to verify those methods.
