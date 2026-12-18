/* =========================================================
   NÍVEIS, IDIOMAS E TRILHA (sempre em ordem, do mais fácil ao mais difícil)
   ========================================================= */
const LEVELS={
 1:["Iniciante","Frases curtas: se apresentar, tomar um café, fazer compras, a primeira medição."],
 2:["Básico","Passado simples, pedidos, perguntas do dia a dia e rotina de manutenção."],
 3:["Intermediário","Imprevistos, viagens, planos com amigos e conversas técnicas."],
 4:["Pós-intermediário","Entrevista, reclamações, reuniões, ressonância e suporte técnico."],
 5:["Avançado","Negociar, discordar com diplomacia, contar histórias e defender diagnósticos."]};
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
const LANGS={
 en:{code:"en",name:"Inglês",native:"English",brand:"IndusTalk English",inLang:"em inglês",
   hello:"Do “nice to meet you” ao chão de fábrica.",sample:"Hello! Nice to meet you.",
   vocabD:"Em ordem de nível: frases do dia a dia, os verbos mais usados (get, go, make, do, have, take, keep, put, give…), phrasal verbs, expressões e termos técnicos.",
   S:SCN_EN,U:UNITS_EN},
 es:{code:"es",name:"Espanhol",native:"Español",brand:"IndusTalk Español",inLang:"em espanhol",
   hello:"Do “mucho gusto” ao chão de fábrica.",sample:"¡Hola! Mucho gusto.",
   vocabD:"Em ordem de nível: frases do dia a dia, os verbos mais usados (tener, hacer, ir, poner, dar, quedar, llevar, echar…), verbos com preposição, modismos e termos técnicos.",
   S:SCN_ES,U:UNITS_ES}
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
const DEFAULT={xp:0,days:{},streak:0,lastDay:"",lang:"en",prog:{en:{scn:{},words:{}},es:{scn:{},words:{}}},settings:{}};
function migrate(o){const p=JSON.parse(JSON.stringify(DEFAULT));if(!o||typeof o!=="object")return p;
  for(const k of ["xp","days","streak","lastDay","lang"])if(o[k]!==undefined)p[k]=o[k];
  p.settings={...p.settings,...(o.settings||{})};
  if(o.prog)for(const l in o.prog)p.prog[l]={scn:{},words:{},...o.prog[l]};
  if(o.scn||o.words){const e=p.prog.en;e.scn={...(o.scn||{}),...e.scn};e.words={...(o.words||{}),...e.words}}
  /* voz gravada e reconhecimento sempre no mesmo idioma: en-US / es-MX.
     Sotaque e velocidade salvos de versões antigas são descartados. */
  delete p.settings.accent;delete p.settings.accent_en;delete p.settings.accent_es;delete p.settings.rate
  delete p.settings.level;if(!LANGS[p.lang])p.lang="en";return p}
let P=load();
function load(){try{const r=localStorage.getItem(KEY);if(r)return migrate(JSON.parse(r))}catch(e){}return migrate(null)}
function PR(){if(!P.prog[LANG])P.prog[LANG]={scn:{},words:{}};return P.prog[LANG]}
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
  if(snap.exists){const r=snap.data()||{}; if((r.xp||0)>(P.xp||0)){P=migrate(r);try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}refreshStats(); if(view==="home")renderHome(true);renderCoverLangs()}}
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
function acc(){return LANG==="es"?"es-MX":"en-US"}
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
/* Comparação tolerante a erro de reconhecimento: além da grafia, usa uma
   chave fonética simples (o que soa parecido conta como parecido), porque o
   reconhecedor troca sons, não letras. have/if continua longe; bearing/bering
   e vibration/vibracion ficam perto. */
function phonKey(w){
  let x=String(w).toLowerCase();
  if(LANG==="es"){
    x=x.replace(/^h/,"").replace(/ll/g,"y").replace(/qu/g,"k").replace(/c([ei])/g,"s$1")
       .replace(/z/g,"s").replace(/g([ei])/g,"j$1").replace(/v/g,"b").replace(/x/g,"ks");
  }else{
    x=x.replace(/^kn/,"n").replace(/^wr/,"r").replace(/^wh/,"w").replace(/ph/g,"f")
       .replace(/ck/g,"k").replace(/qu/g,"kw").replace(/x/g,"ks").replace(/c([eiy])/g,"s$1")
       .replace(/c/g,"k").replace(/th/g,"t").replace(/sh/g,"s").replace(/ch/g,"t")
       .replace(/v/g,"f").replace(/z/g,"s").replace(/gh/g,"").replace(/e$/,"");
  }
  return x.replace(/(.)\1+/g,"$1");
}
const NUM_HOMO={tree:"3",to:"2",too:"2",for:"4",ate:"8",won:"1",sex:"6"};
/* ordinais que o reconhecedor troca por palavra comum (third ouvido como tree) */
const ORD_HOMO={tree:"third",fist:"first",firs:"first",secon:"second",tree2:"third"};
function tokenMatch(a,b){
  if(a===b)return 1;
  if(!a||!b)return 0;
  if(NUM_HOMO[a]===b||NUM_HOMO[b]===a)return .9; /* three ouvido como tree, etc. */
  if(ORD_HOMO[a]===b||ORD_HOMO[b]===a)return .88;
  if(/\d/.test(a)||/\d/.test(b))return 0;
  const pa=phonKey(a),pb=phonKey(b);
  if(pa===pb&&Math.min(a.length,b.length)>=3)return .92;
  /* brasileiro some com o h inicial (have -> ave) e troca th por d/s (this -> dis) */
  if(pa.replace(/^h/,"")===pb.replace(/^h/,"")&&Math.min(a.length,b.length)>=3)return .9;
  if(pa.replace(/^t/,"d")===pb||pb.replace(/^t/,"d")===pa||pa.replace(/^t/,"s")===pb||pb.replace(/^t/,"s")===pa)return .88;
  let best=1-lev([...a],[...b])/Math.max(a.length,b.length);
  if(pa.length>=3&&pb.length>=3)best=Math.max(best,(1-lev([...pa],[...pb])/Math.max(pa.length,pb.length))*.95);
  const mn=Math.min(a.length,b.length);
  if(mn>=4&&(a.startsWith(b)||b.startsWith(a))&&Math.abs(a.length-b.length)<=3)best=Math.max(best,.88);
  return best;
}
function similarity(said,target){const a=norm(said),b=norm(target);if(!a.length||!b.length)return 0;
  /* alinhamento palavra a palavra com crédito parcial por som parecido */
  let prev=Array.from({length:b.length+1},()=>0);
  for(let i=1;i<=a.length;i++){const cur=[0];
    for(let j=1;j<=b.length;j++){
      cur[j]=Math.max(prev[j],cur[j-1],prev[j-1]+tokenMatch(a[i-1],b[j-1]))}
    prev=cur}
  let s=prev[b.length]/Math.max(a.length,b.length);
  /* contenção: frase certa dentro de fala com repetição/autocorreção/filler
     ("have, I have checked...") não pode ser punida pelas palavras a mais */
  if(a.length>b.length)s=Math.max(s,Math.min(.94,prev[b.length]/b.length*.94));
  if(b.length<=3){const ca=a.join(" "),cb=b.join(" ");s=Math.max(s,1-lev([...ca],[...cb])/Math.max(ca.length,cb.length))}
  return Math.max(0,Math.min(1,s))}
function phraseIn(u,p){if(!p.length)return false;
  const eq=(a,b)=>tokenMatch(a,b)>=.82;
  /* palavras da chave na ordem, com até 2 palavras estranhas no meio
     (o reconhecedor enfia filler onde não tinha) */
  let j=0,gap=0;
  for(let i=0;i<u.length&&j<p.length;i++){
    if(eq(u[i],p[j])){j++;gap=0}
    else if(j>0&&++gap>2){j=0;gap=0;i--}}
  return j>=p.length}
function keyCoverage(said,keys){const u=norm(said);let hit=0;
  for(const k of keys){if(k.split("|").some(alt=>phraseIn(u,norm(alt))))hit++}
  return keys.length?hit/keys.length:0}
function matchReply(cands,replies){let best=null,second=null;
  for(const said of cands){for(const r of replies){const sim=similarity(said,r.en);
    /* resposta curta sem palavra-chave própria: a "chave" é a frase inteira,
       então ela não pode punir duas vezes o mesmo erro de reconhecimento */
    const cov=(r.keys.length===1&&norm(r.keys[0]).length>1)?Math.max(keyCoverage(said,r.keys),sim):keyCoverage(said,r.keys);
    const score=.55*cov+.45*sim;
    const m={r,said,cov,sim,score};
    if(!best||score>best.score){if(best&&best.r!==r)second=best;best=m}
    else if(r!==best.r&&(!second||score>second.score))second=m}}
  if(best){best.margin=best.score-(second?second.score:0);
    best.simMargin=best.sim-(second?second.sim:0);
    /* aceita pelo critério de sempre, ou quando uma opção ganha das outras
       com folga clara mesmo com o reconhecimento trocando palavras; a
       semelhança alta com folga também vale quando a palavra-chave foi
       justamente a que o reconhecedor trocou (have, third) */
    best.ok=best.cov>=.6||best.score>=.5||(best.score>=.42&&best.margin>=.15&&best.cov>=.34)
      ||(best.sim>=.62&&best.simMargin>=.12);
    /* uma palavra-chave solta não é a frase inteira */
    if(norm(best.said).length===1&&norm(best.r.en).length>=5&&best.sim<.5)best.ok=false}
  return best}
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
   VOZ: só áudio natural gravado (sem voz robótica do navegador)
   e reconhecimento de fala (microfone)
   ========================================================= */
let _noAudioAt=0;
/* Texto fora dos mapas naturais: silêncio + aviso discreto, nunca TTS. */
function noAudio(){const now=Date.now();
  if(now-_noAudioAt>2500){_noAudioAt=now;try{toast("Áudio não disponível para este trecho")}catch(e){}}
  return Promise.resolve()}
let _natAudio=null,_natTimer=null,_natFile=null,_natStop=null;
/* Toca um trecho [start,end] de um MP3 natural. Pausa pela posição real do
   áudio (não pelo relógio): atraso de seek/buffer não corta o fim da frase.
   O end já inclui folga dentro do silêncio seguinte. */
/* iPhone + fone Bluetooth: tocar pelo elemento <audio> depois do
   reconhecimento quebra a rota (o iOS troca A2DP<->HFP e o som vai para o
   aparelho; WebKit 321436/331689). No iOS o trecho toca via WebAudio
   (AudioContext.destination), que mantém a rota do fone na sessão
   play-and-record. Buffer decodificado em cache (último arquivo). */
const _IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let _waCtx=null,_waFile=null,_waBuf=null,_waSrc=null;
function waCtx(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  if(!_waCtx)_waCtx=new AC();
  if(_waCtx.state==="suspended")_waCtx.resume().catch(()=>{});
  return _waCtx}
if(_IOS)document.addEventListener("pointerdown",()=>{try{waCtx()}catch(e){}},{capture:true});
function playNatSegmentWA(file,start,end){
  return new Promise(res=>{
    const ctx=waCtx();if(!ctx){res();return}
    if(_natStop)_natStop();
    let done=false,safety=null;
    const finish=()=>{if(done)return;done=true;clearTimeout(safety);
      if(_natStop===finish)_natStop=null;
      if(_waSrc){try{_waSrc.onended=null;_waSrc.stop()}catch(e){}_waSrc=null}
      res()};
    _natStop=finish;
    const play=buf=>{
      if(done)return;
      const from=Math.min(start,Math.max(0,buf.duration-0.05));
      const dur=Math.max(0.05,Math.min(end,buf.duration)-from);
      const src=ctx.createBufferSource();src.buffer=buf;
      src.playbackRate.value=1; /* sempre natural: mudar a velocidade no WebAudio baixa o tom e a voz fica robótica */src.connect(ctx.destination);
      _waSrc=src;src.onended=finish;
      safety=setTimeout(finish,dur*1000+4000);
      try{src.start(0,from,dur)}catch(e){finish()}};
    if(_waFile===file&&_waBuf)play(_waBuf);
    else fetch(file).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()})
      .then(ab=>ctx.decodeAudioData(ab))
      .then(buf=>{_waFile=file;_waBuf=buf;play(buf)})
      .catch(()=>{if(done)return;done=true;if(_natStop===finish)_natStop=null;
        playNatSegmentHTML(file,start,end).then(res)});
  });
}
function playNatSegment(file,start,end){
  if(_IOS)return playNatSegmentWA(file,start,end);
  return playNatSegmentHTML(file,start,end);
}
function playNatSegmentHTML(file,start,end){
  return new Promise(res=>{
    try{
      if(!_natAudio){_natAudio=new Audio();_natAudio.preload="auto"}
      if(_natStop)_natStop();
      clearTimeout(_natTimer);_natAudio.pause();
      _natAudio.playbackRate=1;
      let done=false,safety=null,loadT=null;
      const finish=failed=>{if(done)return;done=true;clearInterval(_natTimer);clearTimeout(safety);clearTimeout(loadT);_natTimer=null;
        if(_natStop===finish)_natStop=null;_natAudio.onerror=null;
        if(failed){_natFile=null;try{toast("Não foi possível carregar o áudio. Verifique a conexão e tente de novo.")}catch(e){}}
        try{_natAudio.pause()}catch(e){}res()};
      _natStop=finish;
      _natAudio.onerror=()=>finish(true);
      const go=()=>{if(done)return;clearTimeout(loadT);try{_natAudio.currentTime=start}catch(e){}
        const p=_natAudio.play();
        if(p&&p.catch)p.catch(()=>{/* saída de som trocando (fone/microfone): tenta de novo */
          setTimeout(()=>{if(done)return;try{_natAudio.currentTime=start}catch(e){}
            const p2=_natAudio.play();if(p2&&p2.catch)p2.catch(()=>finish())},600)});
        clearInterval(_natTimer);
        _natTimer=setInterval(()=>{if(_natAudio.currentTime>=end||_natAudio.ended)finish()},40);
        safety=setTimeout(finish,Math.max(1500,(end-start)*1000+4000))};
      if(_natFile!==file){_natFile=file;_natAudio.src=file;_natAudio.onloadedmetadata=go;loadT=setTimeout(()=>finish(true),8000);_natAudio.load()}
      else if(_natAudio.readyState>=1)go();
      else{_natAudio.onloadedmetadata=go;loadT=setTimeout(()=>finish(true),8000);_natAudio.load()}
    }catch(e){res()}
  });
}
function speakNatural(text){
  const V=LANG==="es"?(typeof VOZES_ES!=="undefined"?VOZES_ES:null):(typeof VOZES_EN!=="undefined"?VOZES_EN:null);
  if(!V)return null;
  const seg=V.map[String(text).replace(/’/g,"'")]||V.map[text];
  if(!seg)return null;
  return playNatSegment(V.files[seg[0]],seg[1],seg[2]);
}
/* ---- leitura natural: mapas vozes-leitura-en.js / vozes-leitura-es.js ----
   VOZES_LEITURA_XX = {dir:"audio-leitura[-es]/",dlg:{id:{s:[[ini,fim]×30],
   w:[[[ini,fim] por palavra]×30]}}}; arquivo = dir+"r-"+id+"-"+lang+".mp3" */
function readMap(lang){return lang==="es"?(typeof VOZES_LEITURA_ES!=="undefined"?VOZES_LEITURA_ES:null):(typeof VOZES_LEITURA_EN!=="undefined"?VOZES_LEITURA_EN:null)}
function readEntry(dlgId,lang){const M=readMap(lang||LANG);return M&&M.dlg?M.dlg[dlgId]:null}
function readFile(dlgId,lang){const M=readMap(lang||LANG);return M?M.dir+"r-"+dlgId+"-"+(lang||LANG)+".mp3":null}
/* trecho da fala si, da palavra ti0 até ti1 (inclusive); sem ti = fala inteira */
function playReadRange(dlgId,si,ti0,ti1,lang){
  const e=readEntry(dlgId,lang);if(!e||!e.s[si])return null;
  let start=e.s[si][0],end=e.s[si][1];
  if(ti0!=null&&e.w&&e.w[si]&&e.w[si][ti0]&&e.w[si][ti1]){
    start=Math.max(e.s[si][0],e.w[si][ti0][0]-0.04);end=Math.min(e.s[si][1],e.w[si][ti1][1])}
  return playNatSegment(readFile(dlgId,lang),start,end);
}
function speakReadLine(t,si){const p=playReadRange(t.id,si,null,null);
  return p||speak(t.s[si][0])}
function speakReadWord(si,ti){if(!RD)return Promise.resolve();
  const p=playReadRange(RD.t.id,si,ti,ti);
  return p||speak(wordEls(si)[ti].textContent)}
async function speakReadSel(bySent){
  const sis=Object.keys(bySent).map(Number).sort((a,b)=>a-b);let played=false,missing=false;
  for(const si of sis){const a=Math.min(...bySent[si]),b=Math.max(...bySent[si]);
    const p=playReadRange(RD.t.id,si,a,b);
    if(p){played=true;await p}else missing=true}
  if(!played)await speak(sis.map(si=>RD.t.s[si][0]).join(" "));
  else if(missing)await noAudio();
}
/* Minhas palavras: localiza o trecho salvo no diálogo de origem (pelo título)
   ou em qualquer diálogo, nos dois idiomas, e toca o sub-trecho natural. */
let _savedIdx=null;
function savedIndex(){
  if(_savedIdx)return _savedIdx;_savedIdx={};
  for(const lang of ["en","es"]){const R=LANGS[lang].R||[];_savedIdx[lang]=[];
    for(const t of R)t.s.forEach((line,si)=>_savedIdx[lang].push({id:t.id,title:t.title,si,toks:rtok(line[0])}))}
  return _savedIdx;
}
function findSaved(item){
  const want=rtok(item.t);if(!want.length)return null;
  const idx=savedIndex();
  for(const lang of [LANG,LANG==="en"?"es":"en"]){
    const rows=idx[lang]||[];
    const ordered=item.src?[...rows.filter(r=>r.title===item.src),...rows.filter(r=>r.title!==item.src)]:rows;
    for(const r of ordered){
      for(let st=0;st+want.length<=r.toks.length;st++){
        if(want.every((w,k)=>r.toks[st+k]===w))return {lang,id:r.id,si:r.si,ti0:st,ti1:st+want.length-1}}}}
  return null;
}
function speakSaved(item){
  const f=findSaved(item);
  if(f){const p=playReadRange(f.id,f.si,f.ti0,f.ti1,f.lang);if(p)return p}
  return speak(item.t); /* não localizado: mapa de conversas ou silêncio + aviso */
}
/* amostra dos ajustes: arquivo natural próprio, na velocidade da gravação */
function speakSample(){
  const file=LANG==="es"?"audio-es/amostra-es.mp3":"audio/amostra-en.mp3";
  return playNatSegment(file,0,99);
}
function speak(text){const nat=speakNatural(text);if(nat)return nat;
  return noAudio()}
/* "Ouvir de novo": repete a frase natural com uma pausa no meio, em vez de
   desacelerar a gravação e distorcer a voz. */
async function speakRepeat(text){await speak(text);await new Promise(r=>setTimeout(r,450));await speak(text)}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let activeRec=null,_recPendingClear=null;
let screenGen=0,turnTimer=null,_vocabGen=0;
function errMsg(code){return ({"not-allowed":"O navegador bloqueou o microfone. Toque no cadeado ao lado do endereço, em Microfone escolha Permitir, recarregue a página e volte para “Microfone do app” nos ajustes. Enquanto isso, passei para o modo ditado.","service-not-allowed":`O navegador não liberou o reconhecimento de voz. Passei para o modo ditado: toque na caixa abaixo, depois no microfone do teclado, e fale ${L.inLang}.`,"no-speech":"Não ouvi nada. Toque no microfone e fale de novo.","audio-capture":"Nenhum microfone encontrado. Conecte um microfone ou digite a resposta.","network":"O reconhecimento de voz precisa de internet. Verifique a conexão ou digite a resposta."})[code]}

/* Componente: zona de fala (microfone + digitar) */
function speakZone(container,onAnswer,opts={}){
  const gen=screenGen;
  const tm=!SR||!!P.settings.typeMode;
  container.innerHTML=`<div class="miczone">
    ${tm?"":`<button class="mic" aria-label="Falar" title="Toque e fale ${L.inLang}">${micSVG()}</button>`}
    <div class="heard" aria-live="polite">${tm?`Modo ditado: toque na caixa, depois no microfone do teclado, e fale ${L.inLang}.`:`Toque no microfone e fale ${L.inLang}`}</div>
    <div class="typebox ${tm?"on":""}"><input type="text" lang="${LANG}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Fale pelo ditado do teclado" aria-label="Resposta por ditado ou digitada"><button class="btn">Enviar</button></div>
    ${SR?`<button class="linkbtn tg">${tm?"Tentar o microfone do app":"Usar o ditado do teclado"}</button>`:""}
    <div class="err"></div></div>`;
  const mic=container.querySelector(".mic"),heard=container.querySelector(".heard"),tb=container.querySelector(".typebox"),inp=tb.querySelector("input"),err=container.querySelector(".err");
  const tg=container.querySelector(".tg"); if(tg)tg.onclick=()=>{P.settings.typeMode=!tm;save();speakZone(container,onAnswer,opts);if(!tm){const i=container.querySelector(".typebox input");if(i)i.focus()}};
  const submitTyped=()=>{const v=inp.value.trim();if(!v)return;inp.value="";onAnswer([v],v)};
  tb.querySelector("button").onclick=submitTyped; inp.onkeydown=e=>{if(e.key==="Enter")submitTyped()};
  let recTimer=null;_recPendingClear=()=>{if(recTimer){clearTimeout(recTimer);recTimer=null}};
  if(mic)mic.onclick=()=>{
    if(recTimer){clearTimeout(recTimer);recTimer=null;mic.classList.remove("on");heard.textContent=`Toque no microfone e fale ${L.inLang}`;return}
    if(activeRec){try{activeRec.stop()}catch(e){}return}
    err.innerHTML="";try{if(_natStop)_natStop()}catch(e){}
    /* Para a reprodução e espera a rota do fone Bluetooth assentar antes de
       abrir o microfone; sem isso a troca de rota come a primeira palavra.
       O "Pode falar" só aparece quando o reconhecimento abre de verdade. */
    mic.classList.add("on");mic.setAttribute("aria-label","Parar");
    heard.textContent="Preparando o microfone…";
    recTimer=setTimeout(()=>{
      recTimer=null;
      if(gen!==screenGen||!container.isConnected){mic.classList.remove("on");return}
      /* continuous: pausa pensando no meio da frase não encerra a escuta;
         quem encerra é o silêncio de 2,5 s depois da última palavra ouvida
         (ou tocar no microfone). Se o iOS encerrar antes por conta própria,
         o que foi ouvido ao vivo entra como candidato em vez de se perder.
         Sem reiniciar o reconhecimento sozinho: reiniciar mexe na rota do
         fone Bluetooth, que a v2 mantém fixa. */
      const r=new SR();r.lang=acc();r.interimResults=true;r.maxAlternatives=8;r.continuous=true;
      let segs=[],failed=false,interimText="",silTimer=null,hardTimer=null;
      const armSilence=()=>{clearTimeout(silTimer);
        silTimer=setTimeout(()=>{try{r.stop()}catch(e){}},2500)};
      hardTimer=setTimeout(()=>{try{r.stop()}catch(e){}},30000);
      r.onstart=()=>{heard.textContent="Pode falar…"};
      r.onaudiostart=()=>{if(!segs.length&&!interimText)heard.textContent="Pode falar…"};
      r.onspeechstart=()=>{clearTimeout(silTimer)};
      r.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const res=e.results[i];
        if(res.isFinal){const alts=[...res].map(a=>({t:a.transcript,c:a.confidence||0}));
          /* o iOS às vezes entrega o mesmo trecho final duas vezes */
          if(!segs.length||segs[segs.length-1][0].t.trim().toLowerCase()!==alts[0].t.trim().toLowerCase())segs.push(alts)}
        else interim+=res[0].transcript}
        interimText=interim.trim();
        heard.textContent=disp((segs.map(x=>x[0].t).join(" ")+" "+interim).trim())||"Pode falar…";
        if(segs.length||interimText)armSilence()};
      r.onerror=e=>{failed=true;if(e.error!=="aborted")err.innerHTML=`<div class="warnbox">${errMsg(e.error)||"Não foi possível ouvir agora ("+esc(e.error)+"). Tente de novo ou digite."}</div>`;
        if(e.error==="not-allowed"||e.error==="service-not-allowed"){P.settings.typeMode=true;save();const msg=err.innerHTML;speakZone(container,onAnswer,opts);container.querySelector(".err").innerHTML=msg}};
      r.onend=()=>{clearTimeout(silTimer);clearTimeout(hardTimer);
        if(activeRec===r)activeRec=null;mic.classList.remove("on");mic.setAttribute("aria-label","Falar");
        /* iOS: a captura pode continuar aberta após o end (WebKit 331689),
           prendendo a rota do fone Bluetooth; abort força liberar. */
        try{r.abort()}catch(e){}
        if(gen!==screenGen||!container.isConnected)return;
        const finalText=segs.map(x=>x[0].t).join(" ").trim();
        const text=(finalText||interimText).trim();
        if(text){
          err.innerHTML="";
          /* candidatos: a transcrição principal, cada alternativa de cada
             trecho trocada uma por vez, e o ouvido-ao-vivo quando ele traz
             o fim da frase que o trecho final cortou — a comparação escolhe
             a que combina com as opções */
          const cands=[text];
          segs.forEach((alts,i)=>alts.slice(1).forEach(a=>{
            cands.push(segs.map((x,j)=>j===i?a.t:x[0].t).join(" ").trim())}));
          if(interimText&&finalText)cands.push((finalText+" "+interimText).trim(),interimText);
          const confs=segs.map(x=>x[0].c).filter(c=>c>0);
          const meta={confidence:confs.length?Math.min(...confs):0};
          onAnswer([...new Set(cands)].slice(0,24),text,meta)}
        else if(!failed){heard.textContent="Não ouvi nada. Toque e fale de novo."}};
      try{r.start();activeRec=r}catch(e){mic.classList.remove("on");err.innerHTML=`<div class="warnbox">Não foi possível iniciar o microfone. Digite a resposta.</div>`;tb.classList.add("on")}
    },450);
  };
  return {setHeard:t=>{const h=container.querySelector(".heard");if(h)h.textContent=t},disable:v=>{const m=container.querySelector(".mic");if(m)m.disabled=v||!SR;const b=container.querySelector(".typebox button");if(b)b.disabled=!!v}};
}
function stopAll(){screenGen++;_vocabGen++;clearTimeout(turnTimer);turnTimer=null;try{if(typeof _natStop!=="undefined"&&_natStop)_natStop();else if(typeof _natAudio!=="undefined"&&_natAudio){clearInterval(_natTimer);_natAudio.pause()}}catch(e){}if(_recPendingClear)_recPendingClear();if(activeRec){try{activeRec.abort()}catch(e){}activeRec=null}}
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
let view="home",detail=null; /* detail: {kind:"scn"|"unit"|"read",id} da tela aberta, p/ manter o lugar ao trocar de idioma */
function toast(t){const el=document.getElementById("toast");el.textContent=t;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("on"),1800)}
function syncNav(){const cur=view==="scn"?"talk":view==="unit"||view==="lesson"?"vocab":view==="read"?"read":homeTab;
  document.querySelectorAll("#bottomNav [data-nav]").forEach(b=>{const on=b.dataset.nav===cur;b.classList.toggle("on",on);
    if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})}
document.querySelectorAll("#bottomNav [data-nav]").forEach(b=>b.onclick=()=>{
  if(view==="home"&&homeTab===b.dataset.nav){top0();return}
  stopAll();homeTab=b.dataset.nav;renderHome()});
document.getElementById("homeBtn").onclick=()=>{stopAll();homeTab="talk";renderHome()};
document.getElementById("langBtn").onclick=()=>openCover();
function top0(){window.scrollTo({top:0})}
function scrollEnd(){requestAnimationFrame(()=>window.scrollTo({top:document.body.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}))}

let filt="all",openLv=null; /* níveis abertos da trilha; null = abre o da próxima conversa */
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
  const doneCount=PATH.filter(isDone).length,ns=nextScn(),nu=nextUnit();
  const FIL={all:()=>true,life:s=>s.cat==="life",work:s=>s.cat!=="life",vib:s=>s.vib};
  const list=PATH.filter(FIL[filt]);
  if(!openLv)openLv={[ns?ns.lv:1]:true};
  let lvHTML="";
  for(let lv=1;lv<=5;lv++){const ss=list.filter(s=>s.lv===lv);if(!ss.length)continue;const open=!!openLv[lv];
    lvHTML+=`<h3 style="margin:0"><button type="button" class="lvh" data-lv="${lv}" aria-expanded="${open}"><span>Nível ${lv} · ${LEVELS[lv][0]}</span><span class="lvc">${ss.filter(isDone).length} de ${ss.length}</span><span class="chev" aria-hidden="true">›</span></button></h3>
     <div class="lv-body" ${open?"":"hidden"}><p class="sec-d">${LEVELS[lv][1]}</p><div class="list">${ss.map(s=>scnRow(s,s===ns?"Próxima":"")).join("")}</div></div>`}
  const F=[["all","Tudo"],["life","Dia a dia"],["work","Trabalho"],["vib","Vibração"]];
  app.innerHTML=`
  ${homeHead()}
  ${goalHTML()}
  <h2 class="sec">Continue de onde parou</h2>
  <p class="sec-d">A próxima conversa e a próxima unidade de vocabulário, na ordem da trilha.</p>
  ${ns||nu?`<div class="list">${ns?scnRow(ns,"Próxima"):""}${nu?unitRow(nu,"Vocabulário · Nível "+nu.lv):""}</div>`:`<div class="warnbox">Você concluiu a trilha inteira. Repita as conversas escolhendo outras respostas.</div>`}
  <h2 class="sec">Trilha de conversas</h2>
  <p class="sec-d">Do nível 1 ao 5: frases mais longas, novos tempos verbais e situações mais difíceis a cada etapa. Há conversas de análise de vibração em todos os níveis. ${doneCount} de ${PATH.length} concluídas.</p>
  <div class="topics" role="group" aria-label="Filtrar conversas">${F.map(([k,l])=>`<button class="topic" data-f="${k}" aria-pressed="${filt===k}">${l}</button>`).join("")}</div>
  ${lvHTML}`;
  bindHead();syncNav();
  app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>renderScenario(b.dataset.s));
  app.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>renderUnit(b.dataset.u));
  app.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filt=b.dataset.f;
    openLv=filt==="all"?null:{1:true,2:true,3:true,4:true,5:true}; /* filtrando, mostra todos os níveis */
    const y=window.scrollY;renderHome(true);window.scrollTo({top:y})});
  app.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{const lv=b.dataset.lv,body=b.closest("h3").nextElementSibling;
    const open=body.hidden;body.hidden=!open;b.setAttribute("aria-expanded",open);openLv[lv]=open});
}

/* ---------- Conversas roteirizadas ---------- */
function themBubble(en,pt){const d=document.createElement("div");d.className="msg them";
  d.innerHTML=`<div lang="${LANG}">${esc(disp(en))}</div><div class="pt">${esc(pt||"")}</div><div class="acts">
   <button class="chip" data-a="play">${spkSVG()} Ouvir</button><button class="chip" data-a="again">Ouvir de novo</button>${pt?`<button class="chip" data-a="pt">Tradução</button>`:""}</div>`;
  d.querySelector('[data-a="play"]').onclick=()=>speak(en);d.querySelector('[data-a="again"]').onclick=()=>speakRepeat(en);
  const t=d.querySelector('[data-a="pt"]');if(t)t.onclick=()=>d.classList.toggle("showpt");return d}
function meBubble(text){const d=document.createElement("div");d.className="msg me";d.lang=LANG;d.textContent=disp(text);return d}

function renderScenario(id){view="scn";detail={kind:"scn",id};stopAll();top0();syncNav();
  const s=SCENARIOS.find(x=>x.id===id);let node=s.start,turns=0,sims=[],xp=0;
  app.innerHTML=`<div class="sub"><button class="back">Voltar</button><div><h1>${esc(s.title)}</h1><div class="who">Com ${esc(s.partner)}, ${esc(s.role)} · Nível ${s.lv} · ${s.level}</div></div></div>
   <div class="ctx">${esc(s.ctx)}</div><div class="chat" id="chat"></div><div id="turn"></div>`;
  app.querySelector(".back").onclick=()=>{stopAll();homeTab="talk";renderHome()};
  const chat=document.getElementById("chat"),turn=document.getElementById("turn");
  function show(nid){const n=s.nodes[nid];if(n.say){chat.appendChild(themBubble(n.say,n.pt));speak(n.say)}const hasW=n.replies.some(r=>r.wrong);
    turn.innerHTML=`<div class="turn"><h3>${hasW?`Sua vez: escolha a resposta que combina com a conversa e diga ${L.inLang}`:`Sua vez: diga uma destas respostas ${L.inLang}`}</h3>
      ${n.replies.map((r,i)=>`<div class="opt" data-i="${i}" role="button" tabindex="0" aria-label="Ouvir a resposta: ${esc(disp(r.en))}"><span class="e" lang="${LANG}">${esc(disp(r.en))}</span><span class="p">${esc(r.pt)}</span>
       <span class="oa"><button class="chip" data-a="hear">${spkSVG()} Ouvir</button><button class="chip" data-a="pt" aria-pressed="false">Tradução</button></span></div>`).join("")}
      <div id="sz"></div><div id="res"></div></div>`;
    turn.querySelectorAll(".opt").forEach(o=>{const r=n.replies[+o.dataset.i];
      const tb=o.querySelector('[data-a="pt"]');tb.onclick=()=>{const on=o.classList.toggle("showpt");tb.setAttribute("aria-pressed",on)};
      o.querySelector('[data-a="hear"]').onclick=()=>speak(r.en);
      o.onclick=e=>{if(!e.target.closest("button"))speak(r.en)}; /* tocar na resposta também ouve */
      o.onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&!e.target.closest("button")){e.preventDefault();speak(r.en)}}});
    const res=turn.querySelector("#res");
    const gen=screenGen;let fails=0;
    function accept(m){
      zone.disable(true);turns++;sims.push(m.sim);const gain=m.sim>=.8?15:10;xp+=gain;addXP(gain);
      chat.appendChild(meBubble(m.said));
      const fb=document.createElement("div");fb.className="fb";fb.innerHTML=gaugeHTML(m.sim)+(m.sim<.9?`<div style="margin-top:6px">Modelo: ${wordsHTML(m.said,m.r.en)}</div>`:"");chat.appendChild(fb);
      turn.innerHTML="";toast(`+${gain} XP`);scrollEnd();
      turnTimer=setTimeout(()=>{if(gen!==screenGen)return;if(m.r.next==="END")finish();else{node=m.r.next;show(node);scrollEnd()}},1300);}
    const zone=speakZone(turn.querySelector("#sz"),(cands,text,meta)=>{
      const m=matchReply(cands,n.replies);
      if(!m||!m.ok){fails++;const unsure=meta&&meta.confidence>0&&meta.confidence<.5;
        /* depois de 2 falhas, não trava a conversa no reconhecedor: dá para
           seguir tocando, ouvindo a frase natural ao continuar */
        const escape=fails>=2&&m&&!m.r.wrong;
        res.innerHTML=`<div class="warnbox">${unsure?"Não ouvi com certeza.":"Entendi:"} “${esc(disp(text))}”. ${m&&m.score>=.35?`Você quis dizer: <b>${esc(disp(m.r.en))}</b>? Toque no microfone e repita.`:`Isso ainda não responde a ${esc(s.partner)}. ${m?`A mais próxima é: <b>${esc(disp(m.r.en))}</b>.`:""} Tente de novo.`}${escape?`<div style="margin-top:10px"><button class="btn ghost" id="useOpt">Continuar com esta resposta</button></div>`:""}</div>`;
        if(escape)res.querySelector("#useOpt").onclick=()=>{speak(m.r.en);accept(m)};
        return}
      if(m.r.wrong){res.innerHTML=`<div class="warnbox">Boa pronúncia, mas “${esc(disp(m.r.en))}” é de outro momento da conversa e não responde ao que ${esc(s.partner)} disse agora. Ouça de novo e escolha outra opção.</div>`;return}
      accept(m);
    });
    scrollEnd();}
  function finish(){const avg=sims.length?sims.reduce((a,b)=>a+b,0)/sims.length:0;addXP(30);xp+=30;
    const pr=PR().scn;pr[s.id]={done:true,best:Math.max((pr[s.id]&&pr[s.id].best)||0,Math.round(avg*100))};save();
    const dev=deviation(avg),[z,zl]=zoneOf(dev);
    const pi=PATH.indexOf(s),nx=PATH.slice(pi+1).find(x=>!isDone(x))||PATH.slice(0,pi).find(x=>!isDone(x))||null;
    turn.innerHTML=`<div class="turn sum"><h2>Conversa concluída</h2>${Object.values(s.nodes).some(n=>n.replies.filter(r=>!r.wrong).length>1)?`<p class="note">Na próxima vez, escolha outras respostas: a conversa segue por outro caminho.</p>`:`<p class="note">Repita a conversa para ganhar fluência: ela também está no modo leitura.</p>`}
     ${nx&&nx.lv>s.lv?`<span class="lvup">Próximo passo: Nível ${nx.lv} · ${LEVELS[nx.lv][0]}</span>`:""}
     <div class="kpis"><div><b>${turns}</b><span>falas suas</span></div><div><b>${dev}</b><span>desvio médio (mm/s)</span></div><div><b>+${xp}</b><span>XP</span></div></div>
     <p><span class="zone ${z}">${zl}</span></p>
     <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">${nx?`<button class="btn" id="nextS">Próxima: ${esc(nx.title)}</button>`:""}<button class="btn ghost" id="again">Repetir conversa</button><button class="btn ghost" id="home2">Voltar ao início</button></div></div>`;
    if(nx)document.getElementById("nextS").onclick=()=>renderScenario(nx.id);
    document.getElementById("again").onclick=()=>renderScenario(s.id);document.getElementById("home2").onclick=()=>{homeTab="talk";renderHome()};scrollEnd()}
  show(node);
}

/* ---------- Vocabulário ---------- */
function renderUnit(id){view="unit";detail={kind:"unit",id};stopAll();top0();syncNav();const u=UNITS.find(x=>x.id===id),w=PR().words;
  app.innerHTML=`<div class="sub"><button class="back">Voltar</button><div><h1>${esc(u.title)}</h1><div class="who">Nível ${u.lv} · ${LEVELS[u.lv][0]} · ${esc(u.d)}</div></div></div>
  <button class="btn wide" id="go" style="margin:10px 0 6px">Começar lição falada</button>
  <div class="terms">${u.terms.map((t,i)=>{const c=Math.min(3,w[u.id+":"+i]||0);return `<div class="term"><button class="iconbtn" data-i="${i}" aria-label="Ouvir ${esc(t[0])}">${spkSVG()}</button>
   <div class="tx"><b lang="${LANG}">${esc(disp(t[0]))}</b><div class="tp">${esc(t[1])} · <i lang="${LANG}">${esc(disp(t[2]))}</i></div></div>
   <div class="dots" title="${c} de 3 acertos">${[0,1,2].map(k=>`<i class="${k<c?"f":""}"></i>`).join("")}</div></div>`}).join("")}</div>`;
  app.querySelector(".back").onclick=()=>{homeTab="vocab";renderHome()};
  app.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const t=u.terms[+b.dataset.i],gen=++_vocabGen;speak(t[0]).then(()=>{if(gen===_vocabGen)speak(t[2])})});
  document.getElementById("go").onclick=()=>renderLesson(u.id);
}
function renderLesson(uid){view="lesson";detail={kind:"unit",id:uid};stopAll();top0();syncNav();const u=UNITS.find(x=>x.id===uid),W=PR().words;
  /* ordem fixa: termos na sequência da unidade, primeiro os ainda não dominados.
     O exercício sobe de nível com o termo: 0 acertos = repetir a palavra, 1 = repetir a frase, 2+ = falar de memória */
  const cnt=i=>W[u.id+":"+i]||0,all=u.terms.map((t,i)=>i),pend=all.filter(i=>cnt(i)<3);
  const idx=[...pend,...all.filter(i=>cnt(i)>=3)].slice(0,8);
  const items=idx.map(i=>({i,kind:cnt(i)===0?"repeat":cnt(i)===1?"sentence":"recall"}));
  let pos=0,okc=0,xp=0,sims=[];
  function step(){if(pos>=items.length)return end();const it=items[pos],t=u.terms[it.i];
    const target=it.kind==="sentence"?t[2]:t[0];
    const head=it.kind==="repeat"?`<div class="kind">Ouça e repita</div><div class="big" lang="${LANG}">${esc(disp(t[0]))}</div><div class="ptl">${esc(t[1])}</div>`
      :it.kind==="sentence"?`<div class="kind">Ouça e repita a frase</div><div class="sent" lang="${LANG}">${esc(disp(t[2]))}</div><div class="ptl">${esc(t[3])}</div>`
      :`<div class="kind">Fale ${L.inLang}</div><div class="big">${esc(t[1])}</div><div class="ptl">Exemplo: ${esc(t[3])}</div>`;
    app.innerHTML=`<div class="lprog"><button class="back">Sair</button><div class="track"><i style="width:${pos/items.length*100}%"></i></div><span class="note">${pos+1}/${items.length}</span></div>
     <div class="card">${head}
      <div class="listen">${it.kind==="recall"?`<button class="chip" id="hint">Dica: ouvir</button>`:`<button class="chip" id="pl">${spkSVG()} Ouvir</button><button class="chip" id="sl">Ouvir de novo</button>`}</div>
      <div id="sz"></div><div id="res"></div></div>`;
    app.querySelector(".back").onclick=()=>{stopAll();renderUnit(uid)};
    if(it.kind!=="recall"){document.getElementById("pl").onclick=()=>speak(target);document.getElementById("sl").onclick=()=>speakRepeat(target);speak(target)}
    else document.getElementById("hint").onclick=()=>speak(t[0]);
    const res=document.getElementById("res");let tries=0;
    const zone=speakZone(document.getElementById("sz"),(cands,text,meta)=>{tries++;
      let best=0,said=cands[0];for(const c of cands){const s=similarity(c,target);if(s>best){best=s;said=c}}
      const pass=best>=.5;
      res.innerHTML=gaugeHTML(best)+`<div style="margin:8px 0 4px" class="note">Você disse: “${esc(disp(said))}”</div>`+wordsHTML(said,target)+
        `<div style="display:flex;gap:10px;justify-content:center;margin-top:14px">${pass?`<button class="btn" id="nx">Continuar</button>`:`<button class="btn ghost" id="sk">Pular</button>`}</div>
        ${pass?"":`<div class="note" style="margin-top:8px">${meta&&meta.confidence>0&&meta.confidence<.5?"Não ouvi com certeza — ":""}Ouça de novo e repita. ${tries>=2?"Se preferir, pule e volte depois.":""}</div>`}`;
      if(pass){zone.disable(true);const key=u.id+":"+it.i;W[key]=(W[key]||0)+1;okc++;sims.push(best);const g=best>=.85?10:6;xp+=g;addXP(g);toast(`+${g} XP`);
        document.getElementById("nx").onclick=()=>{pos++;step()};speak(target)}
      else{document.getElementById("sk").onclick=()=>{sims.push(best);pos++;step()};if(it.kind==="recall")speak(t[0])}
    });}
  function end(){top0();addXP(10);xp+=10;const nxU=unitMastered(u)===u.terms.length?UNIT_PATH.slice(UNIT_PATH.indexOf(u)+1).find(x=>unitMastered(x)<x.terms.length):null;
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
function openCover(){stopAll();const c=document.getElementById("cover");
  c.hidden=false;requestAnimationFrame(()=>c.classList.remove("out"));
  document.body.classList.add("cover-on");document.querySelector(".top").setAttribute("inert","");app.setAttribute("inert","");
  renderCoverLangs();try{c.focus({preventScroll:true})}catch(e){}}
function closeCover(lang){const c=document.getElementById("cover");
  const changed=lang!==LANG,y=window.scrollY,d=detail;
  setLang(lang);save();if(changed){filt="all";openLv=null}
  /* mantém a seção (e a tela aberta, se existir no outro idioma) ao trocar de idioma */
  if(d&&d.kind==="scn"&&SCENARIOS.some(s=>s.id===d.id))renderScenario(d.id);
  else if(d&&d.kind==="unit"&&UNITS.some(u=>u.id===d.id))renderUnit(d.id);
  else if(d&&d.kind==="read"&&L.R&&L.R.some(t=>t.id===d.id))renderReader(d.id);
  else{renderHome(true);window.scrollTo({top:y})}
  c.classList.add("out");document.body.classList.remove("cover-on");document.querySelector(".top").removeAttribute("inert");app.removeAttribute("inert");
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
/* leitura: cada personagem já tem sua voz natural gravada no arquivo do
   diálogo; speakAs toca o segmento da fala (ver speakReadLine) */
function speakAs(t,si){return speakReadLine(t,si)}
function isRead(t){const r=PR().read[t.id];return !!(r&&r.done)}
function nextText(){return L.RPATH.find(t=>!isRead(t))||null}

/* cabeçalho comum das seções (a navegação fica na barra inferior) */
function homeHead(){const desc={talk:"Siga a trilha: as conversas começam simples e sobem de nível. Você ouve, responde em voz alta e a conversa segue o que você disse.",
    read:"Diálogos que sobem de nível, do dia a dia à análise de vibração. Toque numa palavra ou selecione um trecho para ver a tradução.",
    vocab:"Frases e termos para ouvir e repetir, do dia a dia à análise de vibração.",
    settings:"Voz, como responder e o seu progresso."}[homeTab]||"";
  return `<section class="hello">
    <div class="lang-pill">${flagGear(LANG,22,"pill")} <span>Aprendendo ${L.name.toLowerCase()}</span> <button class="linkbtn" id="chLang">trocar</button></div>
    <h1>${L.hello}</h1>
    <p>${desc}</p>
  </section>`}
function bindHead(){const c=document.getElementById("chLang");if(c)c.onclick=()=>openCover()}
function goalHTML(){const today=P.days[dayKey()]||0,pct=Math.min(100,Math.round(today/GOAL*100));
  return `<div class="goal"><div class="goal-row"><span>Meta do dia</span><span>${today} de ${GOAL} XP</span></div><div class="track"><i style="width:${pct}%"></i></div></div>`}
function bookSVG(){return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>`}
function textRow(t,mark){const d=isRead(t);return `
    <button class="row ${d?"done":""}" data-r="${t.id}"><span class="av">${bookSVG()}</span>
     <span class="tx"><span class="tt" lang="${LANG}">${esc(t.title)}</span><span class="dd" style="display:block">${CAT_LABEL[t.cat]} · ${esc(t.pt)} · ${esc(t.sp[0][0])} e ${esc(t.sp[1][0])}</span></span>
     <span class="tag ${d?"ok":mark?"nx":""}">${d?"Lido":mark||("Nível "+t.lv)}</span></button>`}
function renderReadList(){view="home";detail=null;closeSheet();
  const nt=nextText(),saved=PR().saved;
  let lvHTML="";for(let lv=1;lv<=5;lv++){const ts=L.RPATH.filter(t=>t.lv===lv);if(!ts.length)continue;
    lvHTML+=`<h3 class="lvh"><span>Nível ${lv} · ${LEVELS[lv][0]}</span><span class="lvc">${ts.filter(isRead).length} de ${ts.length}</span></h3><div class="list">${ts.map(t=>textRow(t,t===nt?"Próximo":"")).join("")}</div>`}
  app.innerHTML=`${homeHead()}
  ${goalHTML()}
  <h2 class="sec">Continue lendo</h2>
  ${nt?`<div class="list">${textRow(nt,"Próximo")}</div>`:`<div class="warnbox">Você leu todos os diálogos. Releia os de nível mais alto para fixar o vocabulário.</div>`}
  <h2 class="sec">Diálogos por nível</h2>
  <p class="sec-d">Dia a dia, manutenção e vibração em todos os níveis, com situações diferentes das do modo Conversar. ${L.RPATH.filter(isRead).length} de ${L.RPATH.length} lidos.</p>
  ${lvHTML}
  <h2 class="sec">Minhas palavras</h2>
  <p class="sec-d">${saved.length?`${saved.length} ${saved.length===1?"palavra ou expressão salva":"palavras e expressões salvas"} durante a leitura.`:"Na leitura, toque numa palavra ou selecione um trecho e use “Salvar” para guardar aqui."}</p>
  ${saved.length?`<div class="terms">${saved.map((w,i)=>`<div class="term"><button class="iconbtn" data-sv="${i}" aria-label="Ouvir ${esc(w.t)}">${spkSVG()}</button>
     <div class="tx"><b lang="${LANG}">${esc(w.t)}</b><div class="tp">${esc(w.tr)}${w.src?` · <i>${esc(w.src)}</i>`:""}</div></div>
     <button class="iconbtn" data-del="${i}" aria-label="Remover ${esc(w.t)}">×</button></div>`).join("")}</div>`:""}`;
  bindHead();syncNav();
  app.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>renderReader(b.dataset.r));
  app.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>speakSaved(saved[+b.dataset.sv]));
  app.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const y=window.scrollY;saved.splice(+b.dataset.del,1);save();renderReadList();window.scrollTo({top:y})});
}

/* ---------- vocabulário (seção própria) ---------- */
function renderVocabList(){view="home";detail=null;closeSheet();
  const nu=nextUnit();
  app.innerHTML=`${homeHead()}
  ${goalHTML()}
  <h2 class="sec">Continue de onde parou</h2>
  ${nu?`<div class="list">${unitRow(nu,"Vocabulário · Nível "+nu.lv)}</div>`:`<div class="warnbox">Você dominou todas as unidades. Repita as lições para manter a fluência.</div>`}
  <h2 class="sec">Vocabulário falado</h2>
  <p class="sec-d">${L.vocabD} Cada termo fica dominado depois de 3 acertos.</p>
  <div class="list">${UNIT_PATH.map(u=>unitRow(u,"Nível "+u.lv)).join("")}</div>`;
  bindHead();syncNav();
  app.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>renderUnit(b.dataset.u));
}

/* ---------- ajustes (seção própria; mesmos controles de antes) ---------- */
function renderSettings(){view="home";detail=null;closeSheet();
  app.innerHTML=`${homeHead()}
  <h2 class="sec">Ajustes</h2>
  <div class="settings" style="margin-top:6px">
    <div class="note">A voz é sempre natural, na velocidade original da gravação, em inglês e em espanhol.</div><div><button class="btn ghost" id="setSample">Ouvir a voz</button></div>
    <label>Como responder <select id="setMode"><option value="mic">Microfone do app</option><option value="dict">Ditado do teclado</option></select></label>
    <div class="note">Para falar, permita o microfone quando o navegador pedir (no iPhone, use o Safari; no computador, Chrome ou Edge). O medidor de “desvio” funciona como um alarme de vibração: até 20 mm/s a pronúncia está normal, acima de 25 mm/s é alarme e vale repetir.</div>
    <div class="note">O progresso de cada idioma fica guardado neste navegador. Para levar para outro aparelho, salve um arquivo aqui e carregue no outro.</div>
    <div class="note">Versão 2026-12-18 · vocabulário novo</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost" id="bkSave">Salvar progresso</button><button class="btn ghost" id="bkLoad">Carregar progresso</button><input type="file" id="bkFile" accept=".json,application/json" hidden></div>
  </div>`;
  bindHead();syncNav();
  document.getElementById("bkSave").onclick=()=>{const b=new Blob([JSON.stringify(P,null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="shop-floor-progresso-"+dayKey()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  const bf=document.getElementById("bkFile");document.getElementById("bkLoad").onclick=()=>bf.click();
  bf.onchange=()=>{const f=bf.files[0];if(!f)return;f.text().then(t=>{const o=JSON.parse(t);if(typeof o!=="object"||typeof o.xp!=="number")throw 0;
    P=migrate({...o,lang:LANG});save();refreshStats();renderHome();toast("Progresso carregado")}).catch(()=>toast("Arquivo inválido"))};
  document.getElementById("setSample").onclick=()=>speakSample();
  const md=document.getElementById("setMode");md.value=P.settings.typeMode?"dict":"mic";md.onchange=()=>{P.settings.typeMode=md.value==="dict";save()};
}

/* ---------- leitor ---------- */
let RD=null;
function renderReader(id){view="read";detail={kind:"read",id};stopAll();top0();syncNav();const t=L.R.find(x=>x.id===id);
  const toks=[];
  const body=t.s.map(([s,p,who],si)=>{let ti=0;toks[si]=rtok(s);
    const inner=s.split(/([\p{L}\p{N}'’-]+)/u).map((part,j)=>j%2?`<span class="w" data-s="${si}" data-t="${ti++}" role="button" tabindex="0" aria-label="Ver a palavra ${esc(disp(part))}">${esc(disp(part))}</span>`:esc(part)).join("");
    return `<div class="dl ${who?"r":"l"}"><div class="dwho">${esc(t.sp[who][0])}</div><div class="bub"><span class="rs" data-s="${si}">${inner}<span class="spt" lang="pt-BR">${esc(p)}</span></span></div></div>`}).join("");
  RD={t,toks};
  const i=L.RPATH.indexOf(t),nx=L.RPATH.slice(i+1).find(x=>!isRead(x))||null;
  app.innerHTML=`<div class="sub"><button class="back">Voltar</button><div><h1 lang="${LANG}">${esc(t.title)}</h1><div class="who">${esc(t.pt)} · Nível ${t.lv} · ${LEVELS[t.lv][0]} · ${CAT_LABEL[t.cat]}</div></div></div>
   <div class="ctx">${esc(t.ctx)}<br><b>${esc(t.sp[0][0])}</b>, ${esc(t.sp[0][1])} · <b>${esc(t.sp[1][0])}</b>, ${esc(t.sp[1][1])}</div>
   <div class="rtools"><button class="chip" id="rPlay">${spkSVG()} Ouvir o diálogo</button><button class="chip" id="rPt" aria-pressed="false">Mostrar tradução das frases</button></div>
   <p class="note">Toque numa palavra para ver a tradução, ou selecione um trecho arrastando o dedo ou o mouse.</p>
   <article class="reader dlg" id="reader" lang="${LANG}">${body}</article>
   <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
    <button class="btn" id="rDone">${isRead(t)?"Lido · voltar à lista":"Terminei a leitura"}</button>
    ${nx?`<button class="btn ghost" id="rNext">Próximo: ${esc(nx.title)}</button>`:""}</div>`;
  const rd=document.getElementById("reader");
  app.querySelector(".back").onclick=()=>{stopAll();homeTab="read";renderHome()};
  const ptb=document.getElementById("rPt");ptb.onclick=()=>{const on=rd.classList.toggle("showpt");ptb.setAttribute("aria-pressed",on);ptb.textContent=on?"Esconder tradução":"Mostrar tradução das frases"};
  const pb=document.getElementById("rPlay");
  pb.onclick=async()=>{if(pb.dataset.on){stopAll();return}
    const run=++readRun;pb.dataset.on="1";pb.innerHTML="Parar";
    for(let si=0;si<t.s.length;si++){if(run!==readRun)break;const el=rd.querySelector(`.rs[data-s="${si}"]`);el.classList.add("reading");
      await speakAs(t,si);el.classList.remove("reading")}
    if(run===readRun){readRun++}delete pb.dataset.on;pb.innerHTML=`${spkSVG()} Ouvir o diálogo`};
  rd.addEventListener("keydown",e=>{const w=e.target.closest(".w");if(!w||(e.key!=="Enter"&&e.key!==" "))return;e.preventDefault();showWord(+w.dataset.s,+w.dataset.t)});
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
function showWord(si,ti){if(!RD)return;const {t,toks}=RD,els=wordEls(si),w=els[ti].textContent,k=toks[si][ti];
  const tr=lookupWord(k),ph=findPhrase(toks[si],ti,t.tm);
  clearHl();els[ti].classList.add("hl");
  const phText=ph?els.slice(ph.st,ph.st+ph.len).map(e=>e.textContent).join(" "):"";
  openSheet(`<div class="sh-head"><b lang="${LANG}">${esc(w)}</b><button class="sh-x" aria-label="Fechar">×</button></div>
   <div class="sh-tr">${tr?esc(tr):"Sem tradução isolada. Veja a frase abaixo."}</div>
   ${ph?`<span class="lab">Expressão</span><div class="sh-ph"><b lang="${LANG}">${esc(phText)}</b> = ${esc(ph.tr)}</div>`:""}
   <span class="lab">Fala de ${esc(t.sp[t.s[si][2]][0])}</span><div class="sh-sent"><div lang="${LANG}">${esc(disp(t.s[si][0]))}</div><div class="muted">${esc(t.s[si][1])}</div></div>
   <div class="sh-acts"><button class="chip" data-a="hw">${spkSVG()} Ouvir</button><button class="chip" data-a="hs">${spkSVG()} Ouvir a frase</button>
    ${tr?`<button class="chip" data-a="sw">Salvar palavra</button>`:""}${ph?`<button class="chip" data-a="sp">Salvar expressão</button>`:""}</div>`,
   {hw:()=>speakReadWord(si,ti),hs:()=>speakAs(t,si),sw:()=>saveItem(w,tr),sp:()=>saveItem(phText,ph.tr)})}
function showSel(ws){if(!RD)return;const {t,toks}=RD;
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
   {hs:()=>speakReadSel(bySent),sv:()=>saveItem(text,saveTr)})}
function openSheet(html,acts){let sh=document.getElementById("sheet");
  if(!sh){sh=document.createElement("div");sh.id="sheet";sh.className="sheet";sh.setAttribute("role","dialog");sh.setAttribute("aria-label","Tradução");document.body.appendChild(sh)}
  sh.innerHTML=`<div class="sheet-in">${html}</div>`;sh.hidden=false;document.body.classList.add("sheet-on");
  sh.querySelector(".sh-x").onclick=closeSheet;
  sh.querySelectorAll("[data-a]").forEach(b=>{const f=acts[b.dataset.a];if(f)b.onclick=f})}
function closeSheet(){const sh=document.getElementById("sheet");if(sh)sh.hidden=true;document.body.classList.remove("sheet-on");clearHl()}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()});
let selT=null;
document.addEventListener("selectionchange",()=>{clearTimeout(selT);selT=setTimeout(()=>{
  if(view!=="read")return;const rd=document.getElementById("reader"),sel=getSelection();
  if(!rd||!sel||!sel.rangeCount||sel.isCollapsed)return;const rg=sel.getRangeAt(0);
  if(!rd.contains(rg.commonAncestorContainer))return;
  const ws=[...rd.querySelectorAll(".w")].filter(w=>rg.intersectsNode(w)&&w.textContent.trim());
  if(ws.length>=2)showSel(ws);else if(ws.length===1)showWord(+ws[0].dataset.s,+ws[0].dataset.t)},380)});
const _stopAll=stopAll;stopAll=function(){readRun++;const pb=document.getElementById("rPlay");if(pb&&pb.dataset.on){delete pb.dataset.on;pb.innerHTML=`${spkSVG()} Ouvir o diálogo`}document.querySelectorAll(".rs.reading").forEach(x=>x.classList.remove("reading"));closeSheet();_stopAll()};
const _renderHome=renderHome;renderHome=function(keep){closeSheet();
  if(homeTab==="read"){view="home";if(keep!==true)top0();return renderReadList()}
  if(homeTab==="vocab"){view="home";if(keep!==true)top0();return renderVocabList()}
  if(homeTab==="settings"){view="home";if(keep!==true)top0();return renderSettings()}
  detail=null;return _renderHome(keep)};
document.getElementById("coverArt").innerHTML=coverArt();
setLang(P.lang);refreshStats();renderHome();openCover();

window.__bootDone=true;
;(function(){var b=document.getElementById("bootMsg");if(b&&b.textContent.indexOf("Carregando")===0)b.remove()})();
