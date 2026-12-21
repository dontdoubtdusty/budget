Contrast Connie | Big Minty Finances 0.35.0 | Home, Budget, Add and Settings with a small budget; keyboard-only pass; deuteranopia view; app-check.js | about 30 minutes

How it was run: headless Edge as a 412 px phone. `app-check.js budget --gate` for touch sizes, names, contrast and 320 px width. Deuteranopia simulated with a colour matrix over the whole page and screenshotted. Keyboard-only: Tab, Enter and typing, no taps. Not checked: Android's own font size setting (headless Edge can't emulate it, so 320 px width stood in), TalkBack read-aloud, a real phone.

## Blockers
None. Every screen can be read and used.

## Barriers
1. Over budget is shown by colour alone. On Home, "50 / 30 / 20" Needs over its target turns its amount and bar pink-red. In the deuteranopia view that is the same khaki as the healthy Wants bar, and the bar is just "full". The numbers ($1,100.00 / $750.00) still say it, if she does the sum. Who: red-green colourblind. Smallest fix: a word or mark ("over by $350") next to the amount.
2. Rows can only be reordered by dragging. The handle (`span.dh`, "Drag to reorder") can't be focused and has no keyboard or button route, so a keyboard-only day means no reordering. The 350 ms press and hold on touch is decided (2026-12-15) and not argued here; the missing alternative is a separate point. Smallest fix: Move up / Move down in a row's menu, or arrow keys on a focusable handle.
3. Touch targets: app-check counts 40 controls under 48 px. For example Settings 40x40, Dismiss 34x39, "Set up my paycheck" 173x42, the paycheck arrows 44x44, and the "Payroll deductions" header row at 23 px tall. Who: shaky hands, big fingers.

## Rough spots
1. Small text: 9 items under 12 px. Nav labels 11 px, the "Add" label under the big + 9 px, the TAG pill 10 px, the card list headers 10 px, and the version 10 px. The "planned" label inside the donut is 6.5 px in SVG units, which scales with the chart.
2. Donut legend: in the deuteranopia view Rent and Groceries are two close khakis, so the legend dots don't match slices with confidence. The amounts and percentages in the legend make up for it.
3. Eight inputs have no name for a screen reader: the Budget tab's Rate, Hours, Take-home, Prev. rollover, Adjustments boxes and others show a label beside them that isn't tied to the box (app-check: "input (90x38)", "select (354x38)" and more).
4. Keyboard quick add: Enter in the amount box does not add the expense; she has to Tab to "Add expense". After adding, focus goes back to the top of the page: 12 Tabs to reach Add, then 15 more to reach "What was it?".
5. Paycheck dots are buttons named only "1", "2", and the arrows are named "‹" / "›".

## What already works for her
- Every button shows a visible focus ring, and the Tab order is sensible (header, welcome card, paycheck, nav).
- Paid bills are ticked and struck through, not just recoloured.
- Negative amounts carry a minus sign, not just red.
- Reduced motion is honoured: transitions and the count-up animation are switched off.
- No sound anywhere, so nothing is lost with sound off. Haptics can be turned off.
- No timers: nothing fails if she is slow.
- Pinch zoom stays allowed (the maximum-scale line only applies to iPhones, to stop the zoom-on-tap).
- Nothing runs off the right edge at 320 px wide, in landscape, or with a 10,000-character name.
- app-check found no text below WCAG contrast on solid backgrounds.

CONNIE CAN PLAY
