Contrast Connie | Big Minty Finances 0.36.0 (color build, not committed) | Home, Budget, Tags, Banks, Debt and Subs in light and dark, keyboard focus, deuteranopia and protanopia, after the move to the color bible | about 20 minutes

How it was run:
- `app-check.js budget`, plain and with `--vision deuteranopia` / `--vision protanopia`.
- `a11y-check.js budget --skip Add`, on a first-run paycheck. It covers every bottom tab in light and dark, text against every gradient stop, and 25 Tab stops per tab with the focus mark measured.
- `contrast-check.js` on the CSS.
- Every close-up was looked at before this was written.

## Blockers
None.

## Barriers
1. **Small white labels on the Home tiles.**
   - "Still to pay": white at 85% on green `#00a83a`, 2.66:1.
   - "Budget left" and "Extra": 3.67:1 on steel.
   All are 12 px and need 4.5.
2. **The Add button's label: white on green `#00a83a`, 3.15:1**, at 9 px. Main, not Ink, behind white text.
3. **Ink as small text in dark mode.**
   - "14 days to payday": `#ac570d`, 3.46:1.
   - "Paycheck 1" heading: 3.06:1.
   - The violet TAG: `#7b2ff0`, 2.61:1, 10 px.
   The bible says small dark-mode text in a hue uses Soft.
4. **Delete links in danger `#e8295b`.** "Delete this paycheck" is 4.06:1 on the mint tint. Delete category and account are 4.29:1 on white.
5. **Focus.**
   - There is no `:focus-visible` rule. In dark mode the browser's near-black ring is 1.08 to 1.22:1 on 24 buttons. The close-up of the gear shows a dark ring you can barely see.
   - Amount and name fields only glow at 18% (1.15 to 1.29:1).
   - The paycheck date field has no mark at all.
   - The on/off toggles reach only 1.89:1 light and 2.24:1 dark.
6. **Light-theme chips, still there:** debt tag 3.31:1, the "!" badge 2.48:1, dark chips 2.8:1.

## For the owner (looks, not a failure)
- The Home hero and the "Set up my paycheck" button run burnt orange to red, not green, in Minty's own green app. Big Skinny's hero looked the same.

## Still there from 2026-12-20 (not re-run this time)
- Over budget on 50 / 30 / 20 is shown by color alone.
- Rows reorder by drag only. (The 350 ms hold was decided 2026-12-15. The missing keyboard way is the finding.)
- 40 targets under 48 px. The "Payroll deductions" row is 23 px tall.
- 8 inputs have no name.
- 9 text items are under 12 px.

## What already works for her
- Body text passes in both themes.
- Paid bills are still ticked and struck through, and negative amounts carry a minus sign (per the earlier report).
- The color-blind views add nothing new beyond the known 50 / 30 / 20 issue.

## Not checked
- a real phone
- Android's font size setting
- TalkBack
- focus after a redraw
- holds and timing

CONNIE CAN PLAY
