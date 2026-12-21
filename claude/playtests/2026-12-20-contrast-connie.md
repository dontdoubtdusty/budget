Contrast Connie | Big Minty Finances 0.35.1 | re-run after the 2026-12-16 run (0.35.0): app-check, contrast-check on the CSS, the 2026-12-16 barriers looked for in the code | about 10 minutes

How it was run: `app-check.js budget` (412 px phone, 320 px pass, dark), `claude/tools/contrast-check.js budget`. The only app change since 0.35.0 is 0.35.1 (a saved paycheck's Still to pay list shows plain amounts), so the 0.35.0 colour-blind and keyboard passes still stand; each finding was checked for still being there. Not checked: a real phone, Android's font size setting, TalkBack.

## Blockers
None.

## Barriers
All three from 2026-12-16 are still there; app-check's counts are the same:
1. Over budget on Home's 50 / 30 / 20 is shown by colour alone (pink-red, which looks khaki under deuteranopia). No "over by" words anywhere in the app.
2. Rows can only be reordered by dragging; the handle (`span.dh`) can't take focus (350 ms hold decided 2026-12-15; the missing keyboard way is the point).
3. Touch targets: 40 controls under 48 px; the "Payroll deductions" header row is 23 px tall, under the 24 px floor.

## New this run
1. Barrier: light theme small labels under contrast (contrast-check; the 12-16 run checked only text on solid page backgrounds): subscription tag `.tag.sub` #00a597 on #d6ebe2 2.47:1, "up" chips `.dchip.up` 2.65:1, "soon" chips 2.89:1, debt and late chips 3.28:1, the "!" badge white on orange 2.48:1 (1.83:1 in dark), the greeting name 2.35:1. Who: low vision, bright light. Smallest fix: darker text on the same tints.

## Rough spots (unchanged)
1. Text under 12 px: nav labels 11 px, "Add" 9 px, version 10 px and 6 others.
2. Donut legend colours for Rent and Groceries are close under deuteranopia; amounts and percentages make up for it.
3. Eight inputs on the Budget tab with no name tied to them (Rate, Hours, Take-home and others).
4. Enter in the quick add amount box doesn't add; focus goes back to the top after adding.
5. Paycheck dots named "1", "2"; arrows named "‹" / "›".

## What already works for her
- Visible focus ring, sensible Tab order. Paid bills ticked and struck through. Negative amounts carry a minus sign.
- Reduced motion honoured. No sound, no timers. Pinch zoom allowed. Nothing runs off the side at 320 px.

CONNIE CAN PLAY
