## Page walk

WebKit on macOS can skip links and buttons on Tab depending on keyboard navigation settings; do not mistake this for a site defect.

1. Open the page and identify relevant controls from the page snapshot and screenshot.
2. Press Tab one step at a time. Inspect the focused control and its visible indicator. Use Shift+Tab to check reverse order.
3. Check each stop against the common issues below. Confirm that keys can reach each relevant control.
4. Test the skip link, menus, dialogs, and custom widgets with their expected keys. Check native selects with arrow keys too. Confirm focus enters and leaves embedded content correctly.
5. End the walk when focus leaves the page or returns to the first control. If focus becomes trapped, record an issue. Use pointer recovery if needed, then resume keyboard testing of the remaining controls. Record any incomplete coverage and its reason.

Use screenshots when needed to inspect or show focus. If the tools cannot identify an embedded control, use the screenshot and record the evidence limit. Do not infer a site failure from missing tool data.

## Expected keys

| Control | Expected keys and focus |
| --- | --- |
| Link, button | Enter; buttons also Space |
| Checkbox, switch | Space |
| Radio group, tabs, menu, listbox | Arrows within the group; Tab leaves |
| Combo box | Arrow Down opens or moves; Enter selects; Escape closes |
| Dialog | Focus enters, stays inside, and returns to its opener after closing; test Escape |
| Date input | Check typed entry and the calendar's keyboard controls |

## Common issues and WCAG

These are checks for investigation, not automatic failures. Confirm the behavior and record evidence before reporting an issue.

| Symptom | What to confirm | WCAG or guidance |
| --- | --- | --- |
| No visible focus indicator | The user cannot see which control has keyboard focus. Inspect the screenshot; unchanged element styles alone do not prove a failure. | [2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) |
| Hidden or covered focus | A skip link that appears on focus is fine. Check whether author-created content entirely hides the focused control. Partial covering alone does not establish a 2.4.11 failure. | [2.4.7 Focus Visible (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [2.4.11 Focus Not Obscured, Minimum (AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) |
| Unexpected focus jump | The sequence must preserve meaning and operation. A jump up the page or a difference from visual order alone does not prove a failure. | [2.4.3 Focus Order (A)](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) |
| Repeated focus or keyboard trap | Confirm the user cannot leave with standard keys or an explained exit method. A modal dialog may contain Tab focus while open, but must provide a keyboard exit. | [2.1.2 No Keyboard Trap (A)](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) |
| Arrow keys do nothing | Check the widget's expected keys and all relevant directions. Confirm the function is unavailable through the keyboard; one unchanged key press alone is insufficient. | [2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), [APG keyboard guidance](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) |
| Extra Tab stops within a group | Check the widget pattern. Composite widgets commonly use one Tab stop and arrows within the group. Extra stops alone do not prove a WCAG failure. | [APG keyboard guidance](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/); assess 2.4.3 only if meaning or operation is affected |
| Control never receives Tab focus | Check whether arrows or another keyboard method reach and operate it. Disabled controls and inactive items within composite widgets may be absent from the Tab sequence. | [2.1.1 Keyboard (A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) |
| Visible label differs from accessible name | Check that the accessible name contains the visible label text. Example: visible “Send”, accessible name “Submit form”. Use `access-test-voice-control` to prove any claimed speech-command failure. | [2.5.3 Label in Name (A)](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html) |

## Focused fix

1. Reproduce the failure with keys before the change. Record the key sequence, expected behavior, actual behavior, and evidence.
2. Repeat the same steps after the change. Check nearby controls, reverse navigation, and focus return after closing widgets.
3. Report confirmed issues with the [issue template](issue-template.md). State any coverage limits. A step completed through another input method is not keyboard success.

Do not use programmatic focus to bypass a failure. If keyboard recovery fails, record the issue before using a pointer to recover. Record the pointer action and resume keyboard input immediately afterward. Do not claim keyboard-only success for that step.

**Done when** each suspected issue is confirmed or dismissed with a reason, and the short report is delivered.
