# Combined report template

Keep sections brief. Omit empty optional fields. List confirmed defects and material limits; omit successful-check lists and the full walkthrough.

```markdown
# <Scenario> — test report

<Goal reached, blocked, or incomplete. State any input-method workaround. Give the number of unique issues and blockers.>

## Coverage

| Scenario / method / browser / size | Result | Issues | Blockers | Source |
| --- | --- | --- | --- | --- |
| <Setup> | <Completed / completed with workaround / blocked / not checked> | <Count or —> | <Count or —> | <Report link> |

## Issues

### <Screen or feature>

#### F1 — <Short title>

- **Impact:** <User effect; identify blockers>
- **Affected scenarios and setups:** <Goals, methods, browsers, sizes, versions when relevant>
- **Steps:** <Reproduction; include method-specific differences>
- **Expected:** <Expected behavior>
- **Actual:** <Observed behavior>
- **Recovery:** <Workaround and whether it worked>
- **Heard:** <Exact captured speech when relevant>
- **WCAG:** <Confirmed criterion, when established>
- **Evidence:** <Links to every merged source report and relevant evidence>

## Limits

<Missing reports, not-checked or blocked setups, evidence gaps, conflicting versions, or incomplete coverage.>

## Next steps

<Priority fixes and focused retests supported by the findings.>
```

If no issues were found, say so only for the tested scope. Do not interpret a missing report or a skipped layer as a clean result.
