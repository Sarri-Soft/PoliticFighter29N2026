/* ---------------- LÍMIT: poder final de la 3a ronda ---------------- */
const LIMN={sanchez:'Cors vermells',feijoo:'L\'Aznar dispara',rufian:'Remolí d\'ocells',nogueras:'Guants de boxa',colau:'La pancarta',montero:'L\'envestida',matute:'Pilota basca',
  vaquero:'Mode zen',rego:'Viva Galiza ceibe!',valido:'El volcà',abascal:'L\'ombra del dictador',graupera:'Tsunami de llibres',hereu:'Làsers del satèl·lit',albiol:'La Penya',aizcorbe:'Els lleons del Congrés'};
const LIMD={sanchez:'Samarreta vermella i 3 cors: si el rival els rep tots, queda immòbil 5 s. Contra PP o VOX, planta una bandera gegant que l\'immobilitza 5 s.',
  feijoo:'Apareix l\'Aznar i dispara a l\'aire: el rival queda immòbil 5 s.',rufian:'Un remolí d\'ocells persegueix el rival 5 s. Es pot esquivar saltant, però torna. Si toca: 30 de mal. Si no l\'atrapa, es gira i persegueix el Rufián 3 s (15 de mal).',
  nogueras:'Guants vermells de boxa: triple de mal durant 5 s, i cada cop de puny deixa una estelada.',colau:'Treu una pancarta i triplica la força durant 5 s.',
  montero:'Pablo Iglesias surt per darrere del rival i l\'envesteix com un toro: 30 de mal. Es pot esquivar saltant, però llavors pot envestir la Montero, que també l\'haurà de saltar (ella en rep la meitat: 15).',matute:'Llança una pilota basca cada segon durant 5 s: 6 de mal cadascuna. Si una falla, rebota a la paret i torna cap al Matute (3 de mal).',
  vaquero:'Levita en mode zen 6 s: qui la pica es fa mal a si mateix.',rego:'Amb un megàfon crida "Viva Galiza ceibe!". Si les lletres toquen el rival, queda immòbil 5 s reaccionant a la seva manera.',
  valido:'Un volcà en erupció fa ploure rocs 5 s: 6 de mal per roc. Els rocs també poden caure sobre la Valido (3 de mal).',abascal:'Apareix el dictador amb una aura fosca i tot es torna en blanc i negre 10 s: els seus cops fan el doble i els del rival la meitat.',
  graupera:'Un tsunami de llibres escombra l\'escenari: 30 de mal si no el salta. Si el salta, rebota al final i torna cap al Graupera, que també l\'ha de saltar (15 de mal).',hereu:'Es fa de nit i un satèl·lit dispara un làser cada segon durant 5 s: 6 de mal cadascun.',
  albiol:'Amb la samarreta de la Penya llança una pilota de bàsquet cada segon durant 5 s: 6 de mal cadascuna. Si una falla, rebota a la paret i torna cap a l\'Albiol (3 de mal).',
  aizcorbe:'Els dos lleons del Congrés baixen 5 s: llancen foc o salten a mossegar. 15 de mal per atac, com a màxim un cop per lleó.'};
function limName(id,rv){if(id==='sanchez'&&rv&&PP_VOX(rv))return'Planta la bandera';return LIMN[id];}
function limDesc(id,rv){if(id==='sanchez'&&rv){return PP_VOX(rv)?'Planta una bandera d\'Espanya gegant davant del rival de PP o VOX: queda immòbil 5 s.':'Samarreta vermella i 3 cors: si el rival els rep tots, queda immòbil 5 s.';}return LIMD[id];}
function limitReady(f){const M=GM;return M&&!M.demo&&M.round>=3&&f.hp<50&&f.hp>0&&f.en>=100&&!f.limitUsed&&!f.fx.house&&f.fx.frozen<=0;}
function freeze(t,sec,kind,shout,col){if(!t||t.st==='ko')return;t.fx.frozen=Math.max(t.fx.frozen,sec);t.frz=kind||'stun';t.atk=null;t.vx=0;
  if(t.y>=0&&!['down','fall','getup','thrown','house'].includes(t.st)){t.st='idle';t.t=0;}if(shout)say(t.x,-138,shout,col||'#20202a',0,1,Math.min(sec,4.5));}
/* Matute juga a pilota basca amb xistera */
function updPelota(f,dt){const M=GM,o=f.o,u=f.t%1,cyc=Math.floor(f.t);f.face=o.x>=f.x?1:-1;
  if(u>.68&&cyc>=f.pelN&&cyc<5){f.pelN=cyc+1;const sc=scaleOf(f),tx=f.x+f.face*RC.tip[0]*sc,ty=GY+f.y+RC.tip[1]*sc,dx=o.x-tx,tt=.7;
    ent({type:'ball',kind:'pelota',x:tx,y:Math.min(ty,GY-40),vx:dx/tt,vy:-150,g:430,owner:f,tgt:o,dmg:6,bounces:1,t:3,home:1,tt:.7});fxs('pelota');for(let i=0;i<5;i++)M.parts.push({x:tx,y:ty,vx:f.face*(60+rnd()*60),vy:(rnd()-.5)*60,t:.2,c:'#ffffff',w:2,h:1});}
  if(f.fx.pelota<=0||f.t>5.2){f.st='idle';f.t=0;}}
const PP_VOX=id=>['PP','VOX'].includes(C[id].party);
function ent(o){GM.ents.push(Object.assign({age:0},o));}
function doLimit(f){
  const M=GM,o=f.o,d=f.d,dir=f.face;f.limitUsed=true;f.en=0;f.cd=d.cd;f.st='cast';f.t=0;f.castPose='cast';f.castDur=.6;f.atk=null;sfx('sp');sfx('cut');
  M.cut={f,t:0,dur:1.85,limit:1,pre:.85};f.fx.limAura=6;later(.01,()=>{shock(f.x,GY+f.y-50,1);burst(f.x,GY+f.y-50,[d.col,'#ffffff','#ffe24a'],40,300);M.shake=.35;});M.excite=3;fxs('limit');
  switch(f.id){
    case'sanchez':f.fx.outfit=6;f.outfitId='sanchezR';
      if(PP_VOX(o.id)){later(.5,()=>{ent({type:'bigflag',x:o.x-Math.sign(o.x-f.x||1)*22,t:5.5,tgt:o});freeze(o,5,'stun','',null);M.shake=.45;fxs('flag');fxs('build2');shock(o.x,GY-4,1);burst(o.x,GY-40,['#c60b1e','#ffc400','#ffffff'],50,320,{conf:1,ph:0,t:2,gr:180});addFx('dust',o.x-30,GY-3,-1);addFx('dust',o.x+30,GY-3,1);});}
      else{o.hearts=0;for(let i=0;i<3;i++)later(.3+i*.28,()=>{ent({type:'heart',x:f.x+dir*22,y:GY-[70,45,92][i]+f.y,vx:dir*210,owner:f,tgt:o,t:4});fxs('heart');});}break;
    case'feijoo':ent({type:'npc',who:'aznar',x:f.x-dir*44,face:dir,t:3.2,shoot:.7});later(.7,()=>{sfx('ko');M.shake=.3;M.wflash=.12;freeze(o,5,'hands','!!','#c81a2a');});break;
    case'rufian':ent({type:'vortex',x:f.x+dir*30,owner:f,tgt:o,t:5});fxs('vortex');later(1.4,()=>fxs('vortex'));later(2.8,()=>fxs('vortex'));break;
    case'nogueras':f.fx.tri=5;f.fx.gloves=5;fxs('gloves');addFx('ring',f.x,GY-50,1);break;
    case'colau':f.fx.tri=5;f.fx.banner=5;fxs('banner');addFx('ring',f.x,GY-50,1);break;
    case'montero':later(.15,()=>{const d2=Math.sign(o.x-f.x)||dir,bx=clamp(o.x+d2*110,M.cam-30,M.cam+VW+30);fxs('glass');burst(bx,GY-50,['#cfefff','#ffffff','#8ab0d8'],40,280,{gr:500});shock(bx,GY-50,1);M.shake=.3;
      ent({type:'bull',x:bx,dir:-d2,v:0,ph:'in',pt:0,owner:f,tgt:o,t:9,done:0,passed:[0,0],ai:{}});});break;
    case'matute':f.fx.pelota=5.3;f.pelN=0;later(.05,()=>{if(f.st==='cast'||f.st==='idle'){f.st='pelota';f.t=0;}});break;
    case'vaquero':fxs('zen');f.fx.zen=6;shock(f.x,GY-40,1);burst(f.x,GY-40,['#9fe0ff','#ffffff','#ffb8d8'],30,200,{gr:0,t:1});f.st='zen';f.t=0;f.vx=0;break;
    case'rego':f.castPose='mega';f.castDur=3.6;f.regoHit=0;later(.3,()=>{if(f.st==='ko')return;const tp=f.megaTip||[f.x+dir*34,GY-92];ent({type:'gphrase',x0:tp[0]+dir*6,y:tp[1]-4,dir,owner:f,tgt:o,t:8});fxs('mega');later(.6,()=>fxs('mega'));later(1.2,()=>fxs('mega'));});break;
    case'valido':fxs('volcano');later(2,()=>fxs('volcano'));ent({type:'volcano',t:5.6});for(let i=0;i<24;i++)later(.5+i*.2,()=>{if(M.phase==='fight')spawnFireball(f,o,i%4!==3);});break;
    case'abascal':fxs('dark');later(2.2,()=>fxs('dark'));f.fx.franco=10;M.bw=10;ent({type:'npc',who:'franco',x:f.x-dir*46,face:dir,t:10,ghost:1});break;
    case'graupera':f.castPose='rain';later(.4,()=>{ent({type:'wave',x:f.x-dir*10,dir,owner:f,tgt:o,t:5});fxs('wave');});break;
    case'hereu':fxs('night');M.night=6.4;ent({type:'sat',x:o.x-120*dir,tgt:o,t:6.3});for(let i=0;i<5;i++)later(.9+i,()=>{if(M.phase!=='fight')return;const s=M.ents.find(q=>q.type==='sat');ent({type:'laser',x:s?s.x:o.x,y0:72,warn:.45,t:.75,owner:f,tgt:o});});break;
    case'albiol':f.fx.outfit=6.3;f.outfitId='albiolJ';f.fx.hoop=5.3;f.hoopN=0;later(.05,()=>{if(f.st==='cast'||f.st==='idle'){f.st='hoop';f.t=0;}});break;
    case'aizcorbe':fxs('lion');later(.8,()=>fxs('lion'));for(const s of[0,1]){const bx=(s?437:171)+M.cam*(1-BF);ent({type:'lion',side:s,x:bx,y:176,ph:'down',pt:0,t:5.4,owner:f,tgt:o,hit:false,tries:0});}break;
  }
}
function hitTest(t,x,y,pad){if(!t||t.st==='ko'||t.st==='down'||t.st==='getup'||t.st==='thrown')return false;const u=hurtBox(t);pad=pad||0;return x>u.x1-pad&&x<u.x2+pad&&y-GY>u.y1&&y-GY<u.y2;}
function updEnts(dt){const M=GM;if(M.bw>0)M.bw-=dt;if(M.night>0)M.night-=dt;M.lionsOut=M.ents.some(e=>e.type==='lion');
  for(let k=M.ents.length-1;k>=0;k--){const e=M.ents[k];e.age+=dt;e.t-=dt;let dead=e.t<=0;const o=e.tgt,f=e.owner;
    switch(e.type){
      case'heart':e.x+=e.vx*dt;e.y+=Math.sin(e.age*10)*30*dt;if(M.phase==='fight'&&hitTest(o,e.x,e.y,4)){dead=true;o.hearts=(o.hearts||0)+1;sfx('ui2');for(let i=0;i<6;i++)M.parts.push({x:e.x,y:e.y,vx:(rnd()-.5)*90,vy:-60*rnd(),t:.5,c:'#ff4a6a',w:2,h:2});
          burst(e.x,e.y,['#ff2a4a','#ff8aa8','#ffffff'],14,180);if(o.hearts>=3){freeze(o,5,'heart','ENAMORAT!','#c81a4a');shock(o.x,GY-60,1);burst(o.x,GY-70,['#ff2a4a','#ff8aa8'],30,260,{heart:1,gr:120});M.shake=.25;}}if(Math.abs(e.x-M.cam-VW/2)>VW)dead=true;break;
      case'vortex':{if(M.phase!=='fight'){dead=true;break;}if(dead&&!e.hit&&!e.back){dead=false;e.back=1;e.t=3;e.bt=0;fxs('vortex');say(f.x,-140,'ES GIRA!','#8fd6ff',1);}
        const tg=e.back?f:o;if(e.back)e.bt+=dt;const dx=tg.x-e.x;e.x+=Math.sign(dx)*Math.min(Math.abs(dx),120*dt*(e.age<.4||(e.back&&e.bt<.4)?.3:1));
        if(!e.hit&&Math.abs(dx)<16&&tg.y>-52&&hitTest(tg,e.x,GY-30,10)){e.hit=true;dead=true;hurt(tg,30,Math.sign(dx)||1,{knock:1,hx:e.x,hy:GY-40,by:f});}
        if(rnd()<dt*20)M.parts.push({x:e.x+(rnd()-.5)*24,y:GY-rnd()*60,vx:(rnd()-.5)*60,vy:-20,t:.3,c:'#8fd6ff',w:2,h:1});break;}
      case'wave':{e.x+=e.dir*(50+190*Math.min(1,e.age/.7))*dt;const tg=e.back?f:o;
        if(!e.hit&&e.age>.35&&tg.y>-44&&hitTest(tg,e.x+e.dir*10,GY-20,12)){e.hit=true;hurt(tg,30,e.dir,{knock:1,hx:e.x,hy:GY-30,by:f});shock(tg.x,GY-40,1);burst(tg.x,GY-40,['#f4efe2','#c0392b','#2e86c1','#e1b12c'],40,320);M.zp=.3;}
        if(!e.hit&&!e.back&&M.phase==='fight'&&(e.dir>0?e.x>M.cam+VW-6:e.x<M.cam+6)){e.back=1;e.dir=-e.dir;e.ai={};fxs('wave');M.shake=Math.max(M.shake,.35);shock(e.x,GY-40,1);burst(e.x,GY-50,['#f4efe2','#2e86c1','#ffffff'],30,260);say(f.x,-140,'TORNA!','#2e86c1',1);}
        if(e.x<M.cam-60||e.x>M.cam+VW+60)dead=true;}if(rnd()<dt*25)M.parts.push({x:e.x-e.dir*8,y:GY-rnd()*36,vx:-e.dir*40,vy:-30*rnd(),t:.4,c:['#c0392b','#2e86c1','#e1b12c','#f4efe2'][(rnd()*4)|0],w:2,h:2});break;
      case'laser':if(e.warn>0){e.warn-=dt;if(e.warn<=0){fxs('laser');shock(e.x,GY-4,1);burst(e.x,GY-6,['#ff2030','#ffd0d0','#ffffff','#ffe24a'],30,300);M.shake=Math.max(M.shake,.3);M.wflash=.08;M.shake=.1;if(M.phase==='fight'&&Math.abs(o.x-e.x)<15&&o.st!=='down')hurt(o,6,1,{quiet:1,hx:o.x,hy:GY-60});addFx('dust',e.x,GY-3,1);}}break;
      case'ball':{e.vy+=e.g*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.r=(e.r||0)+dt*12;const tg=e.back?f:o,sv=Math.sign(e.vx)||1;
        if(!e.back&&!e.wall&&!e.hit&&(e.x-o.x)*sv>18){e.wall=1;e.home=0;e.bounces=Math.max(e.bounces,2);e.t=Math.max(e.t,2.5);if(Math.abs(e.vx)<160)e.vx=sv*160;}
        if(e.wall&&!e.back&&(sv>0?e.x>M.cam+VW-6:e.x<M.cam+6)){e.back=1;e.home=1;e.el=0;e.tt=.75;e.bounces=1;e.t=2.5;e.x=clamp(e.x,M.cam+6,M.cam+VW-6);fxs(e.kind==='basket'?'bball':'pelota');addFx('ring',e.x,e.y,1);M.shake=Math.max(M.shake,.1);}
        if(!e.hit&&M.phase==='fight'&&hitTest(tg,e.x,e.y,5)){e.hit=true;dead=true;hurt(tg,e.dmg,Math.sign(e.vx)||1,{quiet:1,hx:e.x,hy:e.y,by:f});sfx('block');shock(e.x,e.y,0);burst(e.x,e.y,['#ffffff','#ffe24a',e.kind==='basket'?'#e8701e':'#f4f0e6'],16,220);M.shake=Math.max(M.shake,.15);}
        if(e.y>GY-4){if(e.bounces>0){e.bounces--;e.y=GY-4;e.vy*=-.55;e.vx*=.7;fxs(e.kind==='basket'?'bball':'pelota');}else dead=true;}break;}
      case'letters':e.x+=e.vx*dt;if(M.phase==='fight'&&hitTest(o,e.x+Math.sign(e.vx)*Math.min(252,(1+Math.floor(e.age*14))*14),e.y,10)){dead=true;regoShout(o);shock(o.x,GY-70,1);M.shake=.35;burst(o.x,GY-70,['#ffffff','#9fe0ff'],24,240);}if(Math.abs(e.x-M.cam-VW/2)>VW)dead=true;break;
      case'bull':updBull(e,dt);if(e.gone)dead=true;break;
      case'lion':updLion(e,dt);break;
      case'flame':e.x+=e.dir*220*dt;if(!e.owner.lhit[e.side]&&o.y>-40&&hitTest(o,e.x,GY-26,10)){e.owner.lhit[e.side]=true;dead=true;hurt(o,15,e.dir,{hx:e.x,hy:GY-30});}
        if(rnd()<dt*40)M.parts.push({x:e.x,y:GY-20-rnd()*24,vx:-e.dir*30,vy:-40*rnd(),t:.3,c:rnd()<.5?'#ff7a1a':'#ffd21e',w:2,h:2});if(Math.abs(e.x-M.cam-VW/2)>VW)dead=true;break;
      case'npc':if(e.who==='aznar'&&e.shoot>-1){e.shoot-=dt;if(e.shoot<=0&&!e.shot){e.shot=1;fxs('gun');say(e.x,-150,'PAM!','#c81a2a',2);M.wflash=.3;M.shake=.55;M.zp=.3;M.zx=clamp(e.x-M.cam,80,VW-80);M.zy=GY-110;{const tx=e.x+e.face*RC.tip[0],ty=GY+RC.tip[1];shock(tx,ty,1);burst(tx,ty,['#ffffff','#ffe24a','#ff9a1e'],26,320);for(let i=0;i<8;i++)M.parts.push({x:tx,y:ty-6,vx:(rnd()-.5)*40,vy:-40-rnd()*50,t:1.6,c:'#cfcfd6',w:4,h:4});}for(let i=0;i<10;i++)M.parts.push({x:e.x+e.face*6,y:GY-128,vx:(rnd()-.5)*50,vy:-30-rnd()*40,t:.6,c:'#d8d8d8',w:3,h:3});}}
        if(e.ghost&&rnd()<dt*30)M.parts.push({x:e.x+(rnd()-.5)*30,y:GY-rnd()*100,vx:(rnd()-.5)*10,vy:-20-rnd()*20,t:.8,c:rnd()<.5?'#2a1a3a':'#5a2a6a',w:3,h:3});break;
      case'junq':{const tx=o.x-o.face*20;e.x+=Math.sign(tx-e.x)*Math.min(Math.abs(tx-e.x),220*dt);if(Math.abs(tx-e.x)<2&&!e.said){e.said=1;e.y=0;e.fx={frozen:9};ent({type:'shout',tgt:e,txt:'VISCA CATALUNYA LLIURE!',col:'#1e4fc4',t:3.8});burst(e.x,GY-80,['#ffd21e','#c60b1e','#1e4fc4'],30,220,{conf:1,ph:0,t:2.5,gr:140});}break;}
    }
    if(dead)M.ents.splice(k,1);}
}
/* Montero: Pablo Iglesias envesteix com un toro */
function updBull(e,dt){const M=GM,f=e.owner,o=e.tgt;e.pt+=dt;
  if(e.ph==='in'){if(e.pt>.45){e.ph='paw';e.pt=0;fxs('bull');}return;}
  if(e.ph==='paw'){if(((e.pt*6)|0)!==e.pk){e.pk=(e.pt*6)|0;addFx('dust',e.x-e.dir*10,GY-3,-e.dir);if(e.pk%2)fxs('hoof');}
    if(rnd()<dt*14)M.parts.push({x:e.x+e.dir*16,y:GY-40,vx:e.dir*(20+rnd()*30),vy:-10-rnd()*20,t:.5,c:'#f0f0f4',w:3,h:2});
    if(e.pt>.95){e.ph='run';e.pt=0;fxs('charge');M.shake=Math.max(M.shake,.2);}return;}
  if(e.ph==='run'){e.v=Math.min(300,e.v+800*dt);e.x+=e.dir*e.v*dt;M.shake=Math.max(M.shake,.05);
    if(((e.pt*7)|0)!==e.pk){e.pk=(e.pt*7)|0;fxs('hoof');addFx('dust',e.x-e.dir*6,GY-3,-e.dir);}
    if(rnd()<dt*30)M.parts.push({x:e.x-e.dir*14,y:GY-2-rnd()*6,vx:-e.dir*(30+rnd()*50),vy:-20-rnd()*30,t:.4,c:'#cbb89a',w:2,h:2});
    const hx=e.x+e.dir*16;
    if(!e.done&&M.phase==='fight')for(const [k,t] of [[0,o],[1,f]]){if(e.passed[k]||!t||t.st==='ko')continue;const u=hurtBox(t);
      if((t.x-hx)*e.dir<-14){e.passed[k]=1;if(t.y<-20&&t.st!=='down'){say(t.x,-140,'OLÉ!','#ffe24a',1);M.excite=Math.max(M.excite,2);}continue;}
      if(hx>u.x1-6&&hx<u.x2+6&&t.y>-32&&hitTest(t,hx,GY-26,6)){e.passed[k]=1;e.done=1;
        hurt(t,30,e.dir,{knock:1,hx,hy:GY-40,by:f});shock(hx,GY-40,1);burst(hx,GY-40,['#ffffff','#ffe24a','#7a34a0','#c8202e'],40,320);M.shake=.5;M.zp=.3;M.zx=clamp(t.x-M.cam,80,VW-80);M.zy=GY-60;
        if(t===f)say(f.x,-150,'AI, PABLO!','#c060ff',1);e.ph='brake';e.pt=0;break;}}
    if(e.x<M.cam-70||e.x>M.cam+VW+70)e.gone=1;return;}
  if(e.ph==='brake'){e.v=Math.max(0,e.v-900*dt);e.x+=e.dir*e.v*dt;if(rnd()<dt*30)M.parts.push({x:e.x+e.dir*8,y:GY-2,vx:e.dir*(20+rnd()*40),vy:-20-rnd()*30,t:.35,c:'#cbb89a',w:2,h:2});
    if(e.pt>1.2){e.gone=1;burst(e.x,GY-50,['#c060ff','#ffffff'],24,200);addFx('dust',e.x,GY-4,1);}}
}
const PBULL={run1:{lean:60,head:20,aF1:-70,aF2:-95,aN1:-80,aN2:-100,lF1:58,lF2:6,lN1:-34,lN2:-66},run2:{lean:60,head:24,aF1:-62,aF2:-88,aN1:-74,aN2:-96,lF1:-14,lF2:-34,lN1:44,lN2:-16},
  paw:{lean:46,head:18,aF1:-40,aF2:-70,aN1:-50,aN2:-80,lF1:40,lF2:-10,lN1:-40,lN2:-56},paw2:{lean:46,head:18,aF1:-40,aF2:-70,aN1:-50,aN2:-80,lF1:40,lF2:-10,lN1:-62,lN2:-90},
  brake:{lean:-18,head:-8,aF1:150,aF2:170,aN1:40,aN2:90,lF1:50,lF2:20,lN1:-30,lN2:-40}};
function drawBullE(e,x){const T=GM.T;let p,ex='atk',hop=0,al=1;
  if(e.ph==='in'){const u=Math.min(1,e.pt/.45);p=mix(PO.cheer,PBULL.paw,u);hop=-Math.round(Math.sin(PI*u)*34);al=Math.min(1,e.pt/.15);ex='shout';}
  else if(e.ph==='paw')p=((e.pt*6)|0)%2?PBULL.paw2:PBULL.paw;
  else if(e.ph==='run'){p=((e.pt*10)|0)%2?PBULL.run2:PBULL.run1;ex='shout';hop=-(((e.pt*10)|0)%2)*2;}
  else{p=e.pt<.5?mix(PBULL.run1,PBULL.brake,Math.min(1,e.pt/.2)):Object.assign({},PO.win,{v:1});ex=e.pt<.5?'hit':'win';al=Math.min(1,(1.2-e.pt)/.3);}
  shadow(x,15);ga.globalAlpha=Math.max(0,al);renderChar(C.iglesias,p,{ex});const r=finish({ring:packHex('#c060ff'),rim:1});putSprite(ga,r,x,GY+hop,e.dir);ga.globalAlpha=1;
  if(e.ph==='in'&&e.pt<.4){const t=FXS.tv,bx=Math.round(x);ga.globalAlpha=Math.max(0,1-e.pt/.4);ga.drawImage(t,bx+t.dx,GY+t.dy);ga.globalAlpha=1;}
  if(e.ph==='run')for(let i=0;i<4;i++){ga.fillStyle='rgba(255,255,255,.55)';ga.fillRect(Math.round(x-e.dir*(26+i*9+((T*90)%9))),GY-52+i*11,8,1);}
  const vis=x>-4&&x<VW+4;if((e.ph==='paw'||e.ph==='in')&&(!vis||Math.sin(T*18)>0)){const ax=clamp(x,12,VW-12);txt(ga,'!',ax,GY-112,fst('#ff3040',2,1),.5);}}
function updLion(e,dt){const M=GM,o=e.tgt,f=e.owner;f.lhit=f.lhit||[false,false];e.pt+=dt;
  if(e.t<.75&&e.ph!=='back'){e.ph='back';e.pt=0;e.x0=e.x;e.y0=e.y;}
  if(e.ph==='back'){const u=Math.min(1,e.pt/.65),hx=(e.side?437:171)+M.cam*(1-BF);e.face=e.side?-1:1;e.x=lerp(e.x0,hx,u);e.y=lerp(e.y0,176,u)-Math.sin(PI*u)*50;if(u>=1)e.t=0;return;}
  if(e.ph==='down'){const tx=e.side?M.cam+VW-60:M.cam+60;if(e.pt===dt){e.x0=e.x;e.y0=e.y;e.x1=tx;}const u=Math.min(1,e.pt/.6);e.x=lerp(e.x0,e.x1,u);e.y=lerp(e.y0,GY,u)-Math.sin(PI*u)*40;if(u>=1){e.ph='wait';e.pt=0;e.wait=.3+rnd()*.9;addFx('dust',e.x,GY-3,1);shock(e.x,GY-20,1);M.shake=Math.max(M.shake,.3);say(e.x,-90,'GRRR!','#ffe24a',1);}}
  else if(e.ph==='wait'){e.face=o.x>e.x?1:-1;if(e.pt>e.wait&&!f.lhit[e.side]&&e.tries<2&&e.t>1){e.tries++;e.pt=0;if(rnd()<.5){e.ph='fire';}else{e.ph='pounce';e.x0=e.x;e.x1=o.x;sfx('jump');}}}
  else if(e.ph==='fire'){if(e.pt>.3&&!e.fired){e.fired=1;ent({type:'flame',x:e.x+e.face*20,dir:e.face,side:e.side,owner:f,tgt:o,t:3});fxs('fire');fxs('lion');}if(e.pt>.8){e.ph='wait';e.fired=0;e.pt=0;e.wait=.6+rnd()*.8;}}
  else if(e.ph==='pounce'){const u=Math.min(1,e.pt/.6);e.x=lerp(e.x0,e.x1,u);e.y=GY-Math.sin(PI*u)*70;if(u>=1){addFx('dust',e.x,GY-3,1);M.shake=.12;
      if(!f.lhit[e.side]&&Math.abs(o.x-e.x)<28&&o.y>-30&&!['down','getup','thrown','ko'].includes(o.st)){f.lhit[e.side]=true;hurt(o,15,e.face,{knock:1,hx:o.x,hy:GY-40});say(o.x,-120,'MOSSEGADA!','#ffe24a',1);}
      e.ph='wait';e.pt=0;e.wait=.5+rnd()*.8;}}
}
function regoShout(t){const id=t.id,M=GM;
  const kneel=['sanchez','feijoo','albiol','abascal','aizcorbe'];
  if(kneel.includes(id))freeze(t,5,'kneel','VIVA ESPAÑA!','#c81a2a');
  else if(id==='hereu')freeze(t,5,'stun','VISCA CATALUNYA I VISCA ESPANYA!');
  else if(id==='nogueras'||id==='graupera')freeze(t,5,'cheer','VISCA CATALUNYA LLIURE!');
  else if(id==='matute')freeze(t,5,'cheer','GORA EUSKAL HERRIA ASKATUTA!');
  else if(id==='vaquero')freeze(t,5,'cheer','GORA EUSKADI ASKATUTA!');
  else if(id==='rufian'){freeze(t,5,'cheer');ent({type:'junq',x:M.cam-30,tgt:t,t:5,face:1});}
  else freeze(t,5,'think');
  sfx('win');}
/* dibuix */
function drawEnts(M){const cam=M.cam,T=M.T;
  for(const e of M.ents){const x=Math.round(e.x-cam);
    switch(e.type){
      case'heart':{const y=Math.round(e.y),s=2+Math.round(Math.abs(Math.sin(e.age*12)));g.globalAlpha=.35;heartPx(g,x,y,s+1,'#ffffff','#ffffff');g.globalAlpha=1;heartPx(g,x,y,s,'#ff2a4a','#ffc0d0');break;}
      case'estflag':{const k=Math.min(1,e.age/.15),fa=Math.min(1,e.t/.35);g.globalAlpha=fa;const px2=x,py2=Math.round(e.y-e.age*14);g.fillStyle='#6a4a2a';g.fillRect(px2,py2,2,Math.round(26*k));flagSp('est',20,20,T+e.ph,Math.round(24*k)||1,16,e.dir);flush(2);const r=finish();if(r)g.drawImage(sCan,r.x,r.y,r.w,r.h,px2+(e.dir>0?2:0)+r.x-20,py2+r.y-20,r.w,r.h);g.globalAlpha=1;break;}
      case'bigflag':{const s=e.age<.3?e.age/.3:1;g.fillStyle='#6a5a4a';g.fillRect(x,GY-Math.round(150*s),3,Math.round(150*s));flagSp('esp',20,20,T,60,40,1);flush(2);const r=finish();if(r)g.drawImage(sCan,r.x,r.y,r.w,r.h,x+3+r.x-20,GY-Math.round(150*s)+r.y-20,r.w,r.h);break;}
      case'vortex':{const H=140,grow=Math.min(1,e.age/.35),fade=Math.min(1,e.t/.3);g.globalAlpha=fade;
        /* embut de vent */
        for(let k2=0;k2<26;k2++){const h=k2*H/26*grow,r=4+h*.52,a=-T*7+k2*.9;g.fillStyle=k2%2?'rgba(190,230,255,.38)':'rgba(255,255,255,.28)';g.fillRect(Math.round(x+Math.cos(a)*r)-3,GY-Math.round(h),7,2);g.fillRect(Math.round(x-Math.cos(a)*r*.8)-2,GY-Math.round(h)-1,5,1);}
        /* ocells: primer els del darrere, després els del davant */
        const B=[];for(let i=0;i<44;i++){const h=(Math.pow(hash(i),.8)*H*.95+6)*grow,sp=5+(i%4)*1.2,a=T*sp+i*2.39,r=3+h*.52;B.push({bx:x+Math.cos(a)*r,by:GY-h-Math.sin(a)*r*.18+Math.sin(T*9+i)*1.5,z:Math.sin(a),s:Math.cos(a)>0?1:-1,i});}
        B.sort((p,q)=>p.z-q.z);
        for(const b of B){const c=FXS.bird[((T*16+b.i)|0)%3];if(b.z<0)g.globalAlpha=fade*.55;else g.globalAlpha=fade;const sc=b.z<0?.7:1;
          g.save();g.translate(Math.round(b.bx),Math.round(b.by));g.scale(-b.s*sc,sc);g.drawImage(c,c.dx,c.dy);g.restore();}
        g.globalAlpha=fade;g.fillStyle='rgba(220,210,190,.6)';for(let i=0;i<8;i++){const a=T*8+i*.8;g.fillRect(Math.round(x+Math.cos(a)*14)-2,GY-2-((i*3)%6),4,2);}
        g.globalAlpha=1;break;}
      case'wave':{const d=e.dir,gr=Math.min(1,e.age/.45),HC=118*gr,BK=['#c0392b','#2e86c1','#27ae60','#e1b12c','#8e44ad','#e67e22','#f4efe2'];
        const prof=k=>k<0?0:k<22?HC*Math.pow(k/22,.55):HC*Math.pow(Math.max(0,1-(k-22)/150),1.3);
        /* cos de la tsunami: columnes de llibres apilats */
        for(let k=0;k<172;k+=3){const h=prof(k),cx=x-d*k;if(h<2)continue;
          for(let yy=0;yy<h;yy+=4){const sh=Math.sin(T*6+k*.13+yy*.08)*1.5,ci=(hash(((k/3)|0)*31+((yy/4)|0)*7+((T*5)|0))*7)|0;
            g.fillStyle=yy>h-7?(Math.sin(T*20+k)>0?'#ffffff':'#e8f4ff'):BK[ci];g.fillRect(Math.round(cx+sh)-1,Math.round(GY-yy-4),3,3);}
          g.fillStyle='rgba(10,20,60,.25)';g.fillRect(Math.round(cx)-1,Math.round(GY-h*.45),3,Math.round(h*.45));}
        /* cresta que s'enrosca endavant */
        const cy=GY-HC+22*gr,cxx=x+d*4;for(let a=0;a<=12;a++){const an=-PI/2+a/12*PI*1.15,r=22*gr;for(let t2=0;t2<9;t2+=3){const px2=cxx+d*Math.cos(an)*(r-t2),py2=cy+Math.sin(an)*(r-t2);
            g.fillStyle=t2===0?'#ffffff':BK[(hash(a*13+t2+((T*6)|0))*7)|0];g.fillRect(Math.round(px2)-2,Math.round(py2)-2,4,4);}}
        /* llibres que volen a la cresta */
        for(let i=0;i<10;i++){const c=FXS.books[i%6][((T*10+i)|0)%8],bx=x-d*(i*9-6)+Math.sin(T*7+i)*4,by=GY-HC-4-Math.abs(Math.sin(T*5+i*1.3))*14;g.drawImage(c,Math.round(bx)+c.dx,Math.round(by)+c.dy);}
        /* esquitxos a la base */
        g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<10;i++){const a=T*9+i;g.fillRect(Math.round(x+d*(4+Math.abs(Math.sin(a))*14)),GY-2-((i*5)%9),3,2);}
        break;}
      case'laser':{if(e.warn>0){const r=Math.round(6+e.warn*30);g.fillStyle=Math.sin(T*40)>0?'#ff3040':'#ffb0b0';for(let a2=0;a2<24;a2++){const an=a2*PI/12+T*4;g.fillRect(Math.round(x+Math.cos(an)*r),Math.round(GY-2+Math.sin(an)*r*.35),2,1);}g.fillRect(x-1,GY-2-r,2,r);}else{const a=Math.min(1,Math.max(0,e.t/.3)),w=Math.round(16*a);g.globalAlpha=a*.35;g.fillStyle='#ff6070';g.fillRect(x-w,e.y0||0,w*2+1,GY-(e.y0||0));g.globalAlpha=a;const y0=e.y0||0;g.fillStyle='#ff2030';g.fillRect(x-5,y0,11,GY-y0);g.fillStyle='#ffd0d0';g.fillRect(x-2,y0,5,GY-y0);g.fillStyle='#ffffff';g.fillRect(x-1,y0,3,GY-y0);g.globalAlpha=1;}break;}
      case'ball':{const y=Math.round(e.y);if(e.kind==='basket'){drawBasket(x,y,e.r||0);}
        else{g.fillStyle='#2a2a2a';g.fillRect(x-3,y-3,7,7);g.fillStyle='#f4f0e6';g.fillRect(x-2,y-2,5,5);g.fillStyle='#c0b8a0';g.fillRect(x+1,y,2,2);}break;}
      case'letters':{const st={s:2,c:['#ffffff','#bfe6ff','#5aa7dd'],o:'#0c1830',b:1,i:1,sh:'#000000'};txt(g,'VIVA GALIZA CEIBE!'.slice(0,Math.min(18,1+Math.floor(e.age*14))),x,Math.round(e.y-6+Math.sin(e.age*8)*2),st,e.vx>0?0:1);break;}
      case'flame':drawFlame(x,e.dir,T);break;
      case'volcano':{const s=Math.min(1,e.age/.6,e.t/.4),bx=70,h=Math.round(110*s);g.fillStyle='#4a3428';for(let yy=0;yy<h;yy++){const w=Math.round(10+yy*.8);g.fillRect(bx-w,FLY-h+yy,w*2,1);}g.fillStyle='#ff5a1a';g.fillRect(bx-9,FLY-h,18,4);
        if(rnd()<.6)M.parts.push({x:cam+bx+(rnd()-.5)*14,y:FLY-h,vx:(rnd()-.5)*90,vy:-100-rnd()*80,t:.8,c:rnd()<.5?'#ff7a1a':'#ffd21e',w:2,h:2,gr:200});
        if(rnd()<.3)M.parts.push({x:cam+bx+(rnd()-.5)*10,y:FLY-h-4,vx:(rnd()-.5)*20,vy:-30,t:1.4,c:'#5a5a60',w:4,h:4});break;}
    }}
}
function drawEntsActors(M){/* personatges secundaris i lleons, a la capa d'actors */
  const cam=M.cam,T=M.T;
  for(const e of M.ents){const x=e.x-cam;
    if(e.type==='npc'){const d=C[e.who],p=e.who==='aznar'?keys2(e.age,[[0,idlePose(T)],[.25,PO.gunFwd],[.45,PO.gunFwd],[.65,PO.gunUp],[9,PO.gunUp]]):idlePose(T);if(e.ghost)ga.globalAlpha=.82*Math.min(1,e.age/.6,e.t/.6);else ga.globalAlpha=Math.min(1,e.age/.25,e.t/.3);
      renderChar(d,p,{ex:e.who==='aznar'?(e.shoot>0?'atk':'win'):'n',gun:e.who==='aznar'});const r=finish(e.ghost?{tint:[60,20,80,.25]}:{rim:1});putSprite(ga,r,x,GY,e.face);ga.globalAlpha=1;
      if(e.who==='aznar'&&e.shoot<=0&&e.shoot>-.14){const tx=Math.round(x+e.face*RC.tip[0]),ty=Math.round(GY+RC.tip[1]);ga.fillStyle='#fff6a0';ga.fillRect(tx-5,ty-1,11,3);ga.fillRect(tx-1,ty-6,3,11);ga.fillStyle='#ffffff';ga.fillRect(tx-2,ty-2,5,5);ga.fillStyle='#ff9a1e';ga.fillRect(tx-3,ty-8,1,3);ga.fillRect(tx+3,ty-8,1,3);}}
    else if(e.type==='junq'){const tx=e.tgt.x-e.tgt.face*20,arr=Math.abs(tx-e.x)<3;renderChar(C.junqueras,arr?PO.cheer:walkPose(T*1.6,false),{ex:'shout'});putSprite(ga,finish(),x,GY,arr?e.tgt.face:(Math.sign(tx-e.x)||e.tgt.face));}
    else if(e.type==='bull')drawBullE(e,x);
    else if(e.type==='lion')drawLionE(e,x);
  }
  /* pancarta de Colau */
  for(const f of M.f)if(f.fx.banner>0){const x=Math.round(f.x-cam),y=GY+Math.round(f.y)-138;const st=fst('#d6246e',1,1),tw=txtW('SÍ SE PUEDE',st),hw=(tw>>1)+8;ga.fillStyle='#6a4a2a';ga.fillRect(x-hw-1,y,2,44);ga.fillRect(x+hw-1,y,2,44);ga.fillStyle='#1a1622';ga.fillRect(x-hw,y-1,hw*2,21);ga.fillStyle='#f6f0e0';ga.fillRect(x-hw+1,y,hw*2-2,19);txt(ga,'SÍ SE PUEDE',x,y+8,st,.5);}
}
function bwFilter(){const id=g.getImageData(0,0,VW,VH),d=id.data;for(let i=0;i<d.length;i+=4){const v=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)*.9;d[i]=d[i+1]=d[i+2]=v;}g.putImageData(id,0,0);}
