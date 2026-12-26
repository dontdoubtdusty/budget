# Session log

## Open reminders
- [S] Test sync on two devices (board, Needs testing). The other phone checks passed (owner, 2026-12-24).
- Phone icon: update requested 2026-12-20 but not installed; it should update the next time the app is opened.

## Sessions
| # | Date | Version | Done | Next |
|---|---|---|---|---|
| 1 | 2026-12-17 | 0.35.1 | Session log started (owner: every project and folder keeps its own, temporary ones too). Earlier sessions are in the root `claude/session-log.md` and its archive. | - |
| 2 | 2026-12-17 | 0.35.1 | Saved paycheck viewer: Still to pay rows show plain amounts (decision logged; app-check PASS). Hold-to-drag confirmed by the owner on a phone. Pushed fae487e. | - |
| 3 | 2026-12-20 | 0.35.1 | Contrast Connie re-run on the current version: CONNIE CAN PLAY; every 2026-12-16 barrier still there, plus new contrast-check findings. Report claude/playtests/2026-12-20-contrast-connie.md. No app code changed. | Owner picks which Connie findings go on the board (12 px text, light-theme chip contrast, touch targets, Move up/down beside drag). |
| 4 | 2026-12-20 | 0.36.0 | Color build 0.36.0: green colors from the color bible, graphite done marks, money left stays green. Checks pass. | Owner reviews the new colors; commit and push the color build only when asked; then the Android widgets plan (Contrast Connie helps). |
| 5 | 2026-12-20 | 0.36.0 | Contrast Connie on the color build: claude/playtests/2026-12-20-contrast-connie-colors.md, CONNIE CAN PLAY; new board (claude/board.md, Board.bat) with the findings in order. Color build 0.36.0 committed and pushed (253dbb8); phone icon update requested, not installed yet. | Next session: fix the Connie findings in order (root board card): color bible rules first, rebuild, then this board's Connie cards top down. |
| 6 | 2026-12-21 | 0.36.1 | Leaders comparison (all five pillars, speed, coding tricks) covered this app; Catch Up App Upgrade Plan card added to its board with its lines. No app code changed. | Owner decides the rest of the plan's lines (root claude/kit/mobile/catch-up-app-upgrade-plan.md); build approved ones heaviest first after the Connie fixes. |
| 7 | 2026-12-21 | 0.37.0 | Connie step 3, 0.37.0: darker chips, tags, badge, greeting and Delete; Over by words on 50/30/20; arrow-key reorder on drag handles; 48 px targets; named fields; Enter adds in quick add; focus kept on redraw; 12 px text. Committed and pushed. | Owner tests the Connie fixes card on the phone (Needs testing); then the Catch Up plan decision rounds |
| 8 | 2026-12-21 | 0.40.0 | 0.40.0 live: savings goals, search, running short, price rise, Welcome back, spending CSV, weak-signal opening, snapshot (Catch Up S1-S4, S8-S11). Tiny batch 4 (0.39.0) pushed with it. | Test on the phone (board's Needs testing card); then the next plan or a rest. |
| 9 | 2026-12-22 | 0.40.1 | Test scripts that start Edge now delete the throwaway browser profile on exit, with retries (leftovers had filled C:). Ran after the change: pass, nothing left behind. Pushed (f10b338); no app change. | Nothing from this. |
| 10 | 2026-12-23 | 0.40.2 | Fonts now ship with the app and are saved for offline use (they came from Google). big-check has no gaps, app-check --gate PASS. | Nothing open from this. |
| 11 | 2026-12-26 | 0.40.3 | Banks tab one-over (owner: "deposit" does not fit): Money in / Money out, history date under the description, last date in full, Add account button. Add screen: switching category, card, kind or paycheck keeps what is typed (it redrew with empty boxes). New `claude/check-forms.js` covers both. | Owner checks the board card "Banks and Add screen" on the phone. |
| 6 | 2026-12-21 | 0.36.1 | Connie color fixes 0.36.1: Ink tiles, text tones, shared focus ring. a11y-check 2 text left (Delete links, own card), 1 focus (paycheck date, the browser's mark the tool can't measure); was 8 text, 6 focus. |
