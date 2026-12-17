# Common pointer issues

Use these prompts when relevant to the user's path and exploratory pass. They are not a mandatory checklist. Confirm the behavior before reporting an issue.

| Symptom | What to check |
| --- | --- |
| Covered or unreachable control | Scroll normally and dismiss relevant overlays. Confirm that a sticky header, banner, or dialog prevents clicking. Do not force the click. |
| Small or crowded click targets | Check the actual clickable area and spacing. For a WCAG claim, check the 24 × 24 CSS pixel minimum and its spacing, equivalent-control, inline, browser-control, and essential exceptions. See [2.5.8 Target Size, Minimum (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). |
| Hover content disappears or blocks the page | Check that the pointer can move onto the content and that it stays visible while needed. Check dismissal where required. Account for the criterion's exceptions. See [1.4.13 Content on Hover or Focus (AA)](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html). |
| Dragging is the only pointer interaction | Look for a click-based alternative, such as move buttons. A keyboard workaround alone does not satisfy this requirement. Check essential and browser-control exceptions. See [2.5.7 Dragging Movements (AA)](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html). |
| Click does nothing or triggers the wrong action | Compare the visible label with the actual result. Check whether loading or a disabled state explains the behavior. Record the user's blocked or incorrect outcome. |
| Missing loading or completion feedback | Check whether the user can tell that an action started, finished, or failed. Do not repeat a submission that could create duplicate records or messages. |
| Unclear form error | Submit relevant empty or invalid input within scope. Check that detected errors identify the affected field and describe the problem in text. See [3.3.1 Error Identification (A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html). |
| Lost input or failed recovery | Correct an error, cancel and reopen, or navigate back when safe. Check that valid data remains where expected and that the user can continue. |
| Text clipped or overlapping at large text | At 200% text, check that text, labels, and controls stay readable and usable. Look for cut-off text, overlap, and controls pushed out of reach. For a WCAG claim, confirm that the problem also occurs at 200% browser zoom. See [1.4.4 Resize Text (AA)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html). |
| Horizontal scrolling or lost content on narrow screens | Check that content fits the width without scrolling in two directions. Tables, maps, diagrams, and similar content may need it. For a WCAG claim, check at 320 CSS pixels wide. See [1.4.10 Reflow (AA)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). |
| Misleading selection or disabled state | Check that the displayed selection matches the resulting value or action. Check whether the user can understand and resolve an unavailable action. |

Some findings are usability defects without an established WCAG failure. Include a criterion only when the observed behavior meets its failure conditions.

Report issues with the [issue template](issue-template.md). Include any keyboard workaround and state whether pointer testing could resume.
