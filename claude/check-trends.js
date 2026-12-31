// Trends card on Home for Big Minty 0.38.0+ (Catch Up M2): drives the app in headless Edge with made-up paychecks.
// The card takes the last 6 paychecks paid out up to today (live and logged, a future one left out); each row is
// spent of what came in (tag spending plus bills marked paid), red when over; the paycheck still running says "so far"
// and is left out of the average; tags match by name across paychecks, the top 8 show and the rest fold into
// "Other tags"; with fewer than 2 paychecks a hint shows instead. Fits 320px; screenshots light and dark.
// Run: node budget/claude/check-trends.js <budget folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9361, WEB = 8807;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "text/plain" }); r.end(b); }); }).listen(WEB);

// Builds the made-up history inside the page: 4 logged paychecks and 4 live ones (the last in the future).
// Paycheck j (0..6, oldest first, two weeks apart, j=6 is today's): take-home 1000+10j (j=3: 300, so it is over),
// Groceries 100+j, Fun 50, Rent 500 paid. One log spells its tag "groceries " to test matching by name.
// Today's also has nine small tags t1..t9 (1..9) for the Other tags row.
const SETUP = `(()=>{const t=tdy(),base=S.checks[0],d=n=>stepDate(t,'Bi-Weekly',n);
 const mk=(j,date)=>{const c=JSON.parse(JSON.stringify(base));c.date=date;c.net=j==3?300:1000+10*j;c.extraTx=[];c.prev=0;c.adj=0;
  const cats=[[j==2?'groceries ':'Groceries',100+j],['Fun',50]];if(j==6)for(let k=1;k<=9;k++)cats.push(['t'+k,k]);
  c.cats=cats.map(([n,a])=>({id:uid('c'),n,b:100,g:'Wants',tx:[{d:date,t:'x',a}]}));c.items=[{n:'Rent',g:'Needs',a:500,paid:true}];return c};
 S.logs=[0,1,2,3].map(j=>({id:'g'+j,at:Date.now(),n:j+1,end:d(j-6),c:mk(j,d(j-7)),tp:[]}));
 S.checks=[mk(4,d(-3)),mk(5,d(-2)),mk(6,d(0)),mk(7,d(1))];K=2;S.set.welcome=0;sync();R();return S.checks.length})()`;

(async () => {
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
  const CARD = `[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3')?.textContent.startsWith('Trends'))`;
  const shot = async name => { const b = await ev(`(()=>{const c=${CARD};c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1500);
  for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app .card')`).catch(() => false)); i++) await sleep(250);
  await ev(`S.set.theme='light'`);

  // 1. Fewer than 2 paychecks: a hint, no rows
  await ev(`S.set.welcome=0;S.logs=[];R()`);
  ok(/After your second paycheck/.test(await ev(`${CARD}?.textContent||''`)), "one paycheck: the hint shows");

  // 2. The six rows
  ok((await ev(SETUP)) === 4, "made-up history set up");
  const rows = await ev(`[...${CARD}.querySelectorAll('.ln')].map(l=>[l.children[0].textContent,l.children[1].textContent,l.children[1].className])`);
  console.log("  rows:", JSON.stringify(rows));
  ok(rows.length === 6, "six rows (the oldest log and the future paycheck left out): " + rows.length);
  const fd = await ev(`[-6,-5,-4,-3,-2,0].map(n=>fd(stepDate(tdy(),'Bi-Weekly',n)))`);
  ok(rows.map(r => r[0].replace(" · so far", "")).join() === fd.join(), "rows run oldest to newest by pay date");
  ok(rows[0][1] === "$651.00 of $1,010.00", "a row is tag spending plus paid bills, of take-home: " + rows[0][1]);
  ok(rows[2][2] === "neg" && rows[2][1] === "$653.00 of $300.00" && rows[1][2] === "", "spending over what came in is red, others are not");
  ok(/so far$/.test(rows[5][0]) && !rows.slice(0, 5).some(r => /so far/.test(r[0])), "only today's paycheck says so far");
  const avg = await ev(`[...${CARD}.querySelectorAll('.mu')].map(x=>x.textContent).find(t=>t.startsWith('Average'))||''`);
  ok(avg === "Average: $653.00 spent of $884.00 a paycheck, $231.00 left over.", "average leaves out the running paycheck: " + avg);

  // 3. Tags
  const tags = await ev(`[...${CARD}.querySelectorAll('.trow')].map(r=>[r.querySelector('.tn').textContent,r.querySelector('b').textContent,r.querySelectorAll('.tsp i').length,r.querySelector('.tsp').getAttribute('aria-label')])`);
  console.log("  tags:", JSON.stringify(tags.map(t => t.slice(0, 3))));
  ok(tags.length === 9 && tags[0][0] === "Groceries" && tags[1][0] === "Fun" && tags[8][0] === "Other", "top 8 tags by total, then Other");
  ok(tags[0][1] === "$106.00" && tags[8][1] === "$6.00", "the right-hand amount is the newest paycheck (Groceries 106, Other t1+t2+t3 = 6)");
  ok(tags.every(t => t[2] === 6), "every tag has six columns");
  ok(/\$102\.00/.test(tags[0][3]), "a log's \"groceries \" counts as Groceries (screen-reader list has 102)");
  const hts = await ev(`[...${CARD}.querySelector('.tsp').children].map(i=>Math.round(i.getBoundingClientRect().height))`);
  ok(hts[5] > hts[0] && hts.every(h => h >= 2), "columns grow with spending: " + hts.join(","));

  // 4. Fits 320px; screenshots
  await shot("1-trends");
  await size(320); await ev(`R()`); await sleep(250);
  const f = await ev(`(()=>{const c=${CARD},r=c.getBoundingClientRect();return {right:r.right,sw:document.documentElement.scrollWidth,tsp:Math.max(...[...c.querySelectorAll('.trow b')].map(b=>b.getBoundingClientRect().right))}})()`);
  console.log("  320:", JSON.stringify(f));
  ok(f.right <= 320 && f.sw <= 320 && f.tsp <= 320, "fits 320px");
  await shot("2-trends-320");
  await size(412); await ev(`S.set.theme='dark';R()`); await sleep(300); await shot("3-trends-dark");

  console.log(fails ? `RESULT: ${fails} FAILED` : "RESULT: ALL PASS");
  ws.close(); ed.kill(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
