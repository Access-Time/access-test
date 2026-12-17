---
name: access-test-scan
description: Run axe-core and contrast checks on each screen state a flow reaches, in the same Playwright session. Triage results and report confirmed issues briefly. The pointer flow runs it by default; also use for a scan of given URLs.
---

# Access Test Scan

Run automated checks on the screens of the scenario. The scan uses axe-core for rule checks, including text contrast. It adds short manual checks for the contrast cases that axe cannot decide. Use **Chromium** unless another browser is specified. Use the caller's browser session and size.

A flow calls this skill on each new screen state. A user can also call it directly with a list of URLs. Pages that need a login or an earlier step must be reached through a flow, not opened directly.

1. Prepare the snippet once per run. Run `node <skill dir>/scripts/axe-snippet.mjs`. `<skill dir>` is this skill's folder. The script prints the snippet path. If it reports that axe-core is missing, mark the scan **blocked** with a `setup:` reason and point to [access-test-setup](../access-test-setup/SKILL.md). Do not install axe-core without approval. To add axe best-practice rules, pass `--best-practice`.
2. Scan each new screen state: a new page, an opened dialog or menu, a shown error, and the final success state. Wait until the state is stable. Then run:

   ```sh
   playwright-cli -s=<session> --raw run-code --filename=<snippet> > <setup folder>/scan/<nn>-<state>.json
   ```

   Without the Playwright CLI, run the snippet's function with the available Playwright tools. The scan reads the page. It does not operate controls, and it does not replace the input method under test.
3. Triage each result file. Read [scan-checks.md](references/scan-checks.md) for the triage rules, the manual contrast checks, and WCAG mappings. Treat `violations` as candidate issues. Treat `needsReview` items as open questions. Confirm or reject each one by a manual check. Do not report `needsReview` items without that check.
4. Do the manual checks in [scan-checks.md](references/scan-checks.md) that apply to the screen. These include non-text contrast and text over images. Keep them short. Do them once for each component type, not once for each instance.
5. Merge repeats. One rule on one component type is one issue, even when it repeats on many screens. List the affected screens and the instance count in that issue.
6. Report with [issue-template.md](references/issue-template.md). A flow adds the scan issues to its own report. A direct scan writes a short scan report to the output folder. State the axe-core version and the rule tags. A scan with no violations does not show that the screens conform to WCAG. Say what was not scanned.

Keep secrets out of evidence. The result files contain page HTML excerpts. If a page shows private data, shorten the excerpt in the report.

**Done when** each reached screen state has a scan result or a reason, each candidate issue is confirmed or rejected, and the confirmed issues are reported.
