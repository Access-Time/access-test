# Common NVDA issues

Use these prompts where relevant to the goal and exploratory pass. They are not a mandatory checklist. Check the current NVDA mode and keyboard layout before attributing behavior to the app.

| Symptom | What to check |
| --- | --- |
| Navigation letters enter text or typing navigates | Confirm browse/focus mode and the focused control. Try the normal mode switch before reporting a broken form. |
| Control appears in browse reading but cannot be operated | Compare quick navigation, Tab focus, and normal activation. Check that a custom widget exposes useful semantics and accepts its expected keys. |
| User cannot leave a widget or return to reading | Try standard exit keys and the normal browse/focus mode switch. Record whether the user remains trapped after those actions. |
| New content is absent from browse reading | Check the actual transition and allow rendering to finish. Compare reading and focused navigation. If buffer refresh helps, record the original failure and the refresh as recovery. |
| Elements List or quick navigation misses content | Check the selected element type and sequential reading. Confirm a missing heading, link, or control relationship instead of assuming every item belongs in every list. |
| Name, state, or value is unclear | Capture the actual announcement before and after acting. Check required, invalid, selected, checked, and expanded states where relevant. |
| Error or status update is missed | Capture output around the triggering action. Check whether errors can be located, understood, and corrected. Rule out capture gaps or paused Speech Viewer updates. |
| Table navigation loses context | Check whether headers and cell relationships remain understandable while moving through the table. Record the information that is missing. |

## WCAG references

Map only confirmed failures to relevant criteria. Reader wording alone does not establish a failure.

- [1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html): exposed headings, groups, labels, and table relationships.
- [4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html): control names, roles, and states.
- [4.1.3 Status Messages (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html): qualifying status updates available to assistive technology without moving focus.
- [3.3.1 Error Identification (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html): detected input errors identified and described in text. This criterion alone does not require every error to be announced automatically.

Report confirmed issues with the [issue template](issue-template.md). State the tested reader/browser combination. Do not assume another reader has the same behavior.
