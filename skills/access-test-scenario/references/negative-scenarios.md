# Negative scenario ideas

Optional exploratory ideas by lens, each with an expected result. Pick the rows that fit the observed route. Change the values to fit the product, but keep them realistic: each value is one that a real user can enter, or the exact limit from the schema.

These are investigation prompts, not universal product requirements or automatic WCAG failures. Select only checks within the agreed scope and side-effect limits. Deeper failure simulation needs authorization. Confirm relevant WCAG criteria before claiming a failure. See [credits](negative-scenarios-credits.md).

## Input

| Attack | Held when |
| --- | --- |
| Submit with every field empty | Each required field shows its error. Focus moves to the first invalid field or to an error summary. |
| Only spaces in a required text field | It is treated as empty. Nothing blank is saved. |
| Spaces before and after a value (` ana@example.com `) | It is trimmed or accepted, not rejected as invalid |
| Length at the limit, and limit + 1 | The limit is accepted. Over the limit is blocked with a message, not cut without notice. |
| Shortest valid value (name `Li`, `O`) | Accepted |
| Real-world names (see [Values](#values)) | Accepted, saved, and shown back unchanged |
| Emoji and joined emoji (`Ana 👩🏽‍💻`) | Accepted and shown back whole, or rejected with a message |
| Markup-like text (`<b>Ana</b>`, `Tom & Jerry`, `"Ana"`, `{{name}}`) | Shown back as literal text |
| Plus-address and capitals (`Ana.Lee+test@Example.COM`) | Accepted. Signs in to the same account as the lower-case address. |
| Wrong format for the type: email without a domain dot, letters in a phone, 31 February (text date fields; native date inputs block it), a future birth date, an age under the minimum | Blocked with a message that states the rule (3.3.1, 3.3.3) |
| Phone formats: spaces, `+country`, leading 0 | Accepted or normalized, or the message shows the format |
| Numbers: 0, negative, decimal comma, very large | Handled, or blocked with a message |
| A value that is already used (registered email or phone) | A clear message and a way forward (sign in, reset). No account details shown. |
| Paste a value with a line break or formatting | Saved as one clean line |
| Fix a field after its error | The error goes away when the value becomes valid |
| Browser autofill of several fields | Validation and the page state update |
| Paste into code and password fields | Paste works (3.3.8) |

## Sequence

| Attack | Held when |
| --- | --- |
| Press submit, pay, or create twice quickly | One request and one record. The control is busy while the request runs. |
| Go back at each step | The previous step shows, with its data (3.3.7) or a clear notice. No error page and no resubmit prompt. |
| Reload at each step | The same step and data, or a clear restart |
| Open a later step or the success URL directly | A redirect to the correct step, with a reason |
| Return to the form after success and submit again | Blocked, or a clear "already done" |
| Change an earlier answer that later steps use | The later steps update, or ask again |
| Cancel, close (×), and Escape on each dialog and step | It closes without side effects. It asks before it drops entered data. |
| Leave and come back in a new session | The state is kept or cleared, as the product claims |
| The same flow in two tabs | Clear handling: last write wins and shows, or a conflict message |

## Failure

| Attack | Held when |
| --- | --- |
| Server answers 500 on submit | A clear error is shown and announced. The data stays. A retry works. |
| Fails once, then succeeds | The retry gives one record, not two |
| Slow response (5–10 s) | A busy state is shown and announced. More presses do nothing. |
| Offline at submit | The message names the connection. The data stays. It works when back online. |
| Session expires mid-flow (API answers 401) | A sign-in prompt, then a return to the same step with the data |
| Wrong code three times (ask first: lockout) | A message after each try. A lockout states the wait time. |
| Expired code, or resend code (ask first) | A clear message. Resend is confirmed. A countdown is not announced every second. |
| A third-party part fails (map, captcha, payment frame) | A fallback or a message. The flow does not get stuck. |

## Access

Screen reader and keyboard users. Browser inspection can help explain focus and semantics. Use actual reader output to verify speech.

| Attack | Held when |
| --- | --- |
| Failed submit | The error is announced, or focus moves to the first invalid field or an error summary (3.3.1, 4.1.3) |
| Move to the invalid field | Its phrase has the error text and an invalid state (3.3.1, 4.1.2) |
| Fix the field | The error text and invalid state are gone from its phrase |
| Same error twice in a row | The second failed submit is announced too. Live regions often stay silent when the text does not change. |
| Required fields | The required state is spoken, not only shown as an asterisk (3.3.2) |
| New step or route | The new heading or title is announced. Focus does not drop to the page top or to `body` (2.4.3). |
| Open and close a dialog | Focus moves in and stays in. Escape closes it. Focus returns to the control that opened it (2.4.3, 2.1.2). |
| Loading, success, and toast messages | Announced (4.1.3), and shown long enough to hear (2.2.1) |
| Session and code timers | A warning before the timeout, with a way to extend it (2.2.1) |
| Tab through the whole screen | Each control is reachable. The order matches the reading order. Focus is visible (2.1.1, 2.4.3, 2.4.7). |
| Reader navigation by heading, landmark, and form control | The structure matches the page. No control is without a name (1.3.1, 4.1.2). |
| Hidden content | Closed menus, off-screen drawers, and inactive steps cannot be reached |
| Disabled controls | The disabled state is spoken, and the reason can be found |
| Custom widgets (combo box, date, code boxes, slider) | They work with the usual keys, and their value is spoken |

## Environment

| Attack | Held when |
| --- | --- |
| Narrow viewport (320–375 px) | No horizontal scroll. The menu button has a name and an expanded state (1.4.10). |
| Zoom to 200% or large text | No cut-off text or hidden actions (1.4.4) |
| Date near midnight, another time zone, day-month order | Dates are shown and saved as entered |
| Dark mode, reduced motion | Content stays visible. Motion is reduced. |

## Identity

| Attack | Held when |
| --- | --- |
| Signed out, open a signed-in URL | Sign-in, then a return to that URL |
| Signed in, open sign-up or sign-in | A redirect into the app, or a clear message |
| Run again with the same identity | The "already registered" path works |
| A role without permission (only accounts the user gave) | The action is hidden, or refused with a message |

Access to records of another user is a security test. Hand it to a security review.

## Values

Realistic values that break things. Use `example.com` or `.test` for emails and URLs.

| Kind | Values |
| --- | --- |
| Names | `Seán O'Brien-Murphy`, `Nguyễn Thị Minh Khai`, `Zoë Ångström`, `张伟`, `محمد عبد الله`, `Li`, `Maximilian Alexander von Hohenberg-Lichtenstein III` |
| Emails | `ana.lee+test@example.com`, `A.LEE@EXAMPLE.COM`, `firstname.lastname.department@subdomain.region.example.com`, `a@b.test` |
| Phones | `+62 812 3456 7890`, `0812-3456-7890`, `081234567890` |
| Text | `Tom & Jerry`, `<b>Ana</b>`, `"quoted"`, a line break in a one-line field, 2,000 pasted characters for a description |
| Numbers | `0`, `1` (watch for "1 items"), `-5`, `1,5`, `1000000`, amounts that add up to `0.1 + 0.2` (watch for `0.30000000000000004`) |
| Dates | 29 February in a leap year, 31 April, 1 January 1900, today, tomorrow, 23:59 |
