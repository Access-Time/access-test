---
name: access-test-scenario
description: Clarify a test goal with one question at a time and prepare the scenario, test data, limits, success evidence, and route for access-test. Use before running a new or unclear scenario.
---

# Access Test Scenario

Prepare a clear scenario that the flow skills can run. Keep the interview short. Reuse facts and decisions already established in the conversation.

1. Read the request and available project context. Use [scenario-intake.md](references/scenario-intake.md) to identify material gaps. Ask one useful question at a time and wait for the answer. Skip the interview when the request is already complete.
2. Set the observable goal, starting URL and state, role, test-data references, allowed side effects, reset method, methods, and sizes. Use [sizes.md](references/sizes.md) for defaults and Quick/Full scope. Keep secrets out of the scenario document.
3. For a full run or a requested route walkthrough, map the path briefly with a pointer and valid data. Use the same side-effect limits as the test. Record screens, branches, and visible success evidence. Do not add a pointer walkthrough to an explicitly restricted input-method request without authorization.
4. Record whether the walkthrough finished, hit an app blocker, or needs missing data or access. A completed, evidenced walkthrough may count as the pointer happy pass. An incomplete walkthrough is not proof that the scenario works. Resolve material missing inputs before handing the scenario off.
5. Write `scenario.md` in the agreed goal folder using [scenario-template.md](references/scenario-template.md). With no assigned folder, use `~/.access-test/<project>/<YYYY-MM-DD>/<goal-slug>/`. Return its path and any blocker to `access-test`. Do not launch the remaining layers or build the combined report.

To choose optional cases for the **Exploratory cases** field, use [negative-scenarios.md](references/negative-scenarios.md). Choose relevant cases within scope; do not require the whole idea bank.

Proceed when the request and answers establish the scenario. Do not add a final approval question unless a material ambiguity or unauthorized side effect remains. Route evidence helps later testers understand the path; each must still reach and operate controls through its own method.

**Done when** `scenario.md` gives the runner an actionable goal and limits, or clearly records what blocks preparation.
