# Changelog

## 0.40.3 (2026-12-26)
- On the Add screen, picking a different category, card or paycheck, or switching between Category, Credit card and Income, no longer clears what you already typed.
- Banks tab tidied up: the buttons now say **Money in** and **Money out**, instead of Deposit and Withdraw.
- In an account's history the date sits under the description, so descriptions no longer get cut off (on small phones they were missing altogether).
- Account rows show the last date in full, and the Add account button fits its text.

## 0.40.2 (2026-12-23)
- The app's fonts now come with it instead of from Google, so it looks the same with no connection.

## 0.40.1 (2026-12-22)
- If the app is open twice (the installed app and a browser tab, or inside Big Juicy Suite), a change made in one no longer gets wiped out when the other saves: each picks up the other's changes.
- A backup file that turns out to be broken no longer replaces your data: the restore stops with a message and everything stays as it was.

## 0.40.0 (2026-12-21)
- Opens faster on a weak signal: if the internet hasn't answered within 1.5 seconds, the app opens from the copy saved on your phone (it used to wait as long as the signal took). A newer version still shows up the next time it loads.
- Opens to your last screen at once: the app shows how its start screen looked last time while it loads, then the real one replaces it. On a weak signal Big Minty's screen filled in at 1.6 seconds instead of 3.1.
- **Savings goals with a date** on the Budget tab: give a goal a name, an amount and a "by" date. It counts Savings lines with the same name that you mark paid, and tells you how much to put aside each payday to get there in time.
- **Search** on the Tags tab finds spending and paid bills in every paycheck, logged ones too, by name, tag or amount (type 12.50), with the total of what it found. Tap a result to open that paycheck.
- **Running short warning** on Home: when the bills still to pay this paycheck add up to more than your accounts hold, it says which bill on which date leaves you short, and by how much.
- **Price went up**: when you change a subscription to a higher price, its row and Home's subscriptions card show "Up $X" until you tap Got it. Lowering it back clears the mark.
- **Welcome back** after a week or more away: if paydays went by without a paycheck added, one calm card lists them and offers "Start from today", which adds just the latest one.
- **Download spending (CSV)** in Backup: everything you logged, as a spreadsheet file for Excel or Google Sheets.

## 0.39.0 (2026-12-21)
- Long-press the Big Minty icon on your phone for an **Add spending** shortcut: it opens straight to Add.
- Opens a little faster: money amounts and dates are now formatted with one reusable formatter instead of building a new one each time (about 70 to 100 ms less work at start on a slower phone).

## 0.38.0 (2026-12-21)
- A **Trends** card at the bottom of Home looks back over your last 6 paychecks. Each one shows what you spent of what came in, with a bar that turns red when you spent more than you got, plus your average and how much that leaves over.
- Under it, each tag shows a small column per paycheck, oldest to newest, so you can see Groceries creep up or Fun calm down. Your top 8 tags get their own row; the rest share one called Other.
- "Spent" counts what you logged under tags plus the bills, subscriptions and loan payments marked paid. Logged paychecks count too, and the paycheck you're in now is marked "so far" and left out of the average.

## 0.37.0 (2026-12-21)
- Over budget on Home's 50 / 30 / 20 now says so in words, "Over by $X", not only in red. The saved paycheck viewer says "over by" too.
- Buttons, boxes and drag handles are at least 48 px, easier to hit with a thumb. The "Payroll deductions" header was only 23 px tall.
- The bottom bar's labels, the Add label, the version and the small tags are 12 px now, up from 9 to 11.
- Small labels read more clearly: debt, late, down, up, soon and subscription tags, the "!" badge, the greeting, and the Delete links are darker against their backgrounds.
- With a keyboard: rows move with the up and down arrow keys on their drag handle; Enter in the Add boxes adds the entry; you stay where you were after a change instead of jumping to the top; the date boxes show the focus ring.
- Screen readers hear a name for every box (like "Amount for Rent" or "Take-home pay"), "Previous paycheck" and "Next paycheck" for the arrows, and the date for each paycheck dot.

## 0.36.1 (2026-12-21)
- Colors follow the new color bible rules: Home tiles are flat Ink with full white labels (were white at 85% on lighter shades, 2.66 to 3.67:1); the round Add button is flat green Ink (was 3.15:1).
- Text in a paycheck's or tab's color uses a text tone, Ink in light mode and Soft in dark ("14 days to payday" and paycheck names were Ink on dark, about 3:1); the violet tag follows the same rule.
- One shared two-tone focus ring replaces the browser default and the field glows, so it shows on every background.

## 0.36.0 (2026-12-20)
- Big Minty keeps its green and lines up with the Big apps rainbow: the background is a soft green, the wordmark stays all green, and tabs, paychecks, cards, charts and tags use the shared Big apps colors.
- Ticked boxes are graphite, the same "done" color in every Big app. Money left stays green.

## 0.35.1 (2026-12-17)
- In a saved paycheck, the Still to pay list shows plain amounts with no $, like the other entry rows.

## 0.35.0 (2026-12-15)
- To move a row on a phone, press and hold its dots for a moment before dragging. Scrolling past the dots no longer moves things by accident.

## 0.34.2 (2026-12-15)
- Saved paychecks match the Budget tab: entry rows (items, extra income, deductions, transactions) show plain amounts, while the Paycheck card, headers and totals keep the $.

## 0.34.1 (2026-12-15)
- On the Budget tab, entry rows show plain amounts with no $ (subscription and debt rows now match the rest), and the Paycheck card shows $ on every amount, including the boxes you type in.

## 0.34.0 (2026-12-15)
- "Delete category", "Delete card" and the other delete links now line up with the fields above them.
- Quick add can put an expense straight into Needs, Wants or Savings without a tag. It shows on the Budget tab as a paid line in that group.

## 0.33.1 (2026-12-15)
- On narrow phones, the amounts in a category's item list show in full again instead of being cut off, and the "Counts as" box lines up with Name and Budget.

## 0.33.0 (2026-12-13)
- When two devices change your data before they sync, the newer change still wins, but the other one is no longer lost: it is kept on the device as a spare copy you can put back from Settings (Restore it). Restoring keeps what it replaced, so it can be undone.
- A phone whose clock runs slow no longer loses its newest changes to another device.

## 0.32.1 (2026-12-12)
- If the app’s saved data is ever damaged, the app still opens (keeping a copy of the damaged data) instead of showing a blank screen.

## 0.32.0 (2026-12-12)
- Everything fits on narrow phones, with nothing running off the right edge.
- Settings shows whether your phone is keeping the app’s saved data, and lists recent problems.

## 0.31.1 (2026-12-06)
- "Reset history" on banks and cards now keeps your latest transaction in the list, so you can see where you left off.

## 0.31.0 (2026-12-06)
- Credit cards get "Reset history" under Edit card, like banks: the amount owed becomes the starting balance, the list starts empty, and the old charges and payments stay in an archive you can view.

## Earlier versions
- Paycheck-by-paycheck budgeting with tags, banks, credit cards, loans, subscriptions, backups and sync.
