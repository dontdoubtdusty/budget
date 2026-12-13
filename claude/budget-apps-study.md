# Budget apps study

What Big Minty Finances can learn from the top budget apps, written 2026-11-30 at the owner's request ("download
and/or research the top five budget apps and see what we can learn in terms of UI/UX, design, programming, security,
and any of the 14 points"). Research and measurements only: nothing here is built or decided. The owner picks; a
pick becomes a line in `claude/decisions.md` (this repo has none yet) or a task.

How it was done: the five closed apps were researched from their own help and security pages, reviews and two
analyses of app-store complaints (the apps themselves cannot be read, and installing them shows no code). Actual
Budget, the leading open-source one, was read at the source (`packages/crdt`). Big Minty v0.30.1 was measured with the
new app kit tools (`claude/kit/mobile/tools/` in the root), on a phone-sized screen with the CPU slowed 4x, and every
claim about Big Minty below was checked against its screenshots or code.

## 1. The five apps, and one open-source reference

| App | Model | Known for | What its users complain about most |
|---|---|---|---|
| YNAB | Zero-based: give every dollar a job; about $109 a year | The method; "Ready to Assign" pool; Age of Money | Price rises; redesigns (48% of its 1-2 star reviews in one sample). The June 2026 v26.20 redesign added taps to entering a transaction plus pop-up ads for the CEO's book; a secondary source reports its App Store average fell from 2.92 to 1.96. |
| Monarch Money | Category targets, net worth, investments; about $100 a year | Household sharing at no extra cost; SOC 2 Type 2 (2026) | Bank sync (44% of its complaints): disconnects, re-linking, duplicates. "80% of my time goes to keeping the app working." |
| Copilot Money | Apple-only (iOS, Mac, newer web); about $95 a year | Design: dark canvas, charts first, progress rings; Apple Design Award finalist 2024 | Dashboard getting busy; bank connection fixes left to the user; no Android. |
| EveryDollar | Ramsey zero-based; free manual tier, paid bank sync | Paycheck Planning (paid): plan lines against pay dates, warns "risk of overspending" days before payday | Bank sync behind the paywall; duplicates and disconnects; "a second job just to keep it working." Paycheck Planning covers only the current month and cannot set an amount for a date. |
| Rocket Money | Subscriptions and bills first; free tier | Finds recurring charges, two-week upcoming calendar, payday view, price-rise alerts, cancellation (paid) | Thin budgeting; billing and cancellation friction. |
| Actual Budget (open source) | Envelope budgeting, local-first, self-hosted sync | Works offline; field-level sync; optional end-to-end encryption | Self-hosting effort; bank sync tokens are not covered by its encryption. |

Across nine apps' 1,586 critical reviews (CashJot's analysis; CashJot sells a manual tracker, so read the framing with
care): bank sync broken 21%, workflow mismatch or confusing 20%, bugs and data loss 18%, pricing and ads 14%,
redesign made it worse 12%, billing and support 11%. Half of all complaints are the app breaking or changing under
the person. For manual trackers, the biggest single complaint was data lost on a phone change (25%). Only 1% blamed
the effort of logging.

**What this means for Big Minty:** it already avoids the top complaint (no bank sync, so nothing to disconnect), the
price complaints and the billing ones. Its exposure is exactly the manual-tracker failure: losing data. That is where
section 3 finds its weakest spots.

## 2. What Big Minty already does that the paid apps charge for or lack
- **Paycheck-by-paycheck budgeting is the whole app**, free. EveryDollar sells a narrower version (current month only,
  no amount on a date). Keep this as Big Minty's identity; it is the one thing to tell a friend.
- **Bills, loans and subscriptions land in the paycheck they are due in**, which is Rocket Money's payday view plus
  EveryDollar's planning in one screen.
- **No bank credentials anywhere.** Monarch and Actual both carry the risk of aggregator tokens; Big Minty has none.
- **Quick add from a centre button** in the bottom bar, opening on spending with a category already picked: about
  four taps plus typing to log a purchase. YNAB lost a star by adding taps to exactly this flow.
- **A real empty state:** "Welcome to Big Minty" with Set up my paycheck and Import a backup.
- **Opens offline** (checked) and starts fast even on a slowed CPU: first paint 724 ms cold, about 200 ms warm.

## 3. Measured weak spots in Big Minty v0.30.1

Each was checked by hand against screenshots or code; tool output alone was not trusted.

| # | Finding | Evidence | Why it matters |
|---|---|---|---|
| 1 | **An expense logged offline can vanish.** Phone logs a purchase with no signal; the PC saves anything later; when the phone reconnects, its entry is gone from every copy, with no spare kept. Same when both are offline, and for a phone whose clock runs slow. | `sync-sim.js` runs the real `sync.js` as two devices: 4 of 5 scenarios lose an edit (the control passes). Cause in code: whole-document "newest save wins" (`onRemote`: `r.at > M.at` applies the cloud copy over unsynced local changes). | Logging at the checkout is the main use; signal in stores is poor. Silent loss of money records is the manual-app failure users quit over. |
| 2 | **Storage is not protected from clearing.** | No `navigator.storage.persist()`; `persisted: false` in the check. Big Healthy and Big Tidy lost all site data on 2026-11-24. | A cleared phone without sync is a lost budget. |
| 3 | **No CSV export.** | No `csv` anywhere in `index.html`; backups are JSON only. | Reviewers tell people to test export before committing months of data; taxes and spreadsheets want CSV. |
| 4 | **Errors on the phone leave no trace.** | No global `error` / `unhandledrejection` handler. | A bug in a money calculation is found only if the owner notices. |
| 5 | **Small bottom-bar text and crowded tabs.** | Seven destinations; labels 11 px, the Add label 9 px, version 10 px. Material guidance is three to five destinations. | Hard to read at arm's length; no room to grow; worst under a large system font. |
| 6 | **Breaks on a narrow screen or large text.** | At 320 px wide the cards, the payday pill and the tiles run off the right edge, the version runs under the gear, and the tab labels are cut off at the bottom (screenshot checked). The 130% zoom shot showed the same. | The Moto G is about 412 px wide, so the owner may never see it; a friend with a small phone or large text will. |
| 7 | **Touch targets under 48 px.** | 40 controls between 24 and 48 px (Settings gear 40, Dismiss 34x39, the paycheck arrows 44), one under 24 px tall (the Payroll deductions row, 23 px). | Android asks for 48 dp; mis-taps on money screens are costly. |
| 8 | **Eight controls with no name for TalkBack.** | The date input, the category select and others have no label or `aria-label`. | A screen reader says "edit box" with no hint of what goes in. |
| 9 | **Money is stored as decimal dollars.** | Amounts are JavaScript floats, rounded with `toFixed(2)` in places. YNAB's API uses whole "milliunits" for this reason. No wrong total was found; not verified either way. | Floats can make "left" come out as 0.0000001 and flip an "over budget" check. Worth one test with awkward amounts. |
| 10 | **The cloud copy is readable by the Firebase project owner.** | Data is gzipped, not encrypted, at `users/{uid}/apps/budget`. The rules test passes for budget paths (no other user can read it). | Fine for the owner's own budget; a friend who signs up is trusting the owner with their finances. |

## 4. Lessons by area

### UI and UX
- **The add-a-purchase flow is sacred.** YNAB's worst month came from adding taps to it. Rule worth writing down: no
  change may add a tap to logging spending; count the taps before and after any change to the Add screen.
- **Stable layouts.** Redesigns are 12% of all complaints (23% for zero-based apps). Move things rarely, say what
  moved (the Suite already shows a version notice).
- **Warn before the shortfall, not after.** EveryDollar's "risk of overspending" a few days before payday is its best
  idea. Big Minty knows every bill's due date inside the paycheck; it could say "Rent on the 12th leaves $40 short"
  on Home.
- **Upcoming list with dates.** Rocket Money's two-week upcoming calendar is its most praised screen; Big Minty's Subs
  tab already shows due this paycheck and coming up. A price-change flag when a subscription's amount differs from
  last time is cheap and is Rocket Money's alert.
- **A buffer number.** YNAB's Age of Money (how old the money you spend is) turns a habit into one figure. Big
  Minty's version could be "days of bills covered".

### Visual design
- Copilot's praise is about hierarchy: one bright number per card on a calm background, charts before lists. Big
  Minty's Home already leads with four tiles; keep the first screen to those plus "where the money goes".
- Copilot's criticism is a busy dashboard. Each new Home element should replace one, not add one.
- Fix the measured issues first (section 3, rows 5 to 8): 12 px minimum text, 48 px targets, names on every control,
  and a layout that survives 320 px. Folding Banks and Debt into one Accounts tab would bring the bar to six and give
  the labels room; that is a design decision for the owner.

### Programming
- **Merge per record, not per document.** Actual stores every change as `(table, row, column, value)` with a hybrid
  logical clock (wall time plus a counter plus a device id, tolerating 5 minutes of drift), so two devices editing
  different things never collide. Big Minty's records already have ids (`uid(prefix)`), so a middle path needs no
  library: give each record a last-changed time, keep deletes as markers, and on conflict merge the two documents
  record by record. `sync-sim.js` is the test: it passes when no scenario loses an edit. `sync.js` is shared by all
  seven Big apps, so this is a Suite-wide change.
- **Money in whole cents.** Store and sum integers; format only on display. At minimum, add a test that sums awkward
  amounts (0.1 + 0.2, many 33.33 splits) and checks every tile.
- **Fixtures for every data version.** Big Minty has migrations (`MIGRATIONS`, 23 lines of them). Keep a real save
  from each format in `claude/fixtures/`; `app-check.js --fixtures` loads each one and fails if any text is lost
  (tested: it catches a broken migration).

### Security and privacy
- **Keep having no bank credentials.** The top apps' biggest security story (aggregators, tokens, SOC 2) exists
  because they hold them. Manual entry is a privacy feature; say so in the README.
- **Optional end-to-end encryption, if friends use it.** Actual derives a key from a password and encrypts before
  upload (AES-GCM, with `iv` and `authTag` in its sync format), so the server cannot read budgets. The browser's
  built-in Web Crypto can do the same inside `sync.js`'s pack and unpack. Cost: forget the password and the cloud
  copy is unreadable (the device copy stays). Only worth it if someone other than the owner keeps money there.
- **Lock screen: probably not.** Monarch and Copilot offer a passcode or Face ID lock. On a personal phone that is
  already locked it adds little; skip unless asked.
- **Rules have a test now.** `rules-test.js` with the Big apps' cases: 17 of 18 pass; budget's paths are walled off
  per user. The one failure is Big Saucy's shared recipes being listable by anyone.

## 5. The 14 app areas for Big Minty

From the app kit (`claude/kit/mobile/README.md`, section 6). Status from docs and measurement, not the owner's use.

| Area | Status | Note | Next |
|---|---|---|---|
| Core job | good | See where each paycheck goes, log spending fast | Write it down as pillars (kit section 1) |
| First run and empty states | good | Welcome card with two actions | Check every tab empty |
| Daily loop | rough | Opening is driven by spending; nothing pulls on a no-spend day | Payday and shortfall nudges, if wanted |
| Data safety | rough | No persist, no CSV, offline edits can vanish | Rows 1 to 3 |
| Sync | rough | Whole-document newest wins; 4 of 5 sim scenarios lose an edit | Per-record merge |
| Notifications | not started | Subscription reminders exist in the app; no push | Decide if bills deserve push |
| Offline and errors | good | Opens offline; error messages plain | Global error log |
| Touch and reach | rough | 40 targets under 48 px, Add in the thumb zone | Row 7 |
| Accessibility | rough | 8 unnamed controls, 9 texts under 12 px | Rows 5, 8 |
| Speed on the real phone | good | 724 ms cold, about 200 ms warm on a 4x slowed CPU | Confirm on the Moto G with `phone.js` |
| Privacy and security | good | No bank links; rules tested; cloud copy owner-readable | E2EE only if friends join |
| Platform fit | good | Installs, safe areas, Back button, iOS zoom fix | Maskable icon, share target for receipts later |
| Release and rollback | rough | Every push ships at once; no gate | `app-check.js --gate` before push |
| Seeing problems | not started | Nothing reports errors | Guard error log |

## 6. Suggested order, for the owner to pick from
1. Protect the data: `persist()`, the error log, CSV export (small, no design change).
2. Fix sync for offline entries (per-record merge in the shared `sync.js`, proven by `sync-sim.js`; touches all
   seven apps).
3. Readability pass: 12 px labels, 48 px targets, names on the eight controls, the 320 px layout.
4. Shortfall warning on Home and the subscription price-change flag (the two best ideas from EveryDollar and Rocket
   Money).
5. Decide on the bottom bar (seven tabs to six) and on encryption, once someone besides the owner uses it.

Not recommended: bank sync (the top source of complaints everywhere, plus credentials to protect), streaks or
gamification, AI assistants, and anything that adds a tap to logging spending.

## Sources
- The Penny Hoarder, best budgeting apps 2026: https://www.thepennyhoarder.com/budgeting/best-budgeting-apps/
- Online Tool Guides, YNAB vs Monarch vs Copilot: https://onlinetoolguides.com/best-budgeting-apps/
- YNAB method: https://ynab.com/method ; accessibility statement: https://www.ynab.com/accessibility
- YNAB v26.20 backlash (secondary): https://mwm.ai/articles/ynab-v26-20-adds-ceo-book-ads-sparks-user-outrage-over-ui-changes-in-june-2026
- Copilot design analysis: https://blakecrosley.com/guides/design/copilot-money ; 9to5Mac on the web app: https://9to5mac.com/2026/01/01/copilot-money-brings-clarity-to-your-finances-now-on-the-web/
- Monarch security: https://www.monarch.com/security ; SOC 2 announcement: https://monarch.com/blog/announcing-our-soc2-compliance
- EveryDollar Paycheck Planning: https://everydollar.help.ramseysolutions.com/hc/en-us/articles/11667520933773-Paycheck-Planning ; FAQ: https://everydollar.help.ramseysolutions.com/hc/en-us/articles/11298446782477-Paycheck-Planning-FAQ
- Rocket Money bills and subscriptions: https://help.rocketmoney.com/en/articles/2185531-managing-your-bills-and-subscriptions
- CashJot, why people quit budgeting apps (sells a manual tracker): https://www.cashjot.com/blog/why-budgeting-apps-fail
- App Imp, budgeting app complaints: https://appimp.app/markets/budgeting-apps ; couples apps: https://appimp.app/markets/couples-budgeting-app
- Actual Budget sync and encryption docs: https://actualbudget.org/docs/getting-started/sync/ ; source: https://github.com/actualbudget/actual (packages/crdt)
- Plaid safety: https://plaid.com/en-gb/safety/
