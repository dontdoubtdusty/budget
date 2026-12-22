# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js budget` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-12-21, v0.40.0; last run 2026-11-29, v0.30.0)
| Number | Value | Last run |
|---|---|---|
| Total size (no .git) | 564 KB: docs 219, claude 136, index.html 126 | 873 KB (before the screenshot shrink) |
| index.html | 126 KB, 1,053 lines | 100 KB, 859 lines |
| Inline script syntax | OK (node --check) | OK |
| Named functions with no callers | 0 of 199 | 0 |
| Empty catch blocks | 18 (index.html 6, shared files 12) | 12 |
| Network calls with no timeout | 0 of its own; net.js falls back to the saved copy after 1.5 s | 1 (sync) |
| Shared files vs kit masters | sync, feedback, guard, net identical | not checked |
| Unreferenced files | none | badge.png |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 opens) | 0 |
| Cold first paint / load (ms) | 684 / 509 | 1,516 / 393 |
| Warm first paint / load, avg (ms) | 148 (worst 260) / 153 (worst 259) | 133 (worst 236) / 141 (worst 244) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.91 / 1.60 / 2.10 | 1.45 / 2.50 / 3.00 |
| JS heap | 1.6 MB | 1.4 MB |
| DOM nodes after 60 redraws | 25,460 | 24,426 |
| app-check (CPU 4x slower) | PASS, 1 finding: 3 controls under 48 px | new |
| check-small / check-trends | ALL PASS / ALL PASS | new |
| check-unreadable / check-bad-shape | PASS 7 of 7 / PASS 48 of 48 (all apps) | PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. No phone was attached. Feature checks take `<app folder> <empty output folder>`; run without them they stop at once with a "path" error, which is not a failure of the app.

## Open list
1. Touch size: the paycheck chip (35x35 px) and the two "Paid" ticks on Home (24x24 px) are under 48 px (app-check). Part of the accessibility plan's touch step.
2. Growth: index.html +23% lines since 0.30.0 (Catch Up features); redraw got faster, so nothing to fix.
(Fixed 2026-12-22 in 0.40.1: two copies open at once no longer overwrite each other (storage listener; check: suite/claude/check-two-windows.js); a broken backup no longer replaces the data (check: suite/claude/check-bad-backup.js).)

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.30.0 | bloat, health, speed | 0.30.1: README screenshots PNG to JPEG at 640 px (704 KB to 219 KB); badge.png removed; unreadable save kept | unused badge.png |
| 2026-12-21 | v0.40.0 | bloat, health, speed | nothing zero-risk found | 24 px Paid ticks on Home |
