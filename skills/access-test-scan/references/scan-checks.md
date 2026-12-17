# Scan checks

Use these rules to triage axe-core results and to do the manual checks that axe cannot do. They are not a mandatory checklist. Confirm the behavior before you report an issue.

## Triage axe-core results

| Result | What to do |
| --- | --- |
| `violations` | Look at the element in a screenshot or snapshot. Confirm that the problem is real for the user. Reject a result for an element that is hidden from all users, or for a third-party widget outside the scope. Record the rejection reason in the limits. |
| `needsReview` | axe could not decide. Check by hand with the methods below. Report only confirmed failures. |
| `frameErrors` | The scan did not reach that frame. Record the frame URL as a limit. |
| `best-practice` tag | Report as a usability issue without a WCAG criterion. |

Use the WCAG tags of the rule only as a hint. For example, `wcag143` means 1.4.3. Include a criterion only when the observed behavior meets its failure conditions.

## Text contrast

axe checks text contrast for the state on screen. It reports the measured ratio and the required ratio.

- The thresholds are 4.5:1 for normal text and 3:1 for large text. Large text is at least 24 CSS px, or at least 18.66 CSS px and bold. See [1.4.3 Contrast (Minimum) (AA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Text in a disabled control, decorative text, and logos are exempt.
- Placeholder text is not exempt when it is the only visible hint.
- axe checks only the current state. Check hover, focus, selected, error, and visited states on the main controls. Put each state on screen, then scan again.
- If the app has a dark theme, run `playwright-cli set-color-scheme dark`, reload, and scan the main screens again. Clear the setting afterward with `clear-color-scheme`.

## Contrast that axe marks for review

axe returns `needsReview` for `color-contrast` when it cannot find the background color. Typical causes are a background image, a gradient, a pseudo-element, or overlapping elements.

1. Take an element screenshot of the text.
2. Get the text color from the computed style, for example with `playwright-cli eval "el => getComputedStyle(el).color" <ref>`.
3. Find the lightest background area behind the text for dark text, or the darkest area for light text. Sample it from the screenshot.
4. Calculate the ratio with the WCAG relative-luminance formula. Report a failure only when the text fails against the background it actually sits on.

If you cannot sample the background reliably, record the item as a limit. Do not report a failure.

## Non-text contrast (axe does not check this)

Check the main components once per type. Compare each part that the user needs, to identify the component or its state, with the colors next to it. The threshold is 3:1. See [1.4.11 Non-text Contrast (AA)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

| Part | What to check |
| --- | --- |
| Input borders | The border, or another visual boundary, that shows where the field is. A field with a clear background fill and a label does not need a border. |
| Focus indicator | The focus outline against the page background. Also check that the focus indicator is visible at all. |
| Checkbox, radio, and toggle states | The mark or fill that shows the selected state. |
| Icon-only buttons and meaningful icons | The icon shape against its background. |
| Chart lines and status colors | The graphic parts that the user needs to understand the content. |

Inactive (disabled) components are exempt. Decorative graphics are exempt.

## Color alone

Check that errors, required fields, links in body text, and statuses use more than color to show their meaning. Examples are an icon, text, or an underline. See [1.4.1 Use of Color (A)](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). axe checks only links in text blocks (`link-in-text-block`).

## Text spacing (optional)

When text overlap is likely, apply this style after the page loads. Then check for clipped or overlapping text. See [1.4.12 Text Spacing (AA)](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).

```css
* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
p { margin-bottom: 2em !important; }
```

This sets a test condition. It is not an action under test.

## What the scan does not cover

Automated rules find only part of the possible issues. The scan does not test keyboard use, focus order, screen reader output, error recovery, or whether labels and names make sense. The flow skills test these.
