# Scenario template

Fill from the request, project facts, and settled answers. Mark unknowns explicitly. Use references to private test data, not secrets.

```markdown
# <Scenario title>

- **Goal:** <User outcome>
- **Success evidence:** <Visible or spoken proof>
- **Start:** <URL, environment, user role, login state, preconditions>
- **Scope:** <Branches included and actions excluded>
- **Test data:** <Non-secret values or private input references>
- **Side effects:** <Allowed records, messages, payments, and submission limit>
- **Reset:** <How each method and exploratory pass gets a usable starting state>
- **Exploratory cases:** <Selected cases, or none>
- **Methods and sizes:** <Requested input methods, browser, dimensions, text scale>
- **Preparation:** <Ready, app-blocked, or missing inputs; reason>

## Observed route

<Ordered screens, actions, and branches, with evidence links; say if no walkthrough was performed.>

## Walkthrough result

<Reached or not reached, actual success evidence, issues and limits, and whether it counts as the pointer happy pass.>
```
