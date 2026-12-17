# Guidepup API

Checked on 2026-12-16 against `@guidepup/guidepup` 0.41.0 and `@guidepup/playwright` 0.21.0. For another installed version, read `node_modules/@guidepup/guidepup/lib/IScreenReader.d.ts` and the reader class typings. API docs: https://www.guidepup.dev/docs/api/class-screenreader

## Exports

- `@guidepup/guidepup`: `screenReader` (the OS default reader), `voiceOver`, `nvda`, `orca` (singletons); command maps `voiceOverKeyCodeCommands`, `VoiceOverCommanderCommands`, `NVDAKeyCodeCommands`, `orcaKeyCodeCommands`.
- `@guidepup/playwright`: fixtures `voiceOverTest`, `nvdaTest`, `orcaTest`, `screenReaderTest`; config helpers `withGuidepup(config)` and `screenReaderConfig` (a plain `{ workers: 1, fullyParallel: false, use: { headless: false } }` object). Set start options with `test.use({ voiceOverStartOptions | nvdaStartOptions | orcaStartOptions | screenReaderStartOptions })`. Each fixture adds `navigateToWebContent({ capture? })`.

## Methods (every reader)

| Method | Use |
| --- | --- |
| `start(options?)`, `stop()` | Turn the reader on and off. The fixtures do this. `start` quits a reader that the user started and `stop` restarts it (`restoreUserScreenReader`, default `true`). |
| `next()`, `previous()` | Move the reader cursor one item |
| `nextHeading()`, `nextLink()`, `nextLandmark()` and `previous…` | Move by element type |
| `navigateNextUntil(matcher, { maxNavigationAttempts })`, also `Previous` and `Heading` / `Link` / `Landmark` variants | Move until `lastSpokenPhrase()` matches. A string matches only by equality; use a RegExp or a `(phrase) => boolean`. Does not move when the current phrase already matches. Default limit 10. |
| `act()` | Default action of the item (VoiceOver `VO-Space`, NVDA `Enter`) |
| `interact()`, `stopInteracting()` | Enter or leave a group. No-op on NVDA. |
| `press(key, options?)` | Playwright-style key, for example `"Control+f"`, `"ArrowDown"`, `"a"` |
| `type(text, options?)` | Types each character; each one is spoken |
| `perform(command, options?)` | Reader-specific command (see below) |
| `click({ button?, clickCount? })` | Mouse click at the reader cursor |
| `capture(action)` | Runs an outside action (for example a Playwright click) and returns `{ result, spokenPhrase, itemText }` |
| `lastSpokenPhrase()`, `itemText()` | Last phrase; text of the current item |
| `spokenPhraseLog()`, `itemTextLog()` | All phrases or item texts since start or since the last clear |
| `clearSpokenPhraseLog()`, `clearItemTextLog()` | Start a new observation window |
| `name`, `version`, `detect()`, `default()` | Reader facts |

Command options: `{ capture?: true | false | "initial", retries?, timeout? }`. `"initial"` (default) keeps the first part of the speech. `true` also keeps usage hints, so phrases are longer. NVDA and Orca accept only `capture` on most methods.

## VoiceOver commands

```ts
await voiceOver.perform(voiceOver.keyboardCommands.findNextControl);
await voiceOver.perform(voiceOver.commanderCommands.MOVE_KEYBOARD_FOCUS_TO_VOICEOVER_CURSOR);
```

- `keyboardCommands`: 228 entries, for example `findNextControl`, `findNextGraphic`, `moveToNext`, `performDefaultActionForItem`, `openItemChooser`, `readLine`.
- `commanderCommands`: about 190 entries, for example `MOVE_VOICEOVER_CURSOR_TO_KEYBOARD_FOCUS`, `READ_CONTENTS_OF_VOICEOVER_CURSOR`, `FIND_NEXT_LANDMARK`, `ROTOR`, `TOGGLE_SCREEN_CURTAIN_ON_OR_OFF`. Some names in the source are misspelled or cut (`PREVIOUS_ROTO_ITEM`, `FIND_PREVIOUS_`); check the typings.
- Extra: `takeCursorScreenshot()` returns a file path; `copyLastSpokenPhrase()`; `saveLastSpokenPhrase()` writes to the Desktop.

## NVDA commands

```ts
await nvda.perform(nvda.keyboardCommands.moveToNextFormField);
```

Examples: `moveToNextButton`, `moveToNextGraphic`, `reportTitle`, `exitFocusMode`, `toggleBetweenBrowseAndFocusMode`. Unknown `start({ settings })` keys throw `Unsupported NVDA setting: `.

## Orca commands

Since guidepup 0.40.0, commands are grouped by Orca service:

```ts
await orca.perform(orca.keyboardCommands.StructuralNavigator.NextFormField);
```

Groups include `StructuralNavigator`, `CaretNavigator`, `TableNavigator`, `WhereAmIPresenter`, `SayAllPresenter`, `SpeechPresenter`. Flat names such as `orca.keyboardCommands.MoveToNextSibling` in older docs no longer work.

## Spoken phrase examples (heading level 1 "Guidepup")

| Reader | Phrase |
| --- | --- |
| VoiceOver | `heading level 1, Guidepup` (some docs omit the comma) |
| NVDA | `Guidepup, heading, level 1` |
| Orca | `Guidepup. heading 1` |
| Virtual screen reader | `heading, Guidepup, level 1` |

## Virtual screen reader (unit tests)

`@guidepup/virtual-screen-reader` simulates a reader from the DOM in Jest, Vitest, or a browser. It needs no OS setup and no desktop takeover, but it is not a real reader; use it for fast component tests and real readers for confirmation.

```ts
import { virtual } from "@guidepup/virtual-screen-reader";

await virtual.start({ container: document.body });
await virtual.perform(virtual.commands.moveToNextLandmark);
expect(await virtual.lastSpokenPhrase()).toContain("navigation");
await virtual.stop();
```

It has no `nextHeading()`; use `perform(virtual.commands.moveToNextHeading)`. The log ends with `"end of document"`.

## Recording

`@guidepup/record`: `const stop = record("./recordings/run.mov"); … await stop();`. macOS writes `.mov`, Windows `.mp4`, Linux needs X11 (`DISPLAY`). Import it inside `try` / `catch`: ffmpeg is missing on some platforms.
