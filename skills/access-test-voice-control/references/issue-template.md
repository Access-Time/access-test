# Issue template

Start with the result header. Then repeat the issue block for each confirmed issue. Keep it short. Omit optional fields when not established. Save evidence files in the setup folder, or in the output folder in a direct run. Link each file with a Markdown link relative to that folder, for example `[Focus lost](03-focus-lost.png)`. Do not give a bare file name.

```markdown
## Voice Control result

- **Setup:** <macOS version, browser and version, viewport, speech generation and audio routing, date>
- **Result:** <Completed / completed with workaround / blocked, with a one-line reason; start a blocked reason with `app:` or `setup:`>
- **Limits:** <Checks not done and why; omit if none>

### V1 — <Short issue title>

- **Where:** <URL and control>
- **Steps:** <Starting state and exact spoken phrases>
- **Expected:** <Expected action or dictation>
- **Actual:** <Observed page effect and user impact; state if it blocks the goal>
- **Recognition:** <Available speech or counter evidence; omit if unavailable>
- **Recovery:** <Numbers/grid workaround or pointer/keyboard action, and whether speech testing resumed>
- **WCAG:** <Confirmed criterion and level, when established>
- **Evidence:** <Screenshot or recording links, or a brief observation when no file was saved>
```
