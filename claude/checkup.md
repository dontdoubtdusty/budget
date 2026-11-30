# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js budget` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-11-29, v0.30.0)
| Number | Value |
|---|---|
| Total size (no .git) | 873 KB (704 KB is the two README screenshots) |
| index.html | 100 KB, 859 lines |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 |
| Empty catch blocks | 12 |
| fetch calls without a timeout | 1 (sync) |
| Unreferenced files | badge.png (Budget never shows notifications) |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 runs) |
| Cold first paint / load (ms) | 1516 / 393 |
| Warm first paint / load, avg (ms) | 133 (worst 236) / 141 (worst 244) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 1.45 / 2.50 / 3.00 |
| JS heap | 1.4 MB |
| DOM nodes after 60 redraws (counts discarded nodes too) | 24,426 |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data.

## Open list
Nothing open.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.30.0 | bloat, health, speed | 0.30.1: README screenshots PNG to JPEG at 640 px (704 KB to 219 KB); badge.png removed; unreadable save kept | unused badge.png |
