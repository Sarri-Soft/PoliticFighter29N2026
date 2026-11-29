/* ---------------- Interfície ---------------- */
const UI={btns:[],focus:0,lmx:-1,lmy:-1,moved:false};
let SCR=null,scrT=0,fade=0;
const S={diff:'normal',tsize:4,thum:1};
let TR=null,lastCfg=null;
const SCREENS={};
const SMUS={title:'menu',help:'menu',select:'menu',tsetup:'menu',bracket:'menu',vs:'menu',fight:'fight',online:'menu',nethost:'menu',netjoin:'menu'};
function go(name,a){SCR=SCREENS[name](a||{});SCR.name=name;scrT=0;UI.focus=SCR.focus||0;fade=1;if(SMUS[name])musPlay(SMUS[name]);else if(!MUS.cur)musPlay('menu');}
function reg(x,y,w,h,fn){const i=UI.btns.length;UI.btns.push({x,y,w,h,fn});if(UI.moved&&mx>=x&&mx<x+w&&my>=y&&my<y+h)UI.focus=i;return UI.focus===i;}
function uiInput(){
  if(UI.block){UI.block=false;return;}
  const n=UI.btns.length,P=k=>pressed.has(k);
  if(P('KeyM')){musToggle();sfx('ui',1);}
  if(P('Escape')&&SCR.back){sfx('ui',1);SCR.back();return;}
  if(!n)return;if(UI.focus>=n)UI.focus=n-1;
  const dir=UI.focus<0?null:P('ArrowLeft')||P('KeyA')?[-1,0]:P('ArrowRight')||P('KeyD')?[1,0]:P('ArrowUp')||P('KeyW')?[0,-1]:P('ArrowDown')||P('KeyS')?[0,1]:null;
  if(dir){const c=UI.btns[UI.focus],cx=c.x+c.w/2,cy=c.y+c.h/2;let best=-1,bd=1e9;
    UI.btns.forEach((b,i)=>{if(i===UI.focus)return;const dx=b.x+b.w/2-cx,dy=b.y+b.h/2-cy,al=dx*dir[0]+dy*dir[1],pe=Math.abs(dx*dir[1])+Math.abs(dy*dir[0]);if(al<=1)return;const sc=al+pe*2.6;if(sc<bd){bd=sc;best=i;}});
    if(best>=0){UI.focus=best;sfx('ui',1);}}
  if(UI.focus>=0&&(P('Enter')||P('Space')||P('KeyF')||P('KeyI')||P('NumpadEnter'))){const b=UI.btns[UI.focus];if(b){sfx('ui2',1);b.fn();return;}}
  if(mclick){for(let i=0;i<n;i++){const b=UI.btns[i];if(mx>=b.x&&mx<b.x+b.w&&my>=b.y&&my<b.y+b.h){UI.focus=i;sfx('ui2',1);b.fn();break;}}}
}
function panel(x,y,w,h,col,bor){x=Math.round(x);y=Math.round(y);gh.fillStyle='#0c0a1c';gh.fillRect(x+1,y-1,w-2,h+2);gh.fillRect(x-1,y+1,w+2,h-2);gh.fillRect(x,y,w,h);
  gh.fillStyle=bor||'#5a64a8';gh.fillRect(x+1,y,w-2,h);gh.fillRect(x,y+1,w,h-2);gh.fillStyle=col||'#1a1c40';gh.fillRect(x+1,y+1,w-2,h-2);
  gh.fillStyle='rgba(255,255,255,.14)';gh.fillRect(x+1,y+1,w-2,1);gh.fillStyle='rgba(0,0,0,.28)';gh.fillRect(x+1,y+h-2,w-2,1);}
function bbtn(label,x,y,w,h,fn,st){const f=reg(x,y,w,h,fn),o=f?-1:0;panel(x,y+o,w,h,f?'#c8202e':'#24306e',f?'#ffe24a':'#6a78c8');
  if(f){gh.fillStyle='rgba(255,255,255,.16)';gh.fillRect(x+1,y+o+1,w-2,(h>>1)-1);}txt(gh,label,x+w/2,y+o+((h-7)>>1),f?(st&&!st.b?TS.yn:TS.y):(st||TS.sb),.5);return f;}
function mitem(label,y,fn,big){const st=big?TS.midw:TS.sb,w=txtW(label,st)+40,h=big?18:11,x=240-(w>>1),f=reg(x,y-2,w,h,fn);
  if(f){const g2=gh.createLinearGradient(x-30,0,x+w+30,0);g2.addColorStop(0,'rgba(200,32,46,0)');g2.addColorStop(.25,'rgba(200,32,46,.9)');g2.addColorStop(.75,'rgba(200,32,46,.9)');g2.addColorStop(1,'rgba(200,32,46,0)');gh.fillStyle=g2;gh.fillRect(x-30,y-2,w+60,h);
    gh.fillStyle='#ffe24a';gh.fillRect(x-10,y-2,w+20,1);gh.fillRect(x-10,y+h-3,w+20,1);const b=Math.round(Math.sin(scrT*10)*2);txt(gh,'>',x+2+b,y+(big?4:0),TS.y,0);txt(gh,'<',x+w-8-b,y+(big?4:0),TS.y,0);}
  txt(gh,label,240,y,f?(big?TS.mid:TS.y):st,.5);return f;}
function dim(a){gh.fillStyle='rgba(8,6,30,'+a+')';gh.fillRect(0,0,VW,VH);}
function demo(dt){
  if(!GM||!GM.demo){const r=ALL,a=r[(rnd()*r.length)|0];let b=a;while(b===a||sameParty(a,b))b=r[(rnd()*r.length)|0];startMatch({a:{id:a,ctrl:'cpu'},b:{id:b,ctrl:'cpu'},diff:'hard',demo:1,onEnd:()=>{GM=null;}});GM.phase='fight';GM.f.forEach(f=>f.ai.sp=.25);}
  updGame(dt);if(GM){drawFight(GM);drawHud(GM);}}
function charStage(d,x,y,face,pose,ex,o){gh.fillStyle='rgba(8,6,30,.5)';gh.fillRect(x-18,y,36,2);gh.fillRect(x-12,y-1,24,4);
  renderChar(d,pose,Object.assign({ex:ex||'n',T:scrT},o||{}));putSprite(gh,finish(),x,y,face);}

const shC=mkc(340,96),shX=shC.getContext('2d');
function txtShine(str,x,y,st,al,ph){const c=textCan(str,st);shX.globalCompositeOperation='source-over';shX.clearRect(0,0,340,96);shX.drawImage(c,0,0);shX.globalCompositeOperation='source-atop';shX.fillStyle='rgba(255,255,255,.6)';
  shX.beginPath();shX.moveTo(ph,0);shX.lineTo(ph+10,0);shX.lineTo(ph-12,96);shX.lineTo(ph-22,96);shX.fill();shX.beginPath();shX.moveTo(ph+16,0);shX.lineTo(ph+19,0);shX.lineTo(ph-3,96);shX.lineTo(ph-6,96);shX.fill();
  gh.drawImage(shC,0,0,c.width,c.height,Math.round(x-c.pad-(al||0)*c.tw),Math.round(y-c.top),c.width,c.height);}
/* --- títol --- */
const LOGO1={s:5,c:['#fffde0','#fff08a','#ffd21e','#ffa41e','#f0601a'],o:'#1c0c30',ow:2,b:1,i:1,sh:'#000000'},LOGO2={s:5,c:['#ffffff','#ffd8d8','#ff6a5a','#e2202e','#a8101e'],o:'#1c0c30',ow:2,b:1,i:1,sh:'#000000'};
SCREENS.title=()=>({draw(dt){demo(dt);dim(.58);
  const g2=gh.createLinearGradient(0,0,0,VH);g2.addColorStop(0,'rgba(8,6,30,.75)');g2.addColorStop(.45,'rgba(8,6,30,0)');g2.addColorStop(1,'rgba(8,6,30,.7)');gh.fillStyle=g2;gh.fillRect(0,0,VW,VH);
  const k=ease(scrT/.4),k2=ease((scrT-.15)/.4);
  const ph=((scrT*300)%1500)-150;txtShine('POLITIC',228-(1-k)*400,14,LOGO1,.5,ph);txtShine('FIGHTER',254+(1-k2)*400,52,LOGO2,.5,ph-60);
  gh.fillStyle='#0c0a1c';gh.fillRect(128,95,224,15);gh.fillStyle='#ffd21e';gh.fillRect(128,96,224,1);gh.fillRect(128,108,224,1);gh.fillStyle='#16183c';gh.fillRect(128,97,224,11);
  txt(gh,'* ELECCIONS GENERALS 29N *',240,99,TS.sb,.5);
  ALL.forEach((id,i)=>{gh.fillStyle=C[id].col;gh.fillRect(152+i*16,112,16,2);});
  mitem('1 JUGADOR',120,()=>startSolo(),1);mitem('2 JUGADORS',137,()=>startVs(),1);mitem('TORNEIG',154,()=>go('tsetup'),1);if(NET_OK)mitem('JUGAR EN LÍNIA',171,()=>go('online'),1);
  mitem('DIFICULTAT DE LA MÀQUINA: '+{easy:'FÀCIL',normal:'NORMAL',hard:'DIFÍCIL'}[S.diff],194,()=>{S.diff={easy:'normal',normal:'hard',hard:'easy'}[S.diff];});
  mitem('MÚSICA: '+(MUS.on?'SÍ':'NO')+'  (TECLA M)',206,()=>musToggle());
  mitem('CONTROLS',218,()=>go('controls'));mitem('AJUDA: COM ES JUGA',230,()=>go('help'));
  if(DLT>0){DLT-=dt;txt(gh,DLMSG,240,244,TS.y,.5);}else if(DL_OK)mitem('DESCARREGA EL JOC PER JUGAR SENSE INTERNET',243,()=>downloadGame());
  txt(gh,'UN JOC DE SARRI SOFT · 2026',240,259,TS.dim2,.5);
}});

/* --- controls --- */
function keycap(k,x,y){const w=Math.max(11,k.length*6+5);gh.fillStyle='#0c0a1c';gh.fillRect(x-1,y-1,w+2,13);gh.fillStyle='#e8ecff';gh.fillRect(x,y,w,10);gh.fillStyle='#9aa2c8';gh.fillRect(x,y+10,w,1);gh.fillStyle='#ffffff';gh.fillRect(x,y,w,1);txt(gh,k,x+w/2+.5,y+2,TS.dk,.5);return w+3;}
SCREENS.controls=()=>({back(){go('title');},draw(dt){demo(dt);dim(.8);
  txt(gh,'CONTROLS',240,8,TS.big3,.5);
  const row=(lab,k1,k2,y)=>{txt(gh,lab,240,y+2,TS.sb,.5);let x=92-k1.reduce((a,k)=>a+Math.max(11,k.length*6+5)+3,0)/2;for(const k of k1)x+=keycap(k,Math.round(x),y);x=388-k2.reduce((a,k)=>a+Math.max(11,k.length*6+5)+3,0)/2;for(const k of k2)x+=keycap(k,Math.round(x),y);};
  panel(20,40,144,146,'#1a1c40','#e2202e');panel(316,40,144,146,'#1a1c40','#2a8fe0');txt(gh,'JUGADOR 1',92,46,TS.y,.5);txt(gh,'JUGADOR 2',388,46,TS.y,.5);
  const K=(p,a)=>keyName(KM[p][a][0]);row('MOURE\'S',[K('p1','left'),K('p1','right')],[K('p2','left'),K('p2','right')],58);row('SALTAR',[K('p1','up')],[K('p2','up')],74);row('AJUPIR-SE',[K('p1','down')],[K('p2','down')],90);row('COP DE PUNY',[K('p1','punch')],[K('p2','punch')],106);row('PUNTADA',[K('p1','kick')],[K('p2','kick')],122);row('PUNTADA RASA',[K('p1','sweep')],[K('p2','sweep')],138);row('SÚPER PODER',[K('p1','special')],[K('p2','special')],154);
  txt(gh,'CONTRA LA MÀQUINA',92,166,TS.dim,.5);txt(gh,'VALEN TOTS DOS JOCS',92,175,TS.dim,.5);const PN=x=>PADMAP[x].map(padName).join('/');txt(gh,'TAMBÉ TECLAT NUMÈRIC:',388,166,TS.dim,.5);txt(gh,'1 · 2 · 3 · 4 (RASA)',388,175,TS.dim,.5);
  const L=['COMANDAMENT: '+PN('punch')+' PUNY · '+PN('kick')+' PUNTADA · '+PN('sweep')+' RASA · '+PN('special')+' PODER · '+PN('up')+' SALT','MENÚS: FLETXES O WASD PER MOURE\'S · ENTER O CLIC PER TRIAR','ESC O START: PAUSA · M: MÚSICA SÍ/NO · AL MÒBIL: JOYSTICK I BOTONS'];
  L.forEach((s,i)=>txt(gh,s,240,198+i*13,i?TS.dim:TS.s,.5));
  bbtn('CONFIGURA ELS CONTROLS',110,248,176,16,()=>go('keys'));bbtn('ENRERE',294,248,76,16,()=>go('title'));}});

/* --- ajuda: com es juga --- */
const HELP=[['MOVIMENTS','#ffd21e',['SALTA AMB DIRECCIÓ PER ANAR ENDAVANT O ENDARRERE.','A L\'AIRE POTS FER UN COP DE PUNY O UNA PUNTADA VOLADORA.','LA PUNTADA RASA TOMBA EL RIVAL (TAMBÉ AVALL + PUNTADA).','BEN A PROP, EL COP DE PUNY AGAFA EL RIVAL I EL LLANÇA.','PER BLOQUEJAR, CAMINA ENRERE. LA RASA NOMÉS ES BLOQUEJA AJUPIT.']],
  ['SÚPER PODER','#6adcff',['CAL LA BARRA D\'ENERGIA PLENA.','DESPRÉS HAS D\'ESPERAR 10 S PER TORNAR-LO A FER.']],
  ['LÍMIT','#ff8ac8',['UN SOL COP PER COMBAT, A LA 3A RONDA,','AMB MENYS DEL 50% DE VIDA I LA BARRA PLENA.','SI EL RIVAL L\'ESQUIVA, POT TORNAR CONTRA TU: ET FA LA MEITAT DE MAL.']],
  ['COMBAT','#9dff9d',['GUANYA QUI GUANYA 2 RONDES. SI NO REPS CAP COP: PERFECTE!','ELS CANDIDATS DEL MATEIX PARTIT NO ES PODEN ENFRONTAR.']]];
SCREENS.help=()=>({back(){go('title');},draw(dt){demo(dt);dim(.84);
  txt(gh,'COM ES JUGA',240,8,TS.big3,.5);
  let y=34;for(const [h,c,ls] of HELP){const ph=15+ls.length*10;panel(24,y,432,ph,'#1a1c40',c);txt(gh,h,36,y+4,fst(c,1,1),0);ls.forEach((l,i)=>txt(gh,l,36,y+15+i*10,TS.s,0));y+=ph+5;}
  bbtn('ENRERE',195,250,90,16,()=>go('title'));}});

/* --- selecció de candidat --- */
const TAGC={J1:'#e2202e',J2:'#2a8fe0',CPU:'#6a7090'};
/* --- selecció: es pot triar i canviar lliurement; el combat comença amb el botó --- */
function defRival(id,other){if(other&&other!==id&&!sameParty(id,other))return other;const d=id==='abascal'?'colau':id==='sanchez'||id==='hereu'?'feijoo':'sanchez';return sameParty(id,d)?'rufian':d;}
SCREENS.select=(a)=>{const ids=ALL.slice(),n=ids.length+1,cols=n>14?8:n>12?7:n>8?6:4,rows=Math.ceil(n/cols),tw=52,th=48,y0=27;
  a.sel=a.sel||a.slots.map(()=>null);a.act=a.act||0;a.anim=a.anim||a.slots.map(()=>9);
  const NS=a.slots.length,ready=()=>a.lock!==undefined?(!!a.sel[a.lock]&&!NETS.ready):a.sel.every(Boolean);let msgSel='',msgT=0;
  const assign=(id)=>{if(a.lock!==undefined&&NETS.ready){sfx('block',1);return;}const s=a.lock!==undefined?a.lock:a.act,others=a.sel.filter((q,i)=>i!==s);
    if(id==='?'){const pool=ids.filter(q=>!others.includes(q)&&!others.some(z=>sameParty(z,q)));id=pool[(rnd()*pool.length)|0];}
    if(others.includes(id)||others.some(q=>sameParty(q,id))){sfx('block',1);msgSel=others.includes(id)?'JA L\'HA TRIAT L\'ALTRE JUGADOR':'SÓN DEL MATEIX PARTIT!';msgT=2.5;return;}
    a.sel[s]=id;a.anim[s]=0;sfx('win',1);if(a.onPick)a.onPick(id);if(a.lock!==undefined){if(!a.touch)a.wantStart=1;return;}
    const empty=a.sel.findIndex(q=>!q);if(empty>=0)a.act=empty;else if(!a.touch)a.wantStart=1;};
  return{back(){(a.back||(()=>go('title')))();},draw(dt){demo(dt);dim(.86);a.anim.forEach((v,i)=>a.anim[i]=v+dt);if(UI.moved&&mdown)a.touch=1;if(msgT>0)msgT-=dt;if(a.lock!==undefined){a.act=a.lock;netAlive(dt);if(a.netMsgT>0){a.netMsgT-=dt;msgSel=a.netMsg;msgT=a.netMsgT;}}
    gh.fillStyle='#0c0a1c';gh.fillRect(0,1,VW,20);gh.fillStyle=TAGC[a.slots[a.act].tag]||'#e2202e';gh.fillRect(0,2,VW,18);gh.fillStyle='rgba(0,0,0,.35)';gh.fillRect(0,11,VW,9);gh.fillStyle='#ffe24a';gh.fillRect(0,2,VW,1);gh.fillRect(0,19,VW,1);
    txt(gh,a.title||'TRIA ELS CANDIDATS',240,5,TS.mid,.5);
    let hov=null;
    for(let i=0;i<n;i++){const r=(i/cols)|0,inRow=r===rows-1?n-(rows-1)*cols:cols,x=240-inRow*tw/2+(i%cols)*tw,y=y0+r*th,id=i<ids.length?ids[i]:'?';
      const f=reg(x+1,y+1,tw-2,th-2,()=>assign(id)),d=id==='?'?null:C[id],o=f?-1:0;if(f)hov=id;
      const owner=a.sel.indexOf(id);
      gh.fillStyle='#0c0a1c';gh.fillRect(x+1,y+1+o,tw-2,th-2);gh.fillStyle=f?(Math.sin(scrT*14)>0?'#ffe24a':'#ffffff'):(d?d.col:'#6a7090');gh.fillRect(x+2,y+2+o,tw-4,th-4);
      gh.fillStyle=d?mixHex(d.col,'#0c0a1c',.62):'#20224a';gh.fillRect(x+4,y+4+o,tw-8,th-8);gh.fillStyle=d?mixHex(d.col,'#0c0a1c',.4):'#2c2f66';gh.fillRect(x+4,y+4+o,tw-8,13);
      if(d)gh.drawImage(bustCan(d,owner>=0&&a.anim[owner]<.8?'win':'n'),6,5,44,31,x+4,y+4+o,44,31);else txt(gh,'?',x+tw/2,y+9+o,TS.big3,.5);
      gh.fillStyle='#0c0a1c';gh.fillRect(x+4,y+th-13+o,tw-8,9);txt(gh,d?d.name:'ATZAR',x+tw/2,y+th-12+o,f?TS.y:TS.s,.5);
      if(owner>=0){const tg=a.slots[owner].tag;gh.fillStyle=TAGC[tg]||'#6a7090';const bx=owner?x+tw-21:x+3;gh.fillRect(bx,y+3+o,18,9);txt(gh,tg,bx+9,y+4+o,TS.wh,.5);
        if(owner!==a.act){gh.fillStyle='rgba(8,6,30,.45)';gh.fillRect(x+4,y+4+o,tw-8,th-17);}}
      else if(id!=='?'&&a.sel.some((q,si)=>si!==a.act&&sameParty(q,id))){gh.fillStyle='rgba(8,6,30,.62)';gh.fillRect(x+4,y+4+o,tw-8,th-17);txt(gh,'MATEIX',x+tw/2,y+12+o,TS.dim,.5);txt(gh,'PARTIT',x+tw/2,y+21+o,TS.dim,.5);}}
    /* caselles dels jugadors */
    const sx=NS===1?[66]:[66,414];
    for(let s=0;s<NS;s++){const x=sx[s],act=s===a.act,id=a.sel[s],dd=id?C[id]:null,tg=a.slots[s].tag,col=TAGC[tg]||'#6a7090';
      if(a.lock===undefined)reg(x-58,124,116,124,()=>{a.act=s;sfx('ui',1);});
      if(act){gh.fillStyle=Math.sin(scrT*8)>0?col:'#ffe24a';gh.fillRect(x-57,124,114,1);gh.fillRect(x-57,247,114,1);gh.fillRect(x-57,124,1,124);gh.fillRect(x+56,124,1,124);}
      chip(gh,tg+(a.lock!==undefined?(s===a.lock?' · TU':' · RIVAL'):(act?' · TRIANT':'')),x,127,act?col:'#3a3f6a',.5);
      if(dd){gh.globalAlpha=.25;for(let k=0;k<24;k++){gh.fillStyle=dd.col;gh.fillRect(x-14-k*1.2,140+k*4,28+k*2.4,4);}gh.globalAlpha=1;
        const w=a.anim[s]<1.2;charStage(dd,x,238,s?-1:1,w?(()=>{const p=mix(idlePose(scrT),PO.win,1);p.aN1+=Math.sin(q12(scrT)*9)*5;p.v=1;return p;})():idlePose(scrT+s),w?'win':'n');}
      else{txt(gh,'?',x,166,{s:6,c:act?'#3c4280':'#2c2f66',o:'#0c0a1c',b:1},.5);txt(gh,act?'TOCA UN CANDIDAT':'TOCA PER TRIAR',x,222,TS.dim,.5);}}
    /* fitxa del candidat */
    const cur=(hov&&hov!=='?')?hov:a.sel[a.act],d=cur?C[cur]:null,px0=NS===1?140:126;
    panel(px0,124,228,110,'#14163a',d?d.col:'#5a64a8');
    if(d){txt(gh,d.name,px0+114,129,TS.big3,.5);chip(gh,d.party,px0+114,154,d.col,.5);txt(gh,'* '+d.pw+' *',px0+114,166,TS.y,.5);
      wrapText(d.pd,36).slice(0,3).forEach((l,i)=>txt(gh,l,px0+114,177+i*9,TS.s,.5));
      if(d.id==='sanchez'){txt(gh,'LÍMIT: '+LIMN.sanchez,px0+114,205,fst('#ff8ac8',1,1),.5);if(msgT<=0)txt(gh,'CONTRA PP I VOX: PLANTA LA BANDERA',px0+114,216,fst('#ff8ac8',1,0),.5);}
      else txt(gh,'LÍMIT: '+LIMN[d.id],px0+114,207,fst('#ff8ac8',1,1),.5);
      if(msgT>0)txt(gh,msgSel,px0+114,221,fst('#ff8a8a',1,1),.5);}
    else{txt(gh,'TRIA UN CANDIDAT',px0+114,150,TS.big3,.5);txt(gh,'TOCA UNA CARA PER VEURE QUÈ FA.',px0+114,186,TS.s,.5);txt(gh,'POTS CANVIAR-LO TANTES VEGADES',px0+114,200,TS.s,.5);txt(gh,'COM VULGUIS ABANS DE COMENÇAR.',px0+114,210,TS.s,.5);}
    /* botons */
    const pv=(lim)=>{if(!d){sfx('block',1);return;}const other=a.sel.find(q=>q&&q!==d.id);go('preview',{id:d.id,rival:defRival(d.id,other),limit:lim,back:()=>go('select',a)});};
    bbtn('* PODER',px0,238,58,18,()=>pv(0),d?TS.sb:TS.dim);bbtn('* LÍMIT',px0+60,238,58,18,()=>pv(1),d?fst('#ff8ac8',1,1):TS.dim);
    const si=UI.btns.length,rd=ready();
    if(a.lock!==undefined&&NETS.ready){txt(gh,'ESPERANT L\'ALTRE...',px0+174,243,Math.sin(scrT*4)>0?TS.y:TS.s,.5);}else bbtn(a.startLabel||'COMENÇA EL COMBAT',px0+120,238,108,18,()=>{if(!ready()){sfx('block',1);const e=a.sel.findIndex(q=>!q);if(e>=0)a.act=e;return;}a.onStart(a.sel.slice());},rd?(Math.sin(scrT*6)>0?TS.yn:TS.s):TS.dim);
    if(!rd&&!(a.lock!==undefined&&NETS.ready)){gh.fillStyle='rgba(8,6,30,.5)';gh.fillRect(px0+120,237,108,20);}
    if(a.wantStart){UI.focus=si;a.wantStart=0;}
    bbtn(a.net?'SURT':'ENRERE',4,252,50,14,()=>this.back(),TS.s);if(a.net)netOverlay();
  }};};
function startSolo(prev){go('select',{title:'1 JUGADOR · TRIA ELS CANDIDATS',slots:[{tag:'J1'},{tag:'CPU'}],sel:prev,back:()=>go('title'),onStart:s=>fight({a:{id:s[0],ctrl:'p1'},b:{id:s[1],ctrl:'cpu'},diff:S.diff})});}
function startVs(prev){go('select',{title:'2 JUGADORS · TRIA ELS CANDIDATS',slots:[{tag:'J1'},{tag:'J2'}],sel:prev,back:()=>go('title'),onStart:s=>fight({a:{id:s[0],ctrl:'p1'},b:{id:s[1],ctrl:'p2'},diff:S.diff})});}

/* --- demostració del súper poder --- */
SCREENS.preview=(a)=>{let M,pv,stage;
  const start=()=>{M=startMatch({a:{id:a.id,ctrl:'cpu'},b:{id:a.rival,ctrl:'cpu'},diff:'normal',onEnd:()=>{}});M.preview=1;M.phase='fight';M.tod='day';M.time=99;M.cam=80;
    const [x,y]=M.f;x.x=STW/2-46;y.x=STW/2+46;x.en=100;y.en=100;x.cd=0;y.cd=0;if(a.limit){M.round=3;x.hp=45;x.dhp=45;}for(const f of M.f){f.ai.int=99;f.ai.t=99;f.ai.sp=0;f.ai.blk=0;}pv=0;stage=0;};
  start();
  return{back(){GM=null;a.vq=0;a.back();},draw(dt){
    if(GM!==M)GM=M;const [x,y]=M.f;
    if(!M.cut)pv+=dt;
    if(a.limit){if(stage===0&&pv>.35){stage=2;trySpecial(x);}}
    else if(a.id==='abascal'){if(stage===0&&pv>.3){stage=1;if(['vaquero','colau','valido','nogueras','feijoo'].includes(y.id)){y.cd=0;y.en=100;trySpecial(y);}}if(stage===1&&pv>1.5){stage=2;x.cd=0;x.en=100;trySpecial(x);}}
    else if(stage===0&&pv>.35){stage=2;trySpecial(x);}
    if(a.limit&&a.id==='vaquero'&&stage===2&&pv>1.6&&!a.vq){a.vq=1;Object.assign(y.ai,{int:.2,t:0,agg:.95,blk:0});}
    if(stage===2&&pv>(a.limit?3.2:a.id==='abascal'?3.4:2.2)){stage=3;Object.assign(x.ai,{int:.22,t:0,agg:.95});}
    for(const f of M.f){if(f.hp<35&&!(a.limit&&f===x))f.hp=35;if(a.limit&&f===x&&stage<2){f.hp=45;f.en=100;}f.dhp=Math.max(f.dhp,f.hp);}M.time=99;
    updGame(dt);if(M.phase!=='fight'){M.phase='fight';M.winner=null;}
    drawFight(M);drawHud(M);
    const d=C[a.id];
    const HB=a.limit?45:32;gh.fillStyle='rgba(8,6,30,.82)';gh.fillRect(0,0,VW,HB);gh.fillStyle=d.col;gh.fillRect(0,HB-1,VW,1);
    {const tt=a.limit?'LÍMIT: '+limName(a.id,a.rival):'DEMOSTRACIÓ · '+d.pw;txt(gh,tt,240,4,tt.length>30?TS.sb:TS.midw,.5);}txt(gh,d.name+' · '+d.party+(a.id==='abascal'||(a.limit&&a.id==='sanchez')?'  (CONTRA '+C[a.rival].name+')':''),240,23,TS.dim,.5);
    /* franja inferior: tantes línies com calgui, sempre per sobre dels botons */
    const DL=wrapText(a.limit?limDesc(a.id,a.rival):d.pd,78),ty=249-DL.length*9;
    gh.fillStyle='rgba(8,6,30,.82)';gh.fillRect(0,ty-4,VW,VH-ty+4);gh.fillStyle=d.col;gh.fillRect(0,ty-4,VW,1);
    DL.forEach((l,i)=>txt(gh,l,240,ty+i*9,TS.s,.5));
    if(a.limit)txt(gh,'UNA SOLA VEGADA · 3A RONDA · MENYS DEL 50% DE VIDA · BARRA PLENA',240,35,fst('#ff8ac8',1,1),.5);
    bbtn('REPETEIX',120,252,110,15,()=>{GM=null;a.vq=0;start();});bbtn('TORNA A LA SELECCIÓ',240,252,130,15,()=>this.back());
  }};};
function fight(cfg){lastCfg=cfg;cfg.onEnd=(side,w,M)=>{M.phase='done';go('result',{w});};go('vs',cfg);}

/* --- VS --- */
SCREENS.vs=(cfg)=>{const A=C[cfg.a.id],Bd=C[cfg.b.id];let done=false;
  return{draw(dt){const t=scrT,ca=mixHex(A.col,'#0c0a1c',.5),cb=mixHex(Bd.col,'#0c0a1c',.5);
    gh.fillStyle=ca;gh.fillRect(0,0,VW,VH);gh.fillStyle=cb;gh.beginPath();gh.moveTo(276,0);gh.lineTo(VW,0);gh.lineTo(VW,VH);gh.lineTo(204,VH);gh.fill();
    gh.save();gh.globalAlpha=.16;for(let i=-2;i<14;i++){const x=i*48+((t*60)%48);gh.fillStyle=i%2?'#ffffff':'#000000';gh.beginPath();gh.moveTo(x,0);gh.lineTo(x+20,0);gh.lineTo(x-52,VH);gh.lineTo(x-72,VH);gh.fill();}gh.restore();
    const g2=gh.createLinearGradient(0,0,0,VH);g2.addColorStop(0,'rgba(8,6,30,.55)');g2.addColorStop(.5,'rgba(8,6,30,0)');g2.addColorStop(1,'rgba(8,6,30,.75)');gh.fillStyle=g2;gh.fillRect(0,0,VW,VH);
    const k=ease(t/.4),ba=bustCan(A,t>.9?'atk':'n'),bb2=bustCan(Bd,t>.9?'atk':'n');
    gh.drawImage(ba,0,0,56,60,Math.round(lerp(-200,14,k)),38,168,180);
    gh.save();gh.translate(Math.round(lerp(VW+200,VW-14,k)),38);gh.scale(-1,1);gh.drawImage(bb2,0,0,56,60,0,0,168,180);gh.restore();
    gh.fillStyle='#0c0a1c';gh.beginPath();gh.moveTo(271,0);gh.lineTo(281,0);gh.lineTo(209,VH);gh.lineTo(199,VH);gh.fill();gh.fillStyle='#ffffff';gh.beginPath();gh.moveTo(274,0);gh.lineTo(278,0);gh.lineTo(206,VH);gh.lineTo(202,VH);gh.fill();
    gh.fillStyle='rgba(8,6,30,.8)';gh.fillRect(0,206,VW,50);gh.fillStyle='#ffe24a';gh.fillRect(0,206,VW,1);gh.fillRect(0,255,VW,1);
    const nst=n=>n.length>8?TS.mid:TS.big3;
    txt(gh,A.name,Math.round(lerp(-200,104,k)),212,nst(A.name),.5);txt(gh,Bd.name,Math.round(lerp(VW+200,VW-104,k)),212,nst(Bd.name),.5);
    chip(gh,A.party,Math.round(lerp(-200,104,k)),240,A.col,.5);chip(gh,Bd.party,Math.round(lerp(VW+200,VW-104,k)),240,Bd.col,.5);
    const tg=(c)=>c.ctrl==='cpu'?'CPU':c.ctrl==='p2'?'J2':'J1';chip(gh,tg(cfg.a),20,30,TAGC[tg(cfg.a)],0);chip(gh,tg(cfg.b),VW-20,30,TAGC[tg(cfg.b)],1);
    if(cfg.label){gh.fillStyle='#0c0a1c';gh.fillRect(140,4,200,18);gh.fillStyle='#ffd21e';gh.fillRect(140,5,200,1);gh.fillRect(140,20,200,1);txt(gh,cfg.label,240,8,TS.mid,.5);}
    if(t>.4){const q=t-.4,sc=1+(1-ease(q/.18))*2.2,sx=q<.35?Math.round((rnd()-.5)*5):0;txtS(gh,'VS',240+sx,124,TS.ko,sc*.8);if(q<.07){gh.fillStyle='rgba(255,255,255,.7)';gh.fillRect(0,0,VW,VH);}}
    if(t>.45&&t<.5)sfx('hit2',1);
    if(!done&&(t>2.5||(!cfg.net&&t>.7&&(anyKey||mclick)))){done=true;if(cfg.netGuest){go('netview');}else{startMatch(cfg);setTod(GM);go('fight');statMatch(cfg);}}
  }};};

/* --- combat --- */
SCREENS.fight=()=>({focus:0,draw(dt){const M=GM;
  if(pressed.has('Escape')){if(M.cfg.net)NETS.quitAsk=!NETS.quitAsk;else{M.paused=!M.paused;UI.focus=0;}sfx('ui',1);}
  updGame(dt);if(M.cfg.net&&GM===M){netHostTick(dt,M);netAlive(dt,1);}if(GM!==M||SCR.name!=='fight'){return;}
  drawFight(M);drawHud(M);
  if(M.cfg.net){UI.focus=-1;netOverlay();return;}
  if(!M.paused){if(reg(224,28,32,20,()=>{M.paused=true;UI.focus=0;})&&UI.moved){}gh.fillStyle='rgba(12,10,28,.6)';gh.fillRect(233,34,14,9);gh.fillStyle='#c8d0f0';gh.fillRect(237,36,2,5);gh.fillRect(241,36,2,5);UI.focus=-1;}
  else{panel(160,84,160,cpuOnly(M)?98:80,'#14163a','#ffd21e');txt(gh,'PAUSA',240,92,TS.big3,.5);
    bbtn('CONTINUA',180,122,120,16,()=>{M.paused=false;});
    if(cpuOnly(M))bbtn('SALTA EL COMBAT',180,140,120,16,()=>{M.paused=false;const w=M.f[0].hp+M.f[0].wins*100>=M.f[1].hp+M.f[1].wins*100?M.f[0]:M.f[1];M.cfg.onEnd(w.side,w,M);});
    bbtn('SORTIR AL MENÚ',180,cpuOnly(M)?158:140,120,16,()=>{GM=null;TR=null;go('title');});}
}});
function cpuOnly(M){return M.f[0].ctrl==='cpu'&&M.f[1].ctrl==='cpu';}

/* --- resultat --- */
SCREENS.result=(a)=>({focus:0,draw(dt){const M=GM,w=a.w;updGame(dt);M.zoom+=(1.12-M.zoom)*Math.min(1,dt*3);M.zx=clamp(w.x-M.cam,120,VW-120);M.zy=GY-40;drawFight(M);
  const g2=gh.createLinearGradient(0,0,0,VH);g2.addColorStop(0,'rgba(8,6,30,.8)');g2.addColorStop(.3,'rgba(8,6,30,0)');g2.addColorStop(.72,'rgba(8,6,30,0)');g2.addColorStop(1,'rgba(8,6,30,.85)');gh.fillStyle=g2;gh.fillRect(0,0,VW,VH);
  if(rnd()<.2)M.parts.push({x:M.cam+rnd()*VW,y:-10,vx:(rnd()-.5)*30,vy:50+rnd()*50,t:5,c:[w.d.col,'#ffffff','#ffd21e'][(rnd()*3)|0],w:2,h:3,conf:1,ph:rnd()*6});
  const nm=w.d.name+' GUANYA!';txtS(gh,nm,240,26,nm.length>15?TS.big3:TS.big,1+(1-ease(scrT/.2)));chip(gh,w.d.party+' · '+w.tag,240,46,w.d.col,.5);
  bbtn('REVENJA',70,240,104,18,()=>{const c=lastCfg;go('vs',c);});bbtn('CANVIA CANDIDATS',188,240,124,18,()=>{GM=null;(lastCfg.b.ctrl==='cpu'?startSolo:startVs)([lastCfg.a.id,lastCfg.b.id]);});bbtn('MENÚ',326,240,84,18,()=>{GM=null;go('title');});
}});

/* --- torneig --- */
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
SCREENS.tsetup=()=>({back(){go('title');},focus:6,draw(dt){demo(dt);dim(.84);
  txt(gh,'TORNEIG',240,12,TS.big,.5);panel(90,56,300,150,'#14163a','#ffd21e');
  txt(gh,'PARTICIPANTS',240,66,TS.y,.5);[4,8,12].forEach((n,i)=>{const f=bbtn(String(n),150+i*64,78,52,18,()=>{S.tsize=n;});if(S.tsize===n){gh.fillStyle='#ffe24a';gh.fillRect(150+i*64+4,98,44,2);}});
  txt(gh,'JUGADORS HUMANS',240,110,TS.y,.5);[0,1,2].forEach((n,i)=>{bbtn(n?String(n):'0 (MIRAR)',126+i*78,122,72,18,()=>{S.thum=n;});if(S.thum===n){gh.fillStyle='#ffe24a';gh.fillRect(126+i*78+4,142,64,2);}});
  txt(gh,'MÀQUINA: '+{easy:'FÀCIL',normal:'NORMAL',hard:'DIFÍCIL'}[S.diff],240,156,TS.s,.5);
  txt(gh,'HI HA COM A MÀXIM UN CANDIDAT PER PARTIT,',240,170,TS.dim,.5);txt(gh,'AIXÍ NO S\'ENFRONTEN DOS DEL MATEIX PARTIT.',240,180,TS.dim,.5);
  bbtn('COMENÇA!',170,214,140,20,()=>tourPick());bbtn('ENRERE',8,250,56,15,()=>go('title'),TS.s);}});
function tourPick(){if(!S.thum){tourBuild([]);return;}go('select',{title:'TORNEIG · TRIA '+(S.thum>1?'ELS CANDIDATS':'EL TEU CANDIDAT'),slots:S.thum>1?[{tag:'J1'},{tag:'J2'}]:[{tag:'J1'}],startLabel:'COMENÇA EL TORNEIG',back:()=>go('tsetup'),onStart:s=>tourBuild(s)});}
function tourBuild(hids){
  const n=S.tsize,ps=hids.map((id,i)=>({id,h:i+1}));
  const pool=shuffle(ALL.filter(x=>!hids.some(h=>h===x||sameParty(h,x))));
  for(const id of pool){if(ps.length>=n)break;if(!ps.some(q=>sameParty(q.id,id)))ps.push({id,h:0});}
  shuffle(ps);const rounds=[];
  if(n===12){rounds.push([0,1,2,3].map(k=>({a:ps[4+k*2],b:ps[5+k*2],w:null})));rounds.push([0,1,2,3].map(k=>({a:ps[k],b:null,w:null})));}
  else{const r=[];for(let k=0;k<n;k+=2)r.push({a:ps[k],b:ps[k+1],w:null});rounds.push(r);}
  while(rounds[rounds.length-1].length>1){const m=rounds[rounds.length-1].length/2,r=[];for(let k=0;k<m;k++)r.push({a:null,b:null,w:null});rounds.push(r);}
  TR={n,rounds};GM=null;go('bracket');
}
function tourNext(){for(let r=0;r<TR.rounds.length;r++)for(let k=0;k<TR.rounds[r].length;k++){const m=TR.rounds[r][k];if(m.a&&m.b&&!m.w)return{r,k,m};}return null;}
function rname(len,pre){return pre?'RONDA PRÈVIA':len===1?'FINAL':len===2?'SEMIFINALS':len===4?'QUARTS':'VUITENS';}
function tourAdv(nx,w){const{r,k,m}=nx;m.w=w;if(r+1<TR.rounds.length){if(TR.n===12&&r===0)TR.rounds[1][k].b=w;else TR.rounds[r+1][k>>1][k%2?'b':'a']=w;}}
function tourFight(){const nx=tourNext(),m=nx.m,c=p=>p.h?'p'+p.h:'cpu',tt=TR;
  go('vs',{a:{id:m.a.id,ctrl:c(m.a)},b:{id:m.b.id,ctrl:c(m.b)},diff:S.diff,label:rname(TR.rounds[nx.r].length,TR.n===12&&nx.r===0),onEnd:(side,w,M)=>{TR=tt;tourAdv(nx,side?m.b:m.a);GM=null;go('bracket');}});}
const conf=[];
SCREENS.bracket=()=>({back(){},draw(dt){demo(dt);dim(.88);
  const R=TR.rounds,nr=R.length,nx=tourNext(),fin=R[nr-1][0],bw=Math.min(104,Math.floor(456/nr)-8),colW=456/nr;
  txt(gh,'TORNEIG · '+TR.n+' PARTICIPANTS',240,6,TS.mid,.5);
  const top=38,H=fin.w?120:150,pos=[];
  R.forEach((rd,ri)=>{const x=12+ri*colW+(colW-bw)/2;txt(gh,rname(rd.length,TR.n===12&&ri===0),x+bw/2,26,TS.y,.5);pos.push(rd.map((m,k)=>{const y=top+(k+.5)*H/rd.length-10;return[Math.round(x),Math.round(y)];}));});
  /* línies */
  gh.fillStyle='#5a64a8';R.forEach((rd,ri)=>{if(ri+1>=nr)return;rd.forEach((m,k)=>{const p=pos[ri][k],tk=(TR.n===12&&ri===0)?k:k>>1,q=pos[ri+1][tk],x1=p[0]+bw,x2=q[0],xm=Math.round((x1+x2)/2),y1=p[1]+10,y2=q[1]+((TR.n===12&&ri===0)?15:(k%2?15:5));
    gh.fillRect(x1,y1,xm-x1,1);gh.fillRect(xm,Math.min(y1,y2),1,Math.abs(y2-y1)+1);gh.fillRect(xm,y2,x2-xm,1);});});
  R.forEach((rd,ri)=>rd.forEach((m,k)=>{const p=pos[ri][k],isN=nx&&nx.r===ri&&nx.k===k;
    panel(p[0],p[1],bw,21,'#14163a',isN?(Math.sin(scrT*10)>0?'#ffe24a':'#ffffff'):'#5a64a8');
    [m.a,m.b].forEach((pl,j)=>{const y=p[1]+1+j*10;if(!pl){txt(gh,'-',p[0]+8,y+1,TS.dim,0);return;}const d=C[pl.id],won=m.w===pl,lost=m.w&&!won;
      if(won){gh.fillStyle='#1f7a34';gh.fillRect(p[0]+1,y,bw-2,10-j);}gh.fillStyle=d.col;gh.fillRect(p[0]+2,y+1,5,7);
      txt(gh,d.name,p[0]+10,y+1,lost?TS.dim:won?TS.sb:TS.s,0);if(pl.h)txt(gh,'J'+pl.h,p[0]+bw-3,y+1,TS.y,1);});}));
  if(fin.w){const d=C[fin.w.id];if(rnd()<.35)conf.push({x:rnd()*VW,y:-4,vx:(rnd()-.5)*30,vy:40+rnd()*50,c:[d.col,'#ffffff','#ffd21e'][(rnd()*3)|0],ph:rnd()*6});
    for(let k=conf.length-1;k>=0;k--){const c=conf[k];c.y+=c.vy*dt;c.x+=Math.sin(scrT*5+c.ph)*20*dt;gh.fillStyle=c.c;gh.fillRect(c.x|0,c.y|0,2,Math.sin(scrT*12+c.ph)>0?3:1);if(c.y>VH)conf.splice(k,1);}
    gh.fillStyle='rgba(8,6,30,.75)';gh.fillRect(0,168,VW,74);gh.fillStyle='#ffe24a';gh.fillRect(0,168,VW,1);gh.fillRect(0,241,VW,1);
    const cup=FXS.cup;gh.drawImage(cup,96+cup.dx,236+cup.dy);charStage(d,170,238,1,(()=>{const p=mix(idlePose(scrT),PO.win,1);p.aN1+=Math.sin(q12(scrT)*9)*5;p.v=1;return p;})(),'win');
    txt(gh,(d.f?'CAMPIONA':'CAMPIÓ')+' DEL TORNEIG',316,176,TS.y,.5);txt(gh,d.name,316,190,d.name.length>8?TS.big3:TS.big,.5);chip(gh,d.party+(fin.w.h?' · J'+fin.w.h:''),316,224,d.col,.5);
    bbtn('MENÚ',200,248,80,16,()=>{TR=null;conf.length=0;go('title');});}
  else{const m=nx.m,cpu=!m.a.h&&!m.b.h;panel(60,196,360,46,'#14163a','#ffd21e');txt(gh,'PROPER COMBAT · '+rname(R[nx.r].length,TR.n===12&&nx.r===0),240,201,TS.y,.5);
    txt(gh,C[m.a.id].name+(m.a.h?' (J'+m.a.h+')':'')+'  VS  '+C[m.b.id].name+(m.b.h?' (J'+m.b.h+')':''),240,212,TS.sb,.5);
    bbtn(cpu?'VEURE EL COMBAT':'LLUITA!',76,223,128,16,()=>tourFight());if(cpu)bbtn('SIMULA\'L',212,223,84,16,()=>{const n2=tourNext();tourAdv(n2,rnd()<.5?n2.m.a:n2.m.b);});
    bbtn('ABANDONA',cpu?304:292,223,100,16,()=>{TR=null;go('title');});}
}});

/* --- configuració de controls --- */
const ACTL={left:'ESQUERRA',right:'DRETA',up:'SALTAR',down:'AJUPIR-SE',punch:'COP DE PUNY',kick:'PUNTADA',sweep:'PUNTADA RASA',special:'SÚPER PODER'};
SCREENS.keys=()=>{let W=null,msg='',msgT=0;
  const assignKey=(p,a,code)=>{if(code==='Escape'){W=null;return;}if(code==='KeyM'){msg='LA M ÉS PER A LA MÚSICA: TRIA UNA ALTRA TECLA';msgT=3;return;}
    const old=KM[p][a][0];let sw='';
    for(const q of['p1','p2'])for(const b of ACTS){if(q===p&&b===a)continue;const i=KM[q][b].indexOf(code);if(i>=0){if(i===0){KM[q][b]=[old];sw=(q==='p1'?'J1':'J2')+' · '+ACTL[b];}else KM[q][b].splice(i,1);}}
    KM[p][a]=[code];saveControls();sfx('win',1);msg=sw?'INTERCANVIADA AMB '+sw:'GUARDAT';msgT=2.5;W=null;};
  const assignPad=(a,bi)=>{if(bi===9||(bi>=12&&bi<=15)){msg='START I LA CREU NO ES PODEN CANVIAR';msgT=3;return;}
    const old=PADMAP[a][0];let sw='';for(const b in PADMAP){if(b===a)continue;const i=PADMAP[b].indexOf(bi);if(i>=0){if(PADMAP[b].length===1){PADMAP[b]=[old];sw=ACTL[b];}else PADMAP[b].splice(i,1);}}
    PADMAP[a]=[bi];saveControls();sfx('win',1);msg=sw?'INTERCANVIAT AMB '+sw:'GUARDAT';msgT=2.5;W=null;};
  return{back(){if(W){W=null;return;}go('controls');},draw(dt){demo(dt);dim(.88);if(msgT>0)msgT-=dt;
    if(W){UI.block=true;if(W.p==='pad'){if(PADS.last.n>=W.f)assignPad(W.a,PADS.last.i);else if(pressed.has('Escape'))W=null;}
      else if(lastKey.n>=W.f&&lastKey.code)assignKey(W.p,W.a,lastKey.code);}
    txt(gh,'CONFIGURA ELS CONTROLS',240,8,TS.mid,.5);
    const cx=[196,296,404];['JUGADOR 1','JUGADOR 2','COMANDAMENT'].forEach((t,i)=>txt(gh,t,cx[i],36,i===2?TS.y:fst(i?'#7fc0ff':'#ff8a8a',1,1),.5));
    ACTS.forEach((a,r)=>{const y=48+r*20;txt(gh,ACTL[a],24,y+4,TS.sb,0);
      ['p1','p2'].forEach((p,c)=>{const wt=W&&W.p===p&&W.a===a,lab=wt?(Math.sin(scrT*10)>0?'PREM...':''):KM[p][a].map(keyName).join(' / ');
        bbtn(lab,cx[c]-42,y,84,16,()=>{W={p,a,f:frameNo};lastKey={code:'',n:-1};},wt?TS.y:TS.s);});
      if(PADMAP[a]){const wt=W&&W.p==='pad'&&W.a===a;bbtn(wt?(Math.sin(scrT*10)>0?'PREM...':''):PADMAP[a].map(padName).join(' / '),cx[2]-42,y,84,16,()=>{W={p:'pad',a,f:frameNo+1};},wt?TS.y:TS.s);}
      else txt(gh,'CREU / PALANCA',cx[2],y+4,TS.dim,.5);});
    const st=W?(W.p==='pad'?'PREM UN BOTÓ DEL COMANDAMENT (ESC PER CANCEL·LAR)':'PREM UNA TECLA (ESC PER CANCEL·LAR)'):msgT>0?msg:(PADS.n?PADS.n+(PADS.n>1?' COMANDAMENTS CONNECTATS (EL PRIMER ÉS J1)':' COMANDAMENT CONNECTAT (J1)'):'CAP COMANDAMENT DETECTAT: CONNECTA\'N UN I PREM UN BOTÓ');
    txt(gh,st,240,214,W||msgT>0?TS.y:TS.dim,.5);txt(gh,'START: PAUSA · AL MENÚ, A ACCEPTA I B TORNA ENRERE',240,225,TS.dim,.5);
    bbtn('PER DEFECTE',140,240,100,16,()=>{for(const p of['p1','p2'])for(const a of ACTS)KM[p][a]=KM_DEF[p][a].slice();PADMAP=JSON.parse(JSON.stringify(PADMAP_DEF));saveControls();msg='CONTROLS PER DEFECTE';msgT=2.5;sfx('ui2',1);});
    bbtn('ENRERE',250,240,90,16,()=>{W=null;go('controls');});
  }};};

/* ---------------- Bucle ---------------- */
let lastT=0;
function frame(t){const dt=Math.min(.033,(t-lastT)/1000||0);lastT=t;scrT+=dt;frameNo++;padPoll();
  UI.btns.length=0;UI.moved=mx!==UI.lmx||my!==UI.lmy;UI.lmx=mx;UI.lmy=my;
  gh.clearRect(0,0,VW,VH);
  try{SCR.draw(dt);uiInput();musTick();}catch(e){console.error(e);if(!frame.err){frame.err=1;}else{frame.err=0;GM=null;TR=null;try{go('title');}catch(e2){}}}
  if(fade>0){fade-=dt*5;gh.fillStyle='rgba(0,0,0,'+clamp(fade,0,1).toFixed(2)+')';gh.fillRect(0,0,VW,VH);}
  const showT=isTouch&&((SCR.name==='fight'&&GM&&!GM.paused&&(GM.f[0].ctrl!=='cpu'||GM.f[1].ctrl!=='cpu'))||(SCR.name==='netview'&&!NETS.quitAsk&&!NETS.lost));
  if(SCR.name!=='netjoin'&&codeIn.style.display!=='none')codeIn.style.display='none';
  if(showT!==frame.showT){frame.showT=showT;touchEl.style.display=showT?'block':'none';document.body.classList.toggle('fighting',showT);if(!showT)padEnd();fit();}
  present(SCR.name==='vs'?null:GM);
  pressed.clear();mclick=false;anyKey=false;
  requestAnimationFrame(frame);}
function boot(){
  fit();initStage();initFx();
  /* estelada penjant i copa */
  {const c=mkc(34,118);B=c2d(c);for(let r=0;r<118;r++)for(let i=0;i<34;i++)fr(i,r,1,1,flagCol('est',r,i,150,34));for(let i=0;i<34;i++){const sh=Math.sin(i*.55);if(sh>.5)fr(i,0,1,118,'rgba(255,255,255,.16)');else if(sh<-.5)fr(i,0,1,118,'rgba(0,0,0,.18)');}fr(0,0,34,2,'#7a5230');FXS.est=c;}
  {const X=60,Y=90,G1=M('#ffd21e'),G2=M('#d89a10');rect(X-12,Y-5,24,5,G2);rect(X-8,Y-9,16,4,G1);rect(X-2,Y-18,4,9,G1);ell(X,Y-28,12,11,G1);rect(X-12,Y-40,24,12,G1);
    sMode=1;rect(X-9,Y-38,3,14,G1,4);sMode=0;flush(0);cap(X-13,Y-36,1.6,X-19,Y-32,1.6,G2);cap(X-19,Y-32,1.6,X-12,Y-26,1.6,G2);cap(X+13,Y-36,1.6,X+19,Y-32,1.6,G2);cap(X+19,Y-32,1.6,X+12,Y-26,1.6,G2);flush(0);FXS.cup=bakeAt(X,Y);}
  for(const id in C)prep(C[id]);
  go('title');requestAnimationFrame(frame);
}

/* ---------------- Pantalla d'inici i intro de Sarri Soft ----------------
   El joc no arrenca fins que la intro crida onEnd. Amb ?intro=0 a l'adreça se la salta (per a proves). */
let started=false;
function startGame(){if(started)return;started=true;keys.clear();pressed.clear();anyKey=false;mclick=false;mdown=false;boot();}
(function pressAnyKey(){
  if(/[?&]intro=0(&|$)/.test(location.search)){startGame();return;}
  const st={s:2,c:['#ffffff','#c8cce0'],b:1},cnv=mkc(VW,VH),c=c2d(cnv);let on=true;
  function draw(t){if(!on)return;fit();c.fillStyle='#000';c.fillRect(0,0,VW,VH);if(((t/560)|0)%2===0)txt(c,'PREM QUALSEVOL TECLA',VW/2,VH/2-7,st,.5);
    ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(cnv,0,0,cv.width,cv.height);requestAnimationFrame(draw);}
  /* Al mòbil, el navegador només deixa sonar l'àudio si el gest és en aixecar el dit (pointerup/touchend), no en tocar
     la pantalla (pointerdown). L'àudio del joc es crea dins d'aquest gest i la intro el fa servir: així sona en tots dos. */
  const EV=['keydown','pointerup','touchend'];
  function begin(e){if(!on||(e&&e.repeat))return;on=false;EV.forEach(n=>removeEventListener(n,begin,true));
    initAudio();
    ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);
    if(window.SarriSoftIntro){try{SarriSoftIntro.play({onEnd:startGame,audioContext:AC||undefined,lang:'ca'});return;}catch(err){}}startGame();}
  EV.forEach(n=>addEventListener(n,begin,true));requestAnimationFrame(draw);})();
