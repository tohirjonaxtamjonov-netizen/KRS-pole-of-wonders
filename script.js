//#PURE-START
const norm=s=>String(s).toUpperCase().replace(/[\u2018\u2019\u02BB\u02BC\u0060\u00B4']/g,"'").replace(/\u0401/g,"\u0415").replace(/\s+/g," ").trim();
function tokenize(a){return Array.from(String(a).replace(/\s+/g," ").trim()).map(c=>{if(c===" ")return{u:" ",d:" "};const n=norm(c);return{u:n,d:n==="'"?c:c.toUpperCase()};});}
const sameAnswer=(a,b)=>norm(a)===norm(b);
const DEFAULT_CHANCES={"0":5,"100":30,"150":20,"200":15,"250":10,"BANKRUPT":5,"+1 LETTER":5,"+1 EXTRA CHANCE":5,"+2 EXTRA CHANCES":5};
const COUNT={0:1,100:6,150:4,200:3,250:2,B:1,L:1,E1:1,E2:1};
const KEYMAP={"0":0,"100":100,"150":150,"200":200,"250":250,"BANKRUPT":"B","+1 LETTER":"L","+1 EXTRA CHANCE":"E1","+2 EXTRA CHANCES":"E2"};
const ORDER=[100,"B",150,100,200,"L",100,250,150,100,"E1",200,100,150,0,100,"E2",250,200,150];
const INFO={
 100:{r:"COMMON",c:"#c9ced6",x:"#14213d",g:"#e3e7ee"},
 150:{r:"UNCOMMON",c:"#5bc8ff",x:"#06223a",g:"#7fd8ff"},
 200:{r:"RARE",c:"#2358e0",x:"#fff",g:"#5b8cff"},
 250:{r:"LEGENDARY",c:"url(#gold)",x:"#1a1400",g:"#f5d142"},
 0:{r:"ZERO",c:"#c9ced6",x:"#14213d",g:"#e3e7ee"},
 B:{r:"ARCANE",c:"#050505",x:"#fff",g:"#ffffff"},
 L:{r:"ARCANE",c:"#d6202f",x:"#fff",g:"#ffd700"},
 E1:{r:"ARCANE",c:"#d6202f",x:"#fff",g:"#ff4b5c"},
 E2:{r:"ARCANE",c:"#d6202f",x:"#fff",g:"#ff4b5c"}};
function makeW(cfg){const w={};let tot=0;for(const n in KEYMAP){let v=Number(cfg&&cfg[n]);if(!(v>=0))v=DEFAULT_CHANCES[n];w[KEYMAP[n]]=v;tot+=v;}
 if(!(tot>0))return makeW(DEFAULT_CHANCES);for(const k in w)w[k]=w[k]/tot*100/COUNT[k];return w;}
function buildSectors(W){const span=360/ORDER.length;return ORDER.map((k,i)=>({key:k,p:W[k],a0:i*span,a1:(i+1)*span}));}
function pickSector(sec,r){let acc=0;for(const s of sec){acc+=s.p;if(r*100<acc)return s;}return sec[sec.length-1];}
//#PURE-END

(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const Q=QUESTIONS,BONUS=Number(CONFIG.wordBonus)>0?Number(CONFIG.wordBonus):500;
const SEC=buildSectors(makeW(CONFIG.wheelChances||DEFAULT_CHANCES));
const wheel=$("wheel"),spinBtn=$("spinBtn"),wordBtn=$("wordBtn"),nextBtn=$("nextBtn"),kb=$("keyboard"),wordEl=$("word"),statusEl=$("status"),inp=$("eInput");
let S={lang:"uz",names:["","",""],qi:0,overall:[0,0,0],round:[0,0,0],active:0,start:0,next:0,opps:3,revealed:new Set(),toks:[],keys:[],phase:"setup",pending:null,last:null,lit:false,entering:false,prev:"spin"};
let rot=0;
const t=(k,p)=>{const L=LANGS[S.lang]||LANGS.en;let s=L[k]!==undefined?L[k]:(LANGS.en[k]!==undefined?LANGS.en[k]:k);if(p)for(const x in p)s=s.split("{"+x+"}").join(p[x]);return s;};
const nm=i=>S.names[i];
const qd=()=>{const q=Q[S.qi];return q[S.lang]||q.uz;};
const lab=k=>typeof k==="number"?String(k):t("sec_"+k);
const full=k=>typeof k==="number"?t("f_pts",{n:k}):t("f_"+k);
const say=x=>{statusEl.textContent=x;};

/* ---------- wheel ---------- */
function pt(r,deg){const a=deg*Math.PI/180;return[(r*Math.sin(a)).toFixed(2),(-r*Math.cos(a)).toFixed(2)];}
function drawWheel(){
 const R=190;let h='<defs><linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="-190" y1="-190" x2="190" y2="190"><stop offset="0" stop-color="#fff6c7"/><stop offset=".3" stop-color="#f5d142"/><stop offset=".55" stop-color="#b8901a"/><stop offset=".78" stop-color="#ffe98a"/><stop offset="1" stop-color="#d9b52c"/></linearGradient></defs>';
 SEC.forEach(s=>{const i=INFO[s.key],[x0,y0]=pt(R,s.a0),[x1,y1]=pt(R,s.a1),mid=(s.a0+s.a1)/2,txt=lab(s.key),fs=txt.length>7?15:20;
  h+=`<path d="M0,0L${x0},${y0}A${R},${R} 0 0 1 ${x1},${y1}Z" fill="${i.c}" stroke="#0a0f24" stroke-width="1.5"/>`;
  h+=`<g transform="rotate(${mid.toFixed(2)})"><text transform="translate(0,${-(R-12)}) rotate(90)" font-size="${fs}" font-weight="800" fill="${i.x}" dominant-baseline="central" font-family="Segoe UI,Arial,sans-serif">${esc(txt)}</text></g>`;});
 h+=`<circle r="${R}" fill="none" stroke="url(#gold)" stroke-width="7"/><circle r="26" fill="#0a0f24" stroke="url(#gold)" stroke-width="5"/>`;
 wheel.innerHTML=h;
}
function spin(){
 if(S.phase!=="spin"||S.entering)return;S.phase="spinning";ui();
 const s=pickSector(SEC,Math.random()),th=s.a0+(s.a1-s.a0)*(.15+Math.random()*.7);
 rot+=360*6+(((-th-rot)%360)+360)%360;
 wheel.style.transition="transform 5s cubic-bezier(.12,.6,.1,1)";wheel.style.transform=`rotate(${rot}deg)`;
 say(t("m_spin"));setTimeout(()=>onResult(s),5250);
}
function onResult(s){
 const k=s.key,inf=INFO[k],n=nm(S.active);
 $("result").innerHTML=`<div class="res" style="--rc:${inf.g}"><b>${esc(full(k))}</b><small>${inf.r}</small></div>`;
 if(typeof k==="number"){S.pending=k;S.phase="guess";say(t("m_choose",{n,f:full(k)}));ui();}
 else if(k==="B"){S.opps=0;S.pending=null;say(t("m_bank",{n}));settle();}
 else if(k==="L"){S.opps--;S.phase="free";say(t("m_free",{n}));ui();}
 else{const add=k==="E1"?1:2;S.opps+=add;S.pending=0;S.phase="guess";say(t(add===1?"m_x1":"m_x2",{n}));ui();}
}

/* ---------- round flow ---------- */
function startRound(){
 const q=qd();S.toks=tokenize(q.answer);S.revealed=new Set();S.round=[0,0,0];S.active=S.start;S.opps=3;S.phase="spin";S.pending=null;S.last=null;S.lit=false;S.entering=false;
 $("question").textContent=q.question;$("result").innerHTML="";nextBtn.hidden=true;wordBtn.hidden=false;
 buildKeys();say(t("m_start",{n:nm(S.active)}));ui();
}
const guessable=u=>S.keys.includes(u);
const shown=k=>k.u===" "||!guessable(k.u)||S.revealed.has(k.u)||S.lit;
function allRevealed(){return S.toks.every(k=>k.u===" "||!guessable(k.u)||S.revealed.has(k.u));}
function settle(){
 if(allRevealed())return endRound(S.active);
 if(S.opps<=0)return nextTurn();
 S.phase="spin";ui();
}
function nextTurn(){S.active=(S.active+1)%3;S.opps=3;S.phase="spin";S.pending=null;say(t("m_pass",{n:nm(S.active)}));ui();}
function endRound(solver){
 S.phase="ended";S.lit=true;S.next=(S.active+1)%3;
 for(let i=0;i<3;i++)S.overall[i]+=S.round[i];S.round=[0,0,0];
 say(t("m_solved",{n:nm(solver)}));wordBtn.hidden=true;nextBtn.hidden=false;ui();
}
nextBtn.onclick=()=>{if(S.qi>=Q.length-1)showPodium();else{S.qi++;S.start=S.next;startRound();}};

/* ---------- keyboard and letters ---------- */
function buildKeys(){
 const rows=KEYBOARDS[S.lang].slice();
 if(S.toks.some(k=>k.u==="'"))rows[1]+="'";
 S.keys=rows.join("").split("");
 kb.innerHTML=rows.map(r=>`<div class="kr">${r.split("").map(u=>{const l=u==="'"?"’":u;return`<button class="key" data-u="${u}" aria-label="${l}"><svg viewBox="0 0 60 70"><path class="tooth" d="M10 8C18 2 24 8 30 8S42 2 50 8C58 14 56 28 52 38C50 48 50 64 44 66C38 68 36 52 30 52C24 52 22 68 16 66C10 64 10 48 8 38C4 28 2 14 10 8Z"/></svg><span>${l}</span></button>`;}).join("")}</div>`).join("");
 kb.onclick=e=>{const b=e.target.closest(".key");if(b)pick(b.dataset.u);};
}
function pick(u){
 if(S.entering){inp.value+=u==="'"?"’":u;inp.focus();return;}
 if(S.revealed.has(u))return;
 if(S.phase==="guess")guess(u);
}
function guess(u){
 const hit=S.toks.some(k=>k.u===u),pts=S.pending,n=nm(S.active),l=u==="'"?"’":u;S.phase="busy";S.opps--;S.pending=null;
 if(hit){S.revealed.add(u);S.last=u;S.round[S.active]+=pts;say(pts?t("m_hit",{l,n,p:pts}):t("m_hit0",{l}));}
 else{const k=kb.querySelector(`[data-u="${u}"]`);if(k){k.classList.add("bad");setTimeout(()=>k.classList.remove("bad"),450);}say(t("m_miss",{l}));}
 settle();
}
function freeLetter(u){
 if(S.phase!=="free"||S.revealed.has(u)||!S.toks.some(k=>k.u===u))return;
 S.phase="busy";S.revealed.add(u);S.last=u;say(t("m_freeDone",{l:u==="'"?"’":u}));settle();
}
wordEl.onclick=e=>{const b=e.target.closest(".box[data-u]");if(b&&S.phase==="free"&&!S.entering)freeLetter(b.dataset.u);};

/* ---------- dialogs, word guess, penalty ---------- */
function dlg(text,cb){
 $("mText").textContent=text;$("mYes").textContent=t("yes");$("mNo").textContent=t("cancel");$("modal").hidden=false;
 $("mYes").onclick=()=>{$("modal").hidden=true;cb();};$("mNo").onclick=()=>{$("modal").hidden=true;};
}
const canAct=()=>["spin","guess","free"].includes(S.phase)&&!S.entering;
wordBtn.onclick=()=>{if(canAct())dlg(t("confirmWord",{b:BONUS}),startEntry);};
function startEntry(){if(!canAct())return;S.entering=true;S.prev=S.phase;inp.value="";ui();inp.focus();}
function endEntry(){S.entering=false;ui();}
function submitEntry(){
 if(!S.entering||!norm(inp.value))return;
 const ok=sameAnswer(inp.value,qd().answer),prev=S.prev,n=nm(S.active);endEntry();
 if(ok){S.round[S.active]+=BONUS;say(t("m_win",{n,b:BONUS}));endRound(S.active);return;}
 say(t("m_wrongWord",{n}));
 if(prev==="free"){S.opps=Math.max(0,S.opps-1);if(S.opps<=0)nextTurn();else ui();return;}
 S.opps--;S.pending=null;settle();
}
$("eOk").onclick=submitEntry;$("eNo").onclick=endEntry;
$("eSpace").onclick=()=>{inp.value+=" ";inp.focus();};
$("eBack").onclick=()=>{inp.value=inp.value.slice(0,-1);inp.focus();};
inp.onkeydown=e=>{if(e.key==="Enter")submitEntry();else if(e.key==="Escape")endEntry();};
$("penaltyBtn").onclick=()=>{if(!canAct())return;const n=nm(S.active);dlg(t("confirmPenalty",{n}),()=>{if(!canAct())return;S.opps=0;S.pending=null;say(t("m_pen",{n}));nextTurn();});};
$("finishBtn").onclick=()=>{if(S.phase==="over"||S.phase==="setup")return;if(S.entering)endEntry();dlg(t("confirmFinish"),showPodium);};
spinBtn.onclick=spin;

/* ---------- full screen ---------- */
const fsBtns=document.querySelectorAll(".fsBtn"),de=document.documentElement;
const fsOn=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsEnter=de.requestFullscreen||de.webkitRequestFullscreen,fsExit=document.exitFullscreen||document.webkitExitFullscreen;
if(!fsEnter)fsBtns.forEach(b=>{b.hidden=true;});
fsBtns.forEach(b=>{b.onclick=()=>{try{const r=fsOn()?fsExit.call(document):fsEnter.call(de);if(r&&r.catch)r.catch(()=>{});}catch(e){}};});
const fsLabel=()=>{const x=fsOn()?t("exitFs"):t("fs");fsBtns.forEach(b=>{b.textContent=x;});};
const fsChanged=()=>{fsLabel();fitKeys();renderWord();};
document.addEventListener("fullscreenchange",fsChanged);document.addEventListener("webkitfullscreenchange",fsChanged);

/* ---------- rendering ---------- */
function renderWord(){
 if(!S.toks.length)return;
 const words=[];let cur=[];S.toks.forEach(k=>{if(k.u===" "){words.push(cur);cur=[];}else cur.push(k);});words.push(cur);
 const maxLen=Math.max(...words.map(w=>w.length)),w=wordEl.clientWidth-30,n=S.toks.length-(words.length-1)*.3,one=w/(n*1.12);
 const bs=one>=44?Math.min(68,one,innerHeight*.075):Math.max(24,Math.min(68,w/(maxLen*1.12),innerHeight*.058));
 wordEl.style.setProperty("--bs",bs+"px");
 wordEl.innerHTML=words.map(wd=>`<div class="wd">${wd.map(k=>{const sh=shown(k);return`<div ${sh?"":`data-u="${k.u}" `}class="box${sh&&!S.lit?" on":""}${S.lit?" lit":""}${sh&&!S.lit&&k.u===S.last?" pop":""}">${sh?esc(k.d):""}</div>`;}).join("")}</div>`).join('<div class="gap"></div>');
}
function fitKeys(){
 if(!kb.firstChild)return;
 const rows=[...kb.querySelectorAll(".kr")],maxN=Math.max(...rows.map(r=>r.children.length)),b=$("bottom");
 const free=b.clientHeight-statusEl.offsetHeight-$("actionsRow").offsetHeight-26,w=b.clientWidth-24;
 kb.style.setProperty("--kw",Math.max(34,Math.min(130,w/(maxN*1.12),free/3.6))+"px");
}
function ui(){
 $("title").textContent=CONFIG.gameTitle;document.title=CONFIG.gameTitle;
 if(S.phase==="setup")return;
 const act=S.phase!=="ended"&&S.phase!=="over";
 $("roundInfo").textContent=`${t("round")} ${S.qi+1} / ${Q.length}`;fsLabel();
 $("turn").innerHTML=act?`${esc(t("turn"))}: <b>${esc(nm(S.active))}</b><br>${esc(t("opps"))}: <b>${S.opps}</b>`:"";
 $("teams").innerHTML=S.names.map((n,i)=>`<div class="team${act&&i===S.active?" active":""}"><h3>${esc(n)}</h3><div class="sc"><div><small>${esc(t("overall"))}</small><b>${S.overall[i]}</b></div><div><small>${esc(t("roundScore"))}</small><b>${S.round[i]}</b></div></div></div>`).join("");
 $("teams").hidden=S.entering;$("entry").hidden=!S.entering;
 const can=canAct();spinBtn.disabled=S.phase!=="spin"||S.entering;wordBtn.disabled=!can;$("penaltyBtn").disabled=!can;
 wordBtn.innerHTML=`${esc(t("guessWord"))}<small>${esc(nm(S.active))}</small>`;
 nextBtn.textContent=S.qi>=Q.length-1?t("results"):t("next");
 const ready=S.phase==="guess"||S.entering;kb.classList.toggle("ready",ready);kb.classList.toggle("locked",!ready);kb.classList.toggle("typing",S.entering);
 wordEl.classList.toggle("pick",S.phase==="free"&&!S.entering);
 kb.querySelectorAll(".key").forEach(b=>{const r=S.revealed.has(b.dataset.u);b.classList.toggle("clean",r);b.disabled=r&&!S.entering;});
 renderWord();fitKeys();
}

/* ---------- podium ---------- */
function showPodium(){
 S.phase="over";S.entering=false;$("modal").hidden=true;$("entry").hidden=true;
 const o=S.names.map((n,i)=>({n,s:S.overall[i]})).sort((a,b)=>b.s-a.s),rk=[1];
 for(let i=1;i<3;i++)rk[i]=o[i].s===o[i-1].s?rk[i-1]:i+1;
 const card=i=>`<div class="pod r${rk[i]}"><div class="tr">${rk[i]===1?"🏆":""}</div><div class="nm">${esc(o[i].n)}</div><div class="sc">${o[i].s} ${esc(t("pts"))}</div><div class="blk">${rk[i]}</div></div>`;
 const tie=o[0].s===o[1].s?t(o[2].s===o[0].s?"tieThree":"tieOne"):"";
 $("podium").innerHTML=`<h2>${esc(t("finalResults"))}</h2>${tie?`<div id="tie">${esc(tie)}</div>`:""}<div class="stage">${card(1)}${card(0)}${card(2)}</div>`;
 $("podium").hidden=false;
}

/* ---------- setup screens ---------- */
function applyLang(){
 document.documentElement.lang=S.lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=t(e.dataset.i18n);});
 $("rulesList").innerHTML=LANGS[S.lang].rules.map(r=>`<li>${esc(r).split("{b}").join(BONUS)}</li>`).join("");
 $("fairList").innerHTML=LANGS[S.lang].fair.map(r=>`<li>${esc(r)}</li>`).join("");
 document.querySelectorAll("[data-l]").forEach(b=>b.classList.toggle("on",b.dataset.l===S.lang));
 document.querySelectorAll(".nameIn").forEach((e,i)=>{e.placeholder=(CONFIG.teamNames&&CONFIG.teamNames[i])||`${t("team")} ${i+1}`;});
 $("eInput").placeholder=t("enterWord");fsLabel();if(S.phase!=="setup"){drawWheel();ui();}
}
function showStep(n){
 document.querySelectorAll(".step").forEach(s=>{s.hidden=s.dataset.step!==String(n);});
 $("stepNo").textContent=n+" / 4";$("langbar").hidden=n!==1;
}
document.querySelectorAll("[data-l]").forEach(b=>{b.onclick=()=>{S.lang=b.dataset.l;applyLang();};});
document.querySelectorAll("[data-go]").forEach(b=>{b.onclick=()=>showStep(b.dataset.go);});
$("readyBtn").onclick=()=>{
 const ins=[...document.querySelectorAll(".nameIn")];
 S.names=ins.map((e,i)=>e.value.trim().slice(0,22)||(CONFIG.teamNames&&CONFIG.teamNames[i])||`${t("team")} ${i+1}`);
 $("setup").hidden=true;S.phase="spin";S.qi=0;S.start=0;drawWheel();startRound();
};
addEventListener("resize",()=>{renderWord();fitKeys();});
applyLang();drawWheel();showStep(1);
})();
