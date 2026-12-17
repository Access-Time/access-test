# Issue template

A flow adds scan issues to its own report with this issue block, numbered S1, S2, and so on. A direct scan starts with the result header. Keep it short. Omit WCAG or evidence when neither can be established. Save evidence files in the setup folder, or in the output folder in a direct run. Link each file with a Markdown link relative to that folder, for example `[Focus lost](03-focus-lost.png)`. Do not give a bare file name.

```markdown
## Scan result

- **Setup:** <Browser and version, viewport and size profile, axe-core version and rule tags, date>
- **Result:** <Scanned / blocked, with a one-line reason; start a blocked reason with `app:` or `setup:`>
- **Screens:** <Number of screen states scanned; link to the scan folder>
- **Limits:** <States, frames, or checks not done and why; rejected results; omit if none>

### S1 — <Short issue title>

- **Where:** <Screens and component; instance count>
- **Rule:** <axe rule ID, or `manual` with the check name>
- **Expected:** <Expected behavior, for example the required contrast ratio>
- **Actual:** <Observed result, for example the measured ratio and colors, and the effect on the user>
- **WCAG:** <Criterion and level, when confirmed>
- **Evidence:** <Scan result file or screenshot links, or a brief observation>
```

If no issues were found, say so only for the scanned states and rules.
