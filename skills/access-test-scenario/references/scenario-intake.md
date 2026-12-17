# Scenario intake

`access-test-scenario` owns this interview and hands the settled scenario to `access-test`.

1. Read the request and available project facts. Track settled answers and the next unresolved decision.
2. Ask only the most useful unresolved question. Give a short recommended answer when it helps. Use the host question tool, with a single question. Wait for the reply before asking the next question.
3. Resolve dependencies in order: desired outcome, user role and starting state, exact route or branches in scope, data, side effects and reset, proof of success, and methods and sizes.
4. Challenge vague outcomes with a concrete example. Replace "test checkout" with an observable outcome, such as "a test order appears in order history". Do not invent a payment authorization.
5. Ask how to reset or use fresh data after success. Happy and negative passes may need separate sessions. Agree the number of successful submissions allowed.
6. Summarize the settled scenario briefly. Proceed when the request and answers establish it. Ask one final clarification only if a material ambiguity remains.

Do not conduct a broad product or architecture interview. Do not ask for facts that the site or repo can answer. Use private input for secrets.

## Scenario handoff

Write `<goal folder>/scenario.md` with:

- Goal and visible success evidence.
- Starting URL, role, login state, and preconditions.
- In-scope branches and excluded actions.
- Test-data references, side-effect limits, and reset or fresh-identity method.
- Requested method order and sizes.
- Observed pointer route, screen landmarks, step evidence, and walkthrough outcome.
- Open constraints and whether the walkthrough counts as the pointer happy pass.

The route helps testers understand the scenario. Each tester must still reach and use controls through its own input method.
