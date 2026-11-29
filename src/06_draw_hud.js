/* ---------------- Dibuix del combat ---------------- */
function fighterPose(f){
  const T=f.T,st=f.st,I=idlePose(T);let p=I,ex='n',hop=0,face=f.face,air=false;const o={T};
  switch(st){
    case'walk':p=walkPose(T,f.blocking);if(f.guard>0){p=mix(p,PO.block,.85);ex='atk';}break;
    case'crouch':p=PO.crouch;if(f.guard>0)ex='atk';break;
    case'jump':air=true;if(f.atk&&f.at<.42){p=f.at<.05?PO[f.atk+'0']:PO[f.atk];ex='atk';}else if(Math.abs(f.vx)>1&&!f.atk){const u=clamp(f.t/.74,0,1),sg=Math.sign(f.vx)===f.face?1:-1;p=Object.assign({},u<.12||u>.88?mix(PO.jumpU,PO.jumpD,u>.88?1:0):PO.jumpU);p.rot=sg*360*(u*u*(3-2*u));if(Math.abs(p.rot)>=359.5)p.rot=0;}else p=f.vy<-90?PO.jumpU:mix(PO.jumpU,PO.jumpD,clamp((f.vy+90)/320,0,1));break;
    case'punch':ex='atk';p=keys2(f.t,[[0,I],[.05,PO.punch0],[.08,PO.punch],[.19,PO.punch],[.28,I]]);break;
    case'kick':ex='atk';p=keys2(f.t,[[0,I],[.08,PO.kick0],[.12,PO.kick],[.26,PO.kick],[.33,PO.kick0],[.4,I]]);break;
    case'slide':ex='atk';face=f.sdir;p=f.t<.4?PO.slide:mix(PO.slide,PO.crouch,.6);break;
    case'throw':{ex='atk';const k=f.t;p=keys2(k,[[0,I],[.08,PO.tGrab],[.14,PO.tGrab],[.22,PO.tLoad],[.3,PO.tLoad],[.5,PO.tBow],[.7,PO.tBow],[.9,I]]);if(k>.5)ex='shout';face=f.face;break;}
    case'thrown':{ex='hit';air=true;p=Object.assign({},f.throwR>20?PO.thrown:mix(PO.hit,PO.thrown,(f.throwR||0)/20));p.rot=f.throwR||0;break;}
    case'fall':ex='hit';air=true;p=mix(PO.koAir,PO.ko,clamp(f.t/.35,0,1));break;
    case'down':ex='hit';p=PO.ko;break;
    case'getup':p=mix(PO.ko,PO.crouch,clamp(f.t/.15,0,1));break;
    case'hit':ex='hit';air=f.y<0;p=mix(I,f.hitLow?PO.hit2:PO.hit,f.t<.04?.6:f.t<.18?1:.5);break;
    case'ko':ex='ko';air=true;p=(f.y<0||f.t<.2)?mix(PO.koAir,PO.ko,clamp(f.t/.5,0,1)):PO.ko;break;
    case'win':{ex='win';p=mix(I,PO.win,Math.min(1,f.t/.15));const b=Math.sin(q12(T)*9);p.aN1+=b*5;p.aN2+=b*4;p.v=1;hop=-Math.abs(Math.sin(q12(T)*8))*5;break;}
    case'sad':ex='blink';p=mix(I,PO.stun,Math.min(1,f.t/.3));break;
    case'cast':{const q=PO[f.castPose||'cast'];p=f.castPose==='rain'?keys2(f.t,[[0,I],[.22,PO.cast],[.46,PO.cast],[.58,PO.rainDn],[1,PO.rainDn]]):mix(I,q,Math.min(1,f.t/.1));ex=f.castPose==='blow'?'blow':f.castPose==='comb'?'win':'shout';if(f.castPose==='mega')o.mega=1;if(f.castPose==='comb'){p.aN2+=Math.sin(T*28)*12;o.comb=1;}break;}
    case'hoop':{const u=f.t%1;p=keys2(u,[[0,PO.hoopA],[.4,PO.hoopA],[.56,PO.hoopB],[.66,PO.hoopC],[.9,PO.hoopC],[1,PO.hoopA]]);if(u<.6)o.ballHand=1;ex=u>.5&&u<.8?'shout':'atk';break;}
    case'pelota':{const u=f.t%1;p=keys2(u,[[0,PO.pelA],[.55,PO.pelA],[.7,PO.pelB],[.86,PO.pelB],[1,PO.pelA]]);o.xistera=1;ex=u>.6&&u<.85?'shout':'atk';break;}
    case'prejump':p=mix(I,PO.crouch,.6);break;
    case'zen':{p=Object.assign({},PO.zen);p.head=Math.sin(T*2)*3;ex='blink';hop=-18+Math.round(Math.sin(T*3)*3);air=true;break;}
    default:if(f.fx.frozen>0){const k=f.frz||'stun';
      if(k==='kneel'){p=PO.kneel;ex='hit';}else if(k==='cheer'){p=Object.assign({},PO.cheer);if(CHEERFLAG[f.id]){o.flag=CHEERFLAG[f.id];p.aN1=-155;p.aN2=-175;}p.aN1+=Math.sin(T*10)*6;p.aF1+=Math.sin(T*10+1)*6;ex='shout';}
      else if(k==='think'){p=Object.assign({},PO.think);p.head+=Math.sin(T*2)*4;ex='n';}else if(k==='heart'){p=idlePose(T*.5);p.lean=-6+Math.sin(T*3)*4;ex='win';}
      else if(k==='hands'){p=Object.assign({},PO.cheer);ex='hit';}else if(k==='wait'){p=idlePose(T);ex='n';}else{p=mix(I,PO.stun,1);p.head+=Math.sin(q12(T)*6)*8;ex='hit';}}else if(f.guard>0){p=mix(I,PO.block,.9);ex='atk';}else if(f.land>0)p=mix(I,PO.crouch,.5);else if(f.blink<0)ex='blink';
  }
  if(f.fx.flag>0&&st!=='ko'&&st!=='hit'){p=Object.assign({},p);p.aN1=-155;p.aN2=-175+Math.sin(T*5)*5;o.flag='gal';}
  o.ex=ex;o.messy=f.messy;o.air=air;if(f.fx.gloves>0)o.gloves=1;
  return{p,o,face,hop};
}
function drawFighter(f){
  const M=GM,po=fighterPose(f),sc=scaleOf(f),sx=f.x-M.cam,sy=GY+f.y+po.hop,fx=f.fx,DD=fx.outfit>0&&f.outfitId?C[f.outfitId]:f.d;
  if(f.trail.length){const col=fx.dodge>0?packHex('#6fc3ff'):fx.dbl>0?packHex('#ff8a3a'):packHex('#ffffff');
    for(const s of f.trail){renderChar(DD,s.p,s.o);const r=finish({sil:col});ga.globalAlpha=s.t/.22*.45;putSprite(ga,r,s.x-M.cam,GY+s.y,s.face,s.sc);}ga.globalAlpha=1;}
  renderChar(DD,po.p,po.o);if(po.o.mega){const sc2=scaleOf(f);f.megaTip=[f.x+po.face*RC.tip[0]*sc2,GY+f.y+po.hop+RC.tip[1]*sc2];}

  const e={};let any=false;
  if(f.flash>0){e.flash=Math.min(.85,f.flash/.06);any=true;}
  if(fx.frozen>0&&(!f.frz||f.frz==='stun'||f.frz==='hands')){e.tint=[120,170,255,.38];any=true;}
  if(fx.zen>0){e.ring=packHex(Math.sin(f.T*6)>0?'#9fe0ff':'#ffffff');any=true;}
  if(fx.tri>0){e.ring=packHex(Math.sin(f.T*22)>0?'#ff2a6a':'#ffffff');any=true;}
  if(fx.franco>0){e.ring=packHex('#3a1a4a');any=true;}
  if(fx.dbl>0){e.ring=packHex(Math.sin(f.T*22)>0?'#ff5a1a':'#ffd21e');any=true;}
  else if(fx.immune>0){e.ring=packHex('#7dff8a');any=true;}else if(fx.resist>0){e.ring=packHex('#c8d4f0');any=true;}
  e.rim=1;const r=finish(e);
  if(fx.dodge>0)ga.globalAlpha=.6+.25*Math.sin(f.T*30);
  const ox=(M.stop>0&&f.st==='hit')?(((M.T*60)|0)%2?2:-2):0;
  let qx=1,qy=1;if(f.land>0){const k=f.land/.09;qx=1+.09*k;qy=1-.1*k;}else if(f.st==='jump'&&f.t<.12&&!f.atk){const k=1-f.t/.12;qx=1-.07*k;qy=1+.09*k;}else if(f.st==='prejump'){qx=1.06;qy=.93;}else if((f.st==='hit'||f.st==='fall')&&f.t<.07){qx=.93;qy=1.05;}
  putSprite(ga,r,sx+ox,sy,po.face,sc,qx,qy);ga.globalAlpha=1;
  if(f.st==='cast'&&f.castPose==='mega'){const mx2=Math.round(sx+po.face*22),my2=Math.round(sy-96*sc);ga.fillStyle='#1a1622';for(let i=0;i<10;i++)ga.fillRect(mx2+po.face*i-(po.face<0?1:0),my2-1-Math.floor(i/2),1,3+Math.floor(i/2)*2);ga.fillStyle='#e8e8ee';for(let i=1;i<9;i++)ga.fillRect(mx2+po.face*i-(po.face<0?1:0),my2-Math.floor(i/2),1,1+Math.floor(i/2)*2);}
  if(fx.frozen>0){const hx=Math.round(sx),hy=Math.round(sy-112);for(let i=0;i<3;i++){const a=f.T*5+i*2.1,x=hx+Math.round(Math.cos(a)*14),y=hy+Math.round(Math.sin(a)*4);ga.fillStyle='#ffe24a';ga.fillRect(x-1,y,3,1);ga.fillRect(x,y-1,1,3);}}
}
/* braç de la bandera aixecat per darrere del cap, perquè no tapi la cara */
const WAVEP=T=>{const p=Object.assign({},PO.wave);p.aN1=-155;p.aN2=-175+Math.sin(T*5)*5;return p;};
function drawComp(f){
  const c=f.comp;if(!c)return;const M=GM,T=M.T,x=c.x-M.cam;
  switch(c.kind){
    case'ayuso':{const p=c.fly?PO.koAir:c.bark>0?PO.bark:idlePose(T+1);renderChar(C.ayuso,p,{ex:c.fly?'hit':c.bark>0?'shout':'n',air:!!c.fly});putSprite(ga,finish(),x,GY+c.y,c.face);break;}
    case'puigdemont':{renderChar(C.puigdemont,c.age>.8?mix(idlePose(T),PO.cast,.75):idlePose(T),{ex:'win'});putSprite(ga,finish(),x,GY,c.face);
      if(c.age<.85){const k=clamp((c.age-.4)/.4,0,1),top=Math.round(GY-116+116*k*k),e=FXS.est;for(let r=0;r<GY-top;r++){const ox=Math.round(Math.sin(T*9+r*.16)*1.6*(r/116));ga.drawImage(e,0,r,34,1,Math.round(x)-17+ox,top+r,34,1);}}break;}
    case'tv':{const t=FXS.tv,bx=Math.round(x),by=GY-Math.round(Math.abs(Math.sin(T*3))*1.5),k=Math.min(1,c.age/.2);ga.drawImage(t,bx+t.dx,by+t.dy-Math.round((1-k)*60));
      if(k>=1){const hc=headCan(C.iglesias,Math.sin(T*16)>0?'shout':'n');ga.fillStyle=c.age<.5?'#cfe0ff':'#3a5f9a';ga.fillRect(bx-19,by-66,30,34);
        if(c.age>=.5){ga.drawImage(hc,HX-4,HY-5,30,34,bx-19,by-66,30,34);}else{for(let i=0;i<70;i++){ga.fillStyle=i%2?'#ffffff':'#20202a';ga.fillRect(bx-19+((hash(i+((T*30)|0))*30)|0),by-66+((hash(i*3+((T*30)|0))*34)|0),2,1);}}
        ga.fillStyle='rgba(255,255,255,.14)';for(let j=0;j<34;j+=3)ga.fillRect(bx-19,by-66+((j+((T*24)|0))%34),30,1);ga.fillStyle='rgba(255,255,255,.35)';ga.fillRect(bx-17,by-64,5,1);ga.fillRect(bx-17,by-63,2,1);}
      break;}
    case'otegi':renderChar(C.otegi,WAVEP(T),{flag:'ikur',T,ex:'win'});putSprite(ga,finish(),x,GY,c.face);break;
    case'abflag':renderChar(C.abascal,WAVEP(T),{flag:'fra',T,ex:'atk'});putSprite(ga,finish(),x,GY,c.face);break;
    case'super':renderChar(C.sanchez,PO.fly,{cape:1,T,ex:'win',air:1});putSprite(ga,finish(),x,GY-92+Math.round(Math.sin(T*4)*4),c.face);break;
    case'drago':{const d=FXS.drago,k=Math.min(1,c.age/.35);ga.save();ga.translate(Math.round(x),GY+1);if(c.fall)ga.rotate(c.fall*Math.min(1,c.ft/.55)*PI/2*.96);ga.scale(1,k);ga.drawImage(d,d.dx,d.dy);ga.restore();break;}
  }
}
function drawHouse(f,front){
  const h=f.fx.house,M=GM,x=Math.round(f.x-M.cam),wood=h.type==='wood',img=wood?(front?FXS.woodF:FXS.woodB):(front?FXS.concF:FXS.concB),w=img.width,ht=img.height;
  const k=Math.min(1,h.age/.2),vis=Math.max(1,Math.round(ht*k)),top=GY+2-vis;
  ga.drawImage(img,0,0,w,vis,x-(w>>1),top,w,vis);
  if(!wood&&!front&&k>=1){drawFlag(ga,'ikur',M.T,28,18,null,0,x-60+102,top+7);}
}
function shadow(x,w,a){x=Math.round(x);w=Math.round(w);const w2=(w*.62)|0;g.fillStyle='rgba(8,6,30,'+(a||.34)+')';g.fillRect(x-w2,GY-1,w2*2,1);g.fillRect(x-w,GY,w*2,2);g.fillRect(x-w2,GY+2,w2*2,1);}
function drawFx(e,M){
  const x=Math.round(e.x-M.cam),y=Math.round(e.y);
  if(e.k==='lines'){const p=e.t/.3;g.globalAlpha=Math.max(0,1-p);g.fillStyle='#ffffff';for(let a=0;a<14;a++){const an=a*PI/7+.2,r0=12+p*26,r1=r0+8+(a%2)*9;for(let s2=r0;s2<r1;s2++)g.fillRect(Math.round(x+Math.cos(an)*s2),Math.round(y+Math.sin(an)*s2*.75),1,1);}g.globalAlpha=1;return;}
  if(e.k==='ring'){const p=e.t/.45,r=12+p*70;g.fillStyle=p<.5?'#ffffff':'#ffe9a0';g.globalAlpha=1-p;for(let a=0;a<64;a++){const an=a*PI/32;g.fillRect(Math.round(x+Math.cos(an)*r),Math.round(y+Math.sin(an)*r*.55),2,2);}g.globalAlpha=1;return;}
  let fr,c;
  if(e.k==='hit'){fr=FXS.hit;c=fr[Math.min(fr.length-1,(e.t/.3*fr.length)|0)];}
  else if(e.k==='blk'){fr=FXS.blk;c=fr[Math.min(fr.length-1,(e.t/.25*fr.length)|0)];}
  else if(e.k==='dust'){fr=FXS.dust;c=fr[Math.min(fr.length-1,(e.t/.36*fr.length)|0)];}
  else if(e.k==='gust'){c=FXS.gust[e.fr|0];g.globalAlpha=1-e.t/.5;}
  if(!c)return;
  if(e.dir<0){g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(c,c.dx,c.dy);g.restore();}else g.drawImage(c,x+c.dx,y+c.dy);
  g.globalAlpha=1;
}
const TOD_TINT={day:null,sunset:'rgba(255,140,70,.13)',night:'rgba(22,30,96,.34)'};
function drawFight(M){
  const fs=M.f,cam=M.cam,t=M.night>0?'night':M.tod,T=M.T;RIMC=packHex(t==='night'?'#a8c0ff':t==='sunset'?'#ffb868':'#fff2d0');
  drawStageBack(g,cam,t,T,M.excite);
  if(M.cut){g.fillStyle='rgba(6,4,26,.66)';g.fillRect(0,0,VW,VH);}
  /* ombres */
  for(const f of fs){const sc=scaleOf(f);if(f.fx.house)shadow(f.x-cam,f.fx.house.type==='wood'?46:54,.4);else shadow(f.x-cam-((f.st==='ko'||f.st==='down')&&f.y>=0?f.face*34:0),(f.st==='ko'||f.st==='down'?40:16)*sc*(1-Math.min(.5,-f.y/200)));
    if(f.comp&&!f.comp.fly&&f.comp.kind!=='super')shadow(f.comp.x-cam,f.comp.kind==='drago'?12:f.comp.kind==='tv'?13:15);}
  /* actors */
  ga.clearRect(0,0,VW,VH);
  for(const f of fs)if(f.fx.house)drawHouse(f,false);
  for(const f of fs)drawComp(f);
  drawEntsActors(M);
  const ord=(fs[0].st==='ko'||fs[0].st==='hit'||fs[1].atk||['punch','kick','slide','win','cast'].includes(fs[1].st))?[fs[0],fs[1]]:[fs[1],fs[0]];
  for(const f of ord)drawFighter(f);
  for(const f of fs)if(f.fx.house)drawHouse(f,true);
  const tint=TOD_TINT[t];if(tint){ga.globalCompositeOperation='source-atop';ga.fillStyle=tint;ga.fillRect(0,0,VW,VH);ga.globalCompositeOperation='source-over';}
  /* reflex al terra */
  g.save();g.globalAlpha=t==='night'?.2:.13;g.translate(0,2*GY+4);g.scale(1,-1);g.drawImage(act,0,0);g.restore();
  g.drawImage(act,0,0);
  /* esteles dels cops */
  for(const f of fs){const sc=scaleOf(f),x=f.x-cam,y=GY+f.y;
    if(f.st==='punch'&&f.t>.05&&f.t<.14){const c=FXS.smP;g.save();g.translate(Math.round(x+f.face*8*sc),Math.round(y-69*sc));g.scale(f.face*sc,sc);g.globalAlpha=1-(f.t-.05)/.09;g.drawImage(c,c.dx,c.dy);g.restore();}
    if(f.st==='kick'&&f.t>.09&&f.t<.2){const c=FXS.smK;g.save();g.translate(Math.round(x+f.face*28*sc),Math.round(y-50*sc));g.scale(f.face*sc,sc);g.globalAlpha=1-(f.t-.09)/.11;g.drawImage(c,c.dx,c.dy);g.restore();}}
  g.globalAlpha=1;
  /* projectils */
  for(const p of M.proj){const x=Math.round(p.x-cam),y=Math.round(p.y),d=p.vx>0?1:-1;
    if(p.kind==='bird'){const c=FXS.bird[[0,1,2,1][((p.t*14)|0)%4]];g.save();g.translate(x,y+Math.round(Math.sin(p.t*18)*2));g.scale(d,1);g.drawImage(c,c.dx,c.dy);g.restore();
      if(rnd()<.3)M.parts.push({x:p.x-d*8,y:p.y+(rnd()-.5)*6,vx:-d*20,vy:10,t:.3,c:'#8fd6ff',w:2,h:1});}
    else if(p.kind==='bark'){for(let i=0;i<3;i++){const r=9+i*7,cx=x-d*i*9;for(let a=-10;a<=10;a++){const an=a*.085,px=cx+d*Math.round(Math.cos(an)*r),py=y+Math.round(Math.sin(an)*r*1.5);g.fillStyle='#20304a';g.fillRect(px-1,py-1,4,4);}
        for(let a=-10;a<=10;a++){const an=a*.085,px=cx+d*Math.round(Math.cos(an)*r),py=y+Math.round(Math.sin(an)*r*1.5);g.fillStyle=i?'#cfe8ff':'#ffffff';g.fillRect(px,py,2,2);}}}}
  /* llibres */
  for(const b of M.books){if(b.rock){const x=Math.round(b.x-cam),y=Math.round(b.y);g.globalAlpha=.4;g.fillStyle='#ff7a1a';g.fillRect(x-8,y-7,17,15);g.globalAlpha=1;g.fillStyle='#2a1a14';g.fillRect(x-6,y-5,13,11);g.fillStyle='#6a4a3a';g.fillRect(x-5,y-4,11,9);g.fillStyle='#ff7a1a';g.fillRect(x-2,y-2,4,4);g.fillStyle='#ffe24a';g.fillRect(x-1,y-1,2,2);continue;}const fr=FXS.books[b.c][b.land?0:((((b.r%(2*PI))+2*PI)%(2*PI))/(2*PI)*8|0)%8];if(b.land)g.globalAlpha=Math.min(1,b.land/.25);g.drawImage(fr,Math.round(b.x-cam)+fr.dx,Math.round(b.y)+fr.dy);g.globalAlpha=1;}
  /* efectes i partícules */
  drawEnts(M);drawEnts2(M);
  for(const e of M.fx)drawFx(e,M);
  for(const p of M.parts){const x=Math.round(p.x-cam),y=Math.round(p.y);g.fillStyle=p.c;
    if(p.heart){heartPx(g,x,y,1,'#ff2a4a','#ffb0c0');}else if(p.qm){txt(g,'?',x,y,TS.y,.5);}else if(p.lotus){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,1);}else if(p.star){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3);}else if(p.conf){const fl=Math.sin(T*12+p.ph)>0;g.fillRect(x,y,fl?p.w:1,fl?p.h:p.h+1);}else g.fillRect(x,y,p.w||2,p.h||2);}
  drawStageFront(g,cam,t,T,M.excite);
  limOverlay(M);
  if(M.bw>0)bwFilter();
  if(M.wflash>0){g.fillStyle='rgba(255,255,255,'+clamp(M.wflash/.3,0,1).toFixed(2)+')';g.fillRect(0,0,VW,VH);}
}

/* ---------------- Marcador ---------------- */
const TS={
 s:{s:1,c:'#ffffff',o:'#0c0a1c'},yn:{s:1,c:'#ffe24a',o:'#0c0a1c'},dim2:{s:1,c:'#b4bcde',o:'#0c0a1c'},sb:{s:1,c:'#ffffff',o:'#0c0a1c',b:1},y:{s:1,c:'#ffe24a',o:'#0c0a1c',b:1},dim:{s:1,c:'#8f96b8',o:'#0c0a1c'},dk:{s:1,c:'#16142a'},wh:{s:1,c:'#ffffff'},
 tm:{s:2,c:['#fffbe0','#ffe24a','#ffb81e'],o:'#0c0a1c',b:1},tmr:{s:2,c:['#ffe0d0','#ff7a4a','#e2201a'],o:'#0c0a1c',b:1},
 mid:{s:2,c:['#ffffff','#fff0b0','#ffc84a'],o:'#1c0c30',b:1,i:1,sh:'#000000'},midw:{s:2,c:'#ffffff',o:'#0c0a1c',b:1},midp:{s:2,c:['#ffffff','#ffc0e0','#ff5aa8'],o:'#1c0c30',b:1,i:1,sh:'#000000'},
 big:{s:4,c:['#fffbd0','#ffe24a','#ffb01e','#f0601a'],o:'#1c0c30',ow:2,b:1,i:1,sh:'#000000'},
 big3:{s:3,c:['#fffbd0','#ffe24a','#ffb01e','#f0601a'],o:'#1c0c30',ow:2,b:1,i:1,sh:'#000000'},
 huge:{s:6,c:['#ffffff','#fff0a0','#ffb02a','#e23a1a'],o:'#1c0c30',ow:2,b:1,i:1,sh:'#000000'},
 limit:{s:9,c:['#ffffff','#ffe0f4','#ff8ad0','#ff2a8a','#b0106a'],o:'#1c0420',ow:3,b:1,i:1,sh:'#000000'},
 perf:{s:7,c:['#ffffff','#ffe0f0','#ff8ac8','#e0207a'],o:'#1c0c30',ow:3,b:1,i:1,sh:'#000000'},
 ko:{s:8,c:['#ffffff','#ffe9a0','#ff8a2a','#d81a1a'],o:'#1c0c30',ow:3,b:1,i:1,sh:'#000000'}
};
const FST={};function fst(col,s,b){const k=col+s+(b?1:0);return FST[k]||(FST[k]={s:s||1,c:col,o:'#0c0a1c',b:b?1:0});}
function luma(hex){const c=hex2rgb(hex);return c[0]*.3+c[1]*.59+c[2]*.11;}
function chip(ctx,str,x,y,col,al){const w=String(str).length*6+5;x=Math.round(x-(al||0)*w);ctx.fillStyle='#0c0a1c';ctx.fillRect(x-1,y,w+2,9);ctx.fillRect(x,y-1,w,11);ctx.fillStyle=col;ctx.fillRect(x,y,w,9);
  ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(x,y,w,1);ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(x,y+8,w,1);txt(ctx,str,x+3,y+1,luma(col)>165?TS.dk:TS.wh,0);return w+2;}
function gem(ctx,x,y,on,pf){const rows=[1,3,5,7,5,3,1];for(let r=0;r<7;r++){const w=rows[r];ctx.fillStyle='#0c0a1c';ctx.fillRect(x-(w>>1)-1,y+r,w+2,1);}ctx.fillRect(x,y-1,1,1);ctx.fillRect(x,y+7,1,1);
  for(let r=0;r<7;r++){const w=rows[r];ctx.fillStyle=on?(pf?(r<3?'#ffe0f0':r<5?'#ff6ab0':'#c0186a'):(r<3?'#fff3a0':r<5?'#ffd21e':'#d89000')):(r<3?'#4a5078':'#30345a');ctx.fillRect(x-(w>>1),y+r,w,1);}if(on){ctx.fillStyle='#ffffff';ctx.fillRect(x-1,y+2,1,1);}}
function hudSide(f,L,M){
  const d=f.d,px=L?5:VW-37,bw=176,bx0=L?41:VW-41-bw;
  /* retrat */
  gh.fillStyle='#0c0a1c';gh.fillRect(px-1,4,34,34);gh.fillStyle=d.col;gh.fillRect(px,5,32,32);gh.fillStyle='rgba(255,255,255,.45)';gh.fillRect(px,5,32,1);gh.fillRect(px,5,1,32);gh.fillStyle='rgba(0,0,0,.35)';gh.fillRect(px,36,32,1);gh.fillRect(px+31,5,1,32);
  gh.fillStyle='#1a1c3c';gh.fillRect(px+2,7,28,28);gh.fillStyle='#262a56';gh.fillRect(px+2,7,28,10);
  const bc=bustCan(d,f.st==='ko'?'ko':f.st==='win'?'win':f.hp<30||f.st==='hit'?'hit':'n');
  gh.save();if(L)gh.drawImage(bc,13,7,28,28,px+2,7,28,28);else{gh.translate(px+30,7);gh.scale(-1,1);gh.drawImage(bc,13,7,28,28,0,0,28,28);}gh.restore();
  if(f.flash>0){gh.fillStyle='rgba(255,255,255,.6)';gh.fillRect(px+2,7,28,28);}
  txt(gh,f.tag,px+16,41,f.tag==='CPU'?TS.dim:TS.y,.5);
  /* vida */
  gh.fillStyle='#0c0a1c';gh.fillRect(bx0-2,7,bw+4,14);gh.fillStyle='#eef0ff';gh.fillRect(bx0-1,8,bw+2,12);gh.fillStyle='#7a80a8';gh.fillRect(bx0-1,19,bw+2,1);gh.fillRect(L?bx0-1:bx0+bw,8,1,12);gh.fillStyle='#2a0a16';gh.fillRect(bx0,9,bw,10);
  const w1=Math.round(bw*clamp(f.dhp,0,100)/100),w2=Math.round(bw*clamp(f.hp,0,100)/100),ax=w=>L?bx0+bw-w:bx0;
  gh.fillStyle='#ff4a2a';gh.fillRect(ax(w1),9,w1,10);gh.fillStyle='#ffd0c0';gh.fillRect(ax(w1),9,w1,2);
  const low=f.hp<=30,cols=low?(Math.sin(M.T*14)>0?['#fff0e0','#ffc0a0','#ff8a5a','#ff6a3a','#f04a20','#e03a18','#c82a10','#a82008','#8a1806','#8a1806']:['#ffe0d0','#ffa080','#ff7040','#f05028','#e04018','#c83010','#b0280c','#901c08','#781404','#781404'])
    :['#fffde0','#fff6a0','#ffee6a','#ffe24a','#ffd21e','#ffc41a','#ffb414','#f0a008','#d88a00','#c07400'];
  for(let r=0;r<10;r++){gh.fillStyle=cols[r];gh.fillRect(ax(w2),9+r,w2,1);}
  gh.fillStyle='rgba(12,10,28,.3)';for(let k=1;k<4;k++)gh.fillRect(bx0+Math.round(bw*k/4),9,1,10);
  /* nom i partit */
  const nw=txt(gh,d.name,L?42:VW-42,24,TS.sb,L?0:1);chip(gh,d.party,L?42+nw+4:VW-42-nw-4,23,d.col,L?0:1);
  /* rondes guanyades */
  for(let i=0;i<2;i++)gem(gh,L?212-i*10:VW-212+i*10,24,i<f.wins,f.perfW[i]);
  /* energia */
  const ew=84,ex0=L?41:VW-41-ew;gh.fillStyle='#0c0a1c';gh.fillRect(ex0-1,35,ew+2,7);gh.fillStyle='#161a3a';gh.fillRect(ex0,36,ew,5);
  const e2=Math.round(ew*f.en/100),rdy=f.en>=d.cost,ec=rdy?['#e0f8ff','#6adcff','#2aa8f0','#1a78d0','#165cb0']:['#8a98b8','#6a789c','#56648a','#445078','#384468'];
  for(let r=0;r<5;r++){gh.fillStyle=ec[r];gh.fillRect(L?ex0:ex0+ew-e2,36+r,e2,1);}
  gh.fillStyle='rgba(12,10,28,.45)';for(let k=1;k<4;k++)gh.fillRect(ex0+k*21,36,1,5);
  const ready=f.cd<=0&&rdy,fz=f.fx.frozen>0,lim=limitReady(f);
  if(rdy){gh.globalAlpha=.5+.5*Math.sin(M.T*12);gh.fillStyle=lim?'#ff4ab0':'#bff4ff';gh.fillRect(ex0-2,34,ew+4,1);gh.fillRect(ex0-2,42,ew+4,1);gh.globalAlpha=1;}
  txt(gh,fz?'IMMÒBIL '+Math.ceil(f.fx.frozen):f.cd>0?Math.ceil(f.cd)+'S':lim?'LÍMIT!':rdy?'PODER!':'ENERGIA',L?ex0+ew+4:ex0-4,35,fz?fst('#ff8a8a',1):ready?(Math.sin(M.T*10)>0?TS.y:TS.s):TS.dim,L?0:1);
  txt(gh,lim?'* LÍMIT: '+limName(f.id,f.o.id):'* '+d.pw,L?41:VW-41,45,lim?(Math.sin(M.T*10)>0?fst('#ff6ab0',1,1):TS.y):ready&&!fz?(Math.sin(M.T*10)>0?TS.y:TS.s):TS.dim2,L?0:1);
  /* estats */
  const st=[];const fx=f.fx;if(fx.dbl>0)st.push(['X2 MAL '+Math.ceil(fx.dbl),'#e2401a']);if(fx.immune>0)st.push(['IMMUNE '+Math.ceil(fx.immune),'#1f9a48']);if(fx.dodge>0)st.push(['ESQUIVA '+Math.ceil(fx.dodge),'#2a7fd0']);if(fx.resist>0)st.push(['ESCUT '+Math.ceil(fx.resist),'#6a7090']);if(fx.house)st.push(['CASA '+Math.ceil(fx.house.t),'#8a6238']);
  let cx=L?41:VW-41;for(const s of st){const w=chip(gh,s[0],cx,56,s[1],L?0:1);cx+=L?w+2:-w-2;}
}
function ease(t){t=clamp(t,0,1);return 1-(1-t)*(1-t)*(1-t);}
function txtS(ctx,str,x,y,st,sc,al){const c=textCan(str,st),w=c.width*sc,h=c.height*sc;ctx.drawImage(c,Math.round(x-w*(al===undefined?.5:al)),Math.round(y-h/2),Math.round(w),Math.round(h));}
function drawLimitSplash(c){const t=c.t,P=c.pre,f=c.f,d=f.d,cx=240,cy=112;
  const al=t<.06?t/.06:t>P-.12?Math.max(0,(P-t)/.12):1;
  gh.globalAlpha=.78*al;gh.fillStyle='#14041c';gh.fillRect(0,0,VW,VH);gh.globalAlpha=1;
  /* raigs radials que giren */
  gh.save();gh.globalAlpha=.55*al;for(let i=0;i<24;i++){const a=i*PI/12+t*1.6,a2=a+.07;gh.fillStyle=i%2?'#ff2a8a':'#ffd21e';gh.beginPath();gh.moveTo(cx,cy);gh.lineTo(cx+Math.cos(a)*520,cy+Math.sin(a)*520);gh.lineTo(cx+Math.cos(a2)*520,cy+Math.sin(a2)*520);gh.fill();}gh.restore();
  /* línies de velocitat cap al centre */
  gh.fillStyle='#ffffff';for(let i=0;i<46;i++){const a=hash(i)*PI*2,r0=60+((hash(i+3)*300+t*900)%300),r1=r0+14+hash(i+7)*26;gh.globalAlpha=.7*al;for(let s=r0;s<r1;s+=2)gh.fillRect(Math.round(cx+Math.cos(a)*s),Math.round(cy+Math.sin(a)*s*.6),2,1);}gh.globalAlpha=1;
  /* anell expansiu */
  if(t<.5){const r=20+t*560;gh.globalAlpha=(1-t/.5)*al;gh.fillStyle='#ffffff';for(let a=0;a<96;a++){const an=a*PI/48;gh.fillRect(Math.round(cx+Math.cos(an)*r),Math.round(cy+Math.sin(an)*r*.55),3,3);}gh.globalAlpha=1;}
  /* LÍMIT gegant */
  const k=ease(t/.16),sc=t<.16?4-3*k:1+.04*Math.sin(t*30),sx=t<.45?Math.round((rnd()-.5)*6):0,sy=t<.45?Math.round((rnd()-.5)*4):0;
  gh.globalAlpha=al;txtS(gh,'LÍMIT!',cx+sx,cy+sy,TS.limit,sc);
  if(t>.22){const q=ease((t-.22)/.18);fitTxt(gh,d.name+' · '+limName(d.id,f.o.id),cx,cy+44+Math.round((1-q)*20),450,[TS.midw,TS.sb],.5);}
  gh.globalAlpha=1;
  if(t<.07){gh.fillStyle='rgba(255,255,255,'+(1-t/.07).toFixed(2)+')';gh.fillRect(0,0,VW,VH);}}
function drawCut(M){
  const c0=M.cut;if(c0.limit&&c0.t<c0.pre){drawLimitSplash(c0);return;}
  const c=c0.limit?{f:c0.f,t:c0.t-c0.pre,dur:c0.dur-c0.pre,limit:1}:c0;
  const f=c.f,d=f.d,L=f.side===0,k=ease(c.t/.14),out=c.t>c.dur-.12?(c.t-(c.dur-.12))/.12:0,cy=118,bh=Math.round(62*k*(1-out));if(bh<2)return;
  gh.fillStyle='#0c0a1c';gh.fillRect(0,cy-(bh>>1)-3,VW,bh+6);gh.fillStyle='#ffffff';gh.fillRect(0,cy-(bh>>1)-2,VW,1);gh.fillRect(0,cy+(bh>>1)+1,VW,1);
  gh.fillStyle=d.col;gh.fillRect(0,cy-(bh>>1),VW,bh);gh.fillStyle='rgba(0,0,0,.28)';gh.fillRect(0,cy,VW,(bh>>1));
  gh.save();gh.beginPath();gh.rect(0,cy-(bh>>1),VW,bh);gh.clip();
  for(let i=0;i<22;i++){const yy=cy-(bh>>1)+hash(i)*bh,ww=40+hash(i+4)*140,sp=(900+hash(i+2)*900)*(L?1:-1),xx=(((hash(i+9)*VW+c.t*sp)%(VW+240))+VW+240)%(VW+240)-120;gh.fillStyle=i%3?'rgba(255,255,255,.32)':'rgba(0,0,0,.25)';gh.fillRect(xx,yy,ww,1+(i%2));}
  const hc=headCan(d,d.id==='sanchez'?'win':'atk'),hx=L?Math.round(lerp(-140,14,k)):Math.round(lerp(VW+140,VW-14,k));
  gh.save();gh.translate(hx,cy-76);if(!L)gh.scale(-1,1);gh.drawImage(hc,0,0,HDW,HDH,0,0,HDW*2.4,HDH*2.4);gh.restore();
  const tx=L?Math.round(lerp(VW+200,150,k)):Math.round(lerp(-200,VW-150,k));
  const ttl=c.limit?'LÍMIT: '+limName(d.id,f.o.id):d.pw;fitTxt(gh,ttl,tx,cy-16,310,[TS.big3,TS.mid,TS.sb],L?0:1);fitTxt(gh,d.name+' · '+d.party,tx,cy+12,310,[TS.midw,TS.sb],L?0:1);
  gh.restore();
}
function drawHud(M){
  const [a,b]=M.f,cam=M.cam;
  if(!M.demo&&!M.preview){
    hudSide(a,true,M);hudSide(b,false,M);
    /* temps */
    gh.fillStyle='#0c0a1c';gh.fillRect(221,2,38,26);gh.fillStyle='#ffd21e';gh.fillRect(222,3,36,24);gh.fillStyle='#fff3a0';gh.fillRect(222,3,36,1);gh.fillRect(222,3,1,24);gh.fillStyle='#a06c00';gh.fillRect(222,26,36,1);gh.fillRect(257,3,1,24);
    gh.fillStyle='#16142e';gh.fillRect(224,5,32,20);gh.fillStyle='#22204a';gh.fillRect(224,5,32,7);
    txt(gh,String(Math.ceil(M.time)).padStart(2,'0'),240.5,8,M.time<10?TS.tmr:TS.tm,.5);
    if(M.cfg.label)txt(gh,M.cfg.label,240,31,TS.dim,.5);
  }
  if(M.demo)return;
  /* textos flotants */
  for(const p of M.floats){const life=p.life||(p.big===1||p.bub?1.7:.8),al=clamp((life-p.t)/.25,0,1),x=clamp(p.x-cam,p.big===1?110:20,p.big===1?VW-110:VW-20),y=GY+p.y-ease(p.t/.5)*14;gh.globalAlpha=al;
    if(p.bub){const w=p.txt.length*6+8,bx=Math.round(x-w/2),by=Math.round(y);gh.fillStyle='#0c0a1c';gh.fillRect(bx-1,by-1,w+2,15);gh.fillRect(bx,by-2,w,17);gh.fillStyle='#ffffff';gh.fillRect(bx,by-1,w,15);gh.fillStyle='#0c0a1c';gh.fillRect(bx+8,by+14,5,3);gh.fillStyle='#ffffff';gh.fillRect(bx+9,by+13,3,3);txt(gh,p.txt,bx+4,by+3,fst(p.col,1,0).o?{s:1,c:p.col}:TS.dk,0);}
    else if(p.big===2)txt(gh,p.txt,x,y,fst(p.col,2,1),.5);else txt(gh,p.txt,x,y,fst(p.col,1,1),.5);}
  gh.globalAlpha=1;
  for(const p of M.proj)if(p.kind==='word')txt(gh,p.txt,p.x-cam,p.y-4,fst('#9fe0ff',1,1),.5);
  if(M.banner&&!M.cut){const bn=M.banner,al=Math.min(1,bn.t*3),w=bn.txt.length*7+26;gh.globalAlpha=al;gh.fillStyle='#0c0a1c';gh.fillRect(240-(w>>1)-1,63,w+2,15);gh.fillStyle=bn.col;gh.fillRect(240-(w>>1),64,w,13);gh.fillStyle='rgba(0,0,0,.3)';gh.fillRect(240-(w>>1),71,w,6);txt(gh,'* '+bn.txt+' *',240,67,TS.sb,.5);gh.globalAlpha=1;}
  if(M.cut)drawCut(M);
  /* anunciador */
  const pt=M.pt;
  if(M.phase==='intro'){
    for(const f of M.f){const x=f.x-cam;if(pt<1.15){txt(gh,f.tag,x,GY-132+Math.round(Math.sin(M.T*8)*2),f.tag==='CPU'?TS.s:TS.y,.5);txt(gh,'_',x,GY-122+Math.round(Math.sin(M.T*8)*2),f.tag==='CPU'?TS.s:TS.y,.5);}}
    if(pt<1.2){const xin=ease(pt/.22),xo=pt>.98?ease((pt-.98)/.2):0,x=240-(1-xin)*320+xo*360;if(M.round===1&&M.cfg.label&&0)txt(gh,M.cfg.label,x,92,TS.mid,.5);txt(gh,'RONDA '+M.round,x,62,TS.big,.5);
      gh.fillStyle='#0c0a1c';gh.fillRect(Math.round(x-100),96,200,3);gh.fillStyle='#ffd21e';gh.fillRect(Math.round(x-99),97,Math.round(198*Math.min(1,pt/.5)),1);}
    else{const q=pt-1.2,sc=1+(1-ease(q/.14))*1.4;gh.globalAlpha=clamp((.7-q)/.15,0,1);txtS(gh,'LLUITA!',240,104,TS.huge,sc);gh.globalAlpha=1;if(q<.08){gh.fillStyle='rgba(255,255,255,.5)';gh.fillRect(0,0,VW,VH);}}
  }
  if(M.phase==='ko'){const w=M.winner;
    const pS=M.perfect&&w?1.1:0;
    if(pS&&pt>=1.1&&pt<2.3){const q=pt-1.1,sc=1+(1-ease(q/.14))*2.2,sx=q<.3?Math.round((rnd()-.5)*4):0;txtS(gh,'PERFECTE!',240+sx,100,TS.perf,sc);
      if(q<.5){gh.globalAlpha=.6*(1-q/.5);for(let k=0;k<16;k++){const an=k*PI/8+q*2,r=40+q*260;gh.fillStyle=k%2?'#ffe24a':'#ff6ab0';gh.fillRect(Math.round(240+Math.cos(an)*r*1.6),Math.round(104+Math.sin(an)*r*.7),4,4);}gh.globalAlpha=1;}}
    else if(pt<1.25||!w){const sc=1+(1-ease(pt/.16))*2,sx=pt<.5?Math.round((rnd()-.5)*4):0;const s=M.msg==='ko'?'K.O.':M.msg==='time'?'TEMPS!':'EMPAT!';txtS(gh,s,240+sx,100,M.msg==='ko'?TS.ko:TS.huge,sc);}
    else if(pt>=1.25+pS){const q=pt-1.25-pS,sc=1+(1-ease(q/.16))*1.2,nm=w.d.name+' GUANYA!';txtS(gh,nm,240,96,nm.length>15?TS.big3:TS.big,sc);
      if(M.perfect&&q>.3)txt(gh,'* PERFECTE *',240,124,TS.midp,.5);
      else if(M.final&&q>.4)txt(gh,w.d.party,240,122,fst(litHex(w.d.col,1.2),2,1),.5);}
  }
  if(M.paused){gh.fillStyle='rgba(6,4,26,.7)';gh.fillRect(0,0,VW,VH);}
}
