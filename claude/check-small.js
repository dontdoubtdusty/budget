// Catch Up small lines in Big Minty 0.40.0+: S3 spending CSV, S4 welcome back after missed paydays, S8 search spending,
// S9 shortfall warning, S10 subscription price rise, S11 savings goals, plus the S2 start screen snapshot.
// Drives the app in headless Edge with made-up data; screenshots of each new card at 320 px, light and dark.
// Run: node budget/claude/check-small.js <budget folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9362, WEB = 8808;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

(async () => {
  await new Promise(r => srv.listen(WEB, r));
  fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const card = t => `[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3')?.textContent.replace(/^!/,'').startsWith(${JSON.stringify(t)}))`;
  // Screenshot of one card, found by its heading
  const shot = async (t, name) => { const b = await ev(`(()=>{const c=${card(t)};if(!c)return null;scrollTo(0,0);const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    if (!b) { ok(false, "card for screenshot: " + t); return; }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const open = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1200);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app .card')`).catch(() => false)); i++) await sleep(250); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await open();
  await ev(`S.set.theme='light';S.set.welcome=0;S.set.since=Date.now();S.set.lastBk=Date.now();save();R()`);

  // Migration: data at version 7 gets an empty goals list
  ok(await ev(`(()=>{const o=JSON.parse(JSON.stringify(S));o.v=7;delete o.goals;const keep=S;S=o;migrate();const r=Array.isArray(S.goals)&&S.v==8;S=keep;return r})()`), "migration v8 adds an empty goals list");

  // Made-up data: three paychecks two weeks apart, today's is the last; tags with spending, a paid bill, a logged paycheck
  await ev(`(()=>{const t=tdy(),d=n=>stepDate(t,'Bi-Weekly',n),base=S.checks[0];
   const mk=(date,j)=>{const c=JSON.parse(JSON.stringify(base));c.date=date;c.net=1000;c.extraTx=[];c.prev=0;c.adj=0;
    c.cats=[{id:'g'+j,n:'Groceries',b:200,g:'Needs',tx:[{d:date,t:'Kroger',a:40+j},{d:date,t:'=SUM(A1)',a:5}]},{id:'f'+j,n:'Fun',b:50,g:'Wants',tx:[{d:date,t:'Movie, "big" night',a:12.5}]}];
    c.items=[{n:'Rent',g:'Needs',a:500,paid:true}];return c};
   S.checks=[mk(d(-2),0),mk(d(-1),1),mk(d(0),2)];S.logs=[{id:'L1',at:Date.now(),n:1,end:d(-2),c:mk(d(-3),9),tp:[]}];
   S.acc=[{n:'Checking',tx:[],arch:[]}];S.subs=[];S.goals=[];S.loans=[];K=2;T='home';sync();save();R()})()`);

  // S3: spending rows and the CSV text
  const rows = await ev(`spendRows()`);
  ok(rows.length === 16, "spending rows: 3 tag entries + 1 paid bill in each of 4 paychecks = 16: " + rows.length);
  ok(rows.every((r, i) => i === 0 || rows[i - 1][0] <= r[0]), "rows run oldest first");
  const txt = await ev(`CSV.text(['Date','What','Amount'],[['2026-12-01','=SUM(A1)',5],['2026-12-02','Movie, "big" night',12.5],['2026-12-03','Kroger',-3]])`);
  ok(txt.charCodeAt(0) === 0xfeff, "CSV starts with a byte order mark (Excel reads it as UTF-8)");
  ok(txt.includes("'=SUM(A1)") && txt.includes('"Movie, ""big"" night"') && txt.includes(",-3\r\n"), "CSV: formulas kept as text, commas and quotes quoted, negative numbers stay numbers");
  ok(/Download spending \(CSV\)/.test(await ev(`(T='more',R(),document.getElementById('app').textContent)`)), "Settings has Download spending (CSV)");
  await ev(`T='home';R()`);

  // S8: search
  await ev(`T='cats';R()`);
  const search = async q => ev(`(()=>{const i=document.getElementById('srch');i.value=${JSON.stringify(q)};i.dispatchEvent(new Event('input',{bubbles:true}));return [document.querySelectorAll('#srchR .lgrow').length,document.querySelectorAll('#srchR button.lgrow').length,document.getElementById('srchR').textContent]})()`);
  let r = await search("kroger");
  ok(r[0] === 4 && r[1] === 3, "search 'kroger': 4 found, the 3 in live paychecks can be tapped: " + r.slice(0, 2));
  ok(/4 found · \$172\.00 in all/.test(r[2]), "search shows the count and total: " + r[2].slice(0, 40));
  r = await search("fun"); ok(r[0] === 4, "search by tag name 'fun': " + r[0]);
  r = await search("12.50"); ok(r[0] === 4, "search by amount 12.50: " + r[0]);
  r = await search("zzz"); ok(/Nothing found/.test(r[2]), "no match says Nothing found");
  await search("kroger");
  await ev(`[...document.querySelectorAll('#srchR button.lgrow')].pop().click()`);
  ok(await ev(`K==0&&T=='cats'&&document.getElementById('srch').value=='kroger'`), "tapping a result opens that paycheck's tags, search kept");
  await ev(`K=2;R()`);
  await size(320); await shot("Search spending", "search-320"); await size(412);
  await ev(`SQ='';T='home';R()`);

  // S9: shortfall
  ok(!(await ev(`!!${card("Money may run short")}`)), "no accounts in use: no shortfall card");
  await ev(`(()=>{const t=tdy();S.acc[0].tx=[{d:t,t:'Balance',a:300}];const c=S.checks[2];c.items.push({n:'Phone',g:'Needs',a:100,paid:false},{n:'Car',g:'Needs',a:250,paid:false});save();R()})()`);
  const sf = await ev(`${card("Money may run short")}?.textContent||''`);
  ok(/Car leaves you \$50\.00 short/.test(sf), "shortfall names the bill that tips it over and the amount: " + sf.slice(0, 90));
  ok(/In your bank accounts: \$300\.00\. Still to pay before payday: \$350\.00/.test(sf), "shortfall shows the bank total and what is still to pay");
  await size(320); await shot("Money may run short", "shortfall-320"); await size(412);
  await ev(`K=1;R()`); ok(!(await ev(`!!${card("Money may run short")}`)), "an older paycheck shows no shortfall"); await ev(`K=2;R()`);
  await ev(`S.checks[2].items.find(i=>i.n=='Car').paid=true;save();R()`);
  ok(!(await ev(`!!${card("Money may run short")}`)), "once paid, enough money: the card goes");

  // S10: price rise
  await ev(`(()=>{S.subs=[{id:'s1',n:'Streamer',a:10,last:stepDate(tdy(),'Monthly',-1),f:'Monthly'}];save();R()})()`);
  await ev(`up('subs.0.a','12','n')`);
  ok(await ev(`S.subs[0].pa==10&&S.subs[0].pd==tdy()`), "raising 10 to 12 keeps the old price and the day");
  await ev(`up('subs.0.a','13','n')`);
  ok(await ev(`S.subs[0].pa==10`), "a second rise keeps the first old price (10)");
  await ev(`T='subs';R()`);
  ok(/Up \$3\.00/.test(await ev(`document.querySelector('.subrow summary').textContent`)), "Subs tab: the row says Up $3.00");
  await ev(`O['subs1']=1;R()`);
  await size(320); await ev(`document.querySelector('.subrow').open=true`); await sleep(200);
  { const b = await ev(`(()=>{const c=document.querySelector('.subrow');c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const s = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: b.y - 8, width: 320, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, "price-320.png"), Buffer.from(s.result.data, "base64")); }
  await size(412);
  await ev(`document.querySelector('[data-a=pupOk]').click()`);
  ok(await ev(`S.subs[0].pa===undefined`), "Got it clears the flag");
  await ev(`up('subs.0.a','15','n');up('subs.0.a','11','n')`);
  ok(await ev(`S.subs[0].pa===undefined`), "a rise 13 to 15 then a drop to 11 (below 13) clears it");
  await ev(`T='home';R()`);

  // S11: savings goals
  await ev(`(()=>{S.goals=[{id:'o1',n:'Trip',amt:600,by:stepDate(tdy(),'Bi-Weekly',5)}];T='budget';R()})()`);
  let g = await ev(`${card("Savings goals")}.textContent`);
  ok(/\$100\.00 a paycheck for 6 paychecks reaches \$600\.00/.test(g), "600 by 5 paydays from now (6 paychecks counting this one): $100 a paycheck: " + g.slice(0, 200));
  await ev(`document.querySelector('[data-a=goalAdd]').click()`);
  ok(await ev(`(()=>{const x=S.checks[2].items.find(i=>i.n=='Trip');return !!x&&x.g=='Savings'&&x.a==100&&!x.paid})()`), "Add $100.00 to this paycheck adds an unpaid Savings line named Trip");
  await ev(`S.checks[2].items.find(i=>i.n=='Trip').paid=true;S.checks[0].items.push({n:'trip ',g:'Savings',a:50,paid:true});save();R()`);
  g = await ev(`${card("Savings goals")}.textContent`);
  ok(/\$150\.00 of \$600\.00/.test(g) && /\$90\.00 a paycheck for 5 paychecks/.test(g), "saved counts paid lines by name (any case); 450 left over 5 paychecks = $90: " + g.slice(0, 260));
  await size(320); await shot("Savings goals", "goals-320"); await size(412);
  await ev(`S.goals[0].by=stepDate(tdy(),'Monthly',-1);R()`);
  ok(/The date has passed with \$450\.00 to go/.test(await ev(`${card("Savings goals")}.textContent`)), "a past date says so");
  await ev(`T='home';R()`);

  // S2: snapshot of Home
  await sleep(900);
  const snap = await ev(`(()=>{const q=JSON.parse(localStorage.getItem('budget-v1-snap')||'null');return q&&[q.v,!!q.h.app&&q.h.app.includes('Paycheck'),!!q.h.nav]})()`);
  ok(snap && snap[0] === await ev(`document.querySelector('.ver').textContent`) && snap[1] && snap[2], "Home snapshot saved with this version, the screen and the bar: " + JSON.stringify(snap));
  await ev(`T='budget';R()`); await sleep(900);
  ok(await ev(`!JSON.parse(localStorage.getItem('budget-v1-snap')).h.app.includes('Savings goals')`), "another tab does not overwrite the Home snapshot");

  // S4: welcome back after missed paydays
  await ev(`(()=>{const t=tdy();S.checks=S.checks.slice(0,1);S.checks[0].date=stepDate(t,'Bi-Weekly',-4);K=0;T='home';flush();localStorage.setItem('budget-v1-seen',String(Date.now()-10*864e5))})()`);
  await open();
  const wb = await ev(`${card("Welcome back")}?.textContent||''`);
  ok(/4 paydays went by while you were away \(\w+ \d+ to \w+ \d+\)/.test(wb), "10 days away, last paycheck 8 weeks ago: 4 paydays went by: " + wb.slice(0, 100));
  await size(320); await shot("Welcome back", "welcome-back-320"); await size(412);
  await ev(`document.querySelector('[data-a=awayStart]').click()`);
  ok(await ev(`S.checks.length==2&&S.checks[1].date==stepDate(tdy(),'Bi-Weekly',0)&&K==1&&!${card("Welcome back")}`), "Start from today adds one paycheck on the latest payday (today), not four, and the card goes");
  await open();
  ok(!(await ev(`!!${card("Welcome back")}`)), "opening again a moment later: no card");

  // Dark screenshots of the goals and search cards
  await ev(`S.set.theme='dark';S.goals=[{id:'o1',n:'Trip',amt:600,by:stepDate(tdy(),'Bi-Weekly',5)}];T='budget';R()`);
  await size(320); await shot("Savings goals", "goals-320-dark");
  await ev(`T='cats';SQ='kroger';R()`); await shot("Search spending", "search-320-dark");
  // Nothing wider than the screen at 320 px
  for (const t of ["home", "budget", "cats", "subs", "more"]) { await ev(`T='${t}';R()`); await sleep(100);
    const w = await ev(`document.documentElement.scrollWidth`); ok(w <= 320, `${t}: no sideways scroll at 320 px (${w})`); }

  ws.close(); ed.kill(); srv.close();
  console.log(fails ? `Verdict: FAIL (${fails})` : "Verdict: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log("Verdict: FAIL " + e.message); process.exit(1); });
