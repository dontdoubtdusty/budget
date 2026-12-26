// Add screen and Banks tab forms: typed text survives a change of category, card, kind or paycheck; Money in / out; reordering; nothing cut off.
// Made-up data, headless Edge. Run: node budget/claude/check-forms.js <budget folder> <temp folder for the browser profile>
"use strict";
const cp=require("child_process"),fs=require("fs"),path=require("path"),http=require("http");
const [,,APP,OUT]=process.argv,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const TY={".html":"text/html",".js":"text/javascript",".webmanifest":"application/manifest+json",".png":"image/png",".woff2":"font/woff2"};
const srv=http.createServer((q,r)=>{const u=q.url.split("?")[0],f=path.join(APP,u=="/"?"index.html":u);fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{"Content-Type":TY[path.extname(f)]||"application/octet-stream"});r.end(b)})});
(async()=>{await new Promise(r=>srv.listen(8841,"127.0.0.1",r));
const prof=fs.mkdtempSync(path.join(OUT,"prof-"));
const ed=cp.spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",["--headless=new","--disable-features=msWindowTabManagerPublic","--disable-gpu","--remote-debugging-port=9391","--user-data-dir="+prof,"about:blank"]);
process.on("exit",()=>{ed.kill();for(let i=0;i<40&&fs.existsSync(prof);i++){try{fs.rmSync(prof,{recursive:true,force:true})}catch{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,250)}}});
let t;for(let i=0;i<40;i++){try{t=await(await fetch("http://127.0.0.1:9391/json")).json();if(t.length)break}catch{}await sleep(250)}
const ws=new WebSocket(t.find(x=>x.type=="page").webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const w=new Map;ws.onmessage=m=>{const d=JSON.parse(m.data);if(w.has(d.id)){w.get(d.id)(d);w.delete(d.id)}};
const send=(method,params={})=>new Promise(r=>{w.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
const ev=async e=>{const r=await send("Runtime.evaluate",{expression:e,returnByValue:true});if(r.result.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));return r.result.result.value};
await send("Page.enable");const size=(x,h)=>send("Emulation.setDeviceMetricsOverride",{width:x,height:h,deviceScaleFactor:1.5,mobile:true});
await size(384,1500);await send("Page.navigate",{url:"http://127.0.0.1:8841/"});await sleep(2500);
await ev(`S.set.theme='light';S.set.welcome=0;S.set.since=Date.now();S.set.lastBk=Date.now();S.acc=[{n:'Checking',tx:[{d:'2026-12-01',t:'Initial balance',a:200},{d:'2026-12-11',t:'Deposit',a:700},{d:'2026-12-12',t:'Withdrawal',a:-60},{d:'2026-12-25',t:'Paycheck',a:812.5},{d:'2026-12-26',t:'To Savings',a:-35}],arch:[]},{n:'Savings',tx:[{d:'2026-12-25',t:'Deposit',a:35}],arch:[]}];T='acc';O={acc0:1};save();R();0`);

let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
await size(384,1500);await ev("R();0");
const add=async(a,sg,d)=>ev("(()=>{document.getElementById('at0a').value='"+a+"';document.getElementById('at0t').value='"+d+"';document.querySelector('[data-a=addAT][data-i=\"0\"][data-s=\""+sg+"\"]').click();const x=S.acc[0].tx.at(-1);return x.t+'|'+x.a})()");
ok(await add(25,1,'')=='Money in|25','Money in, no description');ok(await add(10,-1,'')=='Money out|-10','Money out is negative');ok(await add(5,-1,'Kroger')=='Kroger|-5','own description kept');
ok(await ev("S.acc[0].tx.find(t=>t.a==700).t=='Deposit'"),'old entries keep their words');
await ev("document.querySelector('.aedit .dh').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));0");ok(await ev("S.acc[0].tx[1].t=='Initial balance'"),'arrow key reorders');
const pt=await ev("(()=>{scrollTo(0,0);const h=[...document.querySelectorAll('.aedit .dh')].slice(0,2).map(x=>x.getBoundingClientRect());return [h[0].x+20,h[0].y+20,h[1].y+75]})()");
const mouse=(type,x,y)=>send("Input.dispatchMouseEvent",{type,x,y,button:'left',buttons:type=='mouseReleased'?0:1,clickCount:1});
await mouse('mousePressed',pt[0],pt[1]);for(let k=1;k<=8;k++)await mouse('mouseMoved',pt[0],pt[1]+(pt[2]-pt[1])*k/8);await mouse('mouseReleased',pt[0],pt[2]);await sleep(500);
ok(await ev("S.acc[0].tx[0].t=='Initial balance'"),'dragging reorders');
await size(320,1500);ok(await ev("[...document.querySelectorAll('.aedit [data-dl] input[type=text]')].every(i=>i.scrollWidth<=i.clientWidth)"),'320 px: no description cut off');

// Add screen: type, switch, and the boxes must still hold it
await size(412,900);
await ev("(()=>{const c=S.checks[0];c.cats=[{id:'c1',n:'Fun',b:40,g:'Wants',tx:[]},{id:'c2',n:'Groceries',b:50,g:'Needs',tx:[]}];S.cards=[{n:'Card A',limit:1000,bal:0,tx:[]},{n:'Card B',limit:1000,bal:0,tx:[]}];S.checks.push(JSON.parse(JSON.stringify(c)));K=0;T='quick';QM='cat';QC=0;sync();save();R()})()");
const type=p=>ev("(()=>{const f=(x,v)=>{const e=document.getElementById('"+p+"'+x);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};f('d','2026-12-20');f('t','Bakery');f('a','12.5')})()");
const held=p=>ev("['d','t','a'].map(x=>document.getElementById('"+p+"'+x).value).join('|')+'|'+document.getElementById('"+p+"d').previousElementSibling.textContent");
const pick=(sel,v)=>ev("(()=>{const e=document.querySelector('"+sel+"');e.value='"+v+"';e.dispatchEvent(new Event('change',{bubbles:true}))})()");
const WANT='2026-12-20|Bakery|12.50|Dec 20',same=async(p,m)=>{const h=await held(p);ok(h==WANT,m+': '+h)};
await type('q');await pick('#qc','1');await same('q','Fun to Groceries keeps the text');
await pick('#qc','-1');await same('q','to Needs (no tag) keeps the text');await pick('#qc','1');
await ev("ACT.chk({k:1});0");await same('q','another paycheck keeps the text');await ev("ACT.chk({k:0});0");await pick('#qc','1');
await ev("document.querySelector('[data-a=addQ]').click();0");
ok(await ev("S.checks[0].cats[1].tx.length==1&&S.checks[0].cats[1].tx[0].a==12.5&&!S.checks[0].cats[0].tx.length"),'the expense lands in Groceries, not Fun');
ok(await ev("document.getElementById('qt').value==''&&document.getElementById('qa').value==''"),'the boxes clear after adding');
await type('q');await ev("document.querySelector('[data-a=qm][data-m=cc]').click();0");await same('qk','Category to Credit card keeps the text');
await pick('[data-a=qk]','1');await same('qk','Card A to Card B keeps the text');
await ev("document.querySelector('[data-a=qm][data-m=inc]').click();0");await same('qi','to Income keeps the text');
console.log(bad?'Verdict: '+bad+' FAILED':'Verdict: ALL PASS');process.exit(bad?1:0)})();
