# Big Minty Finances board

## Doing
## Needs testing
- **Small pieces, 0.40.0** [Catch Up S1-S4, S8-S11]: built, not pushed. On the phone: a savings goal with a date on Budget; search on Tags (a word, and an amount like 12.50); raise a subscription's price and see "Up $X"; Download spending (CSV) opens in Sheets. Open it on a weak signal (it should open from the phone in about 1.5 s), and close and reopen: the start screen should be there at once.
- **Trends card, 0.38.0** [Catch Up M2]: live 2026-12-21. On the phone: Home ends with Trends: your last 6 paychecks as spent of what came in (red when over), an average, then each tag with a small column per paycheck. Check the numbers against two paychecks you know; the paycheck you're in now says "so far". Check: `node budget/claude/check-trends.js budget <empty folder>`.
## Up next
- **Home hero is orange to red** [Looks]: the hero and "Set up my paycheck" run burnt orange to red in Minty's green app; owner decides.
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 4 high contrast, 5 landscape, 8 gentle wording (over budget), 9 vibration (bill paid); 6 and 7 are already cards here. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 S3 S4 T1 T2 T3; own M2 trends, S8 search, S9 shortfall warning, S10 price-rise flag, S11 savings goal with a date, S12 debt payoff, T4 cold start 1.5 s. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas
