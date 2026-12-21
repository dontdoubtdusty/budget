Lost Larry | Big Minty Finances 0.35.0 | fresh install: set up a paycheck, add bills, log spending, look around every tab, start the next paycheck | about 30 minutes

How it was run: headless Edge as a 412 px Android phone with touch, empty save, only what the app shows (no README, no design page). Screens looked at after each step.

## Timeline
- 0:00 Opens it. "Welcome to Big Minty", "Set up my paycheck". Expects a setup wizard. Right enough: it jumps to the Budget tab. (no confusion)
- 0:30 Budget tab: Pay date, "Rate / Hours" with 80 already filled in, "Gross (rate x hours)", "Take-home pay", "Est. $0.00 (81.5% of gross after pre-tax, less post-tax)", "Prev. rollover", "Adjustments". Larry is paid a salary and doesn't know what most of this is. Guesses Take-home pay is the one that matters and types 1500. Right: Final budget says $1,500.00. (about 1 minute)
- 1:30 Sees Groceries and Fun money already there with 0.00, types 300 and 100. "Rollover $1,100.00" appears. Thinks rollover means money carried in from last time, the same as "Prev. rollover" above it. Wrong: it is what is left over at the end. (confused, never resolved by the app)
- 2:30 "+ Add needs item": a blank row appears with no hint and the cursor not in it. Taps the empty space, types Rent, 800. Works. (20 seconds)
- 3:00 "TAG" pill on Groceries and Fun money, not on Rent. No idea what a tag is. Leaves it.
- 3:30 Home: four tiles, Still to pay $800, Budget left $400, Extra $300, Should have $1,500. Expects Budget left to be $300 (1,500 minus 1,200 planned). It isn't. Taps each tile for an explanation: nothing happens. "Should have" means nothing to him. The donut calls the $300 "Left over", the tile calls it "Extra", the Budget tab calls it "Rollover". (over 2 minutes, never resolved)
- 4:00 The welcome card still says "Start by entering your pay date and take-home pay" after he has. Wonders if he missed a step. (30 seconds)
- 5:00 Add button: Category / Credit card / Income, a list, "What was it?", amount, "Add expense". Types Walmart 45.20. "Added $45.20 to Groceries" and the list below updates. Clear. (no confusion)
- 6:00 Home: Groceries left $254.80. Good. But "Checking $0.00" under Accounts didn't move. Thought spending came out of his checking account. (1 minute, gave up)
- 7:00 Tags tab: it is headed with category cards and "+ Add category". The tab says Tags, the button says category, the Add screen says Category, the Budget tab says TAG. Decides they are the same thing. Probably right. (1 minute)
- 8:00 Banks: "No change since Dec 01" on an app he installed today. Guesses it means this month. Right.
- 9:00 Ticks the box next to Rent. Still to pay drops to $0. Understood once he saw the tiny "Checked = already paid" at the very bottom of the Budget tab.
- 10:00 Taps "+" on the paycheck card. "Started Paycheck 2, Dec 30 - Jan 12" with Undo, and the app jumps to it. He is paid monthly; nothing asked him how often. Budget is now $1,800 ("Extra" became $600). He guesses the $300 carried over. Right.
- 12:00 Reopens the app: it is back on Paycheck 1, the "+" has turned into "›". Fine.
- 13:00 "Delete this paycheck" (red, right under the paycheck card on Home): the dialog is clear, Cancel works.
- 15:00 Settings: themes, take-home %, logged paychecks, sync, backups. Readable.

## Confusions, worst first
1. The leftover money has four names and one unexplained tile. Budget tab "Rollover", Home tile "Extra", donut "Left over", and "Prev. rollover" for the money coming in. "Should have" ($1,500, then $654.80 after paying rent) is never explained, and tapping any tile does nothing. "Budget left" leaves out unpaid bills, so it is not budget minus planned. Where: Home tiles, Budget tab totals. Repeat: fresh save, take-home 1500, budget 300 + 100, Rent 800, look at Home. Smallest fix: one name for the leftover everywhere, and a one-line caption under each tile (or tap a tile to see what it adds up).
2. "Tags" vs "category" vs "TAG". Nav says Tags, the tab's button says "+ Add category", Add says "Category", the Budget tab pill says "TAG". Smallest fix: pick one word.
3. Paycheck length is assumed to be two weeks. "+" makes the next one 14 days later and "14 days to payday" shows from the start, with no question about how often he is paid. He can change the next Pay date by hand, but nothing tells him to. Smallest fix: ask once (weekly / every two weeks / twice a month / monthly) or say "change the pay date if you are paid on another schedule" in the welcome card.
4. Hourly-pay fields come first. Rate / Hours (80 pre-filled), Gross and an "81.5% of gross" estimate sit above Take-home pay. A salaried person has to work out which box matters. Smallest fix: Take-home pay first, hourly fields below or folded away.
5. The welcome card doesn't notice setup is done. It keeps asking him to enter his pay date and take-home pay after he has. Smallest fix: hide it once take-home is set, or change its text.
6. Accounts don't follow spending. Logging $45.20 to Groceries leaves Checking at $0.00, and nothing says the two are separate. Smallest fix: a line on Banks, or a hint the first time.
7. A new budget line is a blank row with no hint. "+ Add needs item" adds an empty name box with no placeholder and no cursor in it. Smallest fix: placeholder "Name" and focus the box.
8. "Checked = already paid" is only at the very bottom of the Budget tab, far below the first checkboxes.

## Guesses that were right
- Add screen: mode buttons, "What was it?", the toast "Added $45.20 to Groceries" and the updated list right below.
- Starting the next paycheck: the toast with Undo and the carried-over money.
- The delete dialog (Log and delete / Delete without logging / Cancel), and that reopening goes back to the current paycheck.
- Settings reads plainly; "Storage: Not kept yet..." tells him what to do.

LARRY GOT LOST
