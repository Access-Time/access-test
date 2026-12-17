# NVDA navigation

Use the installed NVDA keyboard layout and modifier. `NVDA` means the configured modifier, commonly Insert or Caps Lock. Record browse/focus mode and settings that affect the test.

| Task | NVDA action |
| --- | --- |
| Read in browse mode | Up Arrow or Down Arrow |
| Move by headings, form fields, or buttons | H, F, or B in browse mode; Shift reverses direction |
| Open the Elements List | NVDA+F7 |
| Move keyboard focus | Tab or Shift+Tab |
| Activate a control | Enter or Space, as appropriate to the control |
| Switch browse/focus mode | NVDA+Space; Escape can leave automatically entered focus mode |
| Enter text | Reach the editable control, confirm focus mode, then type |

See the [NVDA User Guide](https://download.nvaccess.org/documentation/userGuide.html#BrowseMode) for commands and mode behavior. A navigation letter typed in focus mode can become field input; confirm the mode before using it.

For Guidepup, use the explicit `nvda` instance or the `nvdaTest` fixture. Use reader navigation, activation, keyboard input, and speech capture. VoiceOver-style group interaction is not NVDA's browse/focus mode. Check the installed typings before using a command. See the [NVDA API](https://www.guidepup.dev/docs/api/class-nvda).

1. Use browse reading and relevant quick-navigation commands to find content. Use Tab to check the operable controls in the tested path.
2. Confirm the focused field's label, role, value, and mode before typing. Check that custom widgets accept the expected keys and let the user return to browse reading.
3. After page changes, check whether the browse content and keyboard focus reflect the new screen. If manual buffer refresh reveals missing content, record that recovery and the behavior before refreshing.
4. Capture speech during the triggering action and for a short period afterward. Use Guidepup's captured output or NVDA Speech Viewer. If the tool does not capture asynchronous speech, mark the announcement check unverified.

A DOM snapshot does not prove what NVDA said. Speech Viewer shows NVDA output, but focusing or hovering over its window can pause updates. Keep it from disturbing the tested page. See [Speech Viewer documentation](https://download.nvaccess.org/documentation/userGuide.html#SpeechViewer).

For missing reader dependencies or permissions, see [access-test-setup](../../access-test-setup/references/screen-reader.md).
