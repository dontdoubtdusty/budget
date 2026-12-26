# Decisions

2026-12-13 Decided: "Not in paycheck budget" items do not count toward the Budget left tile. "No they should not, leave it as is". Those items are outside the paycheck plan on purpose, so counting them would make the tile wrong.
2026-12-15 Decided: quick add offers Needs / Wants / Savings with no tag; picking one adds a paid budget line to that group (name from "What was it?"), not a hidden catch-all tag or separate spending data. Chosen option: "Budget line, paid". It reuses the existing item model.
2026-12-15 Decided: $ signs. Entry rows (items, SUB/DEBT lines, extra income, deductions, transactions) show plain amounts; the Paycheck card (its typed boxes too), card headers, sub-totals ("Target", "Pre-tax"), hints and summaries keep the $. Same in the saved paycheck viewer.
2026-12-15 Decided: drag handles need a 350 ms press and hold on touch (mouse is instant); the owner kept moving rows by accident. Same in every Big app with drag handles.
2026-12-17 Decided: the Still to pay list in the saved paycheck viewer shows plain amounts (no $), like other entry rows. "sure why not". Keeps the viewer consistent with the 2026-12-15 $ rule.
2026-12-26 Decided: Banks does not say Deposit. "just the word 'deposit' doesn't fit". Claude picked Money in / Money out as the replacement; entries already saved keep their words.
