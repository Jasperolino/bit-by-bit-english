# Bit by Bit English

An English course for complete beginners: 73 lessons in 6 levels, flashcards that repeat what you forget, quizzes, and progress tracking.
Menus and translations: Spanish, Filipino, Portuguese, French, Indonesian, Arabic.

**Open the app: https://jasperolino.github.io/bit-by-bit-english/**

## Use it

- **Quickest:** [download the app as one file](https://github.com/Jasperolino/bit-by-bit-english/releases/latest/download/bit-by-bit-english.html) and open it with a double click.
- **For developers:** `npm install`, then `npm start` (finished app) or `npm run dev` (while editing).
- **Online:** every change to `main` is tested and published by `.github/workflows/publish.yml`. The app can be added to a phone's home screen and works offline after the first visit.

Checks: `npm test` and `npm run typecheck`. Run `npm run build` after a change to update `dist`.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/data` | All words, rules, stories, conversations and translations. Edit these to change what is taught. |
| `src/data/curriculum.ts` | The order of the lessons, and the flashcards |
| `src/lib` | Saving, progress, card repetition, question building, voice, reminders, menu texts |
| `src/pages`, `src/components` | What you see on screen |
| `tests` | Checks for the content and the learning logic |

`npm test` finds many content mistakes, such as a missing translation or a question with two equal answers.

## Good to know

- Accounts and progress are saved in the browser on one device. There is no server. *Settings → Save a copy* moves progress to another device.
- A password keeps other people on the same device out of an account in the app. It does not encrypt the saved data.
- The voice comes from the device. If it has no English voice, the app shows the text instead.
- Notifications appear only while the app is open. The calendar button in Settings makes a reminder that always works.
