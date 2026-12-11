"use strict";
/* ======================= Base ======================= */
const SUPPORT_EMAIL="contatti@fderiu.it";
const DONATE={paypal:"https://paypal.me/deriufabio",revolut:"https://revolut.me/fabio54qx"};
const LANGS=["it","en","es","ru","hu"],NAMES={it:"Italiano",en:"English",es:"Español",ru:"Русский",hu:"Magyar"};
const LOC={it:"it-IT",en:"en-GB",es:"es-ES",ru:"ru-RU",hu:"hu-HU"};
const DAY=864e5,GUIDE_EVERY=30*DAY;
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

const S=Object.assign({lang:null,weekDay:1,weekTime:"00:00",roles:{public:false,staff:false,solo:false},comb:true,onboarded:false,guideAt:0,lastRole:null,target:750},store.get("at-settings",{}));
if(!LANGS.includes(S.lang)){const b=(navigator.language||"it").slice(0,2).toLowerCase();S.lang=LANGS.includes(b)?b:"it";}
const saveS=()=>store.set("at-settings",S);
let lang=S.lang;
const T=()=>I18N[lang];
const sep=()=>lang==="en"?".":",";
const digits=v=>String(v??"").replace(/\D/g,"");
const plural=(obj,n)=>{const k=new Intl.PluralRules(lang).select(n);return (obj[k]||obj.other).replace("{n}",n);};
const countTxt=n=>plural(T().count,n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const delIcon='<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const pulse=el=>{el.classList.remove("pulse");void el.offsetWidth;el.classList.add("pulse");};
const hm=m=>{m=Math.round(m);const s=m<0?"-":"";m=Math.abs(m);return s+Math.floor(m/60)+":"+String(m%60).padStart(2,"0");};
const decH=m=>(m/60).toFixed(2).replace(".",sep());
const altTxt=m=>{const t=T();return `${Math.floor(m/60)} ${t.hourShort} ${String(Math.round(m)%60).padStart(2,"0")} ${t.min} · ${decH(m)} ${t.hours}`;};
function toast(msg,ok){const t=$("toast");t.textContent=msg;t.classList.toggle("ok",!!ok);t.hidden=false;clearTimeout(t._t);t._t=setTimeout(()=>t.hidden=true,msg.length>40?3800:2200);}

const ICON={
 ta:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 17a8.5 8.5 0 0 1 17 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 17l4-5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.7" fill="currentColor"/></svg>',
 calc:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="3" stroke="currentColor" stroke-width="2"/><path d="M8.5 7.5h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="15" cy="12" r="1.2" fill="currentColor"/><circle cx="9" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="16" r="1.2" fill="currentColor"/><circle cx="15" cy="16" r="1.2" fill="currentColor"/></svg>',
 dur:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 int:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 stats:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
 help:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.8v2.4M12 18.8v2.4M4.2 7.5l2.1 1.2M17.7 15.3l2.1 1.2M4.2 16.5l2.1-1.2M17.7 8.7l2.1-1.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="1.8"/></svg>',
 chev:'<svg class="chev" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7.5 4l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 tm:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 ag:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8.5 14.5h3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 back:'<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12.5 4l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const CVAR={ta:"--c-ta",calc:"--c-calc",dur:"--c-dur",int:"--c-int",tm:"--c-dur",ag:"--c-ag",stats:"--c-stats"};
const ROLE_COLOR={all:"var(--x-stats)",public:"var(--x-ta)",staff:"var(--x-dur)",solo:"var(--x-int)",comb:"var(--x-calc)"};

/* ======================= Fasce in cima ======================= */
function buildBands(){
  const t=T();
  document.querySelectorAll("[data-band]").forEach(b=>{
    const id=b.dataset.band,noT=b.dataset.nototal;
    const right=id==="settings"?'<span style="width:44px;flex:none"></span>':`<button class="icon-btn" type="button" data-go="settings" aria-label="${t.settings}">${ICON.gear}</button>`;
    let html=`<div class="in"><div class="band-top"><button class="back" type="button" data-go="home">${ICON.back}<span>${t.back}</span></button><h2>${t.names[id]}</h2>${right}</div>`;
    if(!noT){
      const lbl=id==="stats"||id==="ag"?t.thisWeek:t.total;
      html+=`<div class="band-tot"><div><div class="lbl" id="${id}-lbl">${lbl}</div><div class="cnt" id="${id}-cnt"></div><div class="cnt" id="${id}-alt"></div></div><div class="big" id="${id}-tot" aria-live="polite">0</div></div>`;
    }
    b.innerHTML=html+"</div>";
  });
}

/* ======================= Scorrimento e tastiera ======================= */
function keepTop(){if(window.scrollY||document.documentElement.scrollTop)window.scrollTo(0,0);}
function focusField(el){if(!el)return;
  try{el.focus({preventScroll:true});}catch(_){el.focus();}
  const sc=el.closest(".scroll"),row=el.closest(".row");
  if(sc&&row){const sr=sc.getBoundingClientRect(),rr=row.getBoundingClientRect();
    sc.scrollTo({top:Math.max(0,sc.scrollTop+(rr.top-sr.top)-Math.max(0,(sr.height-rr.height)/3)),behavior:"smooth"});}
  keepTop();}
function fitViewport(){const vv=window.visualViewport;if(!vv)return;
  const pad=parseFloat(getComputedStyle(document.documentElement).paddingTop)||0;
  document.body.style.height=Math.max(200,vv.height-pad)+"px";
  document.body.style.transform=vv.offsetTop?`translateY(${vv.offsetTop}px)`:"";}
if(window.visualViewport){visualViewport.addEventListener("resize",fitViewport);visualViewport.addEventListener("scroll",fitViewport);}
window.addEventListener("scroll",keepTop,{passive:true});
// Con la tastiera aperta: via la barra in basso; nei moduli (non nelle righe) anche il totale grande, così il campo resta visibile
const isField=el=>el&&el.matches&&el.matches("input:not([type=checkbox]):not([type=radio]),textarea,select");
let fieldT=0;
document.addEventListener("focusin",e=>{const el=e.target;if(!isField(el))return;
  document.body.classList.add("typing");document.body.classList.toggle("typing-form",!el.closest(".row"));
  if(el.closest(".row"))return;
  if(el.closest(".sheet"))return;
  clearTimeout(fieldT);fieldT=setTimeout(()=>{const box=el.closest(".scroll");if(!box)return;
    const target=el.closest(".panel,.field,.pcadd,.netin")||el,br=box.getBoundingClientRect(),tr=target.getBoundingClientRect();
    if(tr.top<br.top+8||tr.bottom>br.bottom-8)box.scrollTo({top:box.scrollTop+(tr.top-br.top)-12,behavior:"smooth"});keepTop();},320);});
document.addEventListener("focusout",()=>setTimeout(()=>{const a=document.activeElement;if(!isField(a))document.body.classList.remove("typing","typing-form");},80));
// Nei moduli a pagina intera: un solo spostamento, istantaneo, e solo se il campo finisce sotto la tastiera
function sheetReveal(el){if(!isField(el)||document.activeElement!==el)return;const box=el.closest(".sheet");if(!box)return;
  const vv=window.visualViewport,visBot=vv?vv.offsetTop+vv.height:innerHeight,bar=box.querySelector(".pagebar");
  const topLim=(bar?bar.getBoundingClientRect().bottom:box.getBoundingClientRect().top)+8;
  const target=el.closest(".dur,.field,.fields")||el,tr=target.getBoundingClientRect();
  if(tr.bottom>visBot-12)box.scrollTop+=tr.bottom-(visBot-24);else if(tr.top<topLim)box.scrollTop-=topLim-tr.top+8;}
let revT=0;document.addEventListener("focusin",e=>{if(!isField(e.target)||!e.target.closest(".sheet"))return;clearTimeout(revT);revT=setTimeout(()=>sheetReveal(e.target),450);});

/* ======================= Strumenti a righe ======================= */
function RowTool(cfg){
  const rowsEl=$(cfg.id+"-rows");
  let rows=store.get(cfg.key,null);
  if(!Array.isArray(rows)||!rows.length)rows=cfg.seed.map(r=>({...r}));
  rows=rows.map(r=>{const o={};cfg.fields.forEach(f=>o[f]=digits(r[f]));return o;});
  const blank=()=>{const o={};cfg.fields.forEach(f=>o[f]="");return o;};
  const ensureEmpty=()=>{const l=rows[rows.length-1];if(!l||cfg.fields.some(f=>l[f]))rows.push(blank());};
  ensureEmpty();
  const fieldEl=(f,i)=>$(cfg.id+"-"+f+i);
  function goNext(f,i){
    const k=cfg.fields.indexOf(f);
    if(k<cfg.fields.length-1){focusField(fieldEl(cfg.fields[k+1],i));return;}
    if(i===rows.length-1){rows.push(blank());render();update();}
    focusField(fieldEl(cfg.fields[0],i+1));
  }
  function bind(inp,f,i){
    inp.addEventListener("input",e=>{
      let d=digits(inp.value);
      if(e.inputType==="deleteContentBackward"&&d===rows[i][f])d=d.slice(0,-1);
      d=d.slice(0,cfg.maxLen);
      rows[i][f]=d;inp.value=cfg.fmt(d);
      try{inp.setSelectionRange(inp.value.length,inp.value.length);}catch(_){}
      update();
      clearTimeout(inp._t);
      if(e.inputType!=="deleteContentBackward"){const ms=cfg.autoNext?cfg.autoNext(d):null;if(ms!=null)inp._t=setTimeout(()=>goNext(f,i),ms);}
      if(i===rows.length-1&&d){const n=rows.length;ensureEmpty();if(rows.length>n)appendRow(rows.length-1);}
    });
    inp.addEventListener("blur",()=>clearTimeout(inp._t));
    inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();clearTimeout(inp._t);goNext(f,i);}});
  }
  function rowHTML(r,i){
    const t=T();
    return `<span class="n">${i+1}</span>`+cfg.fields.map(f=>`<input id="${cfg.id}-${f}${i}" inputmode="numeric" autocomplete="off" enterkeyhint="next" placeholder="${cfg.ph()}" aria-label="${t[cfg.labels[f]]} ${i+1}" value="${cfg.fmt(r[f])}">`).join("")
      +`<span class="diff" id="${cfg.id}-d${i}"></span><button class="del" type="button" aria-label="${t.del} ${i+1}">${delIcon}</button>`;
  }
  function appendRow(i){
    const d=document.createElement("div");d.className="row "+cfg.cls;d.innerHTML=rowHTML(rows[i],i);
    cfg.fields.forEach((f,k)=>bind(d.querySelectorAll("input")[k],f,i));
    d.querySelector(".del").addEventListener("click",()=>{rows.splice(i,1);ensureEmpty();render();update();});
    rowsEl.appendChild(d);
  }
  function render(){rowsEl.innerHTML="";rows.forEach((r,i)=>appendRow(i));}
  let last=null;
  function update(){
    const res=[];let bad=false;
    rows.forEach((r,i)=>{
      const out=cfg.rowResult(r),el=$(cfg.id+"-d"+i);if(!el)return;
      cfg.fields.forEach(f=>fieldEl(f,i)?.classList.toggle("bad",!!(out&&out.badField&&out.badField.includes(f))));
      if(!out||out.val==null){el.textContent="—";el.className="diff empty";if(out&&out.badField)bad=true;return;}
      el.textContent=out.text;el.className="diff"+(out.bad?" neg":"");
      if(out.bad)bad=true;res.push(out.val);
    });
    const tot=cfg.total(res,bad);
    const big=$(cfg.id+"-tot");if(big&&last!==null&&last!==tot.key)pulse(big);last=tot.key;
    const c=$(cfg.id+"-cnt");if(c)c.textContent=countTxt(res.length);
    const w=$(cfg.id+"-warn");if(w)w.hidden=!bad;
    store.set(cfg.key,rows);
    homeValues();
  }
  function reset(focus=true){rows=[blank()];render();update();if(focus)focusField(fieldEl(cfg.fields[0],0));}
  return {render,update,reset,rows:()=>rows};
}
const VAL={};
/* Body Motion: 350 -> 3,50 */
const taFmt=d=>{if(!d)return"";const s=sep();if(d.length===1)return d+s;if(d.length===2)return d[0]+s+d[1];
  if(d.length===3)return d[0]+s+d.slice(1);return d.slice(0,-2).replace(/^0+(?=\d)/,"")+s+d.slice(-2);};
const taVal=d=>{if(!d)return null;if(d.length<=3)return parseFloat(d[0]+"."+(d.slice(1)||"0"));return parseFloat(d.slice(0,-2)+"."+d.slice(-2));};
const fmt2=n=>n.toFixed(2).replace(".",sep());
const TA=RowTool({id:"ta",key:"ta-calc-v1",fields:["hi","lo"],cls:"c5",maxLen:5,labels:{hi:"taIni",lo:"taFin"},
  seed:[{hi:"369",lo:"350"}],fmt:taFmt,ph:()=>"0"+sep()+"00",autoNext:d=>d.length===3?600:null,
  rowResult:r=>{const h=taVal(r.hi),l=taVal(r.lo);if(h===null||l===null)return null;
    const v=Math.round((h-l)*100)/100;return {val:v,text:fmt2(v),bad:v<0,badField:v<0?["hi","lo"]:null};},
  total:res=>{const t=Math.round(res.reduce((a,b)=>a+b,0)*100)/100;VAL.ta=fmt2(t);VAL.taNum=t;if(typeof renderNet==="function")renderNet();const e=$("ta-tot");if(e)e.textContent=VAL.ta;
    const a=$("ta-alt");if(a)a.textContent="";return {key:t};}});
/* Somma tempi: ultime due cifre = minuti */
const durMin=d=>{if(!d)return null;return parseInt(d.slice(0,-2)||"0",10)*60+parseInt(d.slice(-2),10);};
const durFmt=d=>{if(!d)return"";const m=d.slice(-2).padStart(2,"0"),h=(d.slice(0,-2)||"0").replace(/^0+(?=\d)/,"");return h+":"+m;};
let durTotal=0;
const DUR=RowTool({id:"dur",key:"bm-dur-v1",fields:["t"],cls:"c4",maxLen:5,labels:{t:"durIn"},
  seed:[{t:"102"},{t:"47"},{t:"546"}],fmt:durFmt,ph:()=>"0:00",autoNext:null,
  rowResult:r=>{const m=durMin(r.t);if(m===null)return null;return {val:m,text:hm(m),bad:false};},
  total:res=>{const m=res.reduce((a,b)=>a+b,0);durTotal=m;VAL.dur=hm(m);const e=$("dur-tot");if(e){e.textContent=VAL.dur;$("dur-alt").textContent=altTxt(m);}
    const sb=$("saveFromDur");if(sb)sb.disabled=m<=0;return {key:m};}});
/* Intervalli: 1600 -> 16:00 */
const clockMin=d=>{if(!d)return null;let h,m;if(d.length<=2){h=+d;m=0;}else{h=+d.slice(0,-2);m=+d.slice(-2);}
  if(h>24||m>59||(h===24&&m>0))return NaN;return h*60+m;};
const clockFmt=d=>{if(!d)return"";if(d.length<=2)return d;const h=d.slice(0,-2),m=d.slice(-2);if(d.length===3&&+m>59)return d;return h+":"+m;};
let intTotal=0;
const INT=RowTool({id:"int",key:"bm-int-v1",fields:["a","b"],cls:"c5",maxLen:4,labels:{a:"intFrom",b:"intTo"},
  seed:[{a:"1600",b:"1705"},{a:"1720",b:"1823"}],fmt:clockFmt,ph:()=>"00:00",
  autoNext:d=>{if(d.length===4)return 120;if(d.length===3&&!isNaN(clockMin(d)))return 900;return null;},
  rowResult:r=>{const a=clockMin(r.a),b=clockMin(r.b);const badF=[];if(Number.isNaN(a))badF.push("a");if(Number.isNaN(b))badF.push("b");
    if(badF.length)return {val:null,badField:badF};if(a===null||b===null)return null;let d=b-a;if(d<0)d+=1440;return {val:d,text:hm(d),bad:false};},
  total:res=>{const m=res.reduce((a,b)=>a+b,0);intTotal=m;VAL.int=hm(m);const e=$("int-tot");if(e){e.textContent=VAL.int;$("int-alt").textContent=altTxt(m);}
    const sb=$("saveFromInt");if(sb)sb.disabled=m<=0;return {key:m};}});
const TOOLS={ta:TA,dur:DUR,int:INT};

/* TA netto: TA della seduta meno Body Motion */
let taSesD=digits(store.get("bm-ta-ses","")),netShown=!!store.get("bm-ta-net",false);
function renderNet(){
  const box=$("taNet");if(!box)return;
  const ses=taVal(taSesD);
  if(!netShown||ses===null){box.hidden=true;return;}
  const t=T(),bm=VAL.taNum||0,net=Math.round((ses-bm)*100)/100;
  box.innerHTML=`<span>${t.taSes}</span><b>${fmt2(ses)}</b><span>${t.netBM}</span><b>− ${fmt2(bm)}</b><span class="net">${t.netNet}</span><b>${fmt2(net)}</b>`;
  box.hidden=false;
}
$("taSes").addEventListener("input",e=>{
  let d=digits(e.target.value);if(e.inputType==="deleteContentBackward"&&d===taSesD)d=d.slice(0,-1);
  taSesD=d.slice(0,5);e.target.value=taFmt(taSesD);store.set("bm-ta-ses",taSesD);
  if(!taSesD){netShown=false;store.set("bm-ta-net",false);}
  renderNet();
});
$("taSes").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("taSubBtn").click();}});
$("taSubBtn").addEventListener("click",()=>{
  if(taVal(taSesD)===null){toast(T().netNeed);focusField($("taSes"));$("taSes").focus();return;}
  netShown=true;store.set("bm-ta-net",true);renderNet();$("taSes").blur();
  setTimeout(()=>$("taNet").scrollIntoView({block:"nearest",behavior:"smooth"}),50);
});

function buildResets(){
  document.querySelectorAll("[data-reset]").forEach(box=>{
    const id=box.dataset.reset,t=T();
    box.innerHTML=`<button class="btn ghost" type="button" data-r="go">${t.reset}</button><div class="confirm" hidden><span>${t.confirm}</span><button class="btn danger" type="button" data-r="yes">${t.yes}</button><button class="btn small" type="button" data-r="no">${t.no}</button></div>`;
    const go=box.querySelector('[data-r="go"]'),cf=box.querySelector(".confirm");
    go.onclick=()=>{cf.hidden=false;go.hidden=true;};
    box.querySelector('[data-r="no"]').onclick=()=>{cf.hidden=true;go.hidden=false;};
    box.querySelector('[data-r="yes"]').onclick=()=>{cf.hidden=true;go.hidden=false;TOOLS[id].reset();};
  });
}

/* ======================= Calcolatrice ======================= */
const Calc=(()=>{
  let toks=[],done=false,hist=store.get("bm-calc-hist",[]),err=false;
  const isOp=t=>"+-*/".includes(t)&&t.length===1;
  const lastNum=()=>toks.length&&!isOp(toks[toks.length-1])?toks.length-1:-1;
  const sym={"+":"+","-":"−","*":"×","/":"÷"};
  function numTxt(s){const neg=s.startsWith("-");let b=neg?s.slice(1):s;const [ip,fp]=b.split(".");
    const g=new Intl.NumberFormat(LOC[lang],{useGrouping:true}).format(Number(ip||"0"));
    return (neg?"−":"")+g+(b.includes(".")?sep()+(fp||""):"");}
  function out(n){if(!isFinite(n))return null;const r=Math.round(n*1e10)/1e10;
    return new Intl.NumberFormat(LOC[lang],{maximumFractionDigits:10}).format(r).replace("-","−");}
  function evalT(ts){if(!ts.length)return 0;ts=ts.slice();if(isOp(ts[ts.length-1]))ts.pop();
    const a=[parseFloat(ts[0])];const o=[];
    for(let i=1;i<ts.length;i+=2){const op=ts[i],n=parseFloat(ts[i+1]);
      if(op==="*")a[a.length-1]*=n;else if(op==="/"){if(n===0)return Infinity;a[a.length-1]/=n;}else{o.push(op);a.push(n);}}
    let r=a[0];o.forEach((op,i)=>{r=op==="+"?r+a[i+1]:r-a[i+1];});return r;}
  const raw=n=>String(Math.round(n*1e10)/1e10);
  function press(k){
    err=false;
    if(/^\d$/.test(k)){if(done){toks=[];done=false;}const i=lastNum();
      if(i<0)toks.push(k);else{let s=toks[i];s=(s==="0"?"":s==="-0"?"-":s)+k;toks[i]=s;}}
    else if(k==="."){if(done){toks=[];done=false;}const i=lastNum();if(i<0)toks.push("0.");else if(!toks[i].includes("."))toks[i]+=".";}
    else if(isOp(k)){done=false;if(!toks.length)toks.push("0");
      if(isOp(toks[toks.length-1]))toks[toks.length-1]=k;else{if(toks[toks.length-1].endsWith("."))toks[toks.length-1]=toks[toks.length-1].slice(0,-1);toks.push(k);}}
    else if(k==="neg"){done=false;const i=lastNum();if(i<0)toks.push("-0");else toks[i]=toks[i].startsWith("-")?toks[i].slice(1):"-"+toks[i];}
    else if(k==="%"){done=false;const i=lastNum();if(i>=0){let v=parseFloat(toks[i])/100;
        if(i>=2&&(toks[i-1]==="+"||toks[i-1]==="-"))v=evalT(toks.slice(0,i-1))*v;toks[i]=raw(v);}}
    else if(k==="back"){if(done){toks=[];done=false;}
      else if(toks.length){const t=toks[toks.length-1];if(isOp(t)||t.length<=1||(t.length===2&&t.startsWith("-")))toks.pop();else toks[toks.length-1]=t.slice(0,-1);}}
    else if(k==="C"){toks=[];done=false;}
    else if(k==="="){if(!toks.length||done)return draw();
      const r=evalT(toks);if(!isFinite(r)){err=true;draw();toks=[];done=false;return;}
      const line=toks.map(t=>isOp(t)?sym[t]:numTxt(t)).join(" ");
      hist.push({e:line,r:raw(r)});hist=hist.slice(-6);store.set("bm-calc-hist",hist);toks=[raw(r)];done=true;}
    draw();
  }
  function draw(){
    const e=$("c-expr"),r=$("c-res");
    $("c-hist").innerHTML=hist.map((h,i)=>`<button type="button" data-h="${i}">${esc(h.e)} = ${out(parseFloat(h.r))}</button>`).join("");
    if(err){e.textContent="";r.textContent=T().cErr;r.className="res err";return;}
    r.className="res";
    if(done){e.textContent="";r.textContent=out(parseFloat(toks[0]));return;}
    e.textContent=toks.map(t=>isOp(t)?sym[t]:numTxt(t)).join(" ");
    const v=toks.length?evalT(toks):0;
    r.textContent=toks.length===1&&!isOp(toks[0])?numTxt(toks[0]):(isFinite(v)?out(v):"…");
    e.scrollLeft=e.scrollWidth;
  }
  const keys=[["C","fn"],["back","fn"],["%","fn"],["/","op"],["7"],["8"],["9"],["*","op"],["4"],["5"],["6"],["-","op"],["1"],["2"],["3"],["+","op"],["neg","fn"],["0"],["."],["=","eq"]];
  function buildKeys(){
    const lab={C:"C",back:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 5h11v14H9l-6-7 6-7z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      "%":"%","/":"÷","*":"×","-":"−","+":"+",neg:"±",".":sep(),"=":"="};
    $("c-keys").innerHTML=keys.map(([k,c])=>`<button class="key ${c||""}" type="button" data-k="${k}"${k==="back"?` aria-label="${T().backKey}"`:k==="C"?` aria-label="${T().clear}"`:""}>${lab[k]??k}</button>`).join("");
  }
  $("c-keys").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){press(b.dataset.k);if(navigator.vibrate)try{navigator.vibrate(8);}catch(_){}}});
  $("c-hist").addEventListener("click",e=>{const b=e.target.closest("[data-h]");if(!b)return;toks=[hist[+b.dataset.h].r];done=true;err=false;draw();});
  document.addEventListener("keydown",e=>{
    if(current!=="calc"||e.target.matches("input,select")||e.ctrlKey||e.metaKey||e.altKey)return;
    const map={Enter:"=","=":"=",Backspace:"back",Delete:"C",Escape:"C",",":".",".":".","x":"*","X":"*"};
    const k=map[e.key]??e.key;
    if(/^[\d+\-*/%.=]$/.test(k)||k==="back"||k==="C"){e.preventDefault();press(k);}
  });
  return {draw,buildKeys};
})();

/* ======================= Sedute ======================= */
let sessions=store.get("at-sessions",[]);if(!Array.isArray(sessions))sessions=[];
const saveSessions=()=>store.set("at-sessions",sessions);
const enabledRoles=()=>{const r=["public","staff","solo"].filter(k=>S.roles[k]);return r.length?r:["public","staff","solo"];};
function weekStart(ts){
  const [hh,mm]=S.weekTime.split(":").map(Number);
  const s=new Date(ts);s.setHours(hh||0,mm||0,0,0);
  s.setDate(s.getDate()-((s.getDay()-S.weekDay+7)%7));
  if(s.getTime()>ts)s.setDate(s.getDate()-7);
  return s;
}
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const sumMin=(list)=>list.reduce((a,s)=>a+s.m,0);
const inCat=(s,cat)=>cat==="all"||(cat==="comb"?(s.r==="public"||s.r==="staff"):s.r===cat);

let sesFrom=null,sesAp=null,sesEditing=null;
const sesOrder=s=>s.c||parseInt(String(s.id||"").slice(0,8),36)||s.t;
function sesSetRole(pick,extra){const t=T(),roles=enabledRoles();if(extra&&!roles.includes(extra))roles.push(extra);$("sesTypesWrap").hidden=roles.length<2;$("sesTypes").innerHTML=roles.map(r=>`<label><input type="radio" name="sesRole" value="${r}"${r===pick?" checked":""}>${t.roles[r]}</label>`).join("");$("pcWrap").hidden=pick==="solo";}
function openSes(src,editId){
  sesFrom=src||null;const fromInt=src==="int";const t=T();
  const ed=editId?sessions.find(x=>x.id===editId):null;sesEditing=ed?ed.id:null;
  const roles=enabledRoles();let pick=roles.includes(S.lastRole)&&S.lastRole!=="solo"?S.lastRole:(roles.find(r=>r!=="solo")||roles[0]);
  if(ed)pick=ed.r;
  sesSetRole(pick,ed?ed.r:null);
  pcNames();
  $("sesPC").value="";$("sesPC").placeholder=t.pcPh;$("pcWrap").hidden=pick==="solo";
  const now=new Date();
  $("sesDate").value=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  // Seduta inserita a mano: riproponi la data dell'ultima inserita a mano, per caricarne tante dello stesso giorno
  if(!src&&S.lastManualDate)$("sesDate").value=S.lastManualDate;
  let start=null,m=0;
  if(fromInt){
    INT.rows().forEach(r=>{const a=clockMin(r.a),b=clockMin(r.b);if(a==null||b==null||isNaN(a)||isNaN(b))return;if(start===null)start=a;let d=b-a;if(d<0)d+=1440;m+=d;});
  }
  if(src==="dur"){m=durTotal;start=now.getHours()*60+now.getMinutes()-m;if(start<0)start+=1440;}
  if(start===null)start=src?now.getHours()*60+now.getMinutes():0; // inserita a mano: 00:00, la cambi solo se ti serve
  $("sesTime").value=`${String(Math.floor(start/60)%24).padStart(2,"0")}:${String(start%60).padStart(2,"0")}`;
  $("sesH").value=m?Math.floor(m/60):"";$("sesM").value=m?String(m%60).padStart(2,"0"):"";
  $("sesClearWrap").hidden=!src;$("sesClearTxt").textContent=src==="dur"?t.sesClearDur:t.sesClear;$("sesErr").hidden=true;
  $("sesOk").hidden=true;$("sesCancel").textContent=t.cancel;$("ses-h").textContent=ed?t.sesEditT:t.sesTitle;$("sesSaveBtn").textContent=ed?t.sesEditSave:t.sesSave;
  if(ed){const d=new Date(ed.t);
    $("sesDate").value=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    $("sesTime").value=`${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
    $("sesH").value=Math.floor(ed.m/60);$("sesM").value=String(ed.m%60).padStart(2,"0");$("sesPC").value=ed.pc||"";
    sesAp=null;pcChips("sesPCChips","sesPC");$("sesSheet").hidden=false;$("sesForm").scrollTop=0;return;}
  // Se oggi in agenda c'è un appuntamento non ancora registrato, proponi il suo PC (il più vicino all'ora di inizio)
  sesAp=null;const st0=new Date(now);st0.setHours(Math.floor(start/60)%24,start%60,0,0);
  const cand=AG.filter(a=>!apDone(a)&&a.pc&&dayStart(a.t).getTime()===dayStart(now).getTime()).sort((a,b)=>Math.abs(a.t-st0)-Math.abs(b.t-st0))[0];
  if(cand&&roles.includes(cand.r)){sesAp=cand.id;$("sesPC").value=cand.pc;sesSetRole(cand.r);}
  pcChips("sesPCChips","sesPC");
  $("sesSheet").hidden=false;$("sesForm").scrollTop=0;
}
$("saveFromInt").addEventListener("click",()=>{if(intTotal>0)openSes("int");else toast(T().sesNoInt);});
$("saveFromDur").addEventListener("click",()=>{if(durTotal>0)openSes("dur");else toast(T().sesNoDurRows);});
$("addSession").addEventListener("click",()=>openSes(null));
$("sesTypes").addEventListener("change",e=>{$("pcWrap").hidden=e.target.value==="solo";});
// PC come pulsanti da toccare: le liste a tendina sul telefono funzionano male
function pcChips(boxId,inputId){
  const box=$(boxId),inp=$(inputId);if(!box)return;
  const list=PCS.slice().sort((a,b)=>a.n.localeCompare(b.n)),cur=pcKey(inp.value),t=T(),many=true;
  box.innerHTML=list.map(o=>`<button type="button" data-pick="${esc(o.n)}" data-role="${o.r}" aria-pressed="${pcKey(o.n)===cur}">${esc(o.n)}${many?`<small>${t.roles[o.r]}</small>`:""}</button>`).join("");
  const names=list;
  box.hidden=!names.length;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-pick]");if(!b)return;const box=b.parentElement,inp=$(box.dataset.for);
  inp.value=b.dataset.pick;box.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));inp.dispatchEvent(new Event("input"));
  // il tipo del PC (pubblico/staff) si imposta da solo
  let rad=box.closest("form").querySelector(`input[type=radio][value="${b.dataset.role}"]`);
  if(!rad){ensureRole(b.dataset.role);if(box.id==="agPCChips")agSetRole(b.dataset.role);else sesSetRole(b.dataset.role);rad=box.closest("form").querySelector(`input[type=radio][value="${b.dataset.role}"]`);}
  if(rad&&!rad.checked){rad.checked=true;rad.dispatchEvent(new Event("change",{bubbles:true}));}});
["sesPC","agPC"].forEach(id=>$(id).addEventListener("input",e=>{const box=document.querySelector(`[data-for="${id}"]`);if(!box)return;const k=pcKey(e.target.value);
  box.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(pcKey(x.dataset.pick)===k)));
  const o=findPC(e.target.value);if(o&&e.isTrusted){const rad=box.closest("form").querySelector(`input[type=radio][value="${o.r}"]`);if(rad&&!rad.checked){rad.checked=true;rad.dispatchEvent(new Event("change",{bubbles:true}));}}}));
$("sesCancel").addEventListener("click",()=>{$("sesSheet").hidden=true;});
["sesH","sesM","sesPC"].forEach(id=>$(id).addEventListener("input",()=>{$("sesOk").hidden=true;$("sesCancel").textContent=T().cancel;}));
$("sesSheet").addEventListener("click",e=>{if(e.target.id==="sesSheet")$("sesSheet").hidden=true;});
$("sesForm").addEventListener("submit",e=>{
  e.preventDefault();
  const h=parseInt(digits($("sesH").value)||"0",10),mi=parseInt(digits($("sesM").value)||"0",10),m=h*60+mi;
  if(m<=0){$("sesErr").textContent=T().sesNoDur;$("sesErr").hidden=false;return;}
  const [y,mo,d]=($("sesDate").value||"").split("-").map(Number),[hh,mm]=($("sesTime").value||"00:00").split(":").map(Number);
  const ts=new Date(y,(mo||1)-1,d||1,hh||0,mm||0).getTime();
  const r=(document.querySelector('input[name="sesRole"]:checked')||{}).value||enabledRoles()[0];
  const pc=r==="solo"?"":$("sesPC").value.trim().replace(/\s+/g," ").slice(0,60);
  if(r!=="solo"&&!pc){$("sesErr").textContent=T().agNeedPC;$("sesErr").hidden=false;$("sesPC").focus();return;}
  const old=sesEditing&&sessions.find(x=>x.id===sesEditing);
  if(old){old.t=ts;old.m=m;old.r=r;if(pc){old.pc=pc;rememberPC(pc,r);}else delete old.pc;
    sessions.sort((a,b)=>a.t-b.t);saveSessions();sesEditing=null;$("sesSheet").hidden=true;
    toast(T().sesUpdated,1);statsBand();homeValues();if(current==="stats")renderStats();if(current==="ag")renderAgenda();return;}
  const ns={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),c:Date.now(),t:ts,m,r};if(pc){ns.pc=pc;rememberPC(pc,r);}
  sessions.push(ns);
  sessions.sort((a,b)=>a.t-b.t);saveSessions();
  const ap=sesAp&&AG.find(a=>a.id===sesAp);if(ap&&pcKey(ap.pc)===pcKey(pc)&&dayStart(ap.t).getTime()===dayStart(ts).getTime()){ap.done=ns.id;saveAG();}
  S.lastRole=r;if(!sesFrom)S.lastManualDate=$("sesDate").value;saveS();
  const okMsg=pc?tgToast(pc,ts):T().sesSaved;statsBand();homeValues();if(current==="stats")renderStats();
  if(!sesFrom){
    // Inserimento manuale: il modulo resta aperto per la seduta successiva (stessa data, ora = fine della precedente)
    const nx=(hh||mm)?(hh||0)*60+(mm||0)+m:0;$("sesTime").value=`${String(Math.floor(nx/60)%24).padStart(2,"0")}:${String(nx%60).padStart(2,"0")}`;
    $("sesH").value="";$("sesM").value="";$("sesPC").value="";sesAp=null;pcChips("sesPCChips","sesPC");$("sesErr").hidden=true;
    if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    $("sesOkT").textContent=okMsg;$("sesOkN").textContent=T().sesNext;$("sesOk").hidden=false;$("sesCancel").textContent=T().close;
    $("sesForm").scrollTop=0;return;}
  $("sesSheet").hidden=true;
  if(sesFrom==="int"&&$("sesClear").checked)INT.reset(false);
  if(sesFrom==="dur"&&$("sesClear").checked)DUR.reset(false);
  toast(okMsg,1);
});

/* ======================= Obiettivo settimanale per PC ======================= */
const tgMin=()=>S.target>0?S.target:750;
const pcKey=n=>String(n&&n.n!==undefined?n.n:n||"").trim().toLowerCase();
// Ore fatte (sedute) e in agenda (appuntamenti non ancora registrati) per PC, nella settimana [s,e)
function pcWeek(s,e,cat){
  const g=new Map(),get=n=>{const k=pcKey(n);let o=g.get(k);if(!o){o={n,d:0,p:0,c:0};g.set(k,o);}return o;};
  sessions.filter(x=>x.pc&&x.r!=="solo"&&x.t>=s&&x.t<e&&(!cat||inCat(x,cat))).sort((a,b)=>b.t-a.t).forEach(x=>{const o=get(x.pc);o.d+=x.m;o.c++;});
  AG.filter(a=>a.pc&&a.r!=="solo"&&a.t>=s&&a.t<e&&!apDone(a)&&(!cat||inCat(a,cat))).forEach(a=>{get(a.pc).p+=a.m;});
  PCS.forEach(o=>{if(!cat||inCat({r:o.r},cat))get(o.n);});
  return [...g.values()].sort((a,b)=>(b.d+b.p)-(a.d+a.p)||a.n.localeCompare(b.n));
}
function tgHTML(list,withPlan){
  const t=T(),G=tgMin();
  return list.map(o=>{const ok=o.d>=G,left=G-o.d,pl=withPlan?Math.min(o.p,Math.max(0,left)):0;
    const dn=Math.min(100,o.d/G*100),pp=Math.min(100-dn,pl/G*100);
    const lf=ok?(o.d>G?t.tgOver.replace("{x}",hm(o.d-G)):t.tgReached):t.tgLeft.replace("{x}",hm(left));
    const sub=[o.c?plural(t.sesCount,o.c):"",withPlan&&o.p?`<span class="pp">${t.tgPlan.replace("{x}",hm(o.p))}</span>`:""].filter(Boolean).join(" · ");
    return `<div class="tg${ok?" ok":""}"><div class="l1"><b>${esc(o.n)}</b><span class="h">${hm(o.d)} <small>/ ${hm(G)}</small></span></div>
      <div class="bar" role="img" aria-label="${esc(o.n)}: ${hm(o.d)} / ${hm(G)}"><i class="dn" style="width:${dn}%"></i><i class="pl" style="width:${pp}%"></i></div>
      <div class="l2"><span class="lf">${lf}</span><span>${sub}</span></div></div>`;}).join("");
}
function tgToast(pc,ts){
  const t=T(),G=tgMin(),ws=weekStart(ts).getTime(),we=addDays(new Date(ws),7).getTime();
  const d=sumMin(sessions.filter(x=>x.r!=="solo"&&pcKey(x.pc)===pcKey(pc)&&x.t>=ws&&x.t<we));
  return (d>=G?t.tgToastOk:t.tgToast).replace("{pc}",pc).replace("{d}",hm(d)).replace("{t}",hm(G)).replace("{x}",hm(G-d));
}


/* ======================= Agenda (PC scheduling) ======================= */
// Appuntamenti salvati solo su questo dispositivo: {id,t,m,r,pc,note,done}
let AG=store.get("at-agenda",[]);if(!Array.isArray(AG))AG=[];
// Elenco dei PC dell'auditor (anche quelli senza ore): solo su questo dispositivo
// Ogni PC ha il suo tipo (pubblico o staff), così le ore vanno nella statistica giusta: {n,r}
const cleanPC=v=>String(v||"").trim().replace(/\s+/g," ").slice(0,60);
const lastRoleOf=n=>{const x=[...sessions,...AG].filter(y=>y.pc&&pcKey(y.pc)===pcKey(n)&&(y.r==="public"||y.r==="staff")).sort((a,b)=>b.t-a.t)[0];return x?x.r:null;};
const defPCRole=()=>S.roles.public||!S.roles.staff?"public":"staff";
let PCS=store.get("at-pcs",null);
if(!Array.isArray(PCS)){PCS=[];[...sessions,...AG].forEach(x=>{if(x.pc&&x.r!=="solo"&&!PCS.some(o=>pcKey(o)===pcKey(x.pc)))PCS.push(x.pc);});}
PCS=PCS.map(o=>typeof o==="string"?{n:o,r:lastRoleOf(o)||defPCRole()}:o).filter(o=>o&&o.n);
const savePCS=()=>store.set("at-pcs",PCS);savePCS();
const findPC=n=>PCS.find(o=>pcKey(o.n)===pcKey(n));
function rememberPC(n,r){n=cleanPC(n);if(!n)return;const o=findPC(n),rr=r==="public"||r==="staff"?r:null;
  if(!o)PCS.push({n,r:rr||defPCRole()});else if(rr)o.r=rr;savePCS();}
const saveAG=()=>store.set("at-agenda",AG);
const apDone=a=>!!(a.done&&sessions.some(s=>s.id===a.done));
const AGS={off:0};
const dayStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x;};
// Il calendario va per giorni interi, dal giorno di inizio settimana scelto nelle Impostazioni
const calWeekStart=ts=>{const d=dayStart(ts);d.setDate(d.getDate()-((d.getDay()-S.weekDay+7)%7));return d;};
const agWeek=()=>{const s=addDays(calWeekStart(Date.now()),7*AGS.off);return {s,e:addDays(s,7)};};
// La settimana delle ore (per l'obiettivo) parte dal giorno e dall'ora scelti: quella che inizia nel primo giorno del calendario
const tgWeekOf=s=>{const [hh,mm]=S.weekTime.split(":").map(Number);const a=new Date(s);a.setHours(hh||0,mm||0,0,0);return {s:a.getTime(),e:addDays(a,7).getTime()};};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const hhmm=m=>`${String(Math.floor(m/60)%24).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;
const fTime=ts=>new Intl.DateTimeFormat(LOC[lang],{hour:"2-digit",minute:"2-digit"}).format(ts);
function agBand(){
  const t=T(),{s,e}=agWeek(),l=AG.filter(a=>a.t>=s.getTime()&&a.t<e.getTime()),m=sumMin(l);
  const big=$("ag-tot");if(!big)return;
  big.textContent=hm(m);$("ag-cnt").textContent=plural(t.agCount,l.length);$("ag-alt").textContent=decH(m)+" "+t.hours;
  $("ag-lbl").textContent=AGS.off===0?t.agThisWeek:t.agWeekOf;
}
function agHomeDesc(){
  const card=document.querySelector('#homeStats [data-go="ag"] .ds');if(!card)return;
  const now=Date.now(),nx=AG.filter(a=>a.t+a.m*6e4>now).sort((a,b)=>a.t-b.t)[0],t=T();
  if(!nx){card.textContent=t.desc.ag;return;}
  const today=dayStart(now).getTime()===dayStart(nx.t).getTime();
  const d=(today?t.agToday:new Intl.DateTimeFormat(LOC[lang],{weekday:"short",day:"numeric",month:"short"}).format(nx.t))+" "+fTime(nx.t)+(nx.pc?" · "+nx.pc:"");
  card.textContent=t.agNext.replace("{d}",d);
}
function renderAgenda(){
  const t=T(),{s,e}=agWeek(),now=Date.now(),L=LOC[lang];
  const f=new Intl.DateTimeFormat(L,{day:"numeric",month:"short"});
  $("ag-label").textContent=`${f.format(s)} – ${f.format(addDays(e,-1))}`;
  $("ag-prev").setAttribute("aria-label",t.agPrevW);$("ag-next").setAttribute("aria-label",t.agNextW);
  const fd0=new Intl.DateTimeFormat(L,{weekday:"long",day:"numeric"}),fw=new Intl.DateTimeFormat(L,{weekday:"long"});
  const fd={format:d=>lang==="hu"?`${fw.format(d)}, ${new Date(d).getDate()}.`:fd0.format(d)};
  let html="";
  for(let i=0;i<7;i++){
    const a=addDays(s,i),b=addDays(s,i+1),isT=now>=a.getTime()&&now<b.getTime();
    const list=AG.filter(x=>x.t>=a.getTime()&&x.t<b.getTime()).sort((x,y)=>x.t-y.t);
    const tot=sumMin(list);
    html+=`<div class="day${isT?" today":""}"><div class="dh"><b>${esc(fd.format(a))}</b>${isT?`<span class="tday">${t.agToday}</span>`:""}${list.length?"":`<span class="free">${t.agFree}</span>`}<span class="sp"></span>${tot?`<span class="dt">${hm(tot)}</span>`:""}
      <button class="add" type="button" data-agadd="${ymd(a)}" aria-label="${t.agAddDay}"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>`;
    html+=list.length?`<div class="appts">${list.map(x=>{const dn=apDone(x),past=x.t+x.m*6e4<=now;
      const st=dn?`<span class="st ok">✓</span>`:(past?`<span class="st todo">${t.agToLog}</span>`:"");
      const sub=[x.r&&enabledRoles().length>1?t.roles[x.r]:"",hm(x.m),x.note?esc(x.note):""].filter(Boolean).join(" · ");
      return `<button class="appt${dn?" done":""}" type="button" data-ap="${x.id}"><span class="tm">${fTime(x.t)}<small>${fTime(x.t+x.m*6e4)}</small></span>
        <span class="who"><b>${esc(x.pc||t.roles.solo)}</b><span>${sub}</span></span>${st}</button>`;}).join("")}</div>`:"";
    html+="</div>";
  }
  $("ag-days").innerHTML=html;
  renderPCS();
  const noPC=!(S.roles.public||S.roles.staff);$("agRoleNote").hidden=!noPC;$("myPCsBlock").hidden=noPC;
  const show=S.roles.public||S.roles.staff,tw=tgWeekOf(s),arr=show?pcWeek(tw.s,tw.e):[];
  $("agTgBlock").hidden=!arr.length;
  if(arr.length){$("ag-tg-h").textContent=t.tgTitle.replace("{t}",hm(tgMin()));$("ag-tg").innerHTML=tgHTML(arr,true);}
  agBand();
}
let newPCRole=null;
function renderPCS(){const t=T();$("pcNew").placeholder=t.addPCPh;
  const many=true;if(!newPCRole)newPCRole=defPCRole();
  $("pcRole").hidden=false;
  $("pcRole").innerHTML=["public","staff"].map(r=>`<button type="button" data-nr="${r}" aria-pressed="${newPCRole===r}">${t.roles[r]}</button>`).join("");
  $("pcChips").innerHTML=PCS.slice().sort((a,b)=>a.n.localeCompare(b.n)).map(o=>`<span>${esc(o.n)}${many?`<button type="button" class="rl" data-pcrole="${esc(o.n)}" aria-label="${esc(t.pcType)}: ${t.roles[o.r]}">${t.roles[o.r]}</button>`:""}<button type="button" data-pcdel="${esc(o.n)}" aria-label="${esc(t.pcRemove)}: ${esc(o.n)}">${delIcon}</button></span>`).join("");}
$("pcRole").addEventListener("click",e=>{const b=e.target.closest("[data-nr]");if(!b)return;newPCRole=b.dataset.nr;renderPCS();});
// Se aggiungi un PC di un tipo che non avevi attivato nelle Impostazioni, lo attiviamo: altrimenti le sue ore non comparirebbero
function ensureRole(r,quiet){if((r==="public"||r==="staff")&&!S.roles[r]){S.roles[r]=true;saveS();const m=T().roleOn.replace("{r}",T().roles[r]);if(!quiet)toast(m);return m;}return "";}
$("pcAddForm").addEventListener("submit",e=>{e.preventDefault();const n=cleanPC($("pcNew").value),t=T();if(!n)return;
  if(findPC(n)){$("pcErr").textContent=t.pcExists;$("pcErr").hidden=false;return;}
  const on=ensureRole(newPCRole,true);rememberPC(n,newPCRole);$("pcNew").value="";$("pcErr").hidden=true;$("pcNew").blur();renderAgenda();toast(on?t.pcAdded+" · "+on:t.pcAdded,1);});
$("pcNew").addEventListener("input",()=>{$("pcErr").hidden=true;});
$("pcChips").addEventListener("click",e=>{
  const rb=e.target.closest("[data-pcrole]");if(rb){const o=findPC(rb.dataset.pcrole);if(o){o.r=o.r==="public"?"staff":"public";ensureRole(o.r);savePCS();renderAgenda();}return;}
  const b=e.target.closest("[data-pcdel]");if(!b)return;
  if(!b.classList.contains("arm")){b.classList.add("arm");b.style.color="var(--neg)";clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove("arm");b.style.color="";},3000);return;}
  PCS=PCS.filter(x=>pcKey(x.n)!==pcKey(b.dataset.pcdel));savePCS();renderAgenda();});
$("ag-prev").addEventListener("click",()=>{AGS.off--;renderAgenda();});
$("ag-next").addEventListener("click",()=>{AGS.off++;renderAgenda();});

let agEditing=null,agWarned=false;
function pcNames(){const names=[];
  PCS.forEach(o=>names.push(o.n));
  [...sessions,...AG].slice().sort((a,b)=>b.t-a.t).forEach(s=>{if(s.pc&&!names.some(n=>pcKey(n)===pcKey(s.pc)))names.push(s.pc);});
  $("pcList").innerHTML=names.map(n=>`<option value="${esc(n)}"></option>`).join("");}
function agSetRole(pick){
  const t=T(),roles=enabledRoles();
  $("agTypes").innerHTML=roles.map(r=>`<label><input type="radio" name="agRole" value="${r}"${r===pick?" checked":""}>${t.roles[r]}</label>`).join("");
  $("agTypesWrap").hidden=roles.length<2;$("agPCWrap").hidden=pick==="solo";
}
function openAg(ap,dayStr){
  const t=T();agEditing=ap?ap.id:null;agWarned=false;pcNames();
  const roles=enabledRoles(),pick=ap&&roles.includes(ap.r)?ap.r:(roles.includes(S.lastRole)&&S.lastRole!=="solo"?S.lastRole:roles.find(r=>r!=="solo")||roles[0]);
  agSetRole(pick);
  $("ag-h").textContent=ap?t.agEdit:t.agNew;
  $("agPC").value=ap?ap.pc||"":"";$("agPC").placeholder=t.pcPh;$("agNote").value=ap?ap.note||"":"";$("agNote").placeholder=t.agNotePh;
  let d,startMin,m;
  if(ap){d=new Date(ap.t);startMin=d.getHours()*60+d.getMinutes();m=ap.m;}
  else{
    d=dayStr?new Date(dayStr+"T00:00"):new Date();
    const last=AG.slice().sort((a,b)=>b.id.localeCompare(a.id))[0];
    m=120;startMin=last?(new Date(last.t).getHours()*60+new Date(last.t).getMinutes()):600;
    if(!dayStr){const n=new Date();if(dayStart(d).getTime()===dayStart(n).getTime()){startMin=Math.ceil((n.getHours()*60+n.getMinutes()+1)/30)*30;if(startMin>=1440)startMin=1410;}}
    if(AGS.off!==0&&!dayStr){d=agWeek().s;}
  }
  pcChips("agPCChips","agPC");
  $("agDate").value=ymd(d);$("agTime").value=hhmm(startMin);
  $("agH").value=Math.floor(m/60);$("agM").value=String(m%60).padStart(2,"0");agQuickMark();
  const dn=ap&&apDone(ap);
  $("agIsDone").hidden=!dn;$("agDoneBtn").hidden=!ap||dn;$("agDel").hidden=!ap;$("agDelConf").hidden=true;$("agErr").hidden=true;
  $("agSheet").hidden=false;
  setTimeout(()=>{if(!ap&&pick!=="solo"&&$("agPCChips").hidden)$("agPC").focus();},60);
}
// Durata: dopo le ore passa da solo ai minuti (come nel Body Motion). "1" aspetta un attimo: potrebbe essere 10, 11, 12…
function autoHours(hId,mId,after){
  const h=$(hId),m=$(mId);let tm=0;
  h.addEventListener("focus",()=>h.select());m.addEventListener("focus",()=>m.select());
  h.addEventListener("input",e=>{clearTimeout(tm);if(e.inputType&&e.inputType.startsWith("delete"))return;
    h.value=digits(h.value).slice(0,2);const v=h.value;if(!v)return;
    if(v.length>=2||v!=="1")m.focus();else tm=setTimeout(()=>{if(document.activeElement===h)m.focus();},900);});
  m.addEventListener("input",e=>{if(e.inputType&&e.inputType.startsWith("delete"))return;
    let v=digits(m.value).slice(0,2);if(v.length===1&&+v>5)v="0"+v;m.value=v;if(v.length>=2){m.blur();if(after)after();}});
}
autoHours("sesH","sesM");autoHours("agH","agM",()=>agQuickMark());
function agQuickMark(){const m=parseInt(digits($("agH").value)||"0",10)*60+parseInt(digits($("agM").value)||"0",10);
  document.querySelectorAll("#agQuick [data-qd]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.qd===m)));}
$("agQuick").addEventListener("click",e=>{const b=e.target.closest("[data-qd]");if(!b)return;const m=+b.dataset.qd;
  $("agH").value=Math.floor(m/60);$("agM").value=String(m%60).padStart(2,"0");agQuickMark();});
["agH","agM"].forEach(id=>$(id).addEventListener("input",agQuickMark));
["agH","agM"].forEach(id=>$(id).addEventListener("focus",e=>e.target.select()));
function agRead(){
  const t=T(),err=msg=>{$("agErr").textContent=msg;$("agErr").hidden=false;return null;};
  const r=(document.querySelector('input[name="agRole"]:checked')||{}).value||enabledRoles()[0];
  const pc=r==="solo"?"":$("agPC").value.trim().replace(/\s+/g," ").slice(0,60);
  if(r!=="solo"&&!pc)return err(t.agNeedPC);
  const h=parseInt(digits($("agH").value)||"0",10),mi=parseInt(digits($("agM").value)||"0",10),m=h*60+mi;
  if(m<=0)return err(t.sesNoDur);
  const [y,mo,d]=($("agDate").value||"").split("-").map(Number),[hh,mm]=($("agTime").value||"00:00").split(":").map(Number);
  if(!y)return err(t.sesNoDur);
  const ts=new Date(y,mo-1,d,hh||0,mm||0).getTime();
  return {t:ts,m,r,pc,note:$("agNote").value.trim().slice(0,80)};
}
function agStore(v){
  let ap=agEditing&&AG.find(a=>a.id===agEditing);
  if(ap)Object.assign(ap,v);else{ap=Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6)},v);AG.push(ap);agEditing=ap.id;}
  if(!ap.pc)delete ap.pc;else rememberPC(ap.pc,ap.r);if(!ap.note)delete ap.note;
  AG.sort((a,b)=>a.t-b.t);saveAG();if(v.r)S.lastRole=v.r,saveS();return ap;
}
function agAfter(){
  const ap=AG.find(a=>a.id===agEditing);
  if(ap){const ws=calWeekStart(Date.now()).getTime();AGS.off=Math.floor((dayStart(ap.t).getTime()-ws+DAY/2)/(7*DAY));}
  $("agSheet").hidden=true;if(current==="ag")renderAgenda();agBand();homeValues();
}
$("agTypes").addEventListener("change",e=>{$("agPCWrap").hidden=e.target.value==="solo";});
$("agCancel").addEventListener("click",()=>{$("agSheet").hidden=true;});
$("agSheet").addEventListener("click",e=>{if(e.target.id==="agSheet")$("agSheet").hidden=true;});
$("agForm").addEventListener("submit",e=>{
  e.preventDefault();const v=agRead();if(!v)return;
  const ov=AG.find(a=>a.id!==agEditing&&a.t<v.t+v.m*6e4&&v.t<a.t+a.m*6e4);
  if(ov&&!agWarned){agWarned=true;$("agErr").textContent=T().agOverlap.replace("{x}",`${ov.pc||T().roles.solo} ${fTime(ov.t)}–${fTime(ov.t+ov.m*6e4)}`);$("agErr").hidden=false;return;}
  agStore(v);agAfter();toast(T().agSaved,1);
});
$("agDoneBtn").addEventListener("click",()=>{
  const v=agRead();if(!v)return;const ap=agStore(v);
  const ns={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),c:Date.now(),t:ap.t,m:ap.m,r:ap.r||enabledRoles()[0]};if(ap.pc)ns.pc=ap.pc;
  sessions.push(ns);sessions.sort((a,b)=>a.t-b.t);saveSessions();
  ap.done=ns.id;saveAG();statsBand();agAfter();
  toast(ap.pc?tgToast(ap.pc,ap.t):T().agLogged,1);
});
$("agDel").addEventListener("click",()=>{$("agDel").hidden=true;$("agDelConf").hidden=false;});
$("agDelNo").addEventListener("click",()=>{$("agDel").hidden=false;$("agDelConf").hidden=true;});
$("agDelYes").addEventListener("click",()=>{AG=AG.filter(a=>a.id!==agEditing);saveAG();$("agSheet").hidden=true;renderAgenda();agHomeDesc();toast(T().agDeleted);});
$("agAdd").addEventListener("click",()=>openAg(null,null));
$("ag-days").addEventListener("click",e=>{
  const ad=e.target.closest("[data-agadd]");if(ad){openAg(null,ad.dataset.agadd);return;}
  const b=e.target.closest("[data-ap]");if(b){const ap=AG.find(a=>a.id===b.dataset.ap);if(ap)openAg(ap,null);}
});

/* ======================= Statistiche ======================= */
const ST={p:"w",off:0,cat:"all"};
function cats(){
  const r=enabledRoles();const c=[];
  if(r.length>1)c.push("all");
  r.forEach(x=>c.push(x));
  if(S.roles.public&&S.roles.staff&&S.comb)c.push("comb");
  return c;
}
function statsBand(){
  const ws=weekStart(Date.now()),we=addDays(ws,7);
  const list=sessions.filter(s=>s.t>=ws.getTime()&&s.t<we.getTime());
  const m=sumMin(list);VAL.stats=hm(m);
  const e=$("stats-tot");if(e){e.textContent=VAL.stats;$("stats-cnt").textContent=plural(T().sesCount,list.length);$("stats-alt").textContent=decH(m)+" "+T().hours;}
}
function period(){
  const now=new Date(),L=LOC[lang];const o=ST.off;
  if(ST.p==="w"){const s=addDays(weekStart(now.getTime()),7*o),e=addDays(s,7);
    const f=new Intl.DateTimeFormat(L,{weekday:"short",day:"numeric",month:"short"});
    const m0=new Date(s);m0.setHours(0,0,0,0);const nd=S.weekTime==="00:00"?7:8,b=[];
    for(let i=0;i<nd;i++){const a=addDays(m0,i),z=addDays(m0,i+1);b.push({a:i===0?s:a,e:i===nd-1?e:z,l:new Intl.DateTimeFormat(L,{weekday:"short"}).format(a).replace(".",""),l2:String(a.getDate())});}
    const lab=S.weekTime==="00:00"?`${f.format(s)} – ${f.format(addDays(e,-1))}`:`${f.format(s)} ${S.weekTime} → ${f.format(e)} ${S.weekTime}`;
    return {s,e,label:lab,b,cap:T().capWeek};}
  if(ST.p==="m"){const s=new Date(now.getFullYear(),now.getMonth()+o,1),e=new Date(s.getFullYear(),s.getMonth()+1,1);
    const b=[];for(let d=new Date(s);d<e;d=addDays(d,1)){const n=d.getDate();b.push({a:new Date(d),e:addDays(d,1),l:(n===1||n%5===0)?String(n):""});}
    return {s,e,label:new Intl.DateTimeFormat(L,{month:"long",year:"numeric"}).format(s),b,cap:T().capMonth};}
  if(ST.p==="y"){const s=new Date(now.getFullYear()+o,0,1),e=new Date(s.getFullYear()+1,0,1);
    const b=[];for(let i=0;i<12;i++){const a=new Date(s.getFullYear(),i,1);b.push({a,e:new Date(s.getFullYear(),i+1,1),l:new Intl.DateTimeFormat(L,{month:"narrow"}).format(a)});}
    return {s,e,label:String(s.getFullYear()),b,cap:T().capYear};}
  const end=addDays(weekStart(now.getTime()),7+84*o),b=[];
  for(let i=11;i>=0;i--){const a=addDays(end,-7*(i+1));b.push({a,e:addDays(a,7),l:(i%3===0)?`${a.getDate()}/${a.getMonth()+1}`:""});}
  return {s:new Date(0),e:new Date(8.64e15),label:T().allTime,b,cap:T().last12};
}
function chartSVG(b,color){
  const two=b.some(x=>x.l2),W=340,H=two?184:170,L=34,B=two?36:22,Tp=12,cw=W-L-6,ch=H-B-Tp;
  const vals=b.map(x=>x.v/60),mx=Math.max(...vals,0);
  const steps=[1,2,3,4,5,6,8,10,12,15,20,25,30,40,50,60,80,100,150,200,300,500,1000];
  const top=steps.find(s=>s>=mx)||Math.ceil(mx);
  const slot=cw/b.length,bw=Math.max(3,Math.min(28,slot*.62));
  let g="";
  [0,.5,1].forEach(f=>{const y=Tp+ch-ch*f;const v=top*f;
    g+=`<line x1="${L}" x2="${W-4}" y1="${y}" y2="${y}" style="stroke:var(--line);stroke-width:1"/><text x="${L-6}" y="${y+4}" text-anchor="end" style="fill:var(--muted);font:500 10px var(--body)">${Number.isInteger(v)?v:v.toFixed(1).replace(".",sep())}h</text>`;});
  b.forEach((x,i)=>{const h=top?ch*(x.v/60)/top:0,cx=L+slot*i+slot/2;
    if(x.v>0)g+=`<rect x="${cx-bw/2}" y="${Tp+ch-h}" width="${bw}" height="${Math.max(h,1.5)}" rx="${Math.min(4,bw/3)}" style="fill:${color}"><title>${hm(x.v)}</title></rect>`;
    if(x.v>0&&b.length<=12&&h>0)g+=`<text x="${cx}" y="${Tp+ch-h-4}" text-anchor="middle" style="fill:var(--fg);font:600 9.5px var(--mono)">${hm(x.v)}</text>`;
    if(x.l)g+=`<text x="${cx}" y="${two?H-20:H-6}" text-anchor="middle" style="fill:var(--muted);font:500 10px var(--body)">${esc(x.l)}</text>`;
    if(x.l2)g+=`<text x="${cx}" y="${H-5}" text-anchor="middle" style="fill:var(--fg);font:600 11px var(--mono)">${esc(x.l2)}</text>`;});
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T().names.stats)}">${g}</svg>`;
}
function renderStats(){
  const t=T(),cs=cats();if(!cs.includes(ST.cat))ST.cat=cs[0];
  $("st-period").innerHTML=t.periods.map((n,i)=>{const k="wmya"[i];return `<button type="button" data-p="${k}" aria-pressed="${ST.p===k}">${n}</button>`;}).join("");
  $("st-chips").innerHTML=cs.length>1?cs.map(c=>`<button type="button" data-c="${c}" aria-pressed="${ST.cat===c}">${t.roles[c]}</button>`).join(""):"";
  $("st-chips").hidden=cs.length<2;
  const P=period();$("st-label").textContent=P.label;$("st-next").disabled=ST.off>=0;
  $("st-prev").setAttribute("aria-label",t.prev);$("st-next").setAttribute("aria-label",t.next);
  const inP=sessions.filter(s=>s.t>=P.s.getTime()&&s.t<P.e.getTime());
  $("st-sums").innerHTML=cs.map(c=>{const l=inP.filter(s=>inCat(s,c)),m=sumMin(l);
    return `<div class="sum"><div class="k"><i style="background:${ROLE_COLOR[c]}"></i>${t.roles[c]}</div><div class="v">${hm(m)}</div><div class="s">${decH(m)} ${t.hours} · ${plural(t.sesCount,l.length)}</div></div>`;}).join("");
  const sel=sessions.filter(s=>inCat(s,ST.cat));
  P.b.forEach(x=>{x.v=sumMin(sel.filter(s=>s.t>=x.a.getTime()&&s.t<x.e.getTime()));});
  $("st-cap").textContent=P.cap+(cs.length>1?" · "+t.roles[ST.cat]:"");
  $("st-chart").innerHTML=chartSVG(P.b,ROLE_COLOR[ST.cat]);
  const showPC=ST.cat!=="solo"&&!(enabledRoles().length===1&&enabledRoles()[0]==="solo");
  $("pcBlock").hidden=!showPC;
  if(showPC&&ST.p==="w"){
    $("pcBlockH").textContent=t.tgTitle.replace("{t}",hm(tgMin()));
    const arr=pcWeek(P.s.getTime(),P.e.getTime(),ST.cat);
    $("st-pc").innerHTML=arr.length?tgHTML(arr,true):`<p class="empty">${t.noPC}</p>`;
  }else if(showPC){
    $("pcBlockH").textContent=t.byPC;
    const g=new Map();
    inP.filter(s=>inCat(s,ST.cat)&&s.pc&&s.r!=="solo").sort((x,y)=>y.t-x.t).forEach(s=>{const k=s.pc.toLowerCase();const o=g.get(k)||{n:s.pc,m:0,c:0};o.m+=s.m;o.c++;g.set(k,o);});
    const arr=[...g.values()].sort((a,b)=>b.m-a.m);
    $("st-pc").innerHTML=arr.length?arr.map(o=>`<div class="pc"><b>${esc(o.n)}</b><span>${plural(t.sesCount,o.c)}</span><span class="h">${hm(o.m)}</span></div>`).join("")
      :`<p class="empty">${t.noPC}</p>`;
  }
  // Elenco nell'ordine in cui le sedute sono state inserite (la modifica non le sposta)
  const list=inP.filter(s=>inCat(s,ST.cat)).sort((a,b)=>sesOrder(a)-sesOrder(b)).slice(-60);
  const fd=new Intl.DateTimeFormat(LOC[lang],{weekday:"short",day:"numeric",month:"short",year:ST.p==="a"||ST.p==="y"?"numeric":undefined});
  const ft=new Intl.DateTimeFormat(LOC[lang],{hour:"2-digit",minute:"2-digit"});
  $("st-list").innerHTML=list.length?list.map(s=>`<div class="ses"><button class="d" type="button" data-edit="${s.id}" aria-label="${esc(t.sesEditA)}: ${fd.format(s.t)}"><b>${fd.format(s.t)}</b><span>${ft.format(s.t)}${s.pc?" · "+esc(s.pc):""}</span></button>
    <span class="badge" style="background:color-mix(in srgb, ${ROLE_COLOR[s.r]} 16%, transparent);color:${ROLE_COLOR[s.r]}">${t.roles[s.r]}</span>
    <span class="h">${hm(s.m)}</span><button class="x" type="button" data-del="${s.id}" aria-label="${t.delS}">${delIcon.replace('aria-hidden="true"','aria-hidden="true" width="14" height="14"')}</button></div>`).join("")
    :`<p class="empty">${t.noSessions}</p>`;
}
$("st-period").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;ST.p=b.dataset.p;ST.off=0;renderStats();});
$("st-chips").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;ST.cat=b.dataset.c;renderStats();});
$("st-prev").addEventListener("click",()=>{ST.off--;renderStats();});
$("st-next").addEventListener("click",()=>{if(ST.off<0){ST.off++;renderStats();}});
$("st-list").addEventListener("click",e=>{
  const ed=e.target.closest("[data-edit]");if(ed){openSes(null,ed.dataset.edit);return;}
  const b=e.target.closest("[data-del]");if(!b)return;
  if(!b.classList.contains("arm")){document.querySelectorAll(".ses .x.arm").forEach(x=>{x.classList.remove("arm");x.innerHTML=delIcon;});
    b.classList.add("arm");b.textContent=T().delSure;clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove("arm");b.innerHTML=delIcon;},3500);return;}
  sessions=sessions.filter(s=>s.id!==b.dataset.del);saveSessions();renderStats();statsBand();homeValues();
});

/* ======================= Impostazioni ======================= */
let fid=0;
function flag(l){
  const u="f"+(++fid),w='<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">';
  if(l==="it")return w+'<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>';
  if(l==="es")return w+'<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/></svg>';
  if(l==="hu")return w+'<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#ce2939"/><rect y="13.33" width="30" height="6.67" fill="#477050"/></svg>';
  if(l==="ru")return w+'<rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0039a6"/><rect y="13.33" width="30" height="6.67" fill="#d52b1e"/></svg>';
  return '<svg class="flag" viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true"><clipPath id="'+u+'"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#'+u+')" stroke="#c8102e" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#c8102e" stroke-width="6"/></svg>';
}
const weekdayName=(d,style="long")=>new Intl.DateTimeFormat(LOC[lang],{weekday:style}).format(new Date(2023,0,1+d));
function mailHref(){return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(T().mailSubject)}`;}
function donateHTML(){
  const t=T();
  return ["paypal","revolut"].map(k=>{const n=k==="paypal"?"PayPal":"Revolut";
    return DONATE[k]?`<a class="btn" href="${esc(DONATE[k])}" target="_blank" rel="noopener">${n}</a>`
      :`<button class="btn" type="button" disabled style="flex-direction:column;gap:0;line-height:1.2;opacity:.6"><span>${n}</span><span style="font-size:.72rem;font-weight:500">${t.linkSoon}</span></button>`;}).join("");
}
function renderSettings(){
  const t=T();
  $("welcome").hidden=S.onboarded;
  $("setLang").innerHTML=LANGS.map(l=>`<label class="opt"><input type="radio" name="lang" value="${l}"${l===lang?" checked":""}>${flag(l)}<span class="t"><b>${NAMES[l]}</b></span></label>`).join("");
  $("wkDay").innerHTML=[1,2,3,4,5,6,0].map(d=>`<option value="${d}"${d===S.weekDay?" selected":""}>${weekdayName(d)}</option>`).join("");
  $("wkTime").value=S.weekTime;
  $("wkHint").textContent=t.setWeekHint.replace("{a}",weekdayName(S.weekDay)).replace("{t}",S.weekTime);
  $("setRoles").innerHTML=["public","staff","solo"].map(r=>`<label class="opt"><input type="checkbox" value="${r}"${S.roles[r]?" checked":""}><span class="t"><b>${t.roles[r]}</b><span>${t.roleDesc[r]}</span></span></label>`).join("");
  $("combPanel").hidden=!(S.roles.public&&S.roles.staff);
  $("setComb").checked=!!S.comb;
  $("mailBtn").href=mailHref();$("shareUrl").textContent=SITE_URL.replace("https://","");$("mailAddr").textContent=SUPPORT_EMAIL;
  document.querySelectorAll("[data-donate]").forEach(el=>el.innerHTML=donateHTML());
  $("delAll").hidden=false;$("delAllConf").hidden=true;
  const G=tgMin();$("tgH").value=Math.floor(G/60);$("tgM").value=String(G%60).padStart(2,"0");
  $("tgPanel").hidden=!(S.roles.public||S.roles.staff);
}
function saveTarget(){const h=parseInt(digits($("tgH").value)||"0",10),m=Math.min(59,parseInt(digits($("tgM").value)||"0",10)),v=h*60+m;
  S.target=v>0?v:750;saveS();$("tgH").value=Math.floor(S.target/60);$("tgM").value=String(S.target%60).padStart(2,"0");}
$("tgH").addEventListener("change",saveTarget);$("tgM").addEventListener("change",saveTarget);
$("setLang").addEventListener("change",e=>{if(e.target.name!=="lang")return;lang=S.lang=e.target.value;saveS();applyLang();});
$("wkDay").addEventListener("change",e=>{S.weekDay=+e.target.value;saveS();renderSettings();statsBand();homeValues();});
$("wkTime").addEventListener("change",e=>{if(/^\d\d:\d\d$/.test(e.target.value)){S.weekTime=e.target.value;saveS();renderSettings();statsBand();homeValues();}});
$("setRoles").addEventListener("change",e=>{S.roles[e.target.value]=e.target.checked;saveS();$("roleWarn").hidden=true;
  $("combPanel").hidden=!(S.roles.public&&S.roles.staff);$("tgPanel").hidden=!(S.roles.public||S.roles.staff);
  buildTabs();renderHome();});
$("setComb").addEventListener("change",e=>{S.comb=e.target.checked;saveS();});
$("openGuide").addEventListener("click",()=>openGuide());
$("copyMail").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(SUPPORT_EMAIL);toast(T().copied);}
  catch(_){const r=document.createRange();r.selectNodeContents($("mailAddr"));const s=getSelection();s.removeAllRanges();s.addRange(r);}});
/* Copia dei dati: un file che resta all'utente (niente passa dal sito) */
$("bkSave").addEventListener("click",async()=>{
  const data={app:"auditor-tools",v:1,at:new Date().toISOString(),sessions,agenda:AG,pcs:PCS,settings:S};
  const d=new Date(),name=`auditor-tools-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`;
  const txt=JSON.stringify(data),file=new File([txt],name,{type:"application/json"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});toast(T().bkDone,1);return;}}
  catch(e){if(e&&e.name==="AbortError")return;}
  const u=URL.createObjectURL(file),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast(T().bkDone,1);});
$("bkLoad").addEventListener("click",()=>{$("bkFile").value="";$("bkFile").click();});
$("bkFile").addEventListener("change",async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
  let d;try{d=JSON.parse(await f.text());}catch(_){toast(T().bkBad);return;}
  if(!d||d.app!=="auditor-tools"||!Array.isArray(d.sessions)){toast(T().bkBad);return;}
  // Unisce senza cancellare niente: aggiunge solo quello che manca
  let ns=0,na=0;const sid=new Set(sessions.map(x=>x.id)),aid=new Set(AG.map(x=>x.id));
  d.sessions.forEach(x=>{if(x&&x.id&&typeof x.t==="number"&&typeof x.m==="number"&&!sid.has(x.id)){sessions.push(x);sid.add(x.id);ns++;}});
  (Array.isArray(d.agenda)?d.agenda:[]).forEach(x=>{if(x&&x.id&&typeof x.t==="number"&&!aid.has(x.id)){AG.push(x);aid.add(x.id);na++;}});
  (Array.isArray(d.pcs)?d.pcs:[]).forEach(o=>{if(o&&o.n&&!PCS.some(p=>pcKey(p)===pcKey(o)))PCS.push({n:String(o.n).slice(0,60),r:o.r||defPCRole()});});
  if(d.settings&&d.settings.roles&&typeof d.settings.roles==="object"){Object.keys(d.settings.roles).forEach(k=>{if(d.settings.roles[k]&&S.roles)S.roles[k]=true;});}
  sessions.sort((a,b)=>a.t-b.t);saveSessions();saveAG();savePCS();saveS();
  toast(T().bkLoaded.replace("{s}",ns).replace("{a}",na),1);
  renderSettings();statsBand();homeValues();if(typeof applyLang==="function")applyLang();});
$("delAll").addEventListener("click",()=>{$("delAll").hidden=true;$("delAllConf").hidden=false;});
$("delAllNo").addEventListener("click",()=>{$("delAll").hidden=false;$("delAllConf").hidden=true;});
$("delAllYes").addEventListener("click",()=>{sessions=[];saveSessions();renderSettings();statsBand();homeValues();toast(T().allDeleted);});
$("welDone").addEventListener("click",()=>{
  if(!["public","staff","solo"].some(r=>S.roles[r])){$("roleWarn").hidden=false;$("roleWarn").scrollIntoView({block:"center",behavior:"smooth"});return;}
  S.onboarded=true;saveS();pendingGuide=true;go("home");
});

/* ======================= Condividi ======================= */
const SITE_URL="https://abbicuraditestesso.it/auditor";
async function copyText(txt,el,msg){try{await navigator.clipboard.writeText(txt);toast(msg);}
  catch(_){const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);}}
$("shareBtn").addEventListener("click",async()=>{
  const t=T();
  if(navigator.share){try{await navigator.share({title:"Auditor Tools",text:t.shareText,url:SITE_URL});}catch(_){}return;}
  copyText(SITE_URL,$("shareUrl"),t.linkCopied);
});
$("copyShare").addEventListener("click",()=>copyText(SITE_URL,$("shareUrl"),T().linkCopied));

/* Registrazione: si fa solo sul sito, prima di vedere il link dell'app. Qui non si chiede più. */

/* ======================= Guida ======================= */
let gi=0;
const GICON=[["ta","ta"],["ta","ta"],["int","int"],["stats","stats"],["ag","ag"],["help","dur"]];
function openGuide(){gi=0;drawGuide();$("guideSheet").hidden=false;setTimeout(()=>$("g-next").focus(),50);}
function closeGuide(){$("guideSheet").hidden=true;S.guideAt=Date.now();saveS();}
// Pagine della guida: senza Agenda (solo "Solo") salta quella dell'Agenda
const guidePages=()=>T().guide.map((p,i)=>[p,GICON[i]]).filter(([,c])=>c[0]!=="ag"||agOn());
function drawGuide(){
  const t=T(),G=guidePages(),g=G.map(x=>x[0]),[title,body]=g[gi];
  const [ic,col]=G[gi][1];
  $("g-icon").innerHTML=ICON[ic];$("g-icon").style.background=`var(${CVAR[col]})`;
  $("g-h").textContent=title;
  let html=body.split("|").map(p=>`<p>${esc(p)}</p>`).join("");
  if(gi===g.length-1){
    html+=`<a class="btn wide" href="${mailHref()}" style="margin-top:4px">${esc(t.writeSupport)} · ${SUPPORT_EMAIL}</a><div class="row2">${donateHTML()}</div>`;
  }
  $("g-body").innerHTML=html;
  $("g-dots").innerHTML=g.map((_,i)=>`<i class="${i===gi?"on":""}"></i>`).join("");
  $("g-prev").textContent=gi===0?t.gSkip:t.gPrev;
  $("g-next").textContent=gi===g.length-1?t.gDone:t.gNext;
}
$("g-prev").addEventListener("click",()=>{if(gi===0)closeGuide();else{gi--;drawGuide();}});
$("g-next").addEventListener("click",()=>{if(gi===guidePages().length-1)closeGuide();else{gi++;drawGuide();}});

/* ======================= Home e navigazione ======================= */
const TOOL_LIST=["ta","calc","dur","int"],TAB_LIST=["ta","calc","tm","ag","stats"];
function cardHTML(id,val){
  const t=T();
  return `<button class="card-tool" type="button" data-go="${id}"><span class="chip" style="background:var(${CVAR[id]})">${ICON[id]}</span>
    <span class="tx"><span class="nm">${t.names[id]}</span><span class="ds">${t.desc[id]}</span></span>
    ${val!=null?`<span class="vv" id="home-v-${id}" style="color:var(${CVAR[id].replace("--c-","--x-")})">${val}</span>`:ICON.chev}</button>`;
}
function renderHome(){
  $("homeTools").innerHTML=TOOL_LIST.map(id=>cardHTML(id,id==="calc"?null:(VAL[id]??""))).join("");
  $("homeStats").innerHTML=(agOn()?cardHTML("ag",null):"")+cardHTML("stats",VAL.stats??"0:00");
  agHomeDesc();
}
function homeValues(){["ta","dur","int","stats"].forEach(id=>{const e=$("home-v-"+id);if(e&&VAL[id]!=null)e.textContent=VAL[id];});}
// L'Agenda serve solo a chi audisce PC (pubblico o staff): con solo "Solo" la togliamo
const agOn=()=>!!(S.roles.public||S.roles.staff);
const tabList=()=>TAB_LIST.filter(id=>id!=="ag"||agOn());
function buildTabs(){
  const t=T(),list=tabList();
  $("tabs").style.gridTemplateColumns=`repeat(${list.length},minmax(0,1fr))`;
  $("tabs").innerHTML=list.map(id=>`<button class="tab" role="tab" type="button" data-go="${id}" aria-selected="false" style="--tc:var(${CVAR[id]});--tt:var(${CVAR[id].replace("--c-","--t-")});--tx:var(${CVAR[id].replace("--c-","--x-")})"><span style="color:var(${CVAR[id].replace("--c-","--x-")})">${ICON[id]}</span><span>${t.short[id]}</span></button>`).join("");
}
let current="home",pendingGuide=false;
function show(v){
  current=v;document.body.dataset.tool=v;
  document.querySelectorAll("[data-view]").forEach(p=>p.hidden=p.dataset.view!==v);
  $("tabbar").hidden=v==="home"||v==="settings";
  document.querySelectorAll(".tab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.go===v||(b.dataset.go==="tm"&&(v==="dur"||v==="int")))));
  if(v==="dur"||v==="int"){if(S.lastTm!==v){S.lastTm=v;saveS();}
    document.querySelectorAll("[data-tmseg] button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.go===v)));}
  const a=document.activeElement;if(a&&a.matches&&a.matches("input"))a.blur();
  if(v==="stats")renderStats();
  if(v==="ag"){renderAgenda();if(AGS.off===0)requestAnimationFrame(()=>{const d=document.querySelector(".day.today"),sc=document.querySelector('[data-view="ag"] .scroll');if(d&&sc)sc.scrollTop=Math.max(0,d.offsetTop-sc.offsetTop-8);});}
  if(v==="settings")renderSettings();
  if(v==="home")renderHome();
  if(v==="home"&&pendingGuide){pendingGuide=false;openGuide();}
  const sc=document.querySelector(`[data-view="${v}"] .scroll`);if(sc&&v!=="ta"&&v!=="dur"&&v!=="int"&&v!=="ag")sc.scrollTop=0;
  keepTop();
}
function go(v){
  if(v==="tm")v=S.lastTm==="int"?"int":"dur";
  if(v==="ag"&&!agOn())v="home";
  if(v===current)return;
  if(v==="home"){if(history.state&&history.state.v&&history.state.v!=="home"){history.back();return;}show("home");return;}
  try{if(current==="home")history.pushState({v},"");else history.replaceState({v},"");}catch(_){}
  show(v);
}
window.addEventListener("popstate",e=>{
  if(!$("guideSheet").hidden&&!pendingGuide){closeGuide();}
  ["sesSheet","insSheet","agSheet"].forEach(id=>$(id).hidden=true);
  show((e.state&&e.state.v)||"home");
});
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){e.preventDefault();go(b.dataset.go);}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){["sesSheet","insSheet","agSheet"].forEach(id=>$(id).hidden=true);if(!$("guideSheet").hidden)closeGuide();}});

/* ======================= Installazione ======================= */
const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let deferred=null;
// Nel browser (non installata) i dati possono andare persi: avviso sempre visibile nella Home
const inApp=/FBAN|FBAV|Instagram|WhatsApp|Line\/|Snapchat|TikTok|GSA\/|Gmail|LinkedInApp|; wv\)/i.test(navigator.userAgent);
function warnRender(){const t=T();$("warnT").textContent=t.warnT;$("warnB").textContent=inApp?t.warnInApp:t.warnB;
  $("installBtn").textContent=inApp?t.copyLink:t.install;}
if(!standalone){$("installCard").hidden=false;warnRender();}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(_){}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;if(!standalone)$("installCard").hidden=false;});
window.addEventListener("appinstalled",()=>{$("installCard").hidden=true;deferred=null;});
$("installBtn").addEventListener("click",async()=>{
  if(inApp){copyText(location.origin+location.pathname,$("installBtn"),T().linkCopied);return;}
  if(deferred){deferred.prompt();try{await deferred.userChoice;}catch(_){}deferred=null;return;}
  const t=T();$("insSteps").innerHTML=(isIOS?t.insIOS:t.insOther).map(s=>`<li>${s}</li>`).join("");
  $("insSheet").hidden=false;$("insOk").focus();
});
$("insOk").addEventListener("click",()=>{$("insSheet").hidden=true;});
$("insSheet").addEventListener("click",e=>{if(e.target.id==="insSheet")$("insSheet").hidden=true;});
if("serviceWorker" in navigator&&location.protocol==="https:")window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* ======================= Lingua e avvio ======================= */
function applyLang(){
  if(!standalone)warnRender();
  const t=T();document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(el=>{const v=t[el.dataset.t];if(typeof v==="string")el.textContent=v;});
  document.querySelectorAll("[data-al]").forEach(el=>el.setAttribute("aria-label",t[el.dataset.al]));
  document.querySelectorAll("[data-tips]").forEach(el=>{el.innerHTML=[...t[el.dataset.tips],t.saved].map(x=>`<p>${x}</p>`).join("");});
  buildBands();buildResets();buildTabs();
  document.querySelectorAll("[data-tmseg]").forEach(el=>{el.innerHTML=["dur","int"].map(k=>`<button type="button" data-go="${k}" aria-pressed="${current===k}">${t.names[k]}</button>`).join("");});
  Object.values(TOOLS).forEach(x=>{x.render();x.update();});
  Calc.buildKeys();Calc.draw();statsBand();agBand();
  $("taSes").value=taFmt(taSesD);$("taSes").placeholder="0"+sep()+"00";renderNet();
  show(current);
}
applyLang();
try{history.replaceState({v:"home"},"");}catch(_){}
fitViewport();
if(!S.onboarded)go("settings");
else if(Date.now()-(S.guideAt||0)>GUIDE_EVERY)openGuide();
AT_REG.flush();
