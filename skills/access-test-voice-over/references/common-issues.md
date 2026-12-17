# Common VoiceOver issues

Use these prompts where relevant to the goal and exploratory pass. They are not a mandatory checklist. Check the installed VoiceOver settings before attributing behavior to the app.

| Symptom | What to check |
| --- | --- |
| Label is read, but typing does nothing | Confirm the VoiceOver cursor reached the editable control rather than its separate label. Activate or interact normally before reporting an unusable field. |
| Rotor omits useful headings or controls | Check enabled rotor categories and sequential reading. Confirm a structural or operability problem rather than assuming every visible item must appear in every category. |
| Group or embedded content seems unreachable | Try normal interaction and stop-interaction commands. Check that the user can enter, operate, and leave the content. |
| Cursor and keyboard focus diverge | Check cursor tracking and Quick Nav settings. Record whether normal reader actions can restore usable focus, especially after navigation or closing a dialog. |
| Name, state, or value is unclear | Capture the actual field or control announcement before and after acting. Separate placeholders from values and compare announced states with actual changes. |
| Error or update is missed | Capture speech during and after the action. Check whether the error, status, or new screen can be found and understood without sight. Do not infer silence from gaps in tool capture. |
| Table or reading sequence loses context | Check headers, related content, and order while navigating normally. Record the information the user cannot obtain. |
| Native widget behaves unexpectedly | Check normal activation, group interaction, and keyboard controls. Distinguish browser behavior from an app failure; report the actual tested combination. |

## WCAG references

Map only confirmed failures to relevant criteria. Reader wording alone does not establish a failure.

- [1.3.1 Info and Relationships (A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html): exposed headings, groups, labels, and table relationships.
- [4.1.2 Name, Role, Value (A)](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html): control names, roles, and states.
- [4.1.3 Status Messages (AA)](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html): qualifying status updates available to assistive technology without moving focus.
- [3.3.1 Error Identification (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html): detected input errors identified and described in text. This criterion alone does not require every error to be announced automatically.

Report confirmed issues with the [issue template](issue-template.md). State the tested reader/browser combination. Do not assume another reader has the same behavior.
