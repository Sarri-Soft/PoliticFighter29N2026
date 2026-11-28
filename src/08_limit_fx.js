/* ---------------- Espectacle dels LÍMITS ---------------- */
function burst(x,y,cols,n,sp,o){const M=GM;for(let i=0;i<n;i++){const a=rnd()*PI*2,v=sp*(.4+rnd()*.6);M.parts.push(Object.assign({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sp*.2,t:.4+rnd()*.5,c:cols[(rnd()*cols.length)|0],w:2,h:2,gr:220},o||{}));}}
function shock(x,y,big){addFx('ring',x,y,1);if(big){addFx('ring',x,y,1,{t:-.08});addFx('lines',x,y-10,1);}}
/* efectes continus mentre dura un LÍMIT */
function limFx(dt){const M=GM,T=M.T;
  for(const f of M.f){const fx=f.fx;
    if(fx.limAura>0){const c=f.d.col;if(rnd()<dt*40)M.parts.push({x:f.x+(rnd()-.5)*30,y:GY+f.y-rnd()*90,vx:(rnd()-.5)*12,vy:-50-rnd()*60,t:.6,c:rnd()<.5?c:'#ffffff',w:2,h:2});
      if(rnd()<dt*14)M.parts.push({x:f.x+(rnd()-.5)*40,y:GY-2,vx:(rnd()-.5)*30,vy:-10,t:.5,c:litHex(c,1.4),w:3,h:1});}
    if(fx.gloves>0){const pn=(f.st==='punch'&&f.t<.1)||(f.st==='jump'&&f.atk==='ap'&&f.at<.1);if(pn&&!f.estDone){f.estDone=1;const sc=scaleOf(f);ent({type:'estflag',x:f.x+f.face*(f.st==='punch'?40:30)*sc,y:GY+f.y-(f.st==='punch'?96:80)*sc,dir:f.face,t:1.4,ph:rnd()*3});burst(f.x+f.face*40,GY+f.y-70,['#ffd21e','#c60b1e','#1e4fc4','#ffffff'],10,160);}if(!pn)f.estDone=0;}
    if(fx.tri>0&&rnd()<dt*36){M.parts.push({x:f.x+(rnd()-.5)*26,y:GY+f.y-30-rnd()*60,vx:(rnd()-.5)*20,vy:-70-rnd()*60,t:.45,c:['#ff2a2a','#ff8a1e','#ffe24a'][(rnd()*3)|0],w:2,h:3});}
    if(fx.zen>0){if(rnd()<dt*10)M.parts.push({x:f.x+(rnd()-.5)*60,y:GY-rnd()*20,vx:(rnd()-.5)*8,vy:-25-rnd()*20,t:1.6,c:rnd()<.5?'#ffb8d8':'#ffffff',w:3,h:2,lotus:1});
      f.zr=(f.zr||0)-dt;if(f.zr<=0){f.zr=.7;addFx('ring',f.x,GY+f.y-30,1);}}
    if(fx.franco>0&&rnd()<dt*30)M.parts.push({x:f.x+(rnd()-.5)*34,y:GY+f.y-rnd()*100,vx:(rnd()-.5)*16,vy:-15-rnd()*25,t:1,c:rnd()<.5?'#1a0a24':'#4a1a5a',w:3,h:3});
    if(f.fx.frozen>0&&f.frz==='heart'&&rnd()<dt*6)M.parts.push({x:f.x+(rnd()-.5)*30,y:GY+f.y-100,vx:(rnd()-.5)*20,vy:-25,t:1.2,c:'#ff4a6a',heart:1});
    if(f.fx.frozen>0&&f.frz==='think'&&rnd()<dt*3)M.parts.push({x:f.x+(rnd()-.5)*16,y:GY+f.y-118,vx:0,vy:-12,t:1,c:'#ffe24a',qm:1});
  }
  for(const e of M.ents){
    if(e.type==='heart'&&rnd()<.8)M.parts.push({x:e.x-Math.sign(e.vx)*6,y:e.y+(rnd()-.5)*6,vx:-Math.sign(e.vx)*20,vy:(rnd()-.5)*20,t:.35,c:rnd()<.5?'#ff8aa8':'#ffffff',star:1});
    if(e.type==='vortex'){M.shake=Math.max(M.shake,.04);if(rnd()<.5)M.parts.push({x:e.x+(rnd()-.5)*60,y:GY-rnd()*130,vx:(rnd()-.5)*120,vy:-20-rnd()*40,t:.6,c:rnd()<.6?'#ffffff':'#8fd6ff',w:2,h:1});
      if(rnd()<.25)M.parts.push({x:e.x+(rnd()-.5)*20,y:GY-3,vx:(rnd()-.5)*90,vy:-60-rnd()*60,t:.6,c:'#b8ae98',w:3,h:2,gr:300});}
    if(e.type==='ball'&&rnd()<.9)M.parts.push({x:e.x,y:e.y,vx:-e.vx*.05,vy:-e.vy*.05,t:.22,c:e.kind==='basket'?'#ffb070':'#ffffff',w:2,h:2});
    if(e.type==='wave'){if(rnd()<.7)M.parts.push({x:e.x+e.dir*6,y:GY-rnd()*50,vx:e.dir*(40+rnd()*60),vy:-40-rnd()*60,t:.7,c:'#f4efe2',w:3,h:2,gr:150});M.shake=Math.max(M.shake,.05);}
    if(e.type==='letters'){e.ring=(e.ring||0)-1/60;if(e.ring<=0){e.ring=.18;addFx('ring',e.x,e.y,1);}}
    if(e.type==='lion'&&e.ph==='pounce'&&rnd()<.6)M.parts.push({x:e.x,y:e.y,vx:0,vy:0,t:.25,c:'#7d9a80',w:3,h:3});
    if(e.type==='flame'&&rnd()<.6)M.parts.push({x:e.x,y:GY-26-rnd()*10,vx:-e.dir*20,vy:-30-rnd()*30,t:.8,c:'#5a5a60',w:3,h:3});
  }
  for(const b of M.books)if(b.rock&&!b.land&&rnd()<.8)M.parts.push({x:b.x,y:b.y-4,vx:(rnd()-.5)*20,vy:-20,t:.35,c:rnd()<.5?'#ff7a1a':'#ffd21e',w:2,h:2});
}
/* capes de pantalla */
function limOverlay(M){const T=M.T;let col=null,a=0;
  for(const f of M.f)if(f.fx.limAura>0){col=f.d.col;a=Math.min(1,f.fx.limAura/.6);}
  if(col){const c=hex2rgb(col),pulse=.22+.08*Math.sin(T*6);const gr=g.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VW*.62);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba('+c[0]+','+c[1]+','+c[2]+','+(pulse*a).toFixed(3)+')');g.fillStyle=gr;g.fillRect(0,0,VW,VH);}
  if(M.ents.some(e=>e.type==='volcano')){g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,90,20,'+(.07+.05*Math.sin(T*9)).toFixed(3)+')';g.fillRect(0,0,VW,VH);g.globalCompositeOperation='source-over';}
  if(M.f.some(f=>f.fx.zen>0)){g.fillStyle='rgba(120,200,255,'+(.06+.03*Math.sin(T*3)).toFixed(3)+')';g.fillRect(0,0,VW,VH);}
  if(M.bw>0){const gr=g.createRadialGradient(VW/2,VH/2,VH*.25,VW/2,VH/2,VW*.6);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);}
}
function heartPx(ctx,x,y,s,c1,c2){const H=['01100110','11111111','11111111','01111110','00111100','00011000'];for(let r=0;r<6;r++)for(let c=0;c<8;c++)if(H[r][c]==='1'){ctx.fillStyle=r<2&&c>4?c2:c1;ctx.fillRect(Math.round(x-4*s+c*s),Math.round(y-3*s+r*s),s,s);}}
