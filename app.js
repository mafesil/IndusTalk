/* =========================================================
   NÍVEIS, IDIOMAS E TRILHA (sempre em ordem, do mais fácil ao mais difícil)
   ========================================================= */
const LEVELS={1:["Iniciante"],2:["Básico"],3:["Intermediário"],4:["Pós-intermediário"],5:["Avançado"]};
const CAT_LABEL={life:"Dia a dia",work:"Manutenção",gratt:"GRATT",vib:"Vibração"};
const VIB_IDS=new Set(["handover","manager","spectrum","sensors","monthly"]);
const SCN_LV={handover:2,lube:2,parts:2,cip:2,induction:2,manager:3,loto:3,visit:3,align:4,sensors:4,pickup:4,monthly:4,warranty:4,tricanter:4,spectrum:5,workshop:5,blood:5,process:5};
const UNIT_LV={u1:3,u2:2,u3:4,u4:2,u5:3,u6:4,u7:5,u8:3,u9:4};
/* ---------- Conversas faladas extras: 30 por nível, montadas a partir dos diálogos de leitura ---------- */
const STOP_EN=new Set("this that with have from they them their there what when where which would could should about your yours just been were will into than then also very really here some more much make made does doing going like know think yeah okay well right sure because before after maybe only even still over need want tell said says".split(" "));
const STOP_ES=new Set("este esta esto estos estas como pero para porque cuando donde tiene tengo tienes tenemos sobre todo todos toda todas pues bueno entonces tambien muy mucho mucha poco algo aqui alli ahora puede puedo vamos solo desde hasta hacer hace hecho creo bien claro sabes sabe eres estoy estas esta estamos".split(" "));
const _NUMW=/^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|cero|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieci\w*|veinte|veinti\w*|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|\w*cientos|\w*cientas|mil|millon|millones|point|coma)(-\w+)?$/;
function _kn(w){return w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"")}
function _keys(t,es){const st=es?STOP_ES:STOP_EN;const toks=(String(t).match(/[\p{L}\p{N}'’-]+/gu)||[]);
  const c=toks.filter(w=>{const k=_kn(w).replace(/['’]/g,"");return k.length>=4&&!st.has(k)&&!/\d/.test(k)&&!_NUMW.test(k)});
  const pick=c.slice().sort((a,b)=>b.length-a.length).slice(0,3);const keys=c.filter(w=>pick.includes(w)).filter((w,i,a)=>a.indexOf(w)===i).slice(0,3);
  return keys.length?keys:[String(t)]}
function _distract(nodes){/* toda fala sua tem opções: quando só há uma resposta certa, entram duas falas de outro momento da mesma conversa */
  const ids=Object.keys(nodes),pool=[];ids.forEach((id,i)=>nodes[id].replies.forEach(r=>{if(!r.wrong)pool.push({i,r})}));
  ids.forEach((id,i)=>{const n=nodes[id];if(n.replies.filter(r=>!r.wrong).length>1||pool.length<3)return;
    const far=pool.filter(p=>Math.abs(p.i-i)>=2&&p.r.en!==n.replies[0].en),cand=far.length>=2?far:pool.filter(p=>p.i!==i);
    const a=cand[(i*7+3)%cand.length],b=cand[(i*7+3+Math.max(1,Math.floor(cand.length/2)))%cand.length];
    const extra=[a,b].filter((p,k,arr)=>p&&arr.findIndex(q=>q.r.en===p.r.en)===k).map(p=>({en:p.r.en,pt:p.r.pt,keys:p.r.keys,next:"",wrong:true}));
    const ord=(i%3);n.replies=ord===0?[n.replies[0],...extra]:ord===1?[extra[0],n.replies[0],...extra.slice(1)]:[...extra,n.replies[0]]})}
function _fromDialog(d,e){const es=!!e;const sp=d.sp||[["?",""],["Paulo",""]];let me=sp.findIndex(x=>x[0]==="Paulo");if(me<0)me=1;const them=me?0:1;
  const lines=d.s.map((l,i)=>({w:l[0],t:es?e.s[i]:l[1],p:es?((e.po&&e.po[i])||l[2]):l[2]}));
  const nodes={};let buf=[],bp=[],k=0;
  lines.forEach(l=>{if(l.w!==me){buf.push(l.t);bp.push(l.p);return}
    k++;nodes["n"+k]={say:buf.join(" "),pt:bp.join(" "),replies:[{en:l.t,pt:l.p,keys:_keys(l.t,es),next:"n"+(k+1)}]};buf=[];bp=[]});
  if(!k)return null;nodes["n"+k].replies[0].next="END";_distract(nodes);
  return {id:"r"+d.id,cat:d.cat,lv:d.lv,title:d.pt,partner:sp[them][0],role:sp[them][1],ctx:d.ctx,start:"n1",nodes,fromRead:true}}
/* conversas ramificadas: todas as respostas valem, e cada uma leva a conversa por um caminho diferente */
function _brBuild(c,li){const n=c.s.length,nodes={};
  c.s.forEach((s,k0)=>{const k=k0+1;const ans=s.a.map((a,i)=>({en:a[li],pt:a[1],next:"s"+k+"r"+(i+1)}));
    const ops=k===1?[["s1c",s.q[0]]]:[["s"+k+"c",s.q[0]],["s"+k+"b",s.q[1]]];
    ops.forEach(([id,q])=>{nodes[id]={say:q[li],pt:q[1],replies:ans.map(r=>Object.assign({},r))}});
    s.r.forEach((r,i)=>{const nc=k===n?"END":"s"+(k+1)+"c",nb=k===n?"END":"s"+(k+1)+"b";
      nodes["s"+k+"r"+(i+1)]={say:r[0][li],pt:r[0][1],replies:[{en:r[1][li],pt:r[1][1],next:nc},{en:r[2][li],pt:r[2][1],next:nb}]}})});
  return {id:c.id,cat:c.cat,lv:c.lv,title:c.title,partner:c.partner,role:c.role,ctx:c.ctx,start:"s1c",nodes,branch:true}}
(function(){const packs=[];
  if(typeof BR1!=="undefined")packs.push(BR1);
  if(typeof BR2!=="undefined")packs.push(BR2);
  if(typeof BR3!=="undefined")packs.push(BR3);
  if(typeof BR4!=="undefined")packs.push(BR4);
  if(typeof BR5!=="undefined")packs.push(BR5);
  for(const P of packs)for(const c of P)for(const [S,li,es] of [[SCN_EN,0,false],[SCN_ES,2,true]]){const b=_brBuild(c,li);
    for(const k in b.nodes)b.nodes[k].replies.forEach(r=>{r.keys=_keys(r.en,es)});
    const i=S.findIndex(x=>x.id===b.id);if(i>=0)S[i]=b;else S.push(b)}})();
const _LD={EN:{1:[...L1_EN_A,...L1_EN_B,...L1_EN_C,...L1_EN_D,...L1_EN_E],2:[...L2_EN_A,...L2_EN_B,...L2_EN_C,...L2_EN_D,...L2_EN_E],3:[...L3_EN_A,...L3_EN_B,...L3_EN_C,...L3_EN_D,...L3_EN_E],4:[...L4_EN_A,...L4_EN_B,...L4_EN_C,...L4_EN_D,...L4_EN_E],5:[...L5_EN_A,...L5_EN_B,...L5_EN_C,...L5_EN_D,...L5_EN_E]},ES:{1:[...L1_ES_A,...L1_ES_B,...L1_ES_C,...L1_ES_D,...L1_ES_E],2:[...L2_ES_A,...L2_ES_B,...L2_ES_C,...L2_ES_D,...L2_ES_E],3:[...L3_ES_A,...L3_ES_B,...L3_ES_C,...L3_ES_D,...L3_ES_E],4:[...L4_ES_A,...L4_ES_B,...L4_ES_C,...L4_ES_D,...L4_ES_E],5:[...L5_ES_A,...L5_ES_B,...L5_ES_C,...L5_ES_D,...L5_ES_E]}};
(function(){
  for(const [S,lang] of [[SCN_EN,"EN"],[SCN_ES,"ES"]]){const have={};S.forEach(s=>{const lv=s.lv||SCN_LV[s.id]||3;have[lv]=(have[lv]||0)+1});
    for(let lv=1;lv<=5;lv++){const en=_LD.EN[lv],esA=_LD.ES[lv];
      const D=en.filter(d=>d.id!=="5-50"),need=30-(have[lv]||0);if(need<=0||!D.length)continue;
      for(let i=0;i<need&&i<D.length;i++){const d=D[Math.floor(i*D.length/need)];const e=lang==="ES"?esA.find(x=>x.id===d.id):null;
        if(lang==="ES"&&!e)continue;const sc=_fromDialog(d,e);if(sc)S.push(sc)}}
    S.forEach(s=>{if(!s.fromRead)_distract(s.nodes)})}})();
if(typeof EXPR_UNITS_EN!=="undefined")EXPR_UNITS_EN.forEach(u=>{if(!UNITS_EN.find(x=>x.id===u.id))UNITS_EN.push(u)});
if(typeof EXPR_UNITS_ES!=="undefined")EXPR_UNITS_ES.forEach(u=>{if(!UNITS_ES.find(x=>x.id===u.id))UNITS_ES.push(u)});
const LANGS={
 en:{code:"en",name:"Inglês",native:"English",brand:"IndusTalk English",inLang:"em inglês",
   accents:[["en-US","Americano"],["en-GB","Britânico"]],
   hello:"Do “nice to meet you” ao chão de fábrica.",sample:"Hello! Nice to meet you.",
   voiceRe:/natural|neural|google|samantha|aria|jenny|guy|daniel|serena|libby|ryan/i,S:SCN_EN,U:UNITS_EN},
 es:{code:"es",name:"Espanhol",native:"Español",brand:"IndusTalk Español",inLang:"em espanhol",
   accents:[["es-ES","Espanha"],["es-MX","México"]],
   hello:"Do “mucho gusto” ao chão de fábrica.",sample:"¡Hola! Mucho gusto.",
   voiceRe:/natural|neural|google|monica|paulina|jorge|helena|laura|elvira|alvaro|dalia|sabina/i,S:SCN_ES,U:UNITS_ES}
};
for(const k in LANGS){const Lg=LANGS[k];
  Lg.S.forEach(s=>{s.lv=s.lv||SCN_LV[s.id]||3;s.level=LEVELS[s.lv][0];s.cat=s.cat||"work";s.vib=s.cat==="vib"||VIB_IDS.has(s.id)});
  Lg.PATH=Lg.S.slice().sort((a,b)=>a.lv-b.lv);
  Lg.U.forEach(u=>{u.lv=u.lv||UNIT_LV[u.id]||3});
  Lg.UPATH=Lg.U.slice().sort((a,b)=>a.lv-b.lv)}
let LANG="en",L=LANGS.en,SCENARIOS=L.S,UNITS=L.U,PATH=L.PATH,UNIT_PATH=L.UPATH;

/* =========================================================
   ESTADO E ARMAZENAMENTO (XP e sequência juntos; progresso separado por idioma)
   ========================================================= */
const KEY="sfe.progress.v1";
const DEFAULT={xp:0,days:{},streak:0,lastDay:"",lang:"en",prog:{en:{scn:{},words:{},read:{},saved:[]},es:{scn:{},words:{},read:{},saved:[]}},settings:{rate:1}};
const _obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
const _savedKey=t=>String(t).toLowerCase().replace(/[’‘`]/g,"'").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[-_]+/g," ").replace(/\s+/g," ").replace(/^'+|'+$/g,"").trim();
function migrate(o){const p=JSON.parse(JSON.stringify(DEFAULT));if(!o||typeof o!=="object"||Array.isArray(o))return p;
  if(Number.isFinite(o.xp)&&o.xp>=0)p.xp=Math.floor(o.xp);
  if(Number.isFinite(o.streak)&&o.streak>=0)p.streak=Math.floor(o.streak);
  const dataOk=k=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||k>dayKey())return false;
    const [a,m,d]=k.split("-").map(Number),dt=new Date(a,m-1,d);
    return dt.getFullYear()===a&&dt.getMonth()===m-1&&dt.getDate()===d};
  p.days={};for(const k in _obj(o.days))if(dataOk(k)&&Number.isFinite(o.days[k])&&o.days[k]>0)p.days[k]=Math.floor(o.days[k]);
  if(typeof o.lastDay==="string"&&dataOk(o.lastDay))p.lastDay=o.lastDay;
  if(typeof o.lang==="string")p.lang=o.lang;
  p.settings={...p.settings,..._obj(o.settings)};
  if(o.prog&&typeof o.prog==="object")for(const l in o.prog){const q=_obj(o.prog[l]);
    p.prog[l]={scn:_obj(q.scn),words:_obj(q.words),read:_obj(q.read),saved:Array.isArray(q.saved)?q.saved.filter(x=>x&&typeof x.t==="string"):[]}}
  if(o.scn||o.words){const e=p.prog.en;e.scn={...(o.scn||{}),...e.scn};e.words={...(o.words||{}),...e.words}}
  if(p.settings.accent){if(!p.settings.accent_en&&/^en/.test(p.settings.accent))p.settings.accent_en=p.settings.accent;delete p.settings.accent}
  delete p.settings.level;if(!LANGS[p.lang])p.lang="en";
  /* slow motion (2027-01-01): velocidade salva abaixo de 1 voltava a voz lenta; normal é 1.0 */
  p.settings.rate=p.settings.rate>=1.05?1.1:1; /* normal 1.0 ou rapida 1.1, nada fora disso */
  for(const l in p.prog){const q=p.prog[l];
    {const vistos=new Map();
     q.saved=(q.saved||[]).filter(x=>x.t.trim()).map(x=>({t:x.t.trim(),tr:typeof x.tr==="string"?x.tr:"",src:typeof x.src==="string"?x.src:""}))
       .filter(x=>{const k=_savedKey(x.t);const y=vistos.get(k);
         if(!y){vistos.set(k,x);return true}if(!y.tr&&x.tr)y.tr=x.tr;if(!y.src&&x.src)y.src=x.src;return false})}
    for(const k in q.words){if(!Number.isFinite(q.words[k])||q.words[k]<=0)delete q.words[k];else q.words[k]=Math.floor(q.words[k])}
    for(const id in q.scn){const x=_obj(q.scn[id]);
      q.scn[id]={done:x.done===true,best:Number.isFinite(x.best)?Math.min(100,Math.max(0,Math.round(x.best))):0}}
    for(const id in q.read){if(_obj(q.read[id]).done===true)q.read[id]={done:true};else delete q.read[id]}}
  for(const l of ["en","es"]){const v=p.settings["accent_"+l];
    if(!LANGS[l].accents.some(a=>a[0]===v))delete p.settings["accent_"+l]}
  p.settings.typeMode=p.settings.typeMode===true;
  {const st={rate:p.settings.rate,typeMode:p.settings.typeMode};
   for(const l of ["en","es"])if(p.settings["accent_"+l])st["accent_"+l]=p.settings["accent_"+l];
   p.settings=st;
   for(const l in p.prog)if(l!=="en"&&l!=="es")delete p.prog[l];
   for(const l of ["en","es"]){if(!p.prog[l])p.prog[l]={scn:{},words:{},read:{},saved:[]};
     const Lg=LANGS[l];if(!Lg)continue;
     const scnIds=new Set((Lg.S||[]).map(x=>x.id)),readIds=new Set((Lg.R||[]).map(x=>x.id));
     const wordKeys=new Set();(Lg.U||[]).forEach(u=>(u.terms||[]).forEach((t,i)=>wordKeys.add(u.id+":"+i)));
     for(const k in p.prog[l].scn)if(scnIds.size&&!scnIds.has(k))delete p.prog[l].scn[k];
     for(const k in p.prog[l].read)if(readIds.size&&!readIds.has(k))delete p.prog[l].read[k];
     for(const k in p.prog[l].words)if(wordKeys.size&&!wordKeys.has(k))delete p.prog[l].words[k]}}
  return p}
let P=load();
function load(){try{const r=localStorage.getItem(KEY);if(r!==null){const p=migrate(JSON.parse(r));try{if(JSON.stringify(p)!==r)localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}return p}}catch(e){const p=migrate(null);try{localStorage.setItem(KEY,JSON.stringify(p))}catch(_){}return p}return migrate(null)}
function PR(){if(!P.prog[LANG])P.prog[LANG]={scn:{},words:{}};return P.prog[LANG]}
function mergeProgress(imp,cur){imp.xp=Math.max(cur.xp,imp.xp);imp.streak=Math.max(cur.streak,imp.streak);
  for(const k in cur.days)imp.days[k]=Math.max(cur.days[k]||0,imp.days[k]||0);
  for(const l of ["en","es"]){const a=cur.prog[l]||{},b=imp.prog[l]||{scn:{},words:{},read:{},saved:[]};
    for(const id in _obj(a.scn)){const x=a.scn[id],y=b.scn[id];
      b.scn[id]={done:!!(x&&x.done||y&&y.done),best:Math.max((x&&x.best)||0,(y&&y.best)||0)}}
    for(const k in _obj(a.words))b.words[k]=Math.max(a.words[k]||0,b.words[k]||0);
    for(const id in _obj(a.read))if(a.read[id]&&a.read[id].done)b.read[id]={done:true};
    const tem=new Map((b.saved||[]).map(x=>[_savedKey(x.t),x]));
    (a.saved||[]).forEach(x=>{if(!x||!x.t)return;const y=tem.get(_savedKey(x.t));
      if(!y)b.saved.push(x);else{if(!y.tr&&x.tr)y.tr=x.tr;if(!y.src&&x.src)y.src=x.src}});
    imp.prog[l]=b}
  imp.lastDay=cur.lastDay>imp.lastDay?cur.lastDay:imp.lastDay;return imp}
window.addEventListener("storage",e=>{if(e.key!==KEY||!e.newValue)return;
  try{const ext=migrate(JSON.parse(e.newValue));const lang=P.lang,st=P.settings;
    const antes=JSON.stringify({...ext,lang:0,settings:0});
    P=mergeProgress(ext,P);P.lang=lang;P.settings=st;
    if(JSON.stringify({...P,lang:0,settings:0})!==antes)
      try{localStorage.setItem(KEY,JSON.stringify(P))}catch(_){}
    if(typeof refreshStats==="function")refreshStats();
    if(view==="home")renderHome(true);renderCoverLangs()}catch(_){}});
let dbRef=null,saveTimer=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}
  if(dbRef){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{dbRef.set(JSON.parse(JSON.stringify(P))).catch(()=>{})},1500)}}
(async()=>{try{
  if(!window.claude||!window.claude.use)return;
  const [user,db]=await Promise.all([claude.use("user"),claude.use("db")]);
  if(!user||!db)return;
  const id=await user.id(); if(!id)return;
  const ref=db.collection("data/users/"+id).doc("progress");
  const snap=await ref.get();
  if(snap.exists){const r=snap.data()||{};const lang=P.lang,st=P.settings;
    P=mergeProgress(migrate(r),P);P.lang=lang;P.settings=st;
    try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}
    refreshStats();if(view==="home")renderHome(true);renderCoverLangs()}
  dbRef=ref; save();
}catch(e){}})();

function dayKey(d=new Date()){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function yesterday(){const d=new Date();d.setDate(d.getDate()-1);return dayKey(d)}
function addXP(n){const t=dayKey();P.days[t]=(P.days[t]||0)+n;P.xp+=n;
  if(P.lastDay!==t){P.streak=(P.lastDay===yesterday())?P.streak+1:1;P.lastDay=t}
  save();refreshStats();}
function curStreak(){return (P.lastDay===dayKey()||P.lastDay===yesterday())?P.streak:0}
function refreshStats(){document.getElementById("stXp").textContent=P.xp;document.getElementById("stStreak").textContent=curStreak()}
const GOAL=60;
function acc(){return P.settings["accent_"+LANG]||L.accents[0][0]}
function setLang(c){LANG=LANGS[c]?c:"en";L=LANGS[LANG];SCENARIOS=L.S;UNITS=L.U;PATH=L.PATH;UNIT_PATH=L.UPATH;P.lang=LANG;PR();
  document.getElementById("brandName").textContent=L.brand;
  document.getElementById("langBtn").innerHTML=flagGear(LANG,30,"hdr");
  document.getElementById("langBtn").setAttribute("aria-label","Idioma: "+L.name+". Trocar idioma");}

/* =========================================================
   TEXTO: normalização e comparação (regras próprias de cada idioma)
   ========================================================= */
const disp=s=>String(s).replace(/'/g,"’");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const CONTR={"it's":"it is","i'm":"i am","don't":"do not","doesn't":"does not","didn't":"did not","isn't":"is not","aren't":"are not","wasn't":"was not","can't":"cannot","won't":"will not","let's":"let us","i'll":"i will","we'll":"we will","you'll":"you will","it'll":"it will","that's":"that is","there's":"there is","what's":"what is","you're":"you are","we're":"we are","they're":"they are","i've":"i have","we've":"we have","i'd":"i would","we'd":"we would","shouldn't":"should not","haven't":"have not","couldn't":"could not","he's":"he is","she's":"she is","they'll":"they will","hasn't":"has not","wouldn't":"would not","weren't":"were not","you've":"you have","they've":"they have","you'd":"you would","they'd":"they would","he'll":"he will","she'll":"she will","how's":"how is","here's":"here is","where's":"where is","who's":"who is"};
const ONES={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19};
const TENS={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
function wordsToNum(tokens){const out=[];let total=0,cur=0,active=false;
  const flush=()=>{if(active){out.push(String(total+cur));total=0;cur=0;active=false}};
  for(const t of tokens){
    if(t in ONES){cur+=ONES[t];active=true}
    else if(t in TENS){cur+=TENS[t];active=true}
    else if(t==="hundred"&&active){cur=(cur||1)*100}
    else if(t==="thousand"&&active){total+=(cur||1)*1000;cur=0}
    else if(t==="and"&&active){continue}
    else{flush();out.push(t)}}
  flush();return out}
function normEn(s){
  let x=String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/(\d),(\d{3})/g,"$1$2").replace(/-/g," ").replace(/[^a-z0-9' ]+/g," ");
  let t=x.split(/\s+/).filter(Boolean).map(w=>w.replace(/^'+|'+$/g,""));
  t=t.flatMap(w=>CONTR[w]?CONTR[w].split(" "):[w.replace(/'s$/,"")]).filter(w=>!["um","uh","uhm","er","ah"].includes(w));
  return wordsToNum(t)}
/* Espanhol: sem acentos (o reconhecimento às vezes erra o acento), números por extenso viram dígitos */
const ES_ONES={cero:0,un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiun:21,veintiuno:21,veintiuna:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29};
const ES_TENS={treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90};
const ES_HUND={cien:100,ciento:100,doscientos:200,doscientas:200,trescientos:300,trescientas:300,cuatrocientos:400,cuatrocientas:400,quinientos:500,quinientas:500,seiscientos:600,seiscientas:600,setecientos:700,setecientas:700,ochocientos:800,ochocientas:800,novecientos:900,novecientas:900};
function wordsToNumEs(tokens){const out=[];let total=0,cur=0,active=false;
  const flush=()=>{if(active){out.push(String(total+cur));total=0;cur=0;active=false}};
  for(let i=0;i<tokens.length;i++){const t=tokens[i];
    if(t in ES_HUND&&tokens[i-1]!=="por"){if(cur%1000)flush();cur+=ES_HUND[t];active=true}
    else if(t in ES_TENS){if(cur%100)flush();cur+=ES_TENS[t];active=true}
    else if(t in ES_ONES){if(cur%100&&!(cur%10===0&&cur%100>=30&&ES_ONES[t]<10))flush();cur+=ES_ONES[t];active=true}
    else if(t==="mil"){total+=(cur||1)*1000;cur=0;active=true}
    else if(t==="y"&&active&&cur%100>=30&&cur%10===0&&ES_ONES[tokens[i+1]]>0&&ES_ONES[tokens[i+1]]<10){continue}
    else{flush();out.push(t)}}
  flush();return out}
function normEs(s){
  let x=String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/(\d)[.,](\d{3})\b/g,"$1$2").replace(/-/g," ").replace(/[^a-z0-9 ]+/g," ");
  const t=x.split(/\s+/).filter(Boolean).filter(w=>!["eh","em","mm","mmm","ah"].includes(w));
  return wordsToNumEs(t)}
function norm(s){return LANG==="es"?normEs(s):normEn(s)}
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const cur=[i];for(let j=1;j<=n;j++){cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1))}prev=cur}return prev[n]}
function similarity(said,target){const a=norm(said),b=norm(target);if(!a.length)return 0;
  let s=1-lev(a,b)/Math.max(a.length,b.length);
  if(b.length<=3){const ca=a.join(" "),cb=b.join(" ");s=Math.max(s,1-lev([...ca],[...cb])/Math.max(ca.length,cb.length))}
  return Math.max(0,s)}
function phraseIn(u,p){if(!p.length)return false;
  const eq=(a,b)=>a===b||(b.length>=3&&a.startsWith(b)&&a.length-b.length<=4);
  for(let i=0;i+p.length<=u.length;i++){let ok=true;for(let j=0;j<p.length;j++){if(!eq(u[i+j],p[j])){ok=false;break}}if(ok)return true}return false}
function keyCoverage(said,keys){const u=norm(said);let hit=0;
  for(const k of keys){if(k.split("|").some(alt=>phraseIn(u,norm(alt))))hit++}
  return keys.length?hit/keys.length:0}
function matchReply(cands,replies){let best=null;
  for(const said of cands){for(const r of replies){const cov=keyCoverage(said,r.keys),sim=similarity(said,r.en),score=.6*cov+.4*sim;
    if(!best||score>best.score)best={r,said,cov,sim,score}}}
  if(best)best.ok=best.cov>=.6||best.score>=.5;return best}
function deviation(sim){return Math.round((1-sim)*50)}
function zoneOf(dev){return dev<20?["n","Normal"]:dev<=25?["a","Alerta"]:["x","Alarme"]}
function gaugeHTML(sim,label){const dev=deviation(sim),[z,zl]=zoneOf(dev),pos=Math.min(100,dev*2);
  return `<div class="gauge" aria-label="Desvio de pronúncia ${dev} milímetros por segundo, zona ${zl}">
   <div class="gt"><span>${label||"Desvio da pronúncia"}</span><span><b>${dev}</b> mm/s &nbsp;<span class="zone ${z}">${zl}</span></span></div>
   <div class="gbar"><span class="ln a"></span><span class="ln x"></span><span class="nd" style="left:${pos}%"></span></div>
   <div class="gscale"><span>0</span><span>alerta 20</span><span>alarme 25</span><span>50</span></div></div>`}
function wordsHTML(said,target){const u=new Set(norm(said));
  return `<div class="words" lang="${LANG}">`+disp(target).split(/\s+/).map(w=>{const toks=norm(w);const ok=!toks.length||toks.every(t=>u.has(t));return `<span class="w ${ok?"":"miss"}">${esc(w)}</span>`}).join(" ")+`</div>`}

/* =========================================================
   VOZ: síntese (TTS) e reconhecimento (STT)
   ========================================================= */
let voices=[];
function loadVoices(){try{voices=speechSynthesis.getVoices()}catch(e){}}
if("speechSynthesis" in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}
function pickVoice(){const lang=acc().toLowerCase();const pref=voices.filter(v=>v.lang.replace("_","-").toLowerCase().startsWith(lang));
  return pref.find(v=>L.voiceRe.test(v.name))||pref[0]||voices.find(v=>v.lang.toLowerCase().startsWith(LANG))}
let _natAudio=null,_natTimer=null,_natFile=null,_natSeq=0;
let _audioGen=0,_scnGen=0; /* geração do áudio/conversa: navegar invalida continuações */
let _natCtx=null,_natSrc=null;const _natBufs=new Map();
/* Velocidade: normal sempre 1.0; só o botão "Devagar" usa 0.75. */
function _rate(slow){return slow?0.75:Math.max(1,(typeof P!=="undefined"&&P.settings.rate)||1)}
function _dbg(m){try{if(window.IndusFone&&IndusFone.dbg)IndusFone.dbg(m)}catch(e){}}
let _natResolve=null;
function _stopNat(){clearTimeout(_natTimer);if(_natSrc){try{_natSrc.onended=null;_natSrc.stop()}catch(e){}_natSrc=null}
  if(_natAudio)try{_natAudio.pause()}catch(e){}
  if(_natResolve){const r=_natResolve;_natResolve=null;r('cancel')}}
function _timeout(p,ms){return Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),ms))])}
function _natContext(){if(_natCtx&&_natCtx.state!=="closed")return _natCtx;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  try{_natCtx=new AC()}catch(e){return null}return _natCtx}
/* Destrava o AudioContext no primeiro toque: depois disso ele toca fora de
   gesto (turnos seguintes da conversa) sem a rejeicao do play() do <audio>. */
document.addEventListener("pointerdown",()=>{const c=_natContext();if(c&&c.state==="suspended")c.resume().catch(()=>{})},{passive:true});
function _natBuffer(ctx,file){
  if(_natBufs.has(file))return _natBufs.get(file);
  const p=_timeout(fetch(file).then(r=>{if(!r.ok)throw new Error("http "+r.status);return r.arrayBuffer()})
    .then(b=>ctx.decodeAudioData(b)),8000);
  _natBufs.set(file,p);
  if(_natBufs.size>2)_natBufs.delete(_natBufs.keys().next().value);
  p.catch(()=>_natBufs.delete(file));
  return p;
}
/* Caminho principal (rodada 3): WebAudio. O elemento <audio> apos captura do
   microfone no iOS ou era rejeitado ou roteava para o alto-falante; o
   AudioContext desbloqueado toca o trecho por offset, na rota da sessao
   'playback' (fone). Fallback: elemento <audio> de antes. */
async function _speakWebAudio(file,seg,slow,seq){
  let ctx=_natContext();if(!ctx)return false;
  try{
    if(window.IndusFone&&IndusFone.prepareOut)await IndusFone.prepareOut();
    if(seq!==_natSeq)return 'cancel';
    /* Slow motion no iPhone: se o AudioContext nasceu/travou na taxa do
       microfone do fone (16/24 kHz), a voz sai em câmera lenta. Recria o
       contexto já na sessão 'playback' e limpa os buffers decodificados
       na taxa antiga. Se o novo seguir lento ou suspenso (fora de gesto),
       cai para o elemento <audio>, que toca na velocidade normal. */
    if(ctx.sampleRate&&ctx.sampleRate<32000){
      _dbg("ctx sampleRate baixo "+ctx.sampleRate+", recriando");
      try{await _timeout(ctx.close(),800)}catch(e){}
      if(seq!==_natSeq)return 'cancel';
      _natCtx=null;_natBufs.clear();ctx=_natContext();if(!ctx)return false;
      if(ctx.sampleRate&&ctx.sampleRate<32000){_dbg("ctx novo segue "+ctx.sampleRate+", elemento");return false}
    }
    if(window.IndusFone&&IndusFone.applyOut){try{await _timeout(IndusFone.applyOut(),1500)}catch(e){}if(seq!==_natSeq)return 'cancel'}
    const buf=await _natBuffer(ctx,file);
    if(seq!==_natSeq)return 'cancel';
    if(ctx.state!=="running"){try{await _timeout(ctx.resume(),800)}catch(e){}
      if(seq!==_natSeq)return 'cancel';
      if(ctx.state!=="running"){_dbg("ctx "+ctx.state+", elemento");return false}}
    const src=ctx.createBufferSource();src.buffer=buf;src.playbackRate.value=_rate(slow);
    src.connect(ctx.destination);_natSrc=src;
    _dbg("fala WebAudio "+file.split("/").pop()+" "+seg[1].toFixed(1)+"s ctx="+ctx.state+" sr="+ctx.sampleRate+" rate="+src.playbackRate.value);
    return await new Promise(res=>{
      _natResolve=res;
      let fim=false;const fin=v=>{if(fim)return;fim=true;if(_natSrc===src)_natSrc=null;if(_natResolve===res)_natResolve=null;res(v)};
      src.onended=()=>fin(seq===_natSeq?true:'cancel');
      setTimeout(()=>{try{src.stop()}catch(e){}fin(seq===_natSeq?true:'cancel')},(seg[2]-seg[1])*1000/_rate(slow)+2500);
      try{src.start(0,seg[1],Math.max(0.05,seg[2]-seg[1]))}catch(e){fin(false)}
    });
  }catch(e){_dbg("WebAudio falhou ("+(e&&e.message||e)+"), tentando elemento");return false}
}
function speakNatural(text,slow){
  const V=LANG==="es"?(typeof VOZES_ES!=="undefined"?VOZES_ES:null):(typeof VOZES_EN!=="undefined"?VOZES_EN:null);
  if(!V)return null;
  const seg=V.map[String(text).replace(/’/g,"'")]||V.map[text];
  if(!seg)return null;
  const seq=++_natSeq,file=V.files[seg[0]];
  _stopNat();
  return _speakWebAudio(file,seg,slow,seq).then(ok=>{
    if(ok!==false)return ok;
    if(seq!==_natSeq)return 'cancel';
    return _speakElement(file,seg,slow,seq);
  });
}
async function _speakElement(file,seg,slow,seq){
  if(window.IndusFone&&IndusFone.prepareOut)await IndusFone.prepareOut();
  if(seq!==_natSeq)return 'cancel';
  return new Promise(res=>{
    _natResolve=res;
    try{
      if(!_natAudio){_natAudio=new Audio();_natAudio.preload="auto"}
      clearTimeout(_natTimer);_natAudio.pause();
      _natAudio.defaultPlaybackRate=_rate(slow);_natAudio.playbackRate=_rate(slow);
      const go=()=>{_natAudio.onloadedmetadata=null;let tries=0;
        const attempt=()=>{if(seq!==_natSeq){res('cancel');return}
          _natAudio.defaultPlaybackRate=_rate(slow);_natAudio.playbackRate=_rate(slow);
          try{_natAudio.currentTime=seg[1]}catch(e){}
          let p;try{p=_natAudio.play()}catch(e){p=Promise.reject(e)}
          const started=()=>{if(seq!==_natSeq)return;_dbg("fala elemento "+file.split("/").pop());
            const t0=Date.now(),confere=()=>{if(seq!==_natSeq){res('cancel');return}
              if(_natAudio.ended||_natAudio.currentTime>=seg[2]-0.05||Date.now()-t0>15000){_natAudio.pause();res();return}
              _natTimer=setTimeout(confere,120)};
            _natTimer=setTimeout(confere,Math.max(300,(seg[2]-seg[1])*1000/_natAudio.playbackRate))};
          if(p&&p.then){let assentou=false,morto=false;
            setTimeout(()=>{if(!assentou&&seq===_natSeq){morto=true;try{_natAudio.pause()}catch(e){}res(false)}},6000);
            p.then(()=>{assentou=true;if(morto){try{_natAudio.pause()}catch(e){}return}started()},()=>{assentou=true;if(morto)return;if(seq!==_natSeq){res('cancel');return}
            if(tries++<2)setTimeout(attempt,350);else res(false)})}
          else started()};
        attempt()};
      const failLoad=()=>{if(seq===_natSeq){_natFile=null;_natAudio.onloadedmetadata=null;_dbg('elemento falhou '+file.split('/').pop());res(false)}};
      _natAudio.onerror=failLoad;
      setTimeout(()=>{if(seq===_natSeq&&_natAudio.onloadedmetadata)failLoad()},5000);
      if(_natFile!==file){_natFile=file;_natAudio.src=file;_natAudio.onloadedmetadata=go;_natAudio.load()}
      else if(_natAudio.readyState>=1)go();
      else{_natAudio.onloadedmetadata=go;_natAudio.load()}
    }catch(e){res(false)}
  });
}
function _micUIOff(){document.querySelectorAll(".mic.on").forEach(m=>{m.classList.remove("on");m.setAttribute("aria-label","Falar")});
  document.querySelectorAll(".heard").forEach(h=>{if(h.textContent==="Ouvindo…")h.textContent=""})}
function speak(text,slow){_audioGen++;
  if(activeRec){const r0=activeRec;activeRec=null;_micUIOff();try{r0.abort()}catch(e){}}
  try{speechSynthesis.cancel()}catch(e){}
  const nat=speakNatural(text,slow);
  if(nat)return nat.then(ok=>ok===false?speakTTS(text,slow):ok);
  _natSeq++;_stopNat();return speakTTS(text,slow)}
async function speakTTS(text,slow){
  const gen=_audioGen;
  if(window.IndusFone&&IndusFone.prepareOut)await IndusFone.prepareOut();
  if(gen!==_audioGen)return 'cancel';
  return new Promise(res=>{if(!("speechSynthesis" in window)){toast("Não consegui tocar o áudio.");return res()}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/’/g,"'"));u.lang=acc();const v=pickVoice();if(v)u.voice=v;
   u.rate=slow?0.75:Math.max(1,P.settings.rate||1);let fim=false;const fin=()=>{if(!fim){fim=true;res()}};u.onend=fin;setTimeout(fin,2000+String(text).length*140);
   u.onerror=e=>{_dbg("TTS falhou "+(e&&e.error));if(!e||(e.error!=="canceled"&&e.error!=="interrupted"))toast("Não consegui tocar o áudio.");fin()};
   speechSynthesis.speak(u)}catch(e){toast("Não consegui tocar o áudio.");res()}})}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let activeRec=null;
function errMsg(code){return ({"not-allowed":"O navegador bloqueou o microfone. Toque no cadeado ao lado do endereço, em Microfone escolha Permitir, recarregue a página e volte para “Microfone do app” nos ajustes. Enquanto isso, passei para o modo ditado.","service-not-allowed":`O navegador não liberou o reconhecimento de voz. Passei para o modo ditado: toque na caixa abaixo, depois no microfone do teclado, e fale ${L.inLang}.`,"no-speech":"Não ouvi nada. Toque no microfone e fale de novo.","audio-capture":"Nenhum microfone encontrado. Conecte um microfone ou digite a resposta.","network":"O reconhecimento de voz precisa de internet. Verifique a conexão ou digite a resposta."})[code]}

/* Componente: zona de fala (microfone + digitar) */
function speakZone(container,onAnswer,opts={}){
  const tm=!SR||!!P.settings.typeMode;
  container.innerHTML=`<div class="miczone">
    ${tm?"":`<button class="mic" aria-label="Falar" title="Toque e fale ${L.inLang}">${micSVG()}</button>`}
    <div class="heard" aria-live="polite"></div>
    <div class="typebox ${tm?"on":""}"><input type="text" lang="${LANG}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Fale pelo ditado do teclado" aria-label="Resposta por ditado ou digitada"><button class="btn">Enviar</button></div>
    ${SR?`<button class="linkbtn tg">${tm?"Tentar o microfone do app":"Usar o ditado do teclado"}</button>`:""}
    <div class="err"></div></div>`;
  const mic=container.querySelector(".mic"),heard=container.querySelector(".heard"),tb=container.querySelector(".typebox"),inp=tb.querySelector("input"),err=container.querySelector(".err");
  const tg=container.querySelector(".tg"); if(tg)tg.onclick=()=>{if(activeRec){try{activeRec.abort()}catch(e){}activeRec=null}P.settings.typeMode=!tm;save();speakZone(container,onAnswer,opts);if(!tm){const i=container.querySelector(".typebox input");if(i)i.focus()}};
  const submitTyped=()=>{const v=inp.value.trim();if(!v)return;inp.value="";onAnswer([v],v)};
  tb.querySelector("button").onclick=submitTyped; inp.onkeydown=e=>{if(e.key==="Enter")submitTyped()};
  if(mic)mic.onclick=()=>{
    if(activeRec){try{activeRec.stop()}catch(e){}return} /* Parar = terminei: onend entrega o que ouviu */
    err.innerHTML="";try{speechSynthesis.cancel()}catch(e){}
    _audioGen++;try{_natSeq++;_stopNat()}catch(e){}
    const r=new SR();r.lang=acc();r.interimResults=true;r.maxAlternatives=3;r.continuous=false;
    let finals=[],alts=[],failed=false;
    r.onresult=e=>{if(activeRec!==r)return;let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const res=e.results[i];
      if(res.isFinal){finals.push(res[0].transcript);alts=[...res].map(a=>a.transcript)}else interim+=res[0].transcript}
      heard.textContent=disp((finals.join(" ")+" "+interim).trim())||"Ouvindo…"};
    r.onerror=e=>{if(activeRec!==r)return;failed=true;if(heard.textContent==="Ouvindo…")heard.textContent="";if(e.error==="aborted"){}else err.innerHTML=`<div class="warnbox">${errMsg(e.error)||"Não foi possível ouvir agora ("+esc(e.error)+"). Tente de novo ou digite."}</div>`;
      if(e.error==="not-allowed"||e.error==="service-not-allowed"){activeRec=null;P.settings.typeMode=true;save();const msg=err.innerHTML;speakZone(container,onAnswer,opts);container.querySelector(".err").innerHTML=msg}};
    r.onend=()=>{const vigente=activeRec===r;if(!vigente)return; /* velho nao mexe na UI nem entrega */
      activeRec=null;mic.classList.remove("on");mic.setAttribute("aria-label","Falar");
      const text=finals.join(" ").trim();
      if(text){const cands=[text];if(finals.length===1)alts.slice(1).forEach(a=>cands.push(a));onAnswer(cands,text)}
      else if(!failed){heard.textContent="Não ouvi nada. Toque e fale de novo."}else if(heard.textContent==="Ouvindo…")heard.textContent=""};
    try{activeRec=r;r.start();mic.classList.add("on");mic.setAttribute("aria-label","Parar");heard.textContent="Ouvindo…"}catch(e){if(activeRec===r)activeRec=null;if(window.IndusFone&&IndusFone.resetOut)IndusFone.resetOut();err.innerHTML=`<div class="warnbox">Não foi possível iniciar o microfone. Digite a resposta.</div>`;tb.classList.add("on")}
  };
  return {setHeard:t=>{const h=container.querySelector(".heard");if(h)h.textContent=t},disable:v=>{const m=container.querySelector(".mic");if(m)m.disabled=v||!SR;const b=container.querySelector(".typebox button");if(b)b.disabled=!!v;inp.disabled=!!v;if(tg)tg.disabled=!!v}};
}
function stopAll(){_audioGen++;_scnGen++;try{speechSynthesis.cancel()}catch(e){}try{_natSeq++;_stopNat()}catch(e){}if(activeRec){try{activeRec.abort()}catch(e){}activeRec=null}_micUIOff()}
function micSVG(){return `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/></svg>`}
function spkSVG(){return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>`}

/* =========================================================
   ARTE: engrenagens com as bandeiras
   ========================================================= */
function gearD(n,ro,ri){const p=Math.PI*2/n,f=v=>v.toFixed(2);let d="";
  for(let i=0;i<n;i++){const a=i*p;
    [[ri,a-p*.27],[ro,a-p*.15],[ro,a+p*.15],[ri,a+p*.27]].forEach(([r,t],k)=>{d+=(i===0&&k===0?"M":"L")+f(r*Math.cos(t))+" "+f(r*Math.sin(t))+" "});
    const t2=(i+1)*p-p*.27;d+=`A${ri} ${ri} 0 0 1 ${f(ri*Math.cos(t2))} ${f(ri*Math.sin(t2))} `}
  return d+"Z"}
function flagFill(lang,r){const w=r*2,x=-r,y=-r;
  if(lang==="es")return `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="#AA151B"/><rect x="${x}" y="${y+w*.25}" width="${w}" height="${w*.5}" fill="#F1BF00"/>`;
  const sh=w/13;let s="";for(let i=0;i<13;i++)s+=`<rect x="${x}" y="${(y+i*sh).toFixed(2)}" width="${w}" height="${(sh+.4).toFixed(2)}" fill="${i%2?"#FFFFFF":"#B22234"}"/>`;
  const cw=w*.48,ch=sh*7;s+=`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#3C3B6E"/>`;
  const cols=6,rows=5;for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const cx=x+cw*(j+.5+(i%2?.25:0))/cols,cy=y+ch*(i+.5)/rows;if(cx<x+cw-1)s+=`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(w*.012).toFixed(2)}" fill="#fff"/>`}
  return s}
function hubSVG(r,ink){let b="";for(let i=0;i<6;i++){const t=i*Math.PI/3;b+=`<circle cx="${(r*.66*Math.cos(t)).toFixed(2)}" cy="${(r*.66*Math.sin(t)).toFixed(2)}" r="${(r*.11).toFixed(2)}" fill="#E9EAEB"/>`}
  return `<circle r="${r}" fill="#2A2D31" stroke="${ink}" stroke-width="${(r*.1).toFixed(2)}"/>${b}<circle r="${(r*.36).toFixed(2)}" fill="#E9EAEB"/><rect x="${(-r*.09).toFixed(2)}" y="${(-r*.36).toFixed(2)}" width="${(r*.18).toFixed(2)}" height="${(r*.16).toFixed(2)}" fill="#2A2D31"/>`}
function gearG(lang,n,ro,ri,hub,uid,ink){const d=gearD(n,ro,ri);
  return `<clipPath id="${uid}"><path d="${d}"/></clipPath><g clip-path="url(#${uid})">${flagFill(lang,ro)}</g><path d="${d}" fill="none" stroke="${ink}" stroke-width="${(ro*.045).toFixed(2)}" stroke-linejoin="round"/>${hubSVG(hub,ink)}`}
function flagGear(lang,px,uid){return `<svg width="${px}" height="${px}" viewBox="-52 -52 104 104" aria-hidden="true">${gearG(lang,10,48,39,13,"fg-"+uid+"-"+lang,"currentColor")}</svg>`}
function coverArt(){const n=14,ro=86,ri=72,R=(ro+ri)/2-1,c1=300-R,c2=300+R,off=180/n;
  return `<svg viewBox="0 0 600 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
   <g class="grid"><line x1="0" y1="40" x2="600" y2="40"/><line x1="0" y1="125" x2="600" y2="125"/><line x1="0" y1="210" x2="600" y2="210"/><line x1="100" y1="0" x2="100" y2="250"/><line x1="500" y1="0" x2="500" y2="250"/></g>
   <g transform="translate(0,48)" class="scope"><line class="lim" x1="0" y1="60" x2="600" y2="60"/>
    <path class="trace" pathLength="1" d="M0 118.6 L6 123.2 L12 126.8 L18 114.6 L24 112.0 L30 113.7 L36 121.0 L42 129.7 L48 119.8 L54 112.6 L60 107.1 L66 115.6 L72 127.7 L78 130.5 L84 115.7 L90 109.6 L96 115.6 L102 126.5 L108 127.5 L114 122.1 L120 120.4 L126 111.5 L132 121.9 L138 121.3 L144 120.1 L150 116.9 L156 116.2 L162 120.0 L168 108.5 L174 137.2 L180 85.5 L186 154.5 L192 85.5 L198 137.2 L204 108.5 L210 120.0 L216 121.8 L222 115.2 L228 114.0 L234 121.7 L240 126.2 L246 123.2 L252 119.1 L258 113.0 L264 114.0 L270 126.5 L276 129.6 L282 125.0 L288 113.8 L294 109.5 L300 124.4 L306 125.9 L312 126.2 L318 119.3 L324 108.8 L330 115.6 L336 120.2 L342 128.0 L348 124.0 L354 116.6 L360 118.5 L366 120.0 L372 100.5 L378 149.2 L384 61.5 L390 178.5 L396 61.5 L402 149.2 L408 100.5 L414 120.0 L420 115.0 L426 119.2 L432 120.7 L438 126.7 L444 125.9 L450 117.9 L456 114.4 L462 117.3 L468 118.3 L474 126.6 L480 121.2 L486 112.4 L492 107.9 L498 119.6 L504 124.1 L510 126.9 L516 119.4 L522 114.1 L528 108.8 L534 121.8 L540 129.8 L546 128.7 L552 118.5 L558 114.6 L564 115.2 L570 124.1 L576 125.1 L582 123.9 L588 119.3 L594 113.2 L600 117.9"/></g>
   <g transform="translate(${c1.toFixed(1)},125)"><g class="spin">${gearG("en",n,ro,ri,24,"cv-en","currentColor")}</g></g>
   <g transform="translate(${c2.toFixed(1)},125) rotate(${off.toFixed(3)})"><g class="spin rev">${gearG("es",n,ro,ri,24,"cv-es","currentColor")}</g></g>
   <g transform="translate(560,38)" opacity=".55"><g class="spin slow"><path d="${gearD(8,26,20)}" fill="none" stroke="currentColor" stroke-width="2.4"/><circle r="7" fill="none" stroke="currentColor" stroke-width="2.4"/></g></g>
   <g transform="translate(42,214)" opacity=".55"><g class="spin slow rev"><path d="${gearD(8,22,17)}" fill="none" stroke="currentColor" stroke-width="2.4"/><circle r="6" fill="none" stroke="currentColor" stroke-width="2.4"/></g></g>
  </svg>`}

/* =========================================================
   UI
   ========================================================= */
const app=document.getElementById("app");
let view="home";
function toast(t){const el=document.getElementById("toast");el.textContent=t;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("on"),1800)}
document.getElementById("homeBtn").onclick=()=>{stopAll();renderHome()};
document.getElementById("langBtn").onclick=()=>openCover();
function top0(){window.scrollTo({top:0})}
function scrollEnd(){requestAnimationFrame(()=>window.scrollTo({top:document.body.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}))}

let filt="all";
function isDone(s){const p=PR().scn[s.id];return !!(p&&p.done)}
function unitMastered(u){const w=PR().words;return u.terms.filter((t,i)=>(w[u.id+":"+i]||0)>=3).length}
function nextScn(){return PATH.find(s=>!isDone(s))||null}
function nextUnit(){return UNIT_PATH.find(u=>unitMastered(u)<u.terms.length)||null}
function scnRow(s,mark){const d=isDone(s);return `
    <button class="row ${d?"done":""}" data-s="${s.id}"><span class="av">${s.partner[0]}</span>
     <span class="tx"><span class="tt">${esc(s.title)}</span><span class="dd" style="display:block">${CAT_LABEL[s.cat]} · ${esc(s.partner)}, ${esc(s.role)}</span></span>
     <span class="tag ${d?"ok":mark?"nx":""}">${d?"Feita":mark||("Nível "+s.lv)}</span></button>`}
function unitRow(u,pre){const m=unitMastered(u),pc=Math.round(m/u.terms.length*100);return `
    <button class="row" data-u="${u.id}"><span class="av">${u.lv}</span>
     <span class="tx"><span class="tt">${esc(u.title)}</span><span class="dd" style="display:block">${pre?pre+" · ":""}${esc(u.d)}</span></span>
     <span class="mini" title="${m} de ${u.terms.length} dominados"><i style="width:${pc}%"></i></span></button>`}
function renderHome(keep){view="home";if(keep!==true)top0();
  const today=P.days[dayKey()]||0,pct=Math.min(100,Math.round(today/GOAL*100));
  const doneCount=PATH.filter(isDone).length,ns=nextScn(),nu=nextUnit();
  const FIL={all:()=>true,life:s=>s.cat==="life",work:s=>s.cat!=="life",vib:s=>s.vib};
  const list=PATH.filter(FIL[filt]);
  let lvHTML="";
  for(let lv=1;lv<=5;lv++){const ss=list.filter(s=>s.lv===lv);if(!ss.length)continue;
    lvHTML+=`<h3 class="lvh"><span>Nível ${lv} · ${LEVELS[lv][0]}</span><span class="lvc">${ss.filter(isDone).length} de ${ss.length}</span></h3>
     <div class="list">${ss.map(s=>scnRow(s,s===ns?"Próxima":"")).join("")}</div>`}
  const F=[["all","Tudo"],["life","Dia a dia"],["work","Trabalho"],["vib","Vibração"]];
  app.innerHTML=`
  ${homeHead()}
  <div class="goal"><div class="goal-row"><span>Meta do dia</span><span>${today} de ${GOAL} XP</span></div><div class="track"><i style="width:${pct}%"></i></div></div>
  ${ns||nu?`<h2 class="sec">Continue de onde parou</h2><div class="list">${ns?scnRow(ns,"Próxima"):""}${nu?unitRow(nu,"Vocabulário · Nível "+nu.lv):""}</div>`:""}
  <h2 class="sec">Trilha de conversas</h2>
  <p class="sec-d">${doneCount} de ${PATH.length} concluídas.</p>
  <div class="topics" role="group" aria-label="Filtrar conversas">${F.map(([k,l])=>`<button class="topic" data-f="${k}" aria-pressed="${filt===k}">${l}</button>`).join("")}</div>
  ${lvHTML}
  <h2 class="sec">Vocabulário falado</h2>
  <div class="list">${UNIT_PATH.map(u=>unitRow(u,"Nível "+u.lv)).join("")}</div>
  <div class="settings">
    <label>Sotaque da voz <select id="setAcc">${L.accents.map(([v,l])=>`<option value="${v}">${l}</option>`).join("")}</select></label>
    <label>Velocidade da voz <select id="setRate"><option value="1">Normal</option><option value="1.1">Rápida</option></select></label>
    <label>Como responder <select id="setMode"><option value="mic">Microfone do app</option><option value="dict">Ditado do teclado</option></select></label>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" id="bkSave">Salvar progresso</button><button class="btn ghost" id="bkLoad">Carregar progresso</button><input type="file" id="bkFile" accept=".json,application/json" hidden></div>
  </div>`;
  bindHead();
  document.getElementById("bkSave").onclick=()=>{
    const ler=k=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}};
    const gramLimpa=l=>{const ids=new Set(((l==="es"?GRAM_ES_LICOES:GRAM_LICOES)||[]).map(x=>x.id)),o=_obj(ler("industalk_gramatica_"+l+"_v1")),lidas={};
      for(const k in _obj(o.lidas))if(o.lidas[k]===true&&ids.has(k))lidas[k]=true;return {lidas}};
    const foneBruto=_obj(ler("industalk_fone_v1")),foneLimpo={};
    for(const k of ["on","ouvir"])if(typeof foneBruto[k]==="boolean")foneLimpo[k]=foneBruto[k];
    for(const k of ["mic","out"])if(typeof foneBruto[k]==="string")foneLimpo[k]=foneBruto[k];
    const pacote={app:P,gramatica:{en:gramLimpa("en"),es:gramLimpa("es")},fone:foneLimpo};
    const b=new Blob([JSON.stringify(pacote,null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="industalk-progresso-"+dayKey()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  const bf=document.getElementById("bkFile");document.getElementById("bkLoad").onclick=()=>bf.click();
  bf.onchange=()=>{const f=bf.files[0];if(!f)return;bf.value="";f.text().then(t=>{
    const o=JSON.parse(String(t).replace(/^\uFEFF/,""));const bruto=o&&o.app?o.app:o;
    if(!bruto||typeof bruto!=="object"||Array.isArray(bruto)||typeof bruto.xp!=="number")throw 0;
    /* mescla sem apagar: importar nunca zera o que ja foi feito */
    const imp=mergeProgress(migrate(bruto),P),cur=P;
    imp.lang=LANG;
    {const bs=_obj(bruto.settings),st={...cur.settings};
     if(typeof bs.rate==="number")st.rate=imp.settings.rate;
     if(typeof bs.typeMode==="boolean")st.typeMode=imp.settings.typeMode;
     for(const k of ["accent_en","accent_es"])if(k in bs&&k in imp.settings)st[k]=imp.settings[k];
     if(!("accent_en" in bs)&&typeof bs.accent==="string"&&imp.settings.accent_en)st.accent_en=imp.settings.accent_en;
     imp.settings=st}P=imp;save();
    if(o&&o.fone&&typeof o.fone==="object"&&!Array.isArray(o.fone)){
      let foneAtual={};try{foneAtual=_obj(JSON.parse(localStorage.getItem("industalk_fone_v1")||"{}"))}catch(e){}
      {const limpo={};for(const k of ["on","ouvir"])if(typeof foneAtual[k]==="boolean")limpo[k]=foneAtual[k];
       for(const k of ["mic","out"])if(typeof foneAtual[k]==="string")limpo[k]=foneAtual[k];foneAtual=limpo}
      const foneLimpo={};for(const k of ["on","ouvir"])if(typeof o.fone[k]==="boolean")foneLimpo[k]=o.fone[k];
      for(const k of ["mic","out"])if(typeof o.fone[k]==="string")foneLimpo[k]=o.fone[k];
      const foneNovo={...foneAtual,...foneLimpo};
      try{localStorage.setItem("industalk_fone_v1",JSON.stringify(foneNovo))}catch(e){}
      if(window.IndusFone&&IndusFone.config){const antes={...IndusFone.config};Object.assign(IndusFone.config,foneNovo);
        if((antes.on!==foneNovo.on||antes.mic!==foneNovo.mic)&&IndusFone.release)IndusFone.release();
        if(IndusFone.applyOut)IndusFone.applyOut()}}
    if(o&&o.gramatica)for(const l of ["en","es"]){const g=o.gramatica[l];if(!g||typeof g!=="object")continue;
      const chave="industalk_gramatica_"+l+"_v1";let atual={};try{atual=_obj(JSON.parse(localStorage.getItem(chave)||"{}"))}catch(e){}
      const lidas={},ids=new Set(((l==="es"?GRAM_ES_LICOES:GRAM_LICOES)||[]).map(x=>x.id));
      for(const k in _obj(atual.lidas))if(atual.lidas[k]===true&&ids.has(k))lidas[k]=true;
      for(const k in _obj(g.lidas))if(g.lidas[k]===true&&ids.has(k))lidas[k]=true;
      try{localStorage.setItem(chave,JSON.stringify({lidas}))}catch(e){}}
    refreshStats();renderHome();toast("Progresso carregado")}).catch(()=>toast("Arquivo inválido"))};
  app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>renderScenario(b.dataset.s));
  app.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>renderUnit(b.dataset.u));
  app.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filt=b.dataset.f;const y=window.scrollY;renderHome(true);window.scrollTo({top:y})});
  const a=document.getElementById("setAcc"),r=document.getElementById("setRate");
  a.value=acc();r.value=String(P.settings.rate);
  a.onchange=()=>{P.settings["accent_"+LANG]=a.value;save();speak(L.sample)};
  r.onchange=()=>{P.settings.rate=parseFloat(r.value);save();speak(L.sample)};
  const md=document.getElementById("setMode");md.value=P.settings.typeMode?"dict":"mic";md.onchange=()=>{P.settings.typeMode=md.value==="dict";save()};
}

/* ---------- Conversas roteirizadas ---------- */
function themBubble(en,pt){const d=document.createElement("div");d.className="msg them";
  d.innerHTML=`<div lang="${LANG}">${esc(disp(en))}</div><div class="pt">${esc(pt||"")}</div><div class="acts">
   <button class="chip" data-a="play">${spkSVG()} Ouvir</button><button class="chip" data-a="slow">Devagar</button>${pt?`<button class="chip" data-a="pt">Tradução</button>`:""}</div>`;
  d.querySelector('[data-a="play"]').onclick=()=>speak(en);d.querySelector('[data-a="slow"]').onclick=()=>speak(en,true);
  const t=d.querySelector('[data-a="pt"]');if(t)t.onclick=()=>d.classList.toggle("showpt");return d}
function meBubble(text){const d=document.createElement("div");d.className="msg me";d.lang=LANG;d.textContent=disp(text);return d}

function renderScenario(id){view="scn";_pendingAdvance=null;stopAll();top0();const scnGen=_scnGen;
  const s=SCENARIOS.find(x=>x.id===id);let node=s.start,turns=0,sims=[],xp=0;
  app.innerHTML=`<div class="sub"><button class="back">Voltar</button><div><h1>${esc(s.title)}</h1><div class="who">Com ${esc(s.partner)}, ${esc(s.role)} · Nível ${s.lv} · ${s.level}</div></div></div>
   <div class="ctx">${esc(s.ctx)}</div><div class="chat" id="chat"></div><div id="turn"></div>`;
  app.querySelector(".back").onclick=()=>{stopAll();renderHome()};
  const chat=document.getElementById("chat"),turn=document.getElementById("turn");
  function show(nid){const n=s.nodes[nid];if(n.say){chat.appendChild(themBubble(n.say,n.pt));speak(n.say)}const hasW=n.replies.some(r=>r.wrong);
    turn.innerHTML=`<div class="turn"><h3>Sua vez</h3>
      ${n.replies.map((r,i)=>`<div class="opt" data-i="${i}"><span class="e" lang="${LANG}">${esc(disp(r.en))}</span><span class="p">${esc(r.pt)}</span>
       <span class="oa"><button class="chip" data-a="hear">${spkSVG()} Ouvir</button><button class="chip" data-a="pt" aria-pressed="false">Tradução</button></span></div>`).join("")}
      <div id="sz"></div><div id="res"></div></div>`;
    turn.querySelectorAll(".opt").forEach(o=>{const r=n.replies[+o.dataset.i];
      const tb=o.querySelector('[data-a="pt"]');tb.onclick=()=>{const on=o.classList.toggle("showpt");tb.setAttribute("aria-pressed",on)};
      o.querySelector('[data-a="hear"]').onclick=()=>speak(r.en)});
    const res=turn.querySelector("#res");
    const zone=speakZone(turn.querySelector("#sz"),(cands,text)=>{
      const m=matchReply(cands,n.replies);
      if(!m||!m.ok){res.innerHTML=`<div class="warnbox">Entendi: “${esc(disp(text))}”. Isso ainda não responde a ${esc(s.partner)}. ${m?`A mais próxima é: <b>${esc(disp(m.r.en))}</b>`:""} Tente de novo.</div>`;return}
      if(m.r.wrong){res.innerHTML=`<div class="warnbox">Boa pronúncia, mas “${esc(disp(m.r.en))}” é de outro momento da conversa e não responde ao que ${esc(s.partner)} disse agora. Ouça de novo e escolha outra opção.</div>`;return}
      zone.disable(true);turns++;sims.push(m.sim);const gain=m.sim>=.8?15:10;xp+=gain;addXP(gain);
      chat.appendChild(meBubble(m.said));
      const fb=document.createElement("div");fb.className="fb";fb.innerHTML=gaugeHTML(m.sim)+(m.sim<.9?`<div style="margin-top:6px">Modelo: ${wordsHTML(m.said,m.r.en)}</div>`:"");chat.appendChild(fb);
      turn.innerHTML="";toast(`+${gain} XP`);scrollEnd();
      const avancar=()=>{if(m.r.next==="END")finish();else{node=m.r.next;show(node);scrollEnd()}};
      _pendingAdvance={fn:avancar,lang:LANG};const genResp=_scnGen;
      setTimeout(()=>{if(genResp!==_scnGen)return; /* capa/segundo plano: fica pendente p/ retomar */
        if(!_pendingAdvance||_pendingAdvance.fn!==avancar)return; /* ja retomado */
        const c=document.getElementById("cover"),f=document.getElementById("foneOv");
        if((c&&!c.hidden&&!c.classList.contains("out"))||(f&&f.classList.contains("on")))return;
        _pendingAdvance=null;avancar()},1300);
    });
    scrollEnd();}
  function finish(){const avg=sims.length?sims.reduce((a,b)=>a+b,0)/sims.length:0;addXP(30);xp+=30;
    const pr=PR().scn;pr[s.id]={done:true,best:Math.max((pr[s.id]&&pr[s.id].best)||0,Math.round(avg*100))};save();
    const dev=deviation(avg),[z,zl]=zoneOf(dev);
    const pi=PATH.indexOf(s),nx=PATH.slice(pi+1).find(x=>!isDone(x))||PATH.slice(0,pi).find(x=>!isDone(x))||null;
    turn.innerHTML=`<div class="turn sum"><h2>Conversa concluída</h2>
     ${nx&&nx.lv>s.lv?`<span class="lvup">Próximo passo: Nível ${nx.lv} · ${LEVELS[nx.lv][0]}</span>`:""}
     <div class="kpis"><div><b>${turns}</b><span>falas suas</span></div><div><b>${dev}</b><span>desvio médio (mm/s)</span></div><div><b>+${xp}</b><span>XP</span></div></div>
     <p><span class="zone ${z}">${zl}</span></p>
     <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">${nx?`<button class="btn" id="nextS">Próxima: ${esc(nx.title)}</button>`:""}<button class="btn ghost" id="again">Repetir conversa</button><button class="btn ghost" id="home2">Voltar ao início</button></div></div>`;
    if(nx)document.getElementById("nextS").onclick=()=>renderScenario(nx.id);
    document.getElementById("again").onclick=()=>renderScenario(s.id);document.getElementById("home2").onclick=()=>renderHome();scrollEnd()}
  show(node);
}

/* ---------- Vocabulário ---------- */
function renderUnit(id){view="unit";_pendingAdvance=null;stopAll();top0();const u=UNITS.find(x=>x.id===id),w=PR().words;
  app.innerHTML=`<div class="sub"><button class="back">Voltar</button><div><h1>${esc(u.title)}</h1><div class="who">Nível ${u.lv} · ${LEVELS[u.lv][0]} · ${esc(u.d)}</div></div></div>
  <button class="btn wide" id="go" style="margin:10px 0 6px">Começar lição falada</button>
  <div class="terms">${u.terms.map((t,i)=>{const c=Math.min(3,w[u.id+":"+i]||0);return `<div class="term"><button class="iconbtn" data-i="${i}" aria-label="Ouvir ${esc(t[0])}">${spkSVG()}</button>
   <div class="tx"><b lang="${LANG}">${esc(disp(t[0]))}</b><div class="tp">${esc(t[1])} · <i lang="${LANG}">${esc(disp(t[2]))}</i></div></div>
   <div class="dots" title="${c} de 3 acertos">${[0,1,2].map(k=>`<i class="${k<c?"f":""}"></i>`).join("")}</div></div>`}).join("")}</div>`;
  app.querySelector(".back").onclick=()=>renderHome();
  app.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const t=u.terms[+b.dataset.i];const p=speak(t[0]),g=_audioGen;p.then(()=>{if(g===_audioGen)speak(t[2])})});
  document.getElementById("go").onclick=()=>renderLesson(u.id);
}
function renderLesson(uid){view="lesson";_pendingAdvance=null;stopAll();top0();const u=UNITS.find(x=>x.id===uid),W=PR().words;
  /* ordem fixa: termos na sequência da unidade, primeiro os ainda não dominados.
     O exercício sobe de nível com o termo: 0 acertos = repetir a palavra, 1 = repetir a frase, 2+ = falar de memória */
  const cnt=i=>PR().words[u.id+":"+i]||0,all=u.terms.map((t,i)=>i),pend=all.filter(i=>cnt(i)<3);
  const idx=[...pend,...all.filter(i=>cnt(i)>=3)].slice(0,8);
  const items=idx.map(i=>({i,kind:cnt(i)===0?"repeat":cnt(i)===1?"sentence":"recall"}));
  let pos=0,okc=0,xp=0,sims=[];
  function step(){stopAll();if(pos>=items.length)return end();const it=items[pos],t=u.terms[it.i];
    const target=it.kind==="sentence"?t[2]:t[0];
    const head=it.kind==="repeat"?`<div class="kind">Ouça e repita</div><div class="big" lang="${LANG}">${esc(disp(t[0]))}</div><div class="ptl">${esc(t[1])}</div>`
      :it.kind==="sentence"?`<div class="kind">Ouça e repita a frase</div><div class="sent" lang="${LANG}">${esc(disp(t[2]))}</div><div class="ptl">${esc(t[3])}</div>`
      :`<div class="kind">Fale ${L.inLang}</div><div class="big">${esc(t[1])}</div><div class="ptl">Exemplo: ${esc(t[3])}</div>`;
    app.innerHTML=`<div class="lprog"><button class="back">Sair</button><div class="track"><i style="width:${pos/items.length*100}%"></i></div><span class="note">${pos+1}/${items.length}</span></div>
     <div class="card">${head}
      <div class="listen">${it.kind==="recall"?`<button class="chip" id="hint">Dica: ouvir</button>`:`<button class="chip" id="pl">${spkSVG()} Ouvir</button><button class="chip" id="sl">Devagar</button>`}</div>
      <div id="sz"></div><div id="res"></div></div>`;
    app.querySelector(".back").onclick=()=>{stopAll();renderUnit(uid)};
    if(it.kind!=="recall"){document.getElementById("pl").onclick=()=>speak(target);document.getElementById("sl").onclick=()=>speak(target,true);speak(target)}
    else document.getElementById("hint").onclick=()=>speak(t[0]);
    const res=document.getElementById("res");let tries=0;
    const zone=speakZone(document.getElementById("sz"),(cands)=>{tries++;
      let best=0,said=cands[0];for(const c of cands){const s=similarity(c,target);if(s>best){best=s;said=c}}
      const pass=best>=.5;
      res.innerHTML=gaugeHTML(best)+`<div style="margin:8px 0 4px" class="note">Você disse: “${esc(disp(said))}”</div>`+wordsHTML(said,target)+
        `<div style="display:flex;gap:10px;justify-content:center;margin-top:14px">${pass?`<button class="btn" id="nx">Continuar</button>`:`<button class="btn ghost" id="sk">Pular</button>`}</div>
        `;
      if(pass){zone.disable(true);const key=u.id+":"+it.i,W2=PR().words;W2[key]=(W2[key]||0)+1;okc++;sims.push(best);const g=best>=.85?10:6;xp+=g;addXP(g);toast(`+${g} XP`);
        document.getElementById("nx").onclick=()=>{pos++;step()};speak(target)}
      else{document.getElementById("sk").onclick=()=>{sims.push(best);pos++;step()};if(it.kind==="recall")speak(t[0])}
    });}
  function end(){stopAll();top0();addXP(10);xp+=10;const nxU=unitMastered(u)===u.terms.length?UNIT_PATH.slice(UNIT_PATH.indexOf(u)+1).find(x=>unitMastered(x)<x.terms.length):null;
    const avg=sims.length?sims.reduce((a,b)=>a+b,0)/sims.length:0,dev=deviation(avg),[z,zl]=zoneOf(dev);
    app.innerHTML=`<div class="card sum"><h2>Lição concluída</h2><div class="kpis"><div><b>${okc}/${items.length}</b><span>acertos</span></div><div><b>${dev}</b><span>desvio médio (mm/s)</span></div><div><b>+${xp}</b><span>XP</span></div></div>
     <p><span class="zone ${z}">${zl}</span></p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">${nxU?`<button class="btn" id="nxU">Próxima unidade: ${esc(nxU.title)}</button>`:""}<button class="btn ${nxU?"ghost":""}" id="again">Continuar esta unidade</button><button class="btn ghost" id="bk">Ver termos</button></div></div>`;
    if(nxU)document.getElementById("nxU").onclick=()=>renderUnit(nxU.id);
    document.getElementById("again").onclick=()=>renderLesson(uid);document.getElementById("bk").onclick=()=>renderUnit(uid)}
  step();
}

/* ---------- Capa: escolha do idioma ---------- */
function renderCoverLangs(){const box=document.getElementById("coverLangs");if(!box)return;
  box.innerHTML=Object.values(LANGS).map(Lg=>{const pr=P.prog[Lg.code]||{scn:{}},n=Lg.S.filter(s=>pr.scn[s.id]&&pr.scn[s.id].done).length,
      nx=Lg.PATH.find(s=>!(pr.scn[s.id]&&pr.scn[s.id].done));
    const info=n===0?"Começar pelo nível 1":`${n} de ${Lg.S.length} conversas · agora no nível ${nx?nx.lv:5}`;
    return `<button class="lang-go ${Lg.code===P.lang?"cur":""}" data-l="${Lg.code}">${flagGear(Lg.code,54,"cv"+Lg.code)}
      <span class="lg-tx"><b>${Lg.name}</b><small lang="${Lg.code}">${Lg.native}</small><small>${info}</small></span><span class="arrow" aria-hidden="true">→</span></button>`}).join("");
  box.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>closeCover(b.dataset.l));
  const me=document.getElementById("coverMe");if(me){const s=curStreak();me.textContent=P.xp>0?P.xp+" XP"+(s>0?" · "+s+(s===1?" dia seguido":" dias seguidos"):""):""}}
let _coverFrom=null,_pendingAdvance=null,_coverInitial=false;
function _resumePending(){const c=document.getElementById("cover"),f=document.getElementById("foneOv");
  if(_pendingAdvance&&_pendingAdvance.lang===LANG&&view==="scn"&&document.getElementById("turn")&&(!c||c.hidden||c.classList.contains("out"))&&(!f||!f.classList.contains("on"))){
    const fn=_pendingAdvance.fn;_pendingAdvance=null;fn()}}
function openCover(initial){_coverFrom=view;_coverInitial=!!initial;stopAll();const c=document.getElementById("cover");
  c.hidden=false;requestAnimationFrame(()=>c.classList.remove("out"));
  document.body.classList.add("cover-on");document.querySelector(".top").setAttribute("inert","");app.setAttribute("inert","");
  ["foneOv","sheet"].forEach(id=>{const e=document.getElementById(id);if(e)e.setAttribute("inert","")});
  renderCoverLangs();try{c.focus({preventScroll:true})}catch(e){}}
function closeCover(lang){const c=document.getElementById("cover");
  const changed=lang!==LANG;
  if(!changed&&_coverFrom&&!_coverInitial){ /* cancelar: volta para a tela que estava */
    c.classList.add("out");document.body.classList.remove("cover-on");
    document.querySelector(".top").removeAttribute("inert");app.removeAttribute("inert");["foneOv","sheet"].forEach(id=>{const e=document.getElementById(id);if(e)e.removeAttribute("inert")});
    setTimeout(()=>{if(c.classList.contains("out"))c.hidden=true},400);_coverFrom=null;
    _resumePending();return}
  _pendingAdvance=null;setLang(lang);save();if(changed)filt="all";renderHome();
  c.classList.add("out");document.body.classList.remove("cover-on");document.querySelector(".top").removeAttribute("inert");app.removeAttribute("inert");["foneOv","sheet"].forEach(id=>{const e=document.getElementById(id);if(e)e.removeAttribute("inert")});
  setTimeout(()=>{if(c.classList.contains("out"))c.hidden=true},400);const h=document.getElementById("homeBtn");if(h)h.focus({preventScroll:true})}
/* =========================================================
   MODO LEITURA: textos por nível, toque numa palavra ou selecione um trecho para traduzir
   ========================================================= */
const rkey=w=>String(w).toLowerCase().replace(/[’‘]/g,"'").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/^'+|'+$/g,"");
const rtok=s=>[...String(s).matchAll(/[\p{L}\p{N}'’-]+/gu)].map(m=>rkey(m[0]));
/* cada fala: [texto no idioma, tradução, quem fala (0 = esquerda, 1 = direita)]. O espanhol usa a mesma tradução, linha a linha */
/* nível 1: 50 diálogos de 30 falas; os demais níveis vêm da coleção anterior */
const ALL_DLG_EN=[...L1_EN_A,...L1_EN_B,...L1_EN_C,...L1_EN_D,...L1_EN_E,...L2_EN_A,...L2_EN_B,...L2_EN_C,...L2_EN_D,...L2_EN_E,...L3_EN_A,...L3_EN_B,...L3_EN_C,...L3_EN_D,...L3_EN_E,...L4_EN_A,...L4_EN_B,...L4_EN_C,...L4_EN_D,...L4_EN_E,...L5_EN_A,...L5_EN_B,...L5_EN_C,...L5_EN_D,...L5_EN_E,...DLG_EN.filter(d=>d.lv>5)];
const ALL_DLG_ES=[...L1_ES_A,...L1_ES_B,...L1_ES_C,...L1_ES_D,...L1_ES_E,...L2_ES_A,...L2_ES_B,...L2_ES_C,...L2_ES_D,...L2_ES_E,...L3_ES_A,...L3_ES_B,...L3_ES_C,...L3_ES_D,...L3_ES_E,...L4_ES_A,...L4_ES_B,...L4_ES_C,...L4_ES_D,...L4_ES_E,...L5_ES_A,...L5_ES_B,...L5_ES_C,...L5_ES_D,...L5_ES_E,...DLG_ES.filter(e=>{const d=DLG_EN.find(x=>x.id===e.id);return d&&d.lv>5})];
LANGS.en.R=ALL_DLG_EN.map(d=>({...d,s:d.s.map(([w,t,p])=>[t,p,w])}));
LANGS.es.R=ALL_DLG_ES.map(e=>{const d=ALL_DLG_EN.find(x=>x.id===e.id);return {...d,title:e.title,phr:e.phr,s:e.s.map((t,i)=>[t,(e.po&&e.po[i])||d.s[i][2],d.s[i][0]])}});
for(const l of ["en","es"]){const ids=new Set(LANGS[l].R.map(x=>x.id));let mudou=false;
  for(const k in P.prog[l].read)if(!ids.has(k)){delete P.prog[l].read[k];mudou=true}
  if(mudou)save()}
for(const [k,D] of [["en",DICT_EN+";"+DICT_EN2+";"+DICT_EN3+";"+DICT_EN4+";"+DICT_EN5+";"+DICT_EN6+";"+DICT_EN7],["es",DICT_ES+";"+DICT_ES2+";"+DICT_ES3+";"+DICT_ES4+";"+DICT_ES5+";"+DICT_ES6+";"+DICT_ES7]]){const Lg=LANGS[k],m={},ph={};
  D.split(";").forEach(e=>{const i=e.indexOf("=");if(i>0)m[rkey(e.slice(0,i))]=e.slice(i+1)});
  Lg.U.forEach(u=>u.terms.forEach(t=>{const kk=rtok(t[0]);if(kk.length>1)ph[kk.join(" ")]=t[1];else if(kk.length&&!m[kk[0]])m[kk[0]]=t[1]}));
  Lg.R.forEach(r=>{r.tm={};for(const p in r.phr){const kk=rtok(p).join(" ");r.tm[kk]=r.phr[p];ph[kk]=r.phr[p]}});
  Lg.DICT=m;Lg.PH=ph;Lg.RPATH=Lg.R.slice().sort((a,b)=>a.lv-b.lv)}
const _PR=PR;PR=function(){const p=_PR();if(!p.read)p.read={};if(!p.saved)p.saved=[];return p};
let homeTab="talk",readRun=0;
function lookupWord(k){const D=L.DICT;if(D[k])return D[k];
  if(k.endsWith("'s")&&D[k.slice(0,-2)])return D[k.slice(0,-2)];
  if(k.endsWith("es")&&D[k.slice(0,-2)])return D[k.slice(0,-2)];
  if(k.endsWith("s")&&D[k.slice(0,-1)])return D[k.slice(0,-1)];
  return ""}
function findPhrase(toks,i,tm){for(let len=Math.min(8,toks.length);len>=2;len--)for(let st=Math.max(0,i-len+1);st<=i&&st+len<=toks.length;st++){
    const k=toks.slice(st,st+len).join(" "),tr=(tm&&tm[k])||L.PH[k];if(tr)return {st,len,tr}}return null}
function phrasesIn(toks,a,b,tm){const out=[];for(let st=a;st<=b;st++)for(let len=Math.min(8,b-st+1);len>=2;len--){
    const k=toks.slice(st,st+len).join(" "),tr=(tm&&tm[k])||L.PH[k];if(tr){out.push({st,len,tr});break}}return out}
/* voz diferente para cada personagem (ou tom diferente, se o aparelho só tiver uma voz) */
async function speakAs(text,who){const gen=++_audioGen;
  if(activeRec){const r0=activeRec;activeRec=null;_micUIOff();try{r0.abort()}catch(e){}}
  try{_natSeq++;_stopNat()}catch(e){}
  try{speechSynthesis.cancel()}catch(e){}
  if(window.IndusFone&&IndusFone.prepareOut)await IndusFone.prepareOut();
  if(gen!==_audioGen)return 'cancel';
  return new Promise(res=>{if(!("speechSynthesis" in window)){toast("Não consegui tocar o áudio.");return res()}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(text).replace(/’/g,"'"));u.lang=acc();
   const lang=acc().toLowerCase(),pref=voices.filter(v=>v.lang.replace("_","-").toLowerCase().startsWith(lang)),pool=pref.length?pref:voices.filter(v=>v.lang.toLowerCase().startsWith(LANG));
   const v0=pickVoice();let v=v0;if(who===1&&pool.length>1)v=pool.find(x=>x!==v0)||v0;if(v)u.voice=v;
   u.pitch=1;u.rate=Math.max(1,P.settings.rate||1);let fim=false;const fin=()=>{if(!fim){fim=true;res()}};u.onend=fin;setTimeout(fin,2000+String(text).length*140);u.onerror=e=>{if(!e||(e.error!=="canceled"&&e.error!=="interrupted"))toast("Não consegui tocar o áudio.");fin()};speechSynthesis.speak(u)}catch(e){toast("Não consegui tocar o áudio.");res()}})}
function isRead(t){const r=PR().read[t.id];return !!(r&&r.done)}
function nextText(){return L.RPATH.find(t=>!isRead(t))||null}

/* cabeçalho comum da tela inicial, com as abas Conversar / Ler / Gramática */
function homeHead(){return `<section class="hello">
    <div class="lang-pill">${flagGear(LANG,22,"pill")} <span>Aprendendo ${L.name.toLowerCase()}</span> <button class="linkbtn" id="chLang">trocar</button></div>
    <h1>${L.hello}</h1>
  </section>
  <div class="tabs" role="tablist" aria-label="Modo"><button role="tab" data-tab="talk" aria-selected="${homeTab==="talk"}">Conversar</button><button role="tab" data-tab="read" aria-selected="${homeTab==="read"}">Ler</button><button role="tab" data-tab="gram" aria-selected="${homeTab==="gram"}">Gramática</button></div>`}
function bindHead(){const c=document.getElementById("chLang");if(c)c.onclick=()=>openCover();
  app.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{if(homeTab===b.dataset.tab)return;homeTab=b.dataset.tab;renderHome(true)})}
function bookSVG(){return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>`}
function textRow(t,mark){const d=isRead(t);return `
    <button class="row ${d?"done":""}" data-r="${t.id}"><span class="av">${bookSVG()}</span>
     <span class="tx"><span class="tt" lang="${LANG}">${esc(t.title)}</span><span class="dd" style="display:block">${CAT_LABEL[t.cat]} · ${esc(t.pt)} · ${esc(t.sp[0][0])} e ${esc(t.sp[1][0])}</span></span>
     <span class="tag ${d?"ok":mark?"nx":""}">${d?"Lido":mark||("Nível "+t.lv)}</span></button>`}
function renderReadList(){view="home";closeSheet();
  const today=P.days[dayKey()]||0,pct=Math.min(100,Math.round(today/GOAL*100)),nt=nextText(),saved=PR().saved;
  let lvHTML="";for(let lv=1;lv<=5;lv++){const ts=L.RPATH.filter(t=>t.lv===lv);if(!ts.length)continue;
    lvHTML+=`<h3 class="lvh"><span>Nível ${lv} · ${LEVELS[lv][0]}</span><span class="lvc">${ts.filter(isRead).length} de ${ts.length}</span></h3><div class="list">${ts.map(t=>textRow(t,t===nt?"Próximo":"")).join("")}</div>`}
  app.innerHTML=`${homeHead()}
  <div class="goal"><div class="goal-row"><span>Meta do dia</span><span>${today} de ${GOAL} XP</span></div><div class="track"><i style="width:${pct}%"></i></div></div>
  ${nt?`<h2 class="sec">Continue lendo</h2><div class="list">${textRow(nt,"Próximo")}</div>`:""}
  <h2 class="sec">Diálogos por nível</h2>
  <p class="sec-d">${L.RPATH.filter(isRead).length} de ${L.RPATH.length} lidos.</p>
  ${lvHTML}
  ${saved.length?`<h2 class="sec">Minhas palavras</h2><p class="sec-d">${saved.length} ${saved.length===1?"palavra ou expressão salva":"palavras e expressões salvas"}.</p>`:""}
  ${saved.length?`<div class="terms">${saved.map((w,i)=>`<div class="term"><button class="iconbtn" data-sv="${i}" aria-label="Ouvir ${esc(w.t)}">${spkSVG()}</button>
     <div class="tx"><b lang="${LANG}">${esc(w.t)}</b><div class="tp">${esc(w.tr)}${w.src?` · <i>${esc(w.src)}</i>`:""}</div></div>
     <button class="iconbtn" data-del="${i}" aria-label="Remover ${esc(w.t)}">×</button></div>`).join("")}</div>`:""}`;
  bindHead();
  app.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>renderReader(b.dataset.r));
  app.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>speak(saved[+b.dataset.sv].t));
  app.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const y=window.scrollY;saved.splice(+b.dataset.del,1);save();renderReadList();window.scrollTo({top:y})});
}

/* ---------- leitor ---------- */
let RD=null;
function renderReader(id){view="read";_pendingAdvance=null;stopAll();top0();const t=L.R.find(x=>x.id===id);
  const toks=[];
  const body=t.s.map(([s,p,who],si)=>{let ti=0;toks[si]=rtok(s);
    const inner=s.split(/([\p{L}\p{N}'’-]+)/u).map((part,j)=>j%2?`<span class="w" data-s="${si}" data-t="${ti++}">${esc(disp(part))}</span>`:esc(part)).join("");
    return `<div class="dl ${who?"r":"l"}"><div class="dwho">${esc(t.sp[who][0])}</div><div class="bub"><span class="rs" data-s="${si}">${inner}<span class="spt" lang="pt-BR">${esc(p)}</span></span></div></div>`}).join("");
  RD={t,toks};
  const i=L.RPATH.indexOf(t),nx=L.RPATH.slice(i+1).find(x=>!isRead(x))||null;
  app.innerHTML=`<div class="sub"><button class="back">Voltar</button><div><h1 lang="${LANG}">${esc(t.title)}</h1><div class="who">${esc(t.pt)} · Nível ${t.lv} · ${LEVELS[t.lv][0]} · ${CAT_LABEL[t.cat]}</div></div></div>
   <div class="ctx">${esc(t.ctx)}<br><b>${esc(t.sp[0][0])}</b>, ${esc(t.sp[0][1])} · <b>${esc(t.sp[1][0])}</b>, ${esc(t.sp[1][1])}</div>
   <div class="rtools"><button class="chip" id="rPlay">${spkSVG()} Ouvir o diálogo</button><button class="chip" id="rPt" aria-pressed="false">Mostrar tradução das frases</button></div>
   <article class="reader dlg" id="reader" lang="${LANG}">${body}</article>
   <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
    <button class="btn" id="rDone">${isRead(t)?"Lido · voltar à lista":"Terminei a leitura"}</button>
    ${nx?`<button class="btn ghost" id="rNext">Próximo: ${esc(nx.title)}</button>`:""}</div>`;
  const rd=document.getElementById("reader");
  app.querySelector(".back").onclick=()=>{stopAll();renderHome()};
  const ptb=document.getElementById("rPt");ptb.onclick=()=>{const on=rd.classList.toggle("showpt");ptb.setAttribute("aria-pressed",on);ptb.textContent=on?"Esconder tradução":"Mostrar tradução das frases"};
  const pb=document.getElementById("rPlay");
  pb.onclick=async()=>{if(pb.dataset.on){stopAll();return}
    const run=++readRun;pb.dataset.on="1";pb.innerHTML="Parar";
    for(let si=0;si<t.s.length;si++){if(run!==readRun)break;const el=rd.querySelector(`.rs[data-s="${si}"]`);el.classList.add("reading");
      await speakAs(t.s[si][0],t.s[si][2]);if(run===readRun)el.classList.remove("reading")}
    if(run===readRun){readRun++;delete pb.dataset.on;pb.innerHTML=`${spkSVG()} Ouvir o diálogo`}};
  rd.addEventListener("click",e=>{const w=e.target.closest(".w");if(!w)return;
    const sel=getSelection();if(sel&&!sel.isCollapsed&&rd.contains(sel.anchorNode)&&sel.toString().trim().split(/\s+/).length>1)return;
    showWord(+w.dataset.s,+w.dataset.t)});
  document.getElementById("rDone").onclick=()=>{if(!isRead(t)){PR().read[t.id]={done:true};addXP(20);toast("+20 XP · diálogo lido")}else save();homeTab="read";renderHome()};
  if(nx)document.getElementById("rNext").onclick=()=>renderReader(nx.id);
}
function wordEls(si){return [...document.querySelectorAll(`#reader .w[data-s="${si}"]`)]}
function clearHl(){document.querySelectorAll("#reader .w.hl").forEach(x=>x.classList.remove("hl"))}
function saveItem(text,tr){const S=PR().saved,k=rkey(text);
  if(S.some(x=>rkey(x.t)===k)){toast("Já está em Minhas palavras");return}
  S.unshift({t:text,tr,src:RD?RD.t.title:""});save();toast("Salvo em Minhas palavras")}
function showWord(si,ti){if(!RD)return;readRun++;_audioGen++;_natSeq++;_stopNat();try{speechSynthesis.cancel()}catch(e){}const _pb=document.getElementById("rPlay");if(_pb&&_pb.dataset.on){delete _pb.dataset.on;_pb.innerHTML=`${spkSVG()} Ouvir o diálogo`}document.querySelectorAll(".rs.reading").forEach(x=>x.classList.remove("reading"));const {t,toks}=RD,els=wordEls(si),w=els[ti].textContent,k=toks[si][ti];
  const tr=lookupWord(k),ph=findPhrase(toks[si],ti,t.tm);
  clearHl();els[ti].classList.add("hl");
  const phText=ph?els.slice(ph.st,ph.st+ph.len).map(e=>e.textContent).join(" "):"";
  openSheet(`<div class="sh-head"><b lang="${LANG}">${esc(w)}</b><button class="sh-x" aria-label="Fechar">×</button></div>
   <div class="sh-tr">${tr?esc(tr):"Sem tradução isolada. Veja a frase abaixo."}</div>
   ${ph?`<span class="lab">Expressão</span><div class="sh-ph"><b lang="${LANG}">${esc(phText)}</b> = ${esc(ph.tr)}</div>`:""}
   <span class="lab">Fala de ${esc(t.sp[t.s[si][2]][0])}</span><div class="sh-sent"><div lang="${LANG}">${esc(disp(t.s[si][0]))}</div><div class="muted">${esc(t.s[si][1])}</div></div>
   <div class="sh-acts"><button class="chip" data-a="hw">${spkSVG()} Ouvir</button><button class="chip" data-a="hs">${spkSVG()} Ouvir a frase</button>
    ${tr?`<button class="chip" data-a="sw">Salvar palavra</button>`:""}${ph?`<button class="chip" data-a="sp">Salvar expressão</button>`:""}</div>`,
   {hw:()=>speak(w),hs:()=>speakAs(t.s[si][0],t.s[si][2]),sw:()=>saveItem(w,tr),sp:()=>saveItem(phText,ph.tr)})}
function showSel(ws){if(!RD)return;readRun++;_audioGen++;_natSeq++;_stopNat();try{speechSynthesis.cancel()}catch(e){}const _pb2=document.getElementById("rPlay");if(_pb2&&_pb2.dataset.on){delete _pb2.dataset.on;_pb2.innerHTML=`${spkSVG()} Ouvir o diálogo`}document.querySelectorAll(".rs.reading").forEach(x=>x.classList.remove("reading"));const {t,toks}=RD;
  const bySent={};ws.forEach(w=>{const si=+w.dataset.s,ti=+w.dataset.t;(bySent[si]=bySent[si]||[]).push(ti)});
  const sis=Object.keys(bySent).map(Number).sort((a,b)=>a-b);
  const text=ws.map(w=>w.textContent).join(" ");
  const phs=[],words=[],seen=new Set();let whole=true;
  for(const si of sis){const a=Math.min(...bySent[si]),b=Math.max(...bySent[si]),els=wordEls(si);
    if(a!==0||b!==toks[si].length-1)whole=false;
    phrasesIn(toks[si],a,b,t.tm).forEach(p=>phs.push({txt:els.slice(p.st,p.st+p.len).map(e=>e.textContent).join(" "),tr:p.tr}));
    for(let ti=a;ti<=b;ti++){const k=toks[si][ti];if(seen.has(k)||/^\d+$/.test(k))continue;seen.add(k);words.push({w:els[ti].textContent,tr:lookupWord(k)})}}
  const exact=phs.find(p=>rkey(p.txt)===rkey(text));
  const saveTr=exact?exact.tr:whole&&sis.length===1?t.s[sis[0]][1]:words.map(x=>x.tr.split(/[,/(]/)[0].trim()).join(" · ");
  clearHl();ws.forEach(w=>w.classList.add("hl"));
  openSheet(`<div class="sh-head"><b lang="${LANG}">${esc(text.length>140?text.slice(0,140)+"…":text)}</b><button class="sh-x" aria-label="Fechar">×</button></div>
   ${exact?`<div class="sh-tr">${esc(exact.tr)}</div>`:""}
   <span class="lab">${whole?"Tradução":"Tradução da frase completa"}</span><div class="sh-sent">${sis.map(si=>`<div class="muted">${esc(t.s[si][1])}</div>`).join("")}</div>
   ${phs.length&&!(exact&&phs.length===1)?`<span class="lab">Expressões no trecho</span>${phs.map(p=>`<div class="sh-ph"><b lang="${LANG}">${esc(p.txt)}</b> = ${esc(p.tr)}</div>`).join("")}`:""}
   <span class="lab">Palavra por palavra</span><div class="wl">${words.slice(0,16).map(x=>`<span><b lang="${LANG}">${esc(x.w)}</b> ${esc(x.tr||"—")}</span>`).join("")}${words.length>16?"<span>…</span>":""}</div>
   <div class="sh-acts"><button class="chip" data-a="hs">${spkSVG()} Ouvir o trecho</button>${ws.length<=8?`<button class="chip" data-a="sv">Salvar trecho</button>`:""}</div>`,
   {hs:()=>speak(text),sv:()=>saveItem(text,saveTr)})}
function openSheet(html,acts){let sh=document.getElementById("sheet");
  if(!sh){sh=document.createElement("div");sh.id="sheet";sh.className="sheet";sh.setAttribute("role","dialog");sh.setAttribute("aria-label","Tradução");document.body.appendChild(sh)}
  sh.innerHTML=`<div class="sheet-in">${html}</div>`;sh.hidden=false;document.body.classList.add("sheet-on");
  sh.querySelector(".sh-x").onclick=closeSheet;
  sh.querySelectorAll("[data-a]").forEach(b=>{const f=acts[b.dataset.a];if(f)b.onclick=f})}
function closeSheet(){const sh=document.getElementById("sheet");if(sh)sh.hidden=true;document.body.classList.remove("sheet-on");clearHl()}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSheet();const c=document.getElementById("cover");if(c&&!c.hidden&&_coverFrom&&!_coverInitial)closeCover(LANG)}});
let selT=null;
document.addEventListener("selectionchange",()=>{clearTimeout(selT);selT=setTimeout(()=>{
  if(view!=="read")return;const rd=document.getElementById("reader"),sel=getSelection();
  if(!rd||!sel||!sel.rangeCount||sel.isCollapsed)return;const rg=sel.getRangeAt(0);
  if(!rd.contains(rg.commonAncestorContainer))return;
  const ws=[...rd.querySelectorAll(".w")].filter(w=>rg.intersectsNode(w)&&w.textContent.trim());
  if(ws.length>=2)showSel(ws);else if(ws.length===1)showWord(+ws[0].dataset.s,+ws[0].dataset.t)},380)});
const _stopAll=stopAll;stopAll=function(){readRun++;const pb=document.getElementById("rPlay");if(pb&&pb.dataset.on){delete pb.dataset.on;pb.innerHTML=`${spkSVG()} Ouvir o diálogo`}document.querySelectorAll(".rs.reading").forEach(x=>x.classList.remove("reading"));closeSheet();_stopAll()};
const _renderHome=renderHome;renderHome=function(keep){_pendingAdvance=null;stopAll();closeSheet();if(homeTab==="read"){view="home";if(keep!==true)top0();return renderReadList()}if(homeTab==="gram"&&typeof renderGramList==="function"){view="home";if(keep!==true)top0();return renderGramList()}return _renderHome(keep)};
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopAll();else _resumePending()});
document.addEventListener("industalk-fone-fechou",()=>_resumePending());
document.getElementById("coverArt").innerHTML=coverArt();
setLang(P.lang);refreshStats();renderHome();openCover(true);

;(function(){var b=document.getElementById("bootMsg");if(b&&b.textContent.indexOf("Carregando")===0)b.remove()})();
