---
name: access-test-report
description: Gather Access Test reports and evidence, group related findings, remove confirmed duplicates, and write a concise combined report with coverage and limits. Use after tests or to consolidate existing reports.
---

# Access Test Report

Consolidate the reports that already exist. Accept the flow skills' Markdown reports and evidence. Report preparation does not require rerunning flows or converting Markdown into a new data format.

1. Gather the supplied reports, scenario, run outcomes, and evidence paths. If only a folder is supplied, inspect its reports. Stay within the requested project and scope. Record missing reports and methods that were blocked or never run.
2. Match reports by scenario, site/environment, tested version when known, method, browser, size, and date. Keep each scenario's completion and coverage separate. Preserve conflicting or older results with their context; do not silently treat them as current results.
3. Extract confirmed findings: affected control or screen, reproduction, expected and actual behavior, impact, recovery, and evidence. Keep observations distinct from suspected causes. Missing evidence limits confidence; do not invent it.
4. Merge findings only when the evidence supports the same defect. The same title, WCAG criterion, or nearby control alone is insufficient. Combine repeated observations across scenarios, methods, and sizes while preserving each affected scenario and setup, reproduction difference, workaround, and source link. Keep uncertain matches separate.
5. Assign one report ID per unique issue. Group issues by affected screen or feature and order groups and issues by impact, with blockers first. Count each merged issue once overall. Coverage counts may include the same issue in each affected setup; do not add those counts to claim more unique issues.
6. Write the combined report using [report-template.md](references/report-template.md). Keep source reports unchanged. Save it as `<goal folder>/report.md`: the folder that holds `scenario.md` and the `<method>-<size>` setup folders. If only a folder of reports is supplied, use it as the goal folder. Never overwrite a source report; if the save path would do that, ask where to save. For multiple scenarios, include the scenario in coverage rows and list all affected scenarios on shared issues. If separate scenario reports are requested, add an `audit.md` index in the folder above the goal folders, with audit-wide unique issue counts and links to the reports. Write each link relative to the file that holds it.
7. Link the evidence for each issue with paths relative to the goal folder, for example `pointer-laptop/20-contact-link-404.png`. Embed each screenshot or image as `![<what it shows>](<path>)`. Link other evidence, such as speech logs, recordings, and scan result files. When a source report gives a bare file name, find that file in the setup folder of that report and link it. Check that each linked file exists. Do not link a missing file; record it in Limits. Keep evidence in its setup folder and do not copy it, so the goal folder can be shared as one unit. Use an absolute path only for a file outside the goal folder.
8. Summarize goal completion, unique issues, and material testing limits briefly. Distinguish completion using the tested method from completion through a workaround. Keep not-checked and blocked setups explicit; neither means passed. Return the combined report path and the index when present.

**Done when** each supplied report is represented, confirmed duplicates appear once with all source evidence, each evidence file is embedded or linked with a working relative path or recorded as missing, and the combined report states coverage and limits.
