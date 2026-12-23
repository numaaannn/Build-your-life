# Daily Life Tracking

A local-first Expo app for a personal daily command center. The interface and default routine use the supplied visual reference and schedule, with flexible prayer blocks and no invented prayer times.

## Run it

1. Install Node.js 20.19 or newer.
2. In this folder run `npm install`.
3. Run `npm start` and open the QR code with Expo Go on an iPhone or Android phone on the same network.
4. To check the project types run `npm run typecheck`.

Routine reminders are scheduled locally before each routine start (5, 10, 15, 30 or custom minutes); habit reminders use a local time and selected days. Editing or deleting a schedule cancels and rebuilds the pending notification queue. OS notification permission and device battery policies apply. Data stays on device in AsyncStorage; Settings can export and restore a JSON backup.

## Included in this version

- Five daily pillar check-ins, mission and current/next routine block.
- Custom pillars with rename, descriptions, icons, colors, visibility, deletion and ordering.
- Routine block creation, editing, duplicate, deletion, enablement, reordering, day assignment, per-block lead-time reminders, weekday defaults and distinct editable Saturday/Sunday plans.
- Task creation, editing, completion, deletion, priority, category, due time/date and recurring schedules.
- Editable Vision and Personal Rules lists with add, edit, delete and reorder.
- Goals and habits management, progress, notes, frequency, targets, scheduled habit reminders and daily habit check-in.
- Simple Career, Business and Farmhouse task workflows, plus career focus-hour tracking.
- 25, 50 and 90 minute career focus timer, with sessions recorded after completion.
- Custom local reminder title, message, time, enabled state and days.
- Editable dashboard order and visibility, personal statement, subtitle, accent, week start and time format.
- Weekly pillar dashboard, tracked metrics, light/dark appearance and validated JSON backup/restore.
- A non-shaming “Never Miss Twice” prompt after a pillar is missed two days in a row.

## Current limitations

- This app has no prayer-time API or cloud sync. Prayer completion is a flexible manual Deen pillar check-in.
- This workspace has no attached Android device/emulator and cannot run iOS. Notification delivery in foreground, background, closed-app and locked-screen states, plus granted/denied permission behavior, still needs physical-device verification.
- iOS limits the number of pending local notifications. A large recurring routine plus habit schedule may exceed that operating-system limit; the default routine currently creates more individual weekly triggers than iOS can reliably queue at once. Android delivery also depends on OS permission and battery policy.
- There is no automated test or lint suite configured. The TypeScript check, web bundle and Android/iOS JavaScript bundle exports passed. For signed installable app binaries, build with EAS or the native toolchain.
