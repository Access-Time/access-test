# VoiceOver navigation

Use the installed VoiceOver settings. `VO` means the configured VoiceOver modifier, commonly Control+Option or Caps Lock. Record settings that affect the test, such as Quick Nav and cursor tracking.

| Task | VoiceOver action |
| --- | --- |
| Read next or previous item | VO+Right Arrow or VO+Left Arrow |
| Enter or leave a group | VO+Shift+Down Arrow or VO+Shift+Up Arrow |
| Activate the current item | VO+Space |
| Find headings, links, or form controls | Open the rotor with VO+U, choose the relevant category, then choose an item |
| Enter text | Reach the actual editable control, activate or interact as needed, and type after confirming keyboard focus |

These commands are documented in [Apple's VoiceOver guide](https://support.apple.com/en-ie/guide/voiceover/vo4be8816d70/mac). Use commands appropriate to the installed version and settings.

For Guidepup, use the explicit `voiceOver` instance or the `voiceOverTest` fixture. Common methods include `next()`, `previous()`, `interact()`, `stopInteracting()`, `act()`, `press()`, `type()`, and `spokenPhraseLog()`. Check the installed typings before using a command. See the [VoiceOver API](https://www.guidepup.dev/docs/api/class-voiceover).

1. Enter the page's web content before navigating. Use both sequential reading and the rotor where relevant to the goal.
2. When finding a form field, match its name and role. VoiceOver may read a label as a separate item before the field. Reaching the label does not prove the field has focus.
3. Read the current value and state before and after acting. A placeholder is not an entered value. Native date fields and pop-up controls can require interaction with individual parts; check the actual announcement.
4. After navigation, confirm the new page or heading is discoverable. After a dialog closes, check focus return. Keep VoiceOver cursor position and keyboard focus distinct.
5. Capture speech during the triggering action and for a short period afterward. If the tool captures only speech during commands, a missing log entry does not prove silence. Mark an unsupported listening check as unverified.

A DOM snapshot may help explain a failure. Only actual VoiceOver output proves what VoiceOver announced. Do not treat WebKit tab-navigation settings, Quick Nav state, or a cursor mismatch as an app defect without checking them.

For missing reader dependencies or permissions, see [access-test-setup](../../access-test-setup/references/screen-reader.md).
