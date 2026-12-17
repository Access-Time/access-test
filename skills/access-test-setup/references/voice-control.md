# Voice Control setup

Voice Control requires macOS, a working speech source, and microphone routing. Verify it with the same demo goal as the other methods.

If a dependency or permission appears missing, report the observed failure and the relevant step below. Explain audio routing, downloads, and desktop control before asking for permission. Install missing dependencies and change routing only within the approved setup plan. Leave passwords and OS permission grants to the user.

1. Enable Voice Control in System Settings > Accessibility > Voice Control. Allow its initial downloads to finish.
2. For synthetic speech, BlackHole is needed. After the user approves, install it: `brew install --cask blackhole-2ch`.
3. Select **BlackHole 2ch** as Voice Control's microphone and send the speech source to that audio device. For speaker-based testing, use a working physical microphone in a quiet room instead.
4. Check the agent host app's Accessibility permission if the browser cannot come to the front. Screen Recording permission is needed when the tool captures system overlays.
5. Keep the tested browser in front. Use the real speech input to reach controls, dictate the fields, and complete the demo. Restore the user's microphone and audio routing after changes made for the test.

If no command is recognized, check the speech source and microphone route before claiming a page defect. If a known good command works but one control fails, report that specific behavior. Recognition and dictation are separate checks; one does not prove the other.

Use [access-test-voice-control](../../access-test-voice-control/SKILL.md) for speech commands and evidence. Report readiness from the observed demo result, not from whether Voice Control is enabled.
