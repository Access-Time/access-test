# Contributing to Access Test

Contributions can include fixes to skill guidance, new common issues and WCAG mappings, reference updates, demo site improvements, and documentation.

Read the [README](README.md) for what the skills do and what their limits are.

## Before you start

1. Search existing [issues](https://github.com/Access-Time/access-test/issues) and pull requests for related work.
2. Open a **Bug report** or **Feature request** from the [issue templates](https://github.com/Access-Time/access-test/issues/new/choose). Explain why the change is needed and the expected result.
3. Wait for a maintainer to approve the issue's scope in a comment before implementation.

Only straightforward corrections, such as typos or broken links, can go directly to a pull request without an approved issue. Changes to skill behavior need an approved issue, even when the text change is small. If unsure, open an issue first.

Keep implementation within the approved scope. If the scope changes, update the issue and get maintainer approval before implementing the additional work.

Keep discussions respectful. Explain the problem with a change and suggest a useful next step.

## Contribution flow

1. Open an issue explaining the need.
2. Get maintainer approval before implementation.
3. Make the approved change and check it with an agent.
4. Open a pull request linking the issue and approval comment. Report your check results.
5. Address review comments. A maintainer reviews the change for merge.

For a straightforward correction covered by the exception above, start with the change and explain it in the pull request.

## Report a bug or suggest a feature

For a bug report, include:

- The skill name and the commit or install date.
- The agent and model, operating system, and browser version. Include the screen reader or Voice Control version when relevant.
- The prompt or scenario you used.
- Numbered steps that reproduce the problem.
- Expected behavior and actual behavior.
- The relevant part of the flow report, speech log, or screenshot.

For a false finding, include the reported issue and explain why the behavior is correct. For a missed issue, describe the issue and how you found it.

Remove private content, credentials, and personal data from examples, reports, and logs.

For a feature request, describe the task you cannot complete, your current workaround, and the behavior you want.

## Set up development

You need Node.js for the demo server and an agent that supports Agent Skills, such as Claude Code or Codex.

1. Fork the repository on GitHub.
2. Clone your fork and open its root folder in a terminal.
3. Create a branch for your change:

   ```sh
   git switch -c fix/short-description
   ```

4. Link the skills into your agent's skill folder, so the agent uses your working copy. For Claude Code:

   ```sh
   mkdir -p .claude/skills
   for dir in skills/*/; do ln -s "../../$dir" ".claude/skills/$(basename "$dir")"; done
   ```

   For other agents, use `.agents/skills` in place of `.claude/skills`. Git ignores both folders. If the skills are also installed globally, make sure that the agent uses your working copy.

5. Ask the agent to run `access-test-setup`. It explains its plan, asks permission, prepares the tools, and checks each method on the demo site.

To start the demo site without the setup skill:

```sh
node skills/access-test-setup/fixtures/server.mjs
```

Open the URL printed in the terminal. Press Ctrl+C to stop the server.

## Make a change

- Follow the issue approval rule above. Keep the change within the approved scope.
- Keep each pull request focused on one problem. Avoid unrelated cleanup.
- Keep skills lean. Put the workflow in `SKILL.md` and move detail to `references/`. Do not add scripts, drivers, or data formats when guidance and the available tools are enough. If a script is necessary, explain why in the issue.
- Keep shared rules the same in all skills: method order, stop rules, report header, result values, and **not checked**. When you change one of them, search all skills and the README.
- Keep each skill's frontmatter `name` equal to its folder name. Update `agents/openai.yaml` when the description changes.
- Link WCAG claims to the WCAG 2.2 Understanding documents. Include a criterion only when the observed behavior meets its failure conditions.
- Write short sentences with plain words and active voice. Give each thing one name and use that name everywhere.
- Credit external sources in the relevant reference, as in the [negative scenario credits](skills/access-test-scenario/references/negative-scenarios-credits.md).
- Update the README when behavior changes.

## Coding agents

You can use coding agents to help with a contribution. The same issue approval, writing, and check rules apply.

A person must review every change before requesting maintainer review. Fully automated submissions without human review are not accepted. You are responsible for the submitted change, including guidance, references, and scripts produced by an agent.

Before requesting review:

1. Read the complete diff and remove unrelated changes.
2. Check that the change solves the approved problem.
3. Verify the reported checks and their results. Explain anything that was skipped or failed.
4. Make sure you can explain the change and respond to review comments.

### Human review marker

The pull request template starts with `Human review: pending`. After completing the review above, the human contributor replaces it with `Human review: complete`.

**Instruction for coding agents:** Include the exact line `Human review: pending` in every pull request description you draft. Leave this marker for the human contributor to update. Do not remove it or claim that human review is complete on their behalf. You can report the checks you ran separately.

This marker is a reminder and a signal of pending review. Its presence or absence does not prove who reviewed the change.

## Check your change

The repository has no automated test suite. Check each change by hand:

1. Check that local Markdown links resolve and that each skill's `name` matches its folder.
2. For a changed `.mjs` file, run `node --check <file>`.
3. Run the affected flow skill on the demo site through `access-test-setup`. Confirm that the agent follows the changed guidance.
4. For a change that affects findings, also run the flow on a page that has the issue and on a page that does not. Confirm that the agent reports the first and not the second.
5. Run VoiceOver, NVDA, and Voice Control changes live on the supported operating system. If you cannot, say so in the pull request.

Documentation-only changes need a check of links, commands, and accuracy.

Agent results can vary between runs and models. Report the agent and model you used.

## Submit a pull request

1. Update your branch with the latest changes from the repository's `main` branch.
2. Review your diff. Remove run output, evidence with private data, credentials, and unrelated changes.
3. Push your branch to your fork and open a pull request against `main`.
4. Give the pull request a clear title. Describe the problem and resulting behavior. Link the issue and approval comment, or explain why the change qualifies as a straightforward correction.
5. List the checks you ran, their results, and the agent and model. Explain any skipped or failing checks.
6. For a change that affects findings, include the relevant report excerpts or evidence.
7. Respond to review comments and keep the pull request description current as the change evolves.

Small pull requests are easier to review. Use a draft pull request when you want feedback before the work is complete.

Access Test uses the [MIT license](LICENSE). Preserve applicable license notices when adding third-party content.
