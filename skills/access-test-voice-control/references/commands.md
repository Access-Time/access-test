# Voice Control commands: what real runs showed

Measured on macOS 26.7, Voice Control on BlackHole 2ch, voice Samantha at rate 170, Playwright WebKit (revision 2405), on `fixtures/command-check.html`. "Counter" is the key that went up in `DictationIMCommandCounts`.

| Phrase | Result | Counter | Note |
| --- | --- | --- | --- |
| "Click Continue" (button) | 4/5 | `System.PressItem` | The one miss was the first command after launch. The script now waits 1.5 s first. |
| "Click Pricing" (link) | 5/5 | `System.PressItem` | |
| "Click Name" (labelled input) | 5/5 | `System.PressItem` | Focuses the field |
| "Click Name", then "hello world" | 7/7 | `Dictation.Streaming` | Field value "Hello world" (Voice Control capitalizes) |
| "Click Name", then "Type hello" | 0/2 | `Dictation.Literal` | Nothing inserted. Say the text alone. |
| "Press Tab key" | 4/4 | `System.PressKeyWithOptionalModifierAndCount` | Tab reached the page. Focus did not move to the button, because WebKit's Tab skips buttons unless macOS keyboard navigation is on. |
| "Click Send" (`aria-label="Submit form"`) | 0/5 | none | Label not in name (WCAG 2.5.3). The expected failure. |
| "Click Open card" (`<span>`, no role) | 0/5 | none | Not a control. The expected failure. |
| "Show numbers" | 0/3 | `System.SwitchToApplication` | Voice Control heard the app name "Numbers" (installed on this Mac) |
| "Show numbers continuously" | 4/4 | `System.ShowElementNumbersContinuously` | |
| "Hide numbers" | 4/4 | `System.HideLabels` | After "Show numbers continuously". With no numbers showing, it mostly does nothing. |
| "Show names" / "Hide names" | 2/2 each | `System.ShowElementNamesContinuously` / `System.HideElementNames` | |
| "Show grid" / "Hide grid" | 2/2 each | `System.ShowGrid` / `System.HideGrid` | |

## Browser

| Browser | Clicks | Dictation |
| --- | --- | --- |
| Playwright WebKit (default) | Work | Work |
| Chrome for Testing (Playwright Chromium) | Work | 0/8. Text went to the address bar: macOS focus stays there after Playwright opens `about:blank`. A native click into the page did not fix it reliably. |

Real Safari is not supported. `safaridriver` blocks user input while it automates a window, so Voice Control cannot act there. AppleScript `do JavaScript` could drive a normal Safari window. It needs Safari > Settings > Developer > "Allow JavaScript from Apple Events", and it is not built.

## Counters

`defaults export com.apple.speech.recognition.AppleSpeechRecognition.prefs -` and then `plutil -extract DictationIMCommandCounts json`. The counters only go up. The script reads them before and after each phrase and reports the difference. `Dictation.*` alone means Voice Control found no command target and typed the words.
