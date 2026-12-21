# Big Minty Finances board

## Doing
## Needs testing
- **Trends card, 0.38.0** [Catch Up M2]: built 2026-12-21, not pushed. On the phone: Home ends with Trends: your last 6 paychecks as spent of what came in (red when over), an average, then each tag with a small column per paycheck. Check the numbers against two paychecks you know; the paycheck you're in now says "so far". Check: `node budget/claude/check-trends.js budget <empty folder>`.
- **Connie fixes, 0.37.0** [Accessibility]: built in 0.37.0. Darker chips, tags, "!" badge, greeting and Delete links; "Over by $X" in words; rows move with up/down arrows on the handle; 48 px targets (the paycheck dots stay 32 px, the arrows do the same job; Paid checkboxes 24 px, spaced); every box named; Enter adds in quick add; focus stays put after a change; 12 px text. Test: a11y-check light and dark, Budget at 320 px, VoiceOver/TalkBack on the Budget tab.
- **Connie color fixes** [Accessibility]: built in 0.36.1. Flat Ink tiles with full white labels, Soft text in dark mode, shared two-tone focus ring. Check: Home tiles in both themes, a paycheck name and tag in dark mode, Tab through Budget and Tags; the paycheck date shows the browser's square on the calendar button.
## Up next
- **Home hero is orange to red** [Looks]: the hero and "Set up my paycheck" run burnt orange to red in Minty's green app; owner decides.
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 4 high contrast, 5 landscape, 8 gentle wording (over budget), 9 vibration (bill paid); 6 and 7 are already cards here. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 S3 S4 T1 T2 T3; own M2 trends, S8 search, S9 shortfall warning, S10 price-rise flag, S11 savings goal with a date, S12 debt payoff, T4 cold start 1.5 s. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas
