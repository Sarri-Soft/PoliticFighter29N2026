/* ---------------- LÍMITs: bafarades, crits del Rego, volcà, lleons i bàsquet ---------------- */
/* bafarades grans i llegibles */
function freeze(t,sec,kind,shout,col){if(!t||t.st==='ko')return;t.fx.frozen=Math.max(t.fx.frozen,sec);t.frz=kind||'stun';t.atk=null;t.vx=0;
  if(t.y>=0&&!['down','fall','getup','thrown','house'].includes(t.st)){t.st='idle';t.t=0;}
  if(shout){GM.ents=GM.ents.filter(e=>!(e.type==='shout'&&e.tgt===t));ent({type:'shout',tgt:t,txt:shout,col:col||'#1a1622',t:Math.min(sec,4.8)});}}
const CHEERFLAG={nogueras:'est',graupera:'est',rufian:'est',matute:'ikur',vaquero:'ikur'};
function regoShout(t){const id=t.id,M=GM;
  const kneel=['sanchez','feijoo','albiol','abascal','aizcorbe'];
  if(kneel.includes(id)){freeze(t,5,'kneel','VIVA ESPAÑA!','#c81a2a');burst(t.x,GY-60,['#c60b1e','#ffc400'],24,200,{conf:1,ph:0,t:2,gr:160});}
  else if(id==='hereu'){freeze(t,5,'stun','VISCA CATALUNYA I VISCA ESPANYA!','#20202a');burst(t.x,GY-60,['#ffd21e','#c60b1e','#ffc400'],24,200,{conf:1,ph:0,t:2,gr:160});}
  else if(id==='nogueras'||id==='graupera'){freeze(t,5,'cheer','VISCA CATALUNYA LLIURE!','#1e4fc4');burst(t.x,GY-80,['#ffd21e','#c60b1e','#1e4fc4'],30,220,{conf:1,ph:0,t:2.5,gr:140});}
  else if(id==='matute'){freeze(t,5,'cheer','GORA EUSKAL HERRIA ASKATUTA!','#0a7a3a');burst(t.x,GY-80,['#d52b1e','#0a8a3a','#ffffff'],30,220,{conf:1,ph:0,t:2.5,gr:140});}
  else if(id==='vaquero'){freeze(t,5,'cheer','GORA EUSKADI ASKATUTA!','#0a7a3a');burst(t.x,GY-80,['#d52b1e','#0a8a3a','#ffffff'],30,220,{conf:1,ph:0,t:2.5,gr:140});}
  /* el Rufián espera quiet fins que el Junqueras se li posa darrere; llavors aixeca l'estelada i crida */
  else if(id==='rufian'){freeze(t,5,'wait');ent({type:'junq',x:t.face>0?M.cam-30:M.cam+VW+30,tgt:t,t:5,face:t.face});}
  else freeze(t,5,'think','...?','#6a5aa0');
  sfx('win');}
function drawShout(e){const t=e.tgt,M=GM,lines=wrapText(e.txt,18),st={s:2,c:e.col,b:1},lw=Math.max(...lines.map(l=>txtW(l,st))),w=lw+18,h=lines.length*18+10;
  const al=Math.min(1,e.age/.12,e.t/.3),sc=e.age<.12?.6+.4*(e.age/.12):1+.03*Math.sin(e.age*10);
  let cx=clamp(t.x-M.cam,w/2+4,VW-w/2-4),top=Math.max(64,GY+(t.y||0)-150*scaleOf(t)-h);
  g.save();g.globalAlpha=al;g.translate(cx,top+h/2);g.scale(sc,sc);g.translate(-cx,-(top+h/2));
  const x0=Math.round(cx-w/2),y0=Math.round(top);g.fillStyle='#0c0a1c';g.fillRect(x0-2,y0,w+4,h);g.fillRect(x0,y0-2,w,h+4);g.fillStyle='#ffffff';g.fillRect(x0,y0,w,h);g.fillRect(x0-1,y0+1,w+2,h-2);
  const tx=clamp(Math.round(t.x-M.cam),x0+8,x0+w-8);g.fillStyle='#0c0a1c';g.fillRect(tx-5,y0+h,11,3);g.fillRect(tx-3,y0+h+3,7,3);g.fillRect(tx-1,y0+h+6,3,3);g.fillStyle='#ffffff';g.fillRect(tx-4,y0+h-1,9,3);g.fillRect(tx-2,y0+h+2,5,3);g.fillRect(tx,y0+h+5,1,2);
  lines.forEach((l,i)=>txt(g,l,cx,y0+6+i*18,st,.5));g.restore();}
/* text que cap en un ample */
function fitTxt(ctx,str,x,y,maxW,styles,al){for(const st of styles){if(txtW(str,st)<=maxW){txt(ctx,str,x,y,st,al);return;}}txt(ctx,str,x,y,styles[styles.length-1],al);}
/* pilotes que sempre van cap al rival */
/* la pilota corregeix la trajectòria fins a 0,3 s abans d'arribar: un salt o un pas enrere a l'últim moment l'esquiva */
/* La pilota apunta on seràs quan hi arribi: mesura com et mous (velocitat suavitzada) i ho preveu, també si saltes.
   Corregeix la trajectòria fins a 0,3 s abans d'arribar: un canvi brusc a l'últim moment (ajupir-se, girar cua o aturar-se) l'esquiva.
   Apunta a l'alçada de les espatlles: si t'ajups, et passa per sobre. */
function homeBall(e,dt){const o=e.back?e.owner:e.tgt;if(!e.home||!o)return;e.el=(e.el||0)+dt;const rem=e.tt-e.el;
  if(e.lx!==undefined&&dt>0){const v=(o.x-e.lx)/dt;e.tv=e.tv===undefined?v:e.tv+(v-e.tv)*Math.min(1,dt*8);}e.lx=o.x;
  if(rem<.3)return;
  let px=clamp(o.x+(e.tv||0)*rem,WALLL,WALLR);
  /* el rival no pot travessar qui llança: la previsió no va mai per darrere seu */
  if(!e.back&&e.owner&&e.dir0!==undefined&&(px-e.owner.x)*e.dir0<26)px=e.owner.x+e.dir0*26;
  const py=o.y<0||o.vy<0?Math.min(0,o.y+o.vy*rem+.5*1100*rem*rem):0;
  const ty=GY+py-74*scaleOf(o)*heightK(o.d);e.vx=(px-e.x)/rem;e.vy=(ty-e.y-.5*e.g*rem*rem)/rem;}
function spawnFireball(f,o,aim){const M=GM;const x0=M.cam+70,y0=FLY-112,tt=.95+rnd()*.35,tx=aim?o.x+o.vx*.3+(rnd()-.5)*30:M.cam+30+rnd()*(VW-60),gg=320;
  ent({type:'fireball',x:x0,y:y0,vx:(tx-x0)/tt,vy:(GY-6-y0-.5*gg*tt*tt)/tt,g:gg,owner:f,tgt:o,t:3});fxs('fire');}
const GPH=['VIVA','GALIZA','CEIBE!'],GST={s:2,c:['#ffffff','#d8f0ff','#5aa7dd'],o:'#0c1830',ow:2,b:1,sh:'#000000'},GWD=.6,GMV=1.9;
function gphLayout(e){const sp=txtW(' ',GST),ws=GPH.map(w=>txtW(w,GST)),W=ws.reduce((a,b)=>a+b,0)+sp*(GPH.length-1),st=e.dir>0?e.x0:e.x0-W,offs=[];let o=0;ws.forEach(w=>{offs.push(o);o+=w+sp;});return{st,W,ws,offs};}
function updGph(e,dt){const M=GM,o=e.tgt,f=e.owner;if(e.age>GMV)e.x0+=e.dir*75*dt;const L=gphLayout(e),n=Math.min(GPH.length,1+Math.floor(e.age/GWD));
  for(let i=0;i<GPH.length;i++)if(e.age>=i*GWD&&!e['p'+i]){e['p'+i]=1;addFx('ring',L.st+L.offs[i]+L.ws[i]/2,e.y+7,1);}
  const a=L.st,b=L.st+L.offs[n-1]+L.ws[n-1];
  if(!f.regoHit&&M.phase==='fight'&&o.st!=='ko'){const u=hurtBox(o);if(u.x2>a&&u.x1<b&&e.y-GY+14>u.y1&&e.y-GY<u.y2){f.regoHit=1;regoShout(o);shock(o.x,GY-70,1);M.shake=.35;burst(o.x,GY-70,['#ffffff','#9fe0ff','#5aa7dd'],24,240);}}
  if((e.dir>0&&a>M.cam+VW+20)||(e.dir<0&&a+L.W<M.cam-20))e.t=0;}
function drawGph(e,x){const L=gphLayout(e),cam=GM.cam;g.globalAlpha=Math.min(1,e.t/.4);
  for(let i=0;i<GPH.length;i++){const k=e.age-i*GWD;if(k<0)continue;const sc=k<.15?1.7-.7*(k/.15):1,cx=L.st+L.offs[i]+L.ws[i]/2-cam,cy=Math.round(e.y+7+Math.sin(e.age*4+i)*2);txtS(g,GPH[i],cx,cy,GST,sc);}
  g.globalAlpha=1;}
function updEnts2(dt){const M=GM;for(const f of M.f)if(f.fbCd>0)f.fbCd-=dt;
  for(const e of M.ents){
    if(e.type==='ball')homeBall(e,dt);
    else if(e.type==='fireball'){e.vy+=e.g*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;const o=e.tgt;
      if(rnd()<.9)M.parts.push({x:e.x,y:e.y,vx:(rnd()-.5)*20,vy:-20-rnd()*20,t:.35,c:rnd()<.5?'#ff7a1a':'#ffd21e',w:2,h:2});
      if(rnd()<.3)M.parts.push({x:e.x,y:e.y,vx:(rnd()-.5)*10,vy:-15,t:.8,c:'#5a5a60',w:3,h:3});
      const vt=M.phase==='fight'?[o,e.owner].find(t=>t&&(t.fbCd||0)<=0&&hitTest(t,e.x,e.y,6)):null;
      if(vt){vt.fbCd=.5;hurt(vt,6,Math.sign(e.vx)||1,{quiet:1,hx:e.x,hy:e.y,by:e.owner});burst(e.x,e.y,['#ff7a1a','#ffd21e','#ffffff'],18,220);e.t=0;}
      else if(e.y>=GY-4){burst(e.x,GY-4,['#ff7a1a','#ffd21e','#6a4a3a'],14,200);addFx('dust',e.x,GY-3,1);M.shake=Math.max(M.shake,.12);e.t=0;}}
    else if(e.type==='gphrase')updGph(e,dt);
    else if(e.type==='sat'){const tx=e.tgt.x;e.x+=Math.sign(tx-e.x)*Math.min(Math.abs(tx-e.x),95*dt);}
  }}
function drawFireball(x,y){g.globalAlpha=.35;g.fillStyle='#ff7a1a';for(let r=-8;r<=8;r++){const w=Math.round(Math.sqrt(64-r*r));g.fillRect(x-w,y+r,w*2+1,1);}g.globalAlpha=1;
  const C2=[[5,'#c82a10'],[4,'#ff7a1a'],[3,'#ffd21e'],[1.5,'#ffffff']];for(const [R,c] of C2){g.fillStyle=c;for(let r=-Math.floor(R);r<=Math.floor(R);r++){const w=Math.round(Math.sqrt(R*R-r*r));g.fillRect(x-w,y+r,w*2+1,1);}}}
function drawBasket(x,y,rot){const R=6;for(let r=-R;r<=R;r++){const w=Math.round(Math.sqrt(R*R+.5-r*r));g.fillStyle='#1a1010';g.fillRect(x-w-1,y+r,w*2+3,1);}
  for(let r=-R+1;r<=R-1;r++){const w=Math.round(Math.sqrt((R-1)*(R-1)+.5-r*r));g.fillStyle=r<-2?'#ffa050':r>2?'#c85a10':'#e8701e';g.fillRect(x-w,y+r,w*2+1,1);}
  const c=Math.cos(rot),s=Math.sin(rot);g.fillStyle='#1a1010';for(let i=-5;i<=5;i++){g.fillRect(Math.round(x+c*i),Math.round(y+s*i),1,1);g.fillRect(Math.round(x-s*i),Math.round(y+c*i),1,1);}
  for(let i=-4;i<=4;i++){const k=Math.sqrt(Math.max(0,16-i*i))*.5;g.fillRect(Math.round(x+c*i-s*(3-k)),Math.round(y+s*i+c*(3-k)),1,1);g.fillRect(Math.round(x+c*i+s*(3-k)),Math.round(y+s*i-c*(3-k)),1,1);}
  g.fillStyle='#ffd0a0';g.fillRect(x-3,y-4,2,1);}
function drawSat(x,y,T){const B='#9aa0b0',B2='#6a7080',P1='#2a5ab8',P2='#5a8ae0';
  g.fillStyle='#0c0a1c';g.fillRect(x-36,y-2,72,11);g.fillRect(x-9,y-8,18,22);
  for(const sd of[-1,1]){const px0=sd<0?x-35:x+10;g.fillStyle=P1;g.fillRect(px0,y-1,25,9);g.fillStyle=P2;for(let i=0;i<5;i++)g.fillRect(px0+1+i*5,y,3,3),g.fillRect(px0+1+i*5,y+4,3,3);}
  g.fillStyle=B2;g.fillRect(x-11,y+2,22,3);g.fillStyle=B;g.fillRect(x-8,y-7,16,20);g.fillStyle='#d8dce8';g.fillRect(x-7,y-6,5,18);g.fillStyle=B2;g.fillRect(x+3,y-7,5,20);
  g.fillStyle='#e8e8f0';g.fillRect(x-4,y-14,8,3);g.fillRect(x-2,y-11,4,4);g.fillStyle='#8a90a0';g.fillRect(x,y-18,1,4);
  g.fillStyle='#3a3e4a';g.fillRect(x-4,y+13,8,4);g.fillStyle=Math.sin(T*14)>0?'#ff3040':'#801020';g.fillRect(x-2,y+17,4,3);
  if(Math.sin(T*6)>0){g.fillStyle='#7dff8a';g.fillRect(x+6,y-5,1,1);}}
/* Albiol tira a cistella */
PO.hoopA={lean:6,head:0,aF1:40,aF2:120,aN1:70,aN2:150,lF1:30,lF2:-20,lN1:-20,lN2:-48};
PO.hoopB={lean:-4,head:-8,aF1:20,aF2:60,aN1:170,aN2:175,lF1:14,lF2:-4,lN1:-14,lN2:-26};
PO.hoopC={lean:4,head:-6,aF1:24,aF2:60,aN1:140,aN2:100,lF1:20,lF2:-6,lN1:-18,lN2:-30};
function updHoop(f,dt){const M=GM,o=f.o,u=f.t%1,cyc=Math.floor(f.t);f.face=o.x>=f.x?1:-1;
  if(u>.58&&cyc>=f.hoopN&&cyc<5){f.hoopN=cyc+1;const sc=scaleOf(f),tx=f.x+f.face*RC.tip[0]*sc,ty=GY+f.y+RC.tip[1]*sc;
    ent({type:'ball',kind:'basket',x:tx,y:ty,vx:0,vy:-200,g:420,owner:f,tgt:o,dmg:6,bounces:1,t:3,home:1,tt:.85});fxs('whoosh');burst(tx,ty,['#ffffff','#0b8a3e'],8,120,{gr:0});}
  if(f.fx.hoop<=0||f.t>5.25){f.st='idle';f.t=0;}}
/* lleons de bronze que cobren vida */
const LIONF={};
function mkLionF(k){const X=110,Y=110,BZ=M('#5b6d5e'),BZ2=M('#445348'),BZ3=M('#374239'),EY=M('#ffb020'),MO=M('#5a1a1a'),TE=M('#f4efe2');
  const P={stand:{f:[0,4],b:[0,-4],lift:0,open:0,tail:-30},run1:{f:[40,-10],b:[-40,20],lift:3,open:0,tail:-10},run2:{f:[-20,30],b:[30,-30],lift:0,open:.3,tail:-40},pounce:{f:[75,60],b:[-70,-55],lift:6,open:.8,tail:10},roar:{f:[10,5],b:[-5,-10],lift:0,open:1,tail:-50}}[k];
  const ly=Y-P.lift,leg=(hx,hy,a,m)=>{const r=rad(a),px2=hx+Math.sin(r)*15,py2=hy+Math.cos(r)*15;cap(hx,hy,3.6,px2,py2,2.6,m);ell(px2+2,py2+1,3.6,2,m);};
  /* potes del darrere (llunyanes) */
  leg(X-12,ly-17,P.b[1],BZ3);leg(X+8,ly-17,P.f[1],BZ3);flush(2);
  /* cua */
  const ta=rad(P.tail);cap(X-19,ly-24,1.8,X-28,ly-24-Math.cos(ta)*10,1.4,BZ2);cap(X-28,ly-24-Math.cos(ta)*10,1.4,X-33,ly-30-Math.cos(ta)*12,1.2,BZ2);disc(X-34,ly-31-Math.cos(ta)*12,2.8,BZ3);flush(2);
  /* cos */
  cap(X-13,ly-22,8.4,X+8,ly-23,8.8,BZ);sMode=1;ln(X-11,ly-29,X+5,ly-30,BZ,4);ln(X-14,ly-16,X+4,ly-15,BZ,2);sMode=0;flush(2);
  /* potes properes */
  leg(X-13,ly-16,P.b[0],BZ);leg(X+9,ly-16,P.f[0],BZ);flush(2);
  /* melena amb flocs */
  const hy=ly-29-P.open*2;disc(X+11,hy,11.5,BZ2);for(let i=0;i<10;i++){const a=i*PI/5+.3;disc(X+11+Math.cos(a)*11,hy+Math.sin(a)*11,3.2,BZ2);}
  sMode=1;for(let i=0;i<7;i++){const a=i*.9;ln(X+11+Math.cos(a)*4,hy+Math.sin(a)*4,X+11+Math.cos(a)*11,hy+Math.sin(a)*11,BZ2,i%2?2:4);}sMode=0;flush(2);
  /* cara */
  disc(X+17,hy-1,6.6,BZ);ell(X+22.5,hy+2.5,4.2,3.2,BZ);rect(X+15,hy-5,5,1,BZ3,1);
  if(P.open>0){const jo=Math.round(P.open*5);rect(X+19,hy+4,8,jo+1,MO,3);ell(X+22,hy+6+jo,4.2,2,BZ);px(X+20,hy+4,TE);px(X+25,hy+4,TE);px(X+21,hy+4+jo,TE);px(X+24,hy+4+jo,TE);}
  else rect(X+21,hy+5,4,1,BZ3,1);
  px(X+26,hy+1,BZ3,1);flush(2);rect(X+18,hy-3,2,2,EY,4);px(X+19,hy-3,M('#ffffff'),4);flush(2);
  return bakeAt(X,Y);}
function lionFrame(e,T){if(e.ph==='down'||e.ph==='pounce'||e.ph==='back')return'pounce';if(e.ph==='fire')return'roar';if(e.moving)return((T*9)|0)%2?'run1':'run2';return'stand';}
function updLion(e,dt){const M=GM,o=e.tgt,f=e.owner;f.lhit=f.lhit||[false,false];e.pt+=dt;e.moving=false;
  if(e.t<.75&&e.ph!=='back'){e.ph='back';e.pt=0;e.x0=e.x;e.y0=e.y;}
  if(e.ph==='back'){const u=Math.min(1,e.pt/.65),hx=(e.side?437:171)+M.cam*(1-BF);e.face=e.x<hx?1:-1;e.x=lerp(e.x0,hx,u);e.y=lerp(e.y0,176,u)-Math.sin(PI*u)*60;if(u>=1){e.t=0;addFx('dust',hx,173,1);}return;}
  if(e.ph==='down'){const tx=e.side?M.cam+VW-60:M.cam+60;if(e.pt===dt){e.x0=e.x;e.y0=e.y;e.x1=tx;}e.face=tx>e.x0?1:-1;const u=Math.min(1,e.pt/.6);e.x=lerp(e.x0,e.x1,u);e.y=lerp(e.y0,GY,u)-Math.sin(PI*u)*50;
    if(u>=1){e.ph='wait';e.pt=0;e.wait=.2+rnd()*.5;addFx('dust',e.x,GY-3,1);addFx('dust',e.x+20,GY-3,1);shock(e.x,GY-20,1);M.shake=Math.max(M.shake,.35);}}
  else if(e.ph==='wait'){e.face=o.x>e.x?1:-1;const want=o.x-e.face*80,d=want-e.x;if(Math.abs(d)>6){e.x+=Math.sign(d)*Math.min(Math.abs(d),85*dt);e.moving=true;if(rnd()<dt*14)M.parts.push({x:e.x-e.face*14,y:GY-2,vx:-e.face*30,vy:-15,t:.35,c:'#d8d0c0',w:3,h:2});}
    if(e.pt>e.wait&&!f.lhit[e.side]&&e.tries<3&&e.t>1.1){e.tries++;e.pt=0;if(Math.abs(o.x-e.x)>70||rnd()<.5){e.ph='fire';}else{e.ph='pounce';e.x0=e.x;e.x1=o.x;sfx('jump');}}}
  else if(e.ph==='fire'){e.face=o.x>e.x?1:-1;if(e.pt<.3&&rnd()<.5)M.shake=Math.max(M.shake,.06);
    if(e.pt>.15&&!e.roared){e.roared=1;say(e.x,-96,'GRRR!','#ffe24a',1);addFx('ring',e.x+e.face*28,GY-36,1);addFx('ring',e.x+e.face*28,GY-36,1,{t:-.1});fxs('lion');}
    if(e.pt>.35&&!e.fired){e.fired=1;ent({type:'flame',x:e.x+e.face*34,dir:e.face,side:e.side,owner:f,tgt:o,t:3});fxs('fire');}
    if(e.pt>.9){e.ph='wait';e.fired=0;e.roared=0;e.pt=0;e.wait=.5+rnd()*.6;}}
  else if(e.ph==='pounce'){const u=Math.min(1,e.pt/.55);e.x=lerp(e.x0,e.x1,u);e.y=GY-Math.sin(PI*u)*80;if(rnd()<.7)M.parts.push({x:e.x,y:e.y-20,vx:0,vy:0,t:.2,c:'#7d9a80',w:4,h:4});
    if(u>=1){addFx('dust',e.x,GY-3,1);shock(e.x,GY-10,0);M.shake=.2;
      if(!f.lhit[e.side]&&Math.abs(o.x-e.x)<32&&o.y>-30&&!['down','getup','thrown','ko'].includes(o.st)){f.lhit[e.side]=true;hurt(o,15,e.face,{knock:1,hx:o.x,hy:GY-40});say(o.x,-120,'MOSSEGADA!','#ffe24a',1);burst(o.x,GY-50,['#ffffff','#ffe24a'],16,240);}
      e.ph='wait';e.pt=0;e.wait=.4+rnd()*.6;}}
}
function drawLionE(e,x){const fr=lionFrame(e,GM.T),l=LIONF[fr]||(LIONF[fr]=mkLionF(fr)),sc=1.3,br=e.ph==='wait'&&!e.moving?1+.02*Math.sin(GM.T*5):1;
  ga.save();ga.translate(Math.round(x),Math.round(e.y));ga.scale((e.face||(e.side?-1:1))*sc,sc*br);ga.drawImage(l,l.dx,l.dy);ga.restore();
  if(e.ph!=='back'&&rnd()<.4)GM.parts.push({x:e.x+(e.face||1)*24*sc,y:e.y-38*sc,vx:-(e.face||1)*20,vy:-10,t:.25,c:'#ffb020',w:1,h:1});}
function drawFlame(x,dir,T){for(let k=11;k>=0;k--){const cx=x-dir*k*4,cy=GY-28+Math.sin(T*30+k)*2,r=3+k*.9+Math.sin(T*40+k*2)*.8;
    const cols=k<2?['#ffffff','#fff6c0']:k<5?['#ffe24a','#ffffff']:k<8?['#ff9a1e','#ffe24a']:['#e2401a','#ff9a1e'];
    g.globalAlpha=.55;g.fillStyle=cols[0];for(let rr=-Math.ceil(r+2);rr<=Math.ceil(r+2);rr++){const w=Math.round(Math.sqrt(Math.max(0,(r+2)*(r+2)-rr*rr)));g.fillRect(Math.round(cx)-w,Math.round(cy)+rr,w*2+1,1);}
    g.globalAlpha=1;g.fillStyle=cols[1];for(let rr=-Math.ceil(r*.6);rr<=Math.ceil(r*.6);rr++){const w=Math.round(Math.sqrt(Math.max(0,r*.36*r-rr*rr)));g.fillRect(Math.round(cx)-w,Math.round(cy)+rr,w*2+1,1);}}}
function drawEnts2(M){const cam=M.cam,T=M.T;
  for(const e of M.ents){const x=Math.round(e.x-cam);
    if(e.type==='fireball')drawFireball(x,Math.round(e.y));
    else if(e.type==='sat')drawSat(x,52,T);
    else if(e.type==='gphrase')drawGph(e,x);}
  for(const e of M.ents)if(e.type==='shout'&&e.tgt.fx.frozen>0)drawShout(e);}
