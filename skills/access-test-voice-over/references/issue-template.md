# Issue template

Start with the result header. Then repeat the issue block for each confirmed issue. Keep it short. Omit WCAG when not established. Include Recovery whenever pointer input was needed. Save evidence files in the setup folder, or in the output folder in a direct run. Link each file with a Markdown link relative to that folder, for example `[Focus lost](03-focus-lost.png)`. Do not give a bare file name.

```markdown
## VoiceOver result

- **Setup:** <VoiceOver version, macOS version, browser and version, viewport, relevant reader settings, date>
- **Result:** <Completed / completed with workaround / blocked, with a one-line reason; start a blocked reason with `app:` or `setup:`>
- **Limits:** <Checks not done and why; omit if none>

### VO1 — <Short issue title>

- **Where:** <Page URL and control>
- **Steps:** <Starting state and exact reader commands or keys>
- **Expected:** <Expected behavior or information>
- **Actual:** <Observed behavior and effect on the user; state if it blocks the goal>
- **Heard:** <Exact captured reader output, or no announcement observed during a stated observation period>
- **Recovery:** <Reader recovery tried, pointer action needed, and whether reader testing could resume; omit if not needed>
- **WCAG:** <Criterion and level, when confirmed>
- **Evidence:** <Speech log, recording, or screenshot links; state missing evidence>
```
