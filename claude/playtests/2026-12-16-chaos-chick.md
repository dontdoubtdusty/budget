Chaos Chick | Big Minty Finances 0.35.0 | Budget tab boxes, quick add, paycheck +/delete, back button, reloads, offline, two copies, clock changes, bad backups, long lists, landscape | about 40 minutes

How it was run: headless Edge as a 412 px Android phone with touch; saved data read from storage after each step, not from the page; page errors and the guard.js log watched throughout. Not tried: a real phone, a real second device, rotating mid-drag, locking the screen, sign-in while signed in.

## Breaks, worst first
1. Lost data: with two copies of the app open on one device (the installed app plus a browser tab, or two tabs), whichever saves last silently wipes what the other added. No spare copy is kept and nothing is said. Unlike sync between devices, which keeps the losing copy as a spare.
   Repeat: open the app, then save a change from a second copy (simulated by writing the same storage key, as a second copy would), then add an expense in the first. The second copy's entry ("TAB2") is gone from storage. 1 of 1.
2. Wrong: negative and absurd amounts are taken without a word. Take-home pay -500 gives a Final budget of -$500.00. 1e15 and 99999999999999999999 are saved and shown as $100,000,000,000,000,000,000.00 on Home. A quick-add expense of -20 is added to Groceries and lowers "spent". This could be meant as a refund, but nothing says so. 3 of 3.
3. Ugly: quick add with an empty or 0 amount does nothing, with no message. 2 of 2.
4. Ugly: deleting the last paycheck shows a browser `alert()` ("You need at least one paycheck...") instead of the app's own dialog. A bad backup file also gets an `alert()` ("That file is not valid backup data"). Both look out of place in an installed app. 1 of 1 each.
5. Ugly: five quick taps on the paycheck card's "+" make five paychecks, out to Feb 24, and Undo only takes back the last one. Each tap is a real request, but a nervous double tap makes an extra paycheck. 1 of 1.
6. Ugly: an amount typed and not confirmed (no Enter, no tap elsewhere) is lost if the page reloads at that moment. Switching apps is safe: the box loses focus and saves before the app hides (checked: change fires, then visibility hidden, and storage has it).
7. Ugly: letters typed into an amount box (possible with a hardware keyboard) clear the box and save 0 over the old amount. 1 of 1.

## What held up
- Markup in names (`<b>`, an `<img onerror>`), quotes, backslashes, emoji, right-to-left text and a 10,000-character category name: all saved and shown as plain text. Nothing ran, and nothing ran off the right edge.
- Double and triple taps on "Add expense" add once.
- Deleting paychecks one by one down to the last works. Every delete asks first.
- Offline: opens, quick add works and survives an offline reload, and Sign in says "No connection. Try again when you're online."
- Bad backup files (not JSON, and a wrong shape) are refused and the data is untouched.
- Clock moved 42 days forward and 76 days back: no errors, and the countdown follows. The weekly backup nag appears once time has passed.
- Wrong-shape and unreadable saves open without blanking (`check-bad-shape.js` 7 of 7, `check-unreadable.js` PASS), and the bad save is kept aside.
- 300 bill rows and 300 transactions: all kept and shown. Redraw on the PC is 41 ms median, 53 ms worst on the Budget tab (about 2 ms with normal data). Slow but not stuck; see the Stress Test report.
- Landscape (915 x 412): nothing runs off the edge.
- Back button: goes Home from a tab, then leaves the app.
- No script errors and nothing in the guard.js log for the whole run.

Note: one scripted run stalled for 8 minutes partway through the bad-number inputs. Six single-value reruns with a timer did not stall, so this is put down to the test driver and not counted.

CHAOS FAIL
