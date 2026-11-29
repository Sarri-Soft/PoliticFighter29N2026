/* ---------------- Joc en línia (sales amb codi, Supabase Realtime) ---------------- */
const NETCFG={url:'https://nttmojdapmseghvhdkcq.supabase.co',key:'sb_publishable_FCe3iwSXvI5ieX88_E4uTQ_cKzrsXv0',lib:'vendor/supabase.js',rate:1/10};
const NETMODE=(()=>{try{return new URLSearchParams(location.search).get('net')||'';}catch(e){return'';}})();
const NET_OK=NETMODE==='local'||!/claude/i.test(location.hostname||'');
const NETS={room:null,role:null,code:'',id:'',peer:null,last:0,lost:false,quitAsk:false,ready:false,otherReady:null,selA:null,snap:null,sq:[],sendT:0,kaT:0,rin:null,gin:null,status:'',p2p:null,dc:null,stq:0,stqIn:0,inq:0,inqIn:0};
let SBCLIENT=null;
function loadScript(src){return new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(new Error('load'));document.head.appendChild(s);});}
async function sbClient(){if(SBCLIENT)return SBCLIENT;if(!window.supabase)await loadScript(window.__SBLIB?URL.createObjectURL(new Blob([window.__SBLIB],{type:'text/javascript'})):NETCFG.lib);SBCLIENT=window.supabase.createClient(NETCFG.url,NETCFG.key,{auth:{persistSession:false,autoRefreshToken:false},realtime:{params:{eventsPerSecond:50}}});return SBCLIENT;}
/* codi d'amic: 4 xifres, sense lletres que es puguin confondre amb números */
function netCode(){return String(Math.floor(Math.random()*10000)).padStart(4,'0');}
/* sala: dues implementacions amb la mateixa interfície */
async function openRoom(code,role,h){const id=Math.random().toString(36).slice(2,10);
  if(NETMODE==='local'){const bc=new BroadcastChannel('pf29n-'+code),peers=new Map();const now=()=>performance.now();
    const emit=()=>h.peers([{id,role}].concat([...peers.values()].map(p=>({id:p.id,role:p.role}))));
    bc.onmessage=ev=>{const m=ev.data;if(m.k==='hi'){const known=peers.has(m.id);peers.set(m.id,{id:m.id,role:m.role,t:now()});if(!known){bc.postMessage({k:'hi',id,role});emit();}}else if(m.k==='bye'){peers.delete(m.id);emit();}else if(m.k==='m')h.msg(m.e,m.d);};
    const hb=setInterval(()=>{bc.postMessage({k:'hi',id,role});let ch=false;for(const [k,p] of peers)if(now()-p.t>4000){peers.delete(k);ch=true;}if(ch)emit();},1000);
    setTimeout(()=>{h.status('SUBSCRIBED');bc.postMessage({k:'hi',id,role});emit();},50);
    return{id,send:(e,d)=>bc.postMessage({k:'m',e,d}),leave:()=>{clearInterval(hb);try{bc.postMessage({k:'bye',id});bc.close();}catch(_){}}};}
  const sb=await sbClient();
  const ch=sb.channel('pf29n-'+code,{config:{broadcast:{self:false,ack:false},presence:{key:id}}});
  ch.on('broadcast',{event:'m'},msg=>{const p=msg&&msg.payload;if(p)h.msg(p.e,p.d);});
  ch.on('presence',{event:'sync'},()=>{const st=ch.presenceState(),out=[];for(const k in st){const a=st[k];if(a&&a[0])out.push({id:a[0].id||k,role:a[0].role});}h.peers(out);});
  let closed=false;/* en sortir de la sala no s'ha d'interpretar el tancament com un error */
  ch.subscribe(async status=>{if(closed)return;h.status(status);if(status==='SUBSCRIBED'){try{await ch.track({id,role});}catch(e){}}});
  return{id,send:(e,d)=>{try{ch.send({type:'broadcast',event:'m',payload:{e,d}});}catch(_){}},leave:()=>{closed=true;try{ch.untrack();}catch(_){}try{sb.removeChannel(ch);}catch(_){}}};}
function netSend(e,d){const m=Object.assign({from:NETS.id},d||{});
  if(NETS.dc&&P2PEV.has(e)&&NETS.dc.readyState==='open'){try{NETS.dc.send(JSON.stringify({e,d:m}));return;}catch(_){}}
  if(NETS.room)NETS.room.send(e,m);}
/* ---- connexió directa entre els dos jugadors (WebRTC) ----
   Supabase només serveix perquè es trobin: s'hi envien l'oferta, la resposta i els candidats de connexió.
   Quan el canal directe és obert, l'estat del combat i les tecles hi van per dins: sense límit de missatges,
   30 estats per segon i les tecles a l'instant. Si la xarxa no deixa obrir-lo, tot continua passant pel servidor. */
const RTCCFG={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}]};
const P2PEV=new Set(['st','in']);
function p2pClose(){const P=NETS.p2p;NETS.p2p=null;NETS.dc=null;if(P){try{if(P.dc)P.dc.close();}catch(_){}try{P.pc.close();}catch(_){}}}
function p2pNew(peer){p2pClose();if(!window.RTCPeerConnection)return null;
  let pc;try{pc=new RTCPeerConnection(RTCCFG);}catch(_){return null;}
  const P={pc,dc:null,peer,ice:[]};NETS.p2p=P;
  pc.onicecandidate=e=>{if(e.candidate&&NETS.p2p===P)netSend('ice',{to:P.peer,c:e.candidate.toJSON()});};
  pc.onconnectionstatechange=()=>{if((pc.connectionState==='failed'||pc.connectionState==='closed')&&NETS.p2p===P)NETS.dc=null;};
  return P;}
function p2pWire(P,dc){P.dc=dc;dc.onopen=()=>{if(NETS.p2p===P)NETS.dc=dc;};dc.onclose=()=>{if(NETS.dc===dc)NETS.dc=null;};
  dc.onmessage=ev=>{let m;try{m=JSON.parse(ev.data);}catch(_){return;}if(m&&m.e&&m.d)netMsg(m.e,m.d);};}
function p2pFlush(P){const q=P.ice.splice(0);q.forEach(c=>P.pc.addIceCandidate(c).catch(()=>{}));}
async function p2pOffer(peer){const P=p2pNew(peer);if(!P)return;
  p2pWire(P,P.pc.createDataChannel('pf',{ordered:false,maxRetransmits:0}));
  try{await P.pc.setLocalDescription(await P.pc.createOffer());netSend('rtc',{to:peer,sdp:P.pc.localDescription.toJSON()});}catch(_){}}
async function p2pSignal(e,d){const P0=NETS.p2p;
  if(e==='ice'){if(!d.c)return;if(P0&&P0.pc.remoteDescription)P0.pc.addIceCandidate(d.c).catch(()=>{});else if(P0)P0.ice.push(d.c);else (NETS.iceEarly=NETS.iceEarly||[]).push(d.c);return;}
  const s=d.sdp;if(!s)return;
  if(s.type==='offer'){const P=p2pNew(d.from);if(!P)return;if(NETS.iceEarly){P.ice.push(...NETS.iceEarly);NETS.iceEarly=null;}P.pc.ondatachannel=ev=>p2pWire(P,ev.channel);
    try{await P.pc.setRemoteDescription(s);p2pFlush(P);await P.pc.setLocalDescription(await P.pc.createAnswer());netSend('rtc',{to:d.from,sdp:P.pc.localDescription.toJSON()});}catch(_){}}
  else if(s.type==='answer'&&P0){try{await P0.pc.setRemoteDescription(s);p2pFlush(P0);}catch(_){}}}
function netReset(){p2pClose();if(NETS.room)NETS.room.leave();Object.assign(NETS,{room:null,role:null,code:'',id:'',peer:null,last:0,lost:false,quitAsk:false,ready:false,otherReady:null,selA:null,snap:null,sq:[],status:'',stq:0,stqIn:0,inq:0,inqIn:0,iceEarly:null});}
function netLeave(){netSend('bye',{});netReset();GM=null;touchEl.style.display='none';go('title');}
async function netStart(role,code,tries){netReset();NETS.role=role;NETS.code=code;NETS.status='CONNECTANT AMB EL SERVIDOR...';NETS.srv='';NETS.tries=tries||0;
  try{const room=await openRoom(code,role,{status:s=>{if(NETS.role!==role||NETS.code!==code)return;
      if(s==='SUBSCRIBED'){NETS.srv='ok';NETS.subT=performance.now();NETS.status=role==='host'?'ESPERANT L\'ALTRE JUGADOR...':'BUSCANT LA PARTIDA '+code+'...';}
      else if((s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED')&&!NETS.peer){NETS.srv='err';
        /* si el servidor falla, es torna a provar sol unes quantes vegades */
        if(NETS.tries<4){NETS.status='ERROR DE CONNEXIÓ ('+s+') · TORNANT-HO A PROVAR...';const t=NETS.tries+1;setTimeout(()=>{if(NETS.role===role&&NETS.code===code&&!NETS.peer){netStart(role,code,t).then(()=>{if(role==='guest'){netSend('hello',{});NETS.helloT=1;}});}},2000);}
        else NETS.status='NO ES POT CONNECTAR AMB EL SERVIDOR ('+s+')';}},
    peers:ps=>netPeers(ps),msg:(e,d)=>netMsg(e,d)});NETS.room=room;NETS.id=room.id;NETS.t0=performance.now();}
  catch(e){NETS.status='NO S\'HA POGUT CONNECTAR';}}
function netPeers(ps){if(NETS.role==='host'){const gs=ps.filter(p=>p.role==='guest');
    /* si el convidat se n'ha anat abans de començar el combat, s'accepta el següent que entri */
    NETS.pres=gs.map(g=>g.id);
    if(NETS.peer&&!gs.some(g=>g.id===NETS.peer)&&gs.length&&SCR.name==='select'){NETS.peer=null;}
    if(!NETS.peer&&gs.length){NETS.peer=gs[0].id;NETS.last=performance.now();netSend('welcome',{to:NETS.peer});p2pOffer(NETS.peer);netSelect();}
    for(const g of gs)if(g.id!==NETS.peer)netSend('full',{to:g.id});}}
function netMsg(e,d){if(!d||d.from===NETS.id)return;if(NETS.peer&&d.from!==NETS.peer&&e!=='hello')return;if(d.to&&d.to!==NETS.id)return;NETS.last=performance.now();
  switch(e){
    case'hello':if(NETS.role==='host'&&NETS.peer&&d.from!==NETS.peer&&NETS.pres&&!NETS.pres.includes(NETS.peer)&&SCR.name==='select')NETS.peer=null;
      if(NETS.role==='host'&&!NETS.peer){NETS.peer=d.from;netSend('welcome',{to:d.from});p2pOffer(d.from);netSelect();}else if(NETS.role==='host'&&d.from!==NETS.peer)netSend('full',{to:d.from});break;
    case'welcome':if(NETS.role==='guest'&&!NETS.peer){NETS.peer=d.from;netSelect();}break;
    case'full':if(NETS.role==='guest'){NETS.status='AQUESTA PARTIDA JA ESTÀ PLENA';NETS.full=1;}break;
    case'pick':if(NETS.selA){const o=NETS.role==='host'?1:0;NETS.selA.sel[o]=d.id;NETS.selA.anim[o]=0;}break;
    case'ready':NETS.otherReady=d.id;if(NETS.selA){const o=NETS.role==='host'?1:0;NETS.selA.sel[o]=d.id;}hostTryStart();break;
    case'conflict':NETS.ready=false;NETS.otherReady=null;if(NETS.selA){NETS.selA.netMsg=d.msg;NETS.selA.netMsgT=3;}break;
    case'start':if(NETS.role==='guest'){NETS.snap=null;go('vs',{a:{id:d.a,ctrl:'p1'},b:{id:d.b,ctrl:'p2'},diff:'normal',label:'EN LÍNIA',net:1,netGuest:1});}break;
    case'rtc':case'ice':p2pSignal(e,d);break;
    /* pel canal directe els missatges poden arribar desordenats: se'n descarten els antics */
    case'st':if(NETS.role==='guest'&&!(d.q<=NETS.stqIn)){NETS.stqIn=d.q||NETS.stqIn;netSnapIn(d.s);}break;
    case'in':if(NETS.role==='host'&&!(d.q<=NETS.inqIn)){NETS.inqIn=d.q||NETS.inqIn;NETS.rin=d;}break;
    case'end':if(NETS.role==='guest'){musPlay('win');go('netresult',{side:d.side});}break;
    case'again':if(SCR.name!=='select')netSelect();break;
    case'bye':NETS.lost=true;break;
  }}
function netSelect(){NETS.ready=false;NETS.otherReady=null;NETS.snap=null;NETS.rin=null;GM=null;const me=NETS.role==='host'?0:1;
  const a={title:'EN LÍNIA · TRIA EL TEU CANDIDAT',slots:[{tag:'J1'},{tag:'J2'}],lock:me,sel:[null,null],act:me,startLabel:'A PUNT!',net:1,
    back:()=>{NETS.quitAsk=true;},onPick:id=>netSend('pick',{id}),onStart:s=>{NETS.ready=true;netSend('ready',{id:s[me]});hostTryStart();}};
  NETS.selA=a;go('select',a);}
function hostTryStart(){if(NETS.role!=='host'||!NETS.ready||!NETS.otherReady)return;const a=NETS.selA,h=a.sel[0],g=NETS.otherReady;
  if(h===g||sameParty(h,g)){const msg=h===g?'HEU TRIAT EL MATEIX CANDIDAT':'SÓN DEL MATEIX PARTIT!';netSend('conflict',{msg});NETS.ready=false;NETS.otherReady=null;a.netMsg=msg;a.netMsgT=3;return;}
  netSend('start',{a:h,b:g});const cfg={a:{id:h,ctrl:'solo'},b:{id:g,ctrl:'net'},diff:'normal',label:'EN LÍNIA',net:1};lastCfg=cfg;
  cfg.onEnd=(side,w,M)=>{netSend('end',{side});M.phase='done';go('netresult',{side});};go('vs',cfg);}
/* entrada remota (amfitrió) */
const NETEDGE=['punch','kick','special','sweep','up'];
function netRead(f){const i=f.inp,r=NETS.rin;if(!r||NETS.lost){for(const k in i)i[k]=false;return;}NETS.used=NETS.used||{};
  const take=k=>{const u=NETS.used[k]||0;if((r.c[k]||0)>u){NETS.used[k]=u+1;return true;}return false;};
  i.left=!!r.h[0];i.right=!!r.h[1];i.down=!!r.h[3];i.up=!!r.h[2]||take('up');i.punch=take('punch');i.kick=take('kick');i.special=take('special');i.sweep=take('sweep');}
/* entrada local del convidat */
function netGuestInput(dt){const pf=NETS.gpf||(NETS.gpf={ctrl:'solo',inp:{}});readInput(pf);const i=pf.inp,G=NETS.gin||(NETS.gin={c:{},h:[0,0,0,0],dirty:true});
  const h=[i.left?1:0,i.right?1:0,i.up?1:0,i.down?1:0];if(h.join()!==G.h.join()){G.h=h;G.dirty=true;}
  for(const k of NETEDGE){const p=k==='up'?codesFor('solo','up').some(c=>pressed.has(c)):i[k];if(p){G.c[k]=(G.c[k]||0)+1;G.dirty=true;}}
  /* directa: s'envien a l'instant i es repeteixen cada 0,1 s per si se'n perd cap; pel servidor, com a màxim 12 per segon */
  const dir=!!NETS.dc;NETS.sendT-=dt;if((G.dirty&&NETS.sendT<=0)||NETS.sendT<(dir?-.1:-.9)){netSend('in',{h:G.h,c:G.c,q:++NETS.inq});G.dirty=false;NETS.sendT=dir?0:1/12;}}
/* instantànies de l'estat (amfitrió -> convidat) */
const DROPF=new Set(['d','ai','inp','o','trail']),DROPM=new Set(['f','ents','events','parts']);
function r2(v){return Number.isInteger(v)?v:Math.round(v*100)/100;}
function netSer(M){const F=M.f,EI=new Map();M.ents.forEach((e,i)=>EI.set(e,i));
  const ser=(v,top)=>{if(v===null||v===undefined)return v;const t=typeof v;if(t==='number')return isFinite(v)?r2(v):0;if(t==='string'||t==='boolean')return v;if(t!=='object')return undefined;
    if(!top){if(v===F[0])return{$f:0};if(v===F[1])return{$f:1};const ei=EI.get(v);if(ei!==undefined)return{$e:ei};}
    if(Array.isArray(v))return v.map(x=>ser(x));if(typeof v.getContext==='function')return undefined;
    const o={};for(const k in v){if(top===1&&DROPF.has(k))continue;if(top===2&&DROPM.has(k))continue;const s=ser(v[k]);if(s!==undefined)o[k]=s;}return o;};
  return{M:ser(M,2),f:F.map(f=>ser(f,1)),e:M.ents.map(e=>ser(e,3)),p:M.parts.slice(-160).map(p=>ser(p)),sq:NETS.sq.splice(0)};}
function netRevive(S){const G=S.M;G.f=S.f;G.ents=S.e;G.parts=S.p;G.events=[];if(G.cfg)G.cfg.onEnd=()=>{};
  G.f.forEach((f,i)=>{f.d=C[f.id];f.o=null;f.trail=[];f.inp={};});G.f[0].o=G.f[1];G.f[1].o=G.f[0];
  const fix=v=>{if(!v||typeof v!=='object')return v;if(Array.isArray(v)){for(let i=0;i<v.length;i++)v[i]=fix(v[i]);return v;}
    if(v.$f!==undefined&&Object.keys(v).length===1)return G.f[v.$f];if(v.$e!==undefined&&Object.keys(v).length===1)return G.ents[v.$e];for(const k in v)v[k]=fix(v[k]);return v;};
  for(const k in G)if(k!=='f'&&k!=='ents')G[k]=fix(G[k]);G.f.forEach(f=>{for(const k in f)if(k!=='o'&&k!=='d')f[k]=fix(f[k]);});G.ents.forEach(e=>{for(const k in e)e[k]=fix(e[k]);});return G;}
function netSnapIn(S){let G;try{G=netRevive(S);}catch(e){return;}const old=NETS.snap;
  const now=performance.now();
  NETS.snap={G,t:now,iv:old?clamp(now-old.t,15,150):NETCFG.rate*1000,tx:G.f.map(f=>f.x),ty:G.f.map(f=>f.y),tc:G.cam,px:old?old.G.f.map(f=>f.x):G.f.map(f=>f.x),py:old?old.G.f.map(f=>f.y):G.f.map(f=>f.y),pc:old?old.G.cam:G.cam};
  for(const s of S.sq||[]){if(s[0]==='s')sfx(s.slice(2),1);else fxs(s.slice(2));}
  musPlay(G.round>=3?'fight3':'fight');}
function netHostTick(dt,M){NETS.sendT-=dt;if(NETS.sendT<=0){NETS.sendT=NETS.dc?1/30:NETCFG.rate;netSend('st',{s:netSer(M),q:++NETS.stq});}}
/* sons de l'amfitrió que també ha d'escoltar el convidat */
{const _sfx=sfx,_fxs=fxs;sfx=function(k,f){if(NETS.role==='host'&&GM&&GM.cfg&&GM.cfg.net&&NETS.sq.length<40)NETS.sq.push('s:'+k);return _sfx(k,f);};
  fxs=function(n){if(NETS.role==='host'&&GM&&GM.cfg&&GM.cfg.net&&NETS.sq.length<40)NETS.sq.push('f:'+n);return _fxs(n);};}
/* senyal de vida i desconnexions */
function netAlive(dt,quiet){if(!NETS.room||!NETS.peer)return;NETS.kaT-=dt;if(!quiet&&NETS.kaT<=0){NETS.kaT=1.5;netSend('ka',{});}if(performance.now()-NETS.last>7000)NETS.lost=true;}
function netOverlay(){if(!NETS.room)return;
  if(NETS.peer&&!NETS.lost)txt(gh,NETS.dc?'CONNEXIÓ DIRECTA':'CONNEXIÓ VIA SERVIDOR',476,262,NETS.dc?fst('#7dff8a',1,0):TS.dim,1);
  if(NETS.lost){dim(.7);panel(110,92,260,78,'#14163a','#e2202e');txt(gh,'L\'ALTRE JUGADOR',240,102,TS.mid,.5);txt(gh,'S\'HA DESCONNECTAT',240,120,TS.mid,.5);
    const f=UI.btns.length;bbtn('TORNA AL MENÚ',180,146,120,16,()=>netLeave());if(UI.focus<0||UI.focus<f)UI.focus=f;return;}
  if(NETS.quitAsk){dim(.6);panel(130,96,220,70,'#14163a','#ffd21e');txt(gh,'VOLS SORTIR DE LA PARTIDA?',240,106,TS.sb,.5);const f=UI.btns.length;
    bbtn('SÍ, SURT',146,128,90,16,()=>netLeave());bbtn('NO',244,128,90,16,()=>{NETS.quitAsk=false;});if(UI.focus<f)UI.focus=f+1;}}
/* --- pantalles --- */
SCREENS.online=()=>({back(){go('title');},draw(dt){demo(dt);dim(.86);txt(gh,'JUGAR EN LÍNIA',240,14,TS.big3,.5);
  panel(90,56,300,138,'#14163a','#ffd21e');
  txt(gh,'UN JUGADOR CREA LA PARTIDA I REP UN CODI.',240,68,TS.s,.5);txt(gh,'L\'ALTRE L\'ESCRIU PER ENTRAR-HI.',240,79,TS.s,.5);
  bbtn('CREA UNA PARTIDA',150,98,180,20,()=>{netStart('host',netCode());go('nethost');});
  bbtn('UNEIX-T\'HI AMB UN CODI',150,126,180,20,()=>go('netjoin'));
  txt(gh,'CAL CONNEXIÓ A INTERNET A TOTS DOS DISPOSITIUS.',240,160,TS.dim,.5);txt(gh,'LA PARTIDA LA CALCULA QUI LA CREA.',240,171,TS.dim,.5);
  if(!NET_OK)txt(gh,'EL JOC EN LÍNIA NO FUNCIONA DINS DE CLAUDE: OBRE\'L A GITHUB',240,206,fst('#ff8a8a',1,1),.5);
  bbtn('ENRERE',4,252,50,14,()=>go('title'),TS.s);}});
SCREENS.nethost=()=>({back(){netReset();go('online');},draw(dt){demo(dt);dim(.86);txt(gh,'PARTIDA CREADA',240,14,TS.big3,.5);
  panel(120,56,240,130,'#14163a','#ffd21e');txt(gh,'CODI DE LA PARTIDA',240,66,TS.y,.5);
  txtS(gh,NETS.code,240,108,{s:6,c:['#ffffff','#fff0a0','#ffb02a'],o:'#1c0c30',ow:2,b:1,sp:2,sh:'#000000'},1);
  txt(gh,'DONA AQUEST CODI A L\'ALTRE JUGADOR',240,146,TS.s,.5);txt(gh,NETS.status,240,160,NETS.srv==='err'?fst('#ff8a8a',1,1):(Math.sin(scrT*4)>0?TS.y:TS.s),.5);netSrvLine(174);
  bbtn('CANCEL·LA',200,250,80,15,()=>{netReset();go('online');},TS.s);}});
/* línia d'estat del servidor, per saber si el problema és la connexió o el codi */
function netSrvLine(y){const t=NETS.srv==='ok'?'SERVIDOR: CONNECTAT':NETS.srv==='err'?'SERVIDOR: ERROR':'SERVIDOR: CONNECTANT...';txt(gh,t,240,y,NETS.srv==='ok'?fst('#7dff8a',1,0):NETS.srv==='err'?fst('#ff8a8a',1,0):TS.dim,.5);}
const codeIn=document.getElementById('codein');
/* en escriure la 4a xifra s'entra sol: al mòbil el teclat tapa el botó ENTRA i el teclat numèric de l'iPhone no té tecla d'Intro */
codeIn.addEventListener('input',()=>{codeIn.value=codeIn.value.replace(/[^0-9]/g,'').slice(0,4);if(codeIn.value.length===4)netJoinGo();});
codeIn.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();netJoinGo();}e.stopPropagation();});
function netJoinGo(){const c=codeIn.value.replace(/[^0-9]/g,'');if(c.length!==4){sfx('block',1);return;}
  /* si ja s'està entrant amb aquest codi, no es torna a començar (tindria una altra identitat i l'amfitrió la veuria com un tercer jugador) */
  if(NETS.role==='guest'&&NETS.code===c&&NETS.room&&!NETS.full)return;codeIn.blur();netStart('guest',c).then(()=>{netSend('hello',{});NETS.helloT=1;});NETS.code=c;}
SCREENS.netjoin=()=>{codeIn.value='';return{back(){netReset();go('online');},draw(dt){demo(dt);dim(.86);txt(gh,'UNEIX-T\'HI',240,14,TS.big3,.5);
  panel(120,56,240,136,'#14163a','#ffd21e');txt(gh,'ESCRIU EL CODI DE LA PARTIDA',240,66,TS.y,.5);
  const r=cv.getBoundingClientRect(),k=r.width/VW;Object.assign(codeIn.style,{display:'block',left:(150*k)+'px',top:(82*k)+'px',width:(180*k)+'px',height:(44*k)+'px',fontSize:(28*k)+'px'});
  if(document.activeElement===codeIn)UI.block=true;
  if(NETS.role==='guest'){txt(gh,NETS.status,240,160,NETS.full?fst('#ff8a8a',1,1):(Math.sin(scrT*4)>0?TS.y:TS.s),.5);
    if(NETS.helloT!==undefined&&!NETS.peer){NETS.helloT-=dt;if(NETS.helloT<=0){NETS.helloT=1;netSend('hello',{});}if(NETS.srv==='ok'&&performance.now()-NETS.subT>8000&&!NETS.full)NETS.status='NO S\'HA TROBAT CAP PARTIDA AMB EL CODI '+NETS.code;}
    netSrvLine(178);}
  else txt(gh,'ESCRIU LES 4 XIFRES DEL CODI',240,160,TS.dim,.5);
  bbtn('ENTRA',190,198,100,18,()=>netJoinGo());bbtn('ENRERE',4,252,50,14,()=>{netReset();go('online');},TS.s);}};};
SCREENS.netview=()=>({back(){NETS.quitAsk=!NETS.quitAsk;},draw(dt){netGuestInput(dt);netAlive(dt,1);const S=NETS.snap;
  if(!S){dim(1);txt(gh,'ESPERANT L\'ALTRE JUGADOR...',240,128,Math.sin(scrT*4)>0?TS.y:TS.s,.5);netOverlay();return;}
  const G=S.G,a=clamp((performance.now()-S.t)/(S.iv||NETCFG.rate*1000),0,1);G.f.forEach((f,i)=>{f.x=lerp(S.px[i],S.tx[i],a);f.y=lerp(S.py[i],S.ty[i],a);});G.cam=lerp(S.pc,S.tc,a);
  GM=G;drawFight(G);drawHud(G);netOverlay();}});
SCREENS.netresult=(a)=>({back(){NETS.quitAsk=!NETS.quitAsk;},draw(dt){netAlive(dt);const G=NETS.role==='guest'?(NETS.snap&&NETS.snap.G):GM;
  if(G){GM=G;drawFight(G);}const mine=(NETS.role==='host'?0:1)===a.side,w=G?G.f[a.side]:null;
  dim(.55);txtS(gh,mine?'HAS GUANYAT!':'HAS PERDUT',240,60,mine?TS.big:TS.big3,1);if(w)chip(gh,w.d.name+' · '+w.d.party,240,92,w.d.col,.5);
  bbtn('REVENJA',150,236,90,18,()=>{netSend('again',{});netSelect();});bbtn('SURT',248,236,90,18,()=>netLeave());netOverlay();}});

/* ---------------- Descàrrega del joc per jugar sense internet ---------------- */
const DL_OK=/^https?:$/.test(location.protocol)&&NET_OK;let DLMSG='',DLT=0;
async function downloadGame(){if(DLT>0&&DLMSG==='PREPARANT LA DESCÀRREGA...')return;DLMSG='PREPARANT LA DESCÀRREGA...';DLT=9;
  try{const base=location.pathname.replace(/[^/]*$/,'');const [h,l]=await Promise.all([fetch(base+'index.html',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.text();}),fetch(base+NETCFG.lib,{cache:'no-store'}).then(r=>r.ok?r.text():'').catch(()=>'')]);
    let html=h;if(l){const i=html.indexOf('<script>');if(i>=0)html=html.slice(0,i)+'<script>window.__SBLIB='+JSON.stringify(l).replace(/</g,'\\u003c')+';<'+'/script>\n'+html.slice(i);}
    const url=URL.createObjectURL(new Blob([html],{type:'text/html'}));const a=document.createElement('a');a.href=url;a.download='PoliticFighter29N.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
    DLMSG='DESCARREGAT: OBRE EL FITXER AMB EL NAVEGADOR';DLT=5;sfx('win',1);}
  catch(e){DLMSG='NO S\'HA POGUT DESCARREGAR';DLT=4;sfx('block',1);}}

/* estadístiques anònimes d'ús: només es compten visites i partides (mode i personatges), sense cap dada personal */
const STAT_OK=NETMODE!=='local'&&!/claude/i.test(location.hostname||'')&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname||'')&&/^(https?|file):$/.test(location.protocol);
function stat(row){if(!STAT_OK)return;try{row.src=location.protocol==='file:'?'offline':'web';
  fetch(NETCFG.url+'/rest/v1/plays',{method:'POST',headers:{apikey:NETCFG.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row),keepalive:true}).catch(()=>{});}catch(e){}}
function statMatch(cfg){stat({kind:'match',mode:cfg.net?'online':cfg.label?'torneig':cfg.b.ctrl==='p2'?'2p':'cpu',a:cfg.a.id,b:cfg.b.id,diff:cfg.net||cfg.b.ctrl==='p2'?null:(cfg.diff||null)});}
stat({kind:'visit'});
