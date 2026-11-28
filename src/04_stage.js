/* ---------------- Escenari: l'entrada del Congrés dels Diputats ---------------- */
const BLW=608,FLY=222,BF=.8,FARF=.35,FGF=1.45,TIMES=['day','sunset','night'];
const STG={sky:{},far:{},bld:{},floor:{},fg:{},clouds:{},flashPts:[],crowd:[]};
let B=null;
function fr(x,y,w,h,c){B.fillStyle=c;B.fillRect(Math.round(x),Math.round(y),w,h);}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function ditherGrad(w,h,stops,K){const c=mkc(w,h),x=c.getContext('2d'),id=x.createImageData(w,h),o=new Uint32Array(id.data.buffer),pal=[];
  for(let k=0;k<K;k++){const t=k/(K-1);let i=0;while(i<stops.length-2&&t>stops[i+1][0])i++;const a=stops[i],b=stops[i+1],u=clamp((t-a[0])/(b[0]-a[0]||1),0,1),A=hex2rgb(a[1]),Bc=hex2rgb(b[1]);
    pal.push(pack(Math.round(lerp(A[0],Bc[0],u)),Math.round(lerp(A[1],Bc[1],u)),Math.round(lerp(A[2],Bc[2],u))));}
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const v=y/(h-1)*(K-1)+(BAYER[(xx&3)+(y&3)*4]/16-.47);o[y*w+xx]=pal[clamp(Math.round(v),0,K-1)];}
  x.putImageData(id,0,0);return c;}
function grade(src,mul,add){const c=mkc(src.width,src.height),x=c2d(c);x.drawImage(src,0,0);x.globalCompositeOperation='multiply';x.fillStyle=mul;x.fillRect(0,0,c.width,c.height);
  if(add){x.globalCompositeOperation='source-over';x.fillStyle=add;x.fillRect(0,0,c.width,c.height);}
  x.globalCompositeOperation='destination-in';x.drawImage(src,0,0);x.globalCompositeOperation='source-over';return c;}
function bakeAt(bx,by){const c=bake();c.dx=c.ox-bx;c.dy=c.oy-by;return c;}

/* lleó de bronze (mirant a la dreta) */
function mkLion(){const X=110,Y=110,BZ=M('#5b6d5e'),BZ2=M('#445348'),BZ3=M('#374239');
  rect(X-25,Y-3,50,3,BZ3);flush(2);
  cap(X-15,Y-15,3.6,X-18,Y-6,2.7,BZ2);ell(X-16,Y-4.5,4,2,BZ2);cap(X+10,Y-17,3.3,X+17,Y-12,2.7,BZ2);disc(X+20,Y-7.5,4.6,BZ3);ell(X+19,Y-12,3.6,2,BZ2);
  cap(X-20,Y-23,1.7,X-26,Y-15,1.5,BZ2);cap(X-26,Y-15,1.5,X-23,Y-7,1.4,BZ2);disc(X-22,Y-6,2.5,BZ3);flush(2);
  cap(X-12,Y-21,8.6,X+8,Y-22,8.2,BZ);sMode=1;ln(X-10,Y-27,X+4,Y-28,BZ,4);sMode=0;flush(2);
  ell(X-13,Y-16,7.2,8.2,BZ);cap(X-13,Y-10,3.1,X-10,Y-5,2.7,BZ);ell(X-8,Y-4.5,4.6,2.1,BZ);cap(X+8,Y-16,3.7,X+9,Y-5,2.9,BZ);ell(X+11,Y-4.5,4.6,2.1,BZ);flush(2);
  disc(X+10,Y-28,10.6,BZ2);disc(X+5,Y-22,7.2,BZ2);disc(X+14,Y-19,6,BZ2);disc(X+12,Y-37,2.6,BZ);
  sMode=1;ln(X+3,Y-30,X+7,Y-22,BZ2,2);ln(X+9,Y-24,X+12,Y-16,BZ2,2);ln(X+6,Y-36,X+12,Y-34,BZ2,4);sMode=0;flush(2);
  disc(X+16,Y-29,6.4,BZ);ell(X+21.5,Y-26.5,4,3.4,BZ);px(X+25,Y-28,BZ3,1);px(X+24,Y-28,BZ3,1);rect(X+20,Y-24,4,1,BZ3,1);px(X+17,Y-31,BZ3,1);px(X+18,Y-31,BZ3,1);rect(X+15,Y-33,4,1,BZ,2);flush(2);
  return bakeAt(X,Y);}
/* personeta del públic. fr: 0 normal, 1 celebrant */
function mkPerson(o,frm){const X=60,Y=90,SK=M(o.skin,'skin'),TP=M(o.top),PN=M(o.pants),HR=M(o.hair),SH=M('#2a2228'),up=frm&&!o.still;
  cap(X-3,Y-16,2.8,X-3.5,Y-3,2.3,PN);cap(X+3,Y-16,2.8,X+3.5,Y-3,2.3,PN);rect(X-6,Y-2,5,2,SH);rect(X+2,Y-2,5,2,SH);flush(0);
  if(o.acc==='sign'){rect(X+9,Y-52,1,26,MWOOD);rect(X+2,Y-62,16,11,MWH,3);rect(X+2,Y-62,16,3,M(o.c2||'#e30613'),3);rect(X+4,Y-57,3,1,MK,3);rect(X+8,Y-57,4,1,MK,3);rect(X+13,Y-57,3,1,MK,3);rect(X+5,Y-55,9,1,MK,3);flush(0);}
  if(o.acc==='flag'){rect(X+9,Y-56,1,30,MWOOD);rect(X+10,Y-56-(up?1:0),11,7,M(o.c2||'#ffd21e'),0);flush(0);}
  cap(X,Y-29,5.6,X,Y-18,5.2,TP);
  if(o.guard){rect(X,Y-31,1,12,M('#d8c060'),3);rect(X-5,Y-19,11,1,MK,3);}
  flush(0);
  disc(X,Y-37.5,5.6,SK);px(X-2,Y-38,MK);px(X+2,Y-38,MK);if(up)rect(X-1,Y-35,3,2,MRED,3);else rect(X-1,Y-35,3,1,SK,1);
  if(o.cap){ell(X,Y-41.5,6,2.6,M('#1c2444'));rect(X-6,Y-41,13,2,M('#1c2444'));rect(X-3,Y-40,7,1,MK,3);px(X,Y-43,M('#d8c060'));}
  else{ell(X,Y-41,6,3.4,HR);if(o.long){rect(X-6,Y-41,3,10,HR);rect(X+4,Y-41,3,10,HR);}}
  flush(0);
  if(o.acc==='cam'){cap(X-6,Y-28,2.2,X-5,Y-36,2,TP);cap(X+6,Y-28,2.2,X+5,Y-36,2,TP);rect(X-5,Y-41,11,6,M('#2a2c36'));disc(X,Y-38,2.2,M('#55607a'));rect(X+2,Y-43,3,2,M('#2a2c36'));flush(0);}
  else if(o.acc==='tv'){cap(X-6,Y-28,2.2,X-8,Y-19,2,TP);cap(X+6,Y-28,2.2,X+9,Y-37,2,TP);rect(X+2,Y-45,13,8,M('#2c2e3a'));rect(X-3,Y-43,5,5,M('#3a3d4c'));disc(X-3,Y-40.5,2,M('#6a78a0'));rect(X+11,Y-47,5,2,M('#2c2e3a'));flush(0);}
  else if(o.acc==='mic'){cap(X-6,Y-28,2.2,X-7,Y-18,2,TP);cap(X+6,Y-28,2.2,X+9,Y-33,2,TP);rect(X+9,Y-40,2,7,MK);rect(X+8,Y-43,4,4,M(o.c2||'#e30613'));flush(0);}
  else if(o.guard){cap(X-6,Y-28,2.3,X-6,Y-18,2.1,TP);cap(X+6,Y-28,2.3,X+6,Y-18,2.1,TP);disc(X-6,Y-17,1.8,SK);disc(X+6,Y-17,1.8,SK);flush(0);}
  else if(up){cap(X-6,Y-29,2.2,X-10,Y-40,2,TP);cap(X+6,Y-29,2.2,X+10,Y-40,2,TP);disc(X-10.5,Y-42,2,SK);disc(X+10.5,Y-42,2,SK);flush(0);}
  else{cap(X-6,Y-28,2.2,X-7.5,Y-18,2,TP);cap(X+6,Y-28,2.2,(o.acc==='sign'||o.acc==='flag')?X+9:X+7.5,(o.acc==='sign'||o.acc==='flag')?Y-30:Y-18,2,TP);disc(X-7.5,Y-16.5,1.9,SK);disc((o.acc==='sign'||o.acc==='flag')?X+9.5:X+7.5,(o.acc==='sign'||o.acc==='flag')?Y-31:Y-16.5,1.9,SK);flush(0);}
  return bakeAt(X,Y);}
/* premsa en primer pla (siluetes) */
function mkPress(kind,seed){const X=60,Y=120,D1=M('#232a44'),D2=M('#1a2036'),D3=M('#2e3654');
  const hw=7+hash(seed)*2;ell(X,Y,13,9,D1);disc(X,Y-13,hw,D2);if(hash(seed+3)>.5)ell(X,Y-17,hw+.6,4.5,D3);
  let fp=null;
  if(kind===1){cap(X+9,Y-4,3,X+13,Y-22,2.6,D1);rect(X+6,Y-30,14,9,D3);disc(X+13,Y-25.5,3,M('#3d4a78'));rect(X+16,Y-33,4,3,D3);fp=[17,-33];}
  else if(kind===2){rect(X+7,Y-30,22,12,D3);rect(X+29,Y-28,5,8,D2);rect(X+2,Y-27,5,6,D2);rect(X+12,Y-34,10,4,D2);px(X+9,Y-28,M('#ff4040'),3);}
  else if(kind===3){cap(X-9,Y-3,2.8,X-15,Y-26,2.4,D1);rect(X-18,Y-36,6,10,D3);rect(X-17,Y-35,4,7,M('#9fd6ff'),3);}
  else if(kind===4){cap(X+8,Y-4,2.8,X+14,Y-16,2.4,D1);ln(X+14,Y-16,X+40,Y-74,D2,3);ln(X+15,Y-16,X+41,Y-74,D2,3);ell(X+42,Y-78,4.5,7,D3);}
  else if(kind===5){cap(X+9,Y-4,2.8,X+15,Y-20,2.4,D1);rect(X+13,Y-28,3,8,D2);rect(X+11,Y-33,7,6,M('#b02030'));}
  flush(0);const c=bakeAt(X,Y);c.fp=fp;return c;}
function mkCloud(w,cols){const X=100,Y=60,C1=M(cols[0]);PAL[C1][2]=packHex(cols[1]);PAL[C1][4]=packHex(cols[2]);
  ell(X,Y,w*.5,5,C1);disc(X-w*.22,Y-4,w*.16,C1);disc(X+w*.02,Y-7,w*.2,C1);disc(X+w*.25,Y-3,w*.14,C1);flush(2);return bakeAt(X,Y);}

function paintSky(t){
  const g={day:[[0,'#2f7fd6'],[.35,'#55a5ea'],[.7,'#9fd2f6'],[1,'#e6f5fd']],sunset:[[0,'#2a2466'],[.25,'#6a3190'],[.5,'#c84d86'],[.72,'#ff8a55'],[1,'#ffe19a']],night:[[0,'#060a22'],[.45,'#101a48'],[.8,'#232f72'],[1,'#3b4590']]}[t];
  const c=ditherGrad(VW,150,g,t==='sunset'?16:12),x=c2d(c);B=x;
  if(t==='day'){for(let r=0;r<4;r++){x.globalAlpha=.10+.06*r;x.fillStyle='#fffbe0';x.beginPath();x.arc(70,26,34-r*7,0,7);x.fill();}x.globalAlpha=1;x.fillStyle='#fffdf0';x.beginPath();x.arc(70,26,9,0,7);x.fill();}
  if(t==='sunset'){for(let r=0;r<5;r++){x.globalAlpha=.10+.05*r;x.fillStyle='#ffd27a';x.beginPath();x.arc(96,128,70-r*12,0,7);x.fill();}x.globalAlpha=1;}
  if(t==='night'){for(let k=0;k<110;k++){const sx=(hash(k)*VW)|0,sy=(hash(k+50)*120)|0,b=hash(k+99);fr(sx,sy,1,1,b>.8?'#ffffff':b>.4?'#aab6e8':'#6a78b8');if(b>.93){fr(sx-1,sy,3,1,'#8ea0e0');fr(sx,sy-1,1,3,'#8ea0e0');fr(sx,sy,1,1,'#fff');}}
    for(let r=0;r<4;r++){x.globalAlpha=.07+.04*r;x.fillStyle='#cfdcff';x.beginPath();x.arc(388,34,30-r*6,0,7);x.fill();}x.globalAlpha=1;x.fillStyle='#f4f6ff';x.beginPath();x.arc(388,34,10,0,7);x.fill();x.fillStyle='#d5dcf5';fr(384,30,3,3,'#d5dcf5');fr(390,36,4,3,'#d5dcf5');fr(391,29,2,2,'#d5dcf5');}
  return c;}
function paintFar(){const w=VW+Math.ceil(160*FARF)+8,c=mkc(w,VH);B=c2d(c);
  const A='#8fa6c4',A2='#7f96b6',A3='#a9bdd6',R='#93839a',R2='#7d6f88';
  const bl=(x,y,ww,roof)=>{fr(x,y,ww,170-y,A);fr(x,y,2,170-y,A3);fr(x+ww-3,y,3,170-y,A2);
    for(let yy=y+8;yy<130;yy+=11)for(let xx=x+4;xx<x+ww-6;xx+=8){fr(xx,yy,4,6,A2);fr(xx,yy,4,1,'#6c82a2');}
    if(roof){for(let k=0;k<7;k++)fr(x-1+k,y-7+k*0-0+(0),ww+2-k*2,1,R);for(let k=0;k<8;k++)fr(x-1+k*.6,y-8+k,ww+2-k*1.2,1,k<2?R:R2);fr(x+6,y-14,4,8,R2);fr(x+ww-12,y-12,3,6,R2);}
    else{fr(x-1,y-2,ww+2,2,A3);fr(x+ww/2-3,y-9,6,7,A);fr(x+ww/2-1,y-14,2,5,A2);}};
  bl(-6,52,58,1);bl(50,66,40,0);bl(88,44,36,1);bl(w-56,50,62,1);bl(w-98,64,44,0);bl(w-140,40,40,1);bl(w-176,72,38,0);bl(124,74,34,0);
  /* arbres */
  const tr=(x,y,r)=>{const g1='#5d8a66',g2='#4a7558',g3='#76a37a';B.fillStyle=g2;B.beginPath();B.arc(x,y,r,0,7);B.fill();B.fillStyle=g1;B.beginPath();B.arc(x-2,y-2,r-2,0,7);B.fill();B.fillStyle=g3;B.beginPath();B.arc(x-r*.35,y-r*.4,r*.4,0,7);B.fill();fr(x-1,y+r-2,3,30,'#5a5060');};
  tr(18,86,15);tr(44,92,12);tr(w-22,86,16);tr(w-52,94,12);tr(150,92,10);tr(w-150,94,10);
  return c;}
function paintBld(noLion){const c=mkc(BLW,VH);B=c2d(c);const cx=304;
  const S0='#fdf6e1',S1='#f1e6cb',S2='#e2d4b3',S3='#cbbb96',S4='#aa9a7c',S5='#877a64',S6='#5f5648',S7='#3f392f';
  const G1='#d6d1c5',G2='#bbb5a8',G3='#9c9688',G4='#79746b',GLS='#34404f',GL2='#52647c',GL3='#7f97b3';
  /* --- ales --- */
  fr(0,82,BLW,2,S0);fr(0,84,BLW,1,S2);fr(0,92,BLW,2,S1);
  for(let x=0;x<BLW;x+=5){fr(x+1,85,2,7,S1);fr(x+2,85,1,7,S3);fr(x+1,87,3,2,S2);}
  for(let x=20;x<BLW;x+=44){fr(x-4,82,9,12,S1);fr(x-4,82,9,1,S0);fr(x+3,83,2,11,S3);fr(x-2,78,5,4,S1);fr(x-1,76,3,2,S2);}
  fr(0,94,BLW,1,S0);fr(0,95,BLW,2,S1);fr(0,97,BLW,1,S3);fr(0,98,BLW,64,S2);fr(0,98,BLW,2,S4);fr(0,100,BLW,2,S3);
  for(let x=0;x<BLW;x+=4)fr(x,98,2,2,S1);
  for(let y=106;y<158;y+=9){fr(0,y,BLW,1,S3);for(let x=((y/9|0)%2)*9;x<BLW;x+=18)fr(x,y-8,1,8,S3);}
  const winU=(wx)=>{fr(wx-10,104,20,48,S1);fr(wx-10,104,1,48,S0);fr(wx+9,104,1,48,S3);fr(wx-7,110,14,40,GLS);fr(wx-7,110,14,2,'#232c38');
    for(let k=0;k<9;k++)fr(wx-6+k,113+k*2,2,5,GL2);fr(wx-4,124,2,8,GL3);fr(wx,110,1,40,S1);fr(wx-7,122,14,1,S1);fr(wx-7,136,14,1,S1);
    for(let k=0;k<6;k++)fr(wx-11+k*2,103-k,22-k*4,1,k?S1:S0);fr(wx-11,104,22,1,S4);fr(wx-12,150,24,2,S0);fr(wx-11,152,22,2,S3);fr(wx-9,154,2,3,S1);fr(wx+7,154,2,3,S1);
    for(let k=0;k<7;k++)fr(wx-9+k*3,143,1,7,S5);fr(wx-10,142,20,1,S6);};
  const winL=(wx)=>{fr(wx-9,170,18,40,G1);fr(wx-7,174,14,36,'#262b33');fr(wx-6,172,12,2,'#262b33');fr(wx-4,171,8,1,'#262b33');
    for(let k=0;k<5;k++)fr(wx-6+k*3,172,1,38,G4);fr(wx-7,186,14,1,G4);fr(wx-7,198,14,1,G4);fr(wx-2,166,4,5,G1);fr(wx-2,166,4,1,S0);fr(wx-10,210,20,2,G1);};
  for(let k=0;k<4;k++){winU(174-k*44);winU(434+k*44);}
  for(const x of[196,152,108,64,20,412,456,500,544,588]){fr(x-4,100,8,58,S1);fr(x-4,100,1,58,S0);fr(x+3,100,1,58,S3);fr(x-5,100,10,3,S0);fr(x-5,103,10,1,S3);fr(x-5,155,10,3,S1);}
  fr(0,158,BLW,1,S0);fr(0,159,BLW,2,S1);fr(0,161,BLW,1,S4);
  fr(0,162,BLW,60,G2);
  for(let y=162;y<214;y+=7){fr(0,y,BLW,1,G4);fr(0,y+1,BLW,1,G1);for(let x=((y/7|0)%2)*11;x<BLW;x+=22){fr(x,y+1,1,6,G4);fr(x+1,y+1,1,6,G1);}}
  for(let k=0;k<4;k++){winL(174-k*44);winL(434+k*44);}
  fr(0,212,BLW,10,G3);fr(0,212,BLW,1,G1);fr(0,220,BLW,2,G4);
  /* --- pòrtic: interior en ombra --- */
  fr(200,88,208,102,S5);fr(200,88,208,12,S7);fr(200,100,208,10,S6);
  for(const x of[232,268,340,376]){fr(x-12,112,24,70,S6);fr(x-10,114,20,66,'#4c453a');fr(x-10,114,20,1,S7);}
  for(const x of[268,340]){fr(x-7,120,14,54,'#2a2f38');for(let k=0;k<4;k++)fr(x-6+k*4,120,1,54,S6);fr(x-7,138,14,1,S6);fr(x-7,156,14,1,S6);fr(x-9,118,18,2,S4);}
  for(const x of[232,376]){fr(x-6,126,12,30,S5);fr(x-5,127,10,28,S6);fr(x-3,131,6,8,S5);fr(x-2,143,4,9,S5);}
  /* porta de bronze */
  fr(286,100,36,90,S4);fr(286,100,36,2,S2);fr(288,104,32,86,S6);fr(284,97,40,3,S3);fr(284,97,40,1,S1);
  for(let k=0;k<5;k++)fr(292+k*2,96-k,24-k*4,1,S3);
  fr(291,108,26,82,'#4a3418');fr(292,109,24,81,'#6f5129');fr(303,109,2,81,'#3a2812');
  for(let r=0;r<4;r++)for(let q=0;q<2;q++){const px0=294+q*12,py0=112+r*19;fr(px0,py0,8,15,'#8d6a34');fr(px0,py0,8,1,'#c79b52');fr(px0,py0,1,15,'#b0863f');fr(px0+7,py0,1,15,'#553c1b');fr(px0,py0+14,8,1,'#553c1b');fr(px0+2,py0+3,4,9,'#7a5a2c');fr(px0+3,py0+5,2,5,'#a47d3d');}
  fr(301,150,1,3,'#e2c070');fr(306,150,1,3,'#e2c070');
  fr(198,190,212,2,S0);
  /* --- columnes corínties --- */
  const colS=[S3,S2,S1,S0,S0,S1,S1,S2,S2,S3,S3,S4,S5];
  for(let k=0;k<6;k++){const x0=214+k*36-6;
    for(let i=0;i<13;i++)fr(x0+i,99,1,85,colS[i]);
    for(let i=1;i<12;i+=2)fr(x0+i,101,1,81,i<5?S1:i<9?S2:S4);
    fr(x0-1,97,15,2,S2);fr(x0-1,97,15,1,S4);
    fr(x0-3,87,19,2,S0);fr(x0-3,89,19,1,S3);fr(x0-2,90,17,3,S1);fr(x0-1,93,15,4,S1);
    for(let i=0;i<8;i++){fr(x0-2+i*2+(i>3?1:0),90,1,2,i>4?S4:S3);fr(x0-1+i*2,94,1,2,i>4?S4:S3);}
    fr(x0-3,90,2,2,S0);fr(x0+14,90,2,2,S3);fr(x0+11,90,4,7,S3);fr(x0+13,93,2,4,S4);
    fr(x0-1,184,15,2,S1);fr(x0-2,186,17,2,S0);fr(x0-3,188,19,2,S1);fr(x0+11,184,4,6,S3);fr(x0-2,187,17,1,S3);
    fr(x0+13,99,8,91,'rgba(40,30,20,.22)');}
  /* --- entaulament --- */
  fr(198,78,212,10,S1);fr(198,78,212,1,S0);fr(198,81,212,1,S3);fr(198,85,212,1,S3);fr(198,87,212,1,S4);
  fr(198,68,212,10,S2);fr(198,68,212,1,S4);
  txt(B,'CONGRESO DE LOS DIPUTADOS',cx+.5,70,{s:1,c:'#fdf6e1'},.5);txt(B,'CONGRESO DE LOS DIPUTADOS',cx-.5,69,{s:1,c:'#8a7c62'},.5);
  fr(192,61,224,2,S0);fr(192,63,224,2,S1);fr(194,65,220,1,S2);fr(196,66,216,2,S4);for(let x=198;x<410;x+=4)fr(x,66,2,2,S1);
  /* --- frontó --- */
  for(let y=18;y<61;y++){const hw=Math.round((y-18)*112/43);fr(cx-hw,y,hw*2,1,S1);}
  for(let y=24;y<59;y++){const hw=Math.round((y-18)*112/43)-13;if(hw>0){fr(cx-hw,y,hw*2,1,S3);fr(cx-hw,y,hw*2,1,y<27?S4:S3);}}
  for(let y=18;y<61;y++){const hw=Math.round((y-18)*112/43);fr(cx-hw,y,3,1,S0);fr(cx+hw-3,y,3,1,S2);const hi=hw-11;if(hi>2){fr(cx-hi-2,y,2,1,S4);fr(cx+hi,y,2,1,S5);}}
  fr(cx-1,14,3,5,S1);fr(cx-3,16,7,2,S1);fr(cx-113,58,6,3,S1);fr(cx+107,58,6,3,S1);
  /* escultures del timpà */
  const fig=(x,h,lean)=>{const y=58-h;fr(x-1,y,3,3,S0);fr(x-2,y+3,5,Math.max(2,h-8),S0);fr(x-2,y+3,1,Math.max(2,h-8),S1);fr(x+2,y+3,1,Math.max(2,h-8),S4);fr(x-3,58-6,7,6,S1);fr(x+3,58-6,1,6,S4);
    if(lean){fr(x+lean*3,y+5,lean>0?4:-4,2,S0);fr(x+lean*6,y+7,2,3,S1);}else{fr(x-5,y+5,3,2,S0);fr(x+3,y+5,3,2,S0);}};
  fig(cx,27,0);fig(cx-13,22,-1);fig(cx+13,22,1);fig(cx-27,18,-1);fig(cx+27,18,1);fig(cx-40,13,-1);fig(cx+40,13,1);
  for(const s of[-1,1]){fr(cx+s*54-5,50,11,8,S0);fr(cx+s*54-2,46,5,4,S0);fr(cx+s*54-5,56,11,2,S4);fr(cx+s*68-6,53,12,5,S1);fr(cx+s*68+(s>0?2:-5),51,4,3,S0);fr(cx+s*80-4,55,8,3,S1);}
  /* --- escalinata --- */
  for(let i=0;i<8;i++){const y=190+i*4,x0=196-i*2,w=216+i*4;fr(x0,y,w,1,S0);fr(x0,y+1,w,2,i%2?S1:S2);fr(x0,y+3,w,1,S4);fr(x0,y+1,2,3,S3);fr(x0+w-2,y+1,2,3,S4);}
  fr(292,190,24,32,'rgba(160,30,40,.9)');for(let i=0;i<8;i++){fr(292,190+i*4,24,1,'#e0525a');fr(292,193+i*4,24,1,'#7a1620');}
  /* --- pedestals i lleons --- */
  const lion=mkLion();
  for(const s of[-1,1]){const px0=s<0?148:414;fr(px0,180,46,42,S2);fr(px0,180,46,1,S0);fr(px0-2,176,50,4,S1);fr(px0-2,176,50,1,S0);fr(px0-2,179,50,1,S4);fr(px0+(s<0?38:0),181,8,41,S3);
    fr(px0+6,188,34,24,S3);fr(px0+7,189,32,22,S2);fr(px0+7,189,32,1,S4);fr(px0-2,216,50,6,S1);fr(px0-2,216,50,1,S0);fr(px0-2,221,50,1,S4);
    if(!noLion){B.save();B.translate(px0+23,176);B.scale(-s,1);B.drawImage(lion,lion.dx,lion.dy);B.restore();}}
  /* --- pals de bandera i fanals --- */
  for(const x of[180,428]){fr(x,50,1,34,'#8b8f98');fr(x-1,49,3,2,'#d8c060');}
  for(const x of[92,516]){fr(x-1,160,3,62,'#2a2e36');fr(x,160,1,62,'#4a505c');fr(x-3,214,7,8,'#2a2e36');fr(x-2,206,5,2,'#3a404c');fr(x-11,162,23,2,'#2a2e36');fr(x-2,150,5,10,'#2a2e36');
    for(const o of[-11,0,11]){const yy=o?154:142;fr(x+o-3,yy,7,8,'#f3f0dc');fr(x+o-2,yy-1,5,1,'#f3f0dc');fr(x+o-2,yy+8,5,1,'#cfcab0');fr(x+o-3,yy,1,8,'#fffef4');fr(x+o+2,yy+2,1,5,'#d8d2b4');fr(x+o-2,yy-3,5,2,'#2a2e36');fr(x+o-1,yy+9,3,3,'#2a2e36');}}
  return c;}
function nightBld(day){const c=grade(day,'#5c68a8'),x=c2d(c);B=x;
  for(let k=0;k<4;k++)for(const wx of[174-k*44,434+k*44]){if(hash(wx)>.45){fr(wx-7,110,14,40,'#ffd98a');fr(wx,110,1,40,'#b98d4a');fr(wx-7,122,14,1,'#b98d4a');fr(wx-7,136,14,1,'#b98d4a');fr(wx-7,110,14,3,'#ffeeb8');}}
  x.globalCompositeOperation='lighter';
  const glow=(gx,gy,r,col)=>{const g=x.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(gx-r,gy-r,r*2,r*2);};
  for(let k=0;k<6;k++)glow(214+k*36,186,34,'rgba(255,190,110,.30)');
  glow(304,150,60,'rgba(255,200,120,.22)');glow(171,170,40,'rgba(255,200,130,.18)');glow(437,170,40,'rgba(255,200,130,.18)');
  x.globalCompositeOperation='source-over';
  for(const lx of[92,516])for(const o of[-11,0,11]){const yy=o?154:142;fr(lx+o-3,yy,7,8,'#fff6c8');fr(lx+o-2,yy-1,5,10,'#fffbe6');}
  return c;}
function paintFloor(t){const W=840,H=VH-FLY,c=mkc(W,H),x=c.getContext('2d'),id=x.createImageData(W,H),o=new Uint32Array(id.data.buffer);
  const tone={day:['#b4afa4','#a8a398','#bdb8ad','#8b867c','#c9c5ba'],sunset:['#b89a8c','#ab8d82','#c4a595','#8a6c68','#dcb9a0'],night:['#4a5078','#444a70','#52588a','#30365a','#5d6494']}[t].map(packHex);
  const bands=[0,5,11,19,29,41,48];
  for(let y=0;y<H;y++){const f=floorF(FLY+y);let b=0;while(b<bands.length-2&&y>=bands[b+1])b++;const joint=y===bands[b];
    for(let xx=0;xx<W;xx++){const X=240+((xx-80)-240)/f,sw=46,u=(X+b*17+400)/sw,k=Math.floor(u),fr2=(u-k)*sw*f;
      let col=tone[(hash(k*7+b*13)*3)|0];if(joint||fr2<1)col=tone[3];else if(y===bands[b]+1||fr2<2)col=tone[4];
      else if(hash(xx*3.1+y*17.7)>.965)col=tone[3];
      o[y*W+xx]=col;}}
  x.putImageData(id,0,0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.14)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(10,10,40,.30)');x.fillStyle=g;x.fillRect(0,0,W,H);
  return c;}
function floorF(y){return y<=GY?BF+(y-FLY)/(GY-FLY)*(1-BF):1+(y-GY)/(VH-GY)*.3;}
function paintFg(){const w=VW+Math.ceil(160*FGF)+16,c=mkc(w,VH);B=c2d(c);STG.fgFlash=[];let x=6,k=0;
  while(x<w-10){const kind=[0,1,0,3,2,0,5,1,0,0,2,1,3,0][k%14],p=mkPress(kind,k*3.7),y=VH+6+((hash(k*5.1)*7)|0);B.drawImage(p,x+p.dx,y+p.dy);
    if(p.fp)STG.fgFlash.push([x+p.fp[0],y+p.fp[1]]);x+=20+((hash(k*9.3)*16)|0);k++;}
  return c;}
function initStage(){
  const bd=paintBld(),bdn=paintBld(1),far=paintFar(),fg=paintFg();
  STG.bldN={day:bdn,sunset:grade(bdn,'#ffcfa6','rgba(255,120,60,.06)'),night:nightBld(bdn)};
  STG.bld.day=bd;STG.bld.sunset=grade(bd,'#ffcfa6','rgba(255,120,60,.06)');STG.bld.night=nightBld(bd);
  STG.far.day=far;STG.far.sunset=grade(far,'#e9a6a0','rgba(255,120,80,.12)');STG.far.night=grade(far,'#3d4a8c');
  STG.fg.day=fg;STG.fg.sunset=grade(fg,'#c08a8a');STG.fg.night=grade(fg,'#7a80b0');
  for(const t of TIMES){STG.sky[t]=paintSky(t);STG.floor[t]=paintFloor(t);}
  const cc={day:['#ffffff','#cfe2f4','#ffffff'],sunset:['#ffc9a8','#c9739a','#ffe9c0'],night:['#2c3a78','#1b2658','#44549a']};
  for(const t of TIMES)STG.clouds[t]=[mkCloud(70,cc[t]),mkCloud(46,cc[t]),mkCloud(92,cc[t])];
  /* públic */
  const tops=['#c0392b','#2e7d32','#34495e','#8e44ad','#d68910','#1f618d','#7f8c8d','#b03a2e','#117864','#5d6d7e'],hairs=['#2a1c14','#5a3a20','#1a1a1e','#a8a8ac','#c9a050','#6b4226'],skins=[SKA,SKB,SKC,'#c68e62'];
  const defs=[{acc:'tv'},{acc:'mic',c2:'#e30613'},{acc:'cam'},{},{acc:'sign',c2:'#e30613'},{long:1},{acc:'cam'},{acc:'flag',c2:'#ffd21e'},{},{acc:'mic',c2:'#1d8fe0'},{long:1,acc:'sign',c2:'#63be21'},{acc:'tv'},{},{acc:'cam'},{long:1},{acc:'flag',c2:'#c2185b'}];
  const xs=[10,24,40,56,72,112,128,138,468,480,494,536,552,566,582,598];
  defs.forEach((d,i)=>{const o=Object.assign({skin:skins[i%4],hair:hairs[(i*5)%6],top:tops[(i*3)%10],pants:['#2c3440','#3d4d6a','#4a3f38'][i%3]},d);
    STG.crowd.push({x:xs[i],y:FLY+1+(i%3),f:[mkPerson(o,0),mkPerson(o,1)],ph:hash(i)*6,cam:o.acc==='cam'});});
  for(const gx of[277,331]){const o={skin:SKA,hair:'#222',top:'#1c2444',pants:'#1c2444',guard:1,cap:1,still:1};STG.crowd.push({x:gx,y:190,f:[mkPerson(o,0),mkPerson(o,0)],ph:0,guard:1});}
  const gr2=(c,mul,add)=>{const o=grade(c,mul,add);o.dx=c.dx;o.dy=c.dy;return o;};
  for(const p of STG.crowd)p.g={day:p.f,sunset:p.f.map(c=>gr2(c,'#f2b9a0','rgba(255,120,60,.08)')),night:p.f.map(c=>gr2(c,'#5a64a6'))};
  STG.vig=mkc(VW,VH);{const x=c2d(STG.vig),g=x.createRadialGradient(VW/2,VH*.55,VH*.45,VW/2,VH*.55,VW*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(6,4,24,.55)');x.fillStyle=g;x.fillRect(0,0,VW,VH);}
}
/* afició amb banderes de cada bàndol */
const PFLAGS={PP:['esp','pp'],PSOE:['esp','rep','psoe'],VOX:['fra','vox'],PNB:['ikur','pnv'],'EH Bildu':['ikur','arrano'],JUNTS:['est','junts'],ERC:['est','rep','erc'],
  'Coalición Canaria':['can'],BNG:['gal'],Alhora:['est','alhora'],Podemos:['fem','podemos'],'Frente Amplio':['rep','lgtb']};
const FANX=[[18,44,70,96,122,144],[464,488,514,540,566,592]];
function drawFans(g,bx,t,T,excite){const M=GM;if(!M||!M.f||!M.f[0].d)return;const fs=M.f.slice().sort((a,b)=>a.x-b.x);
  const tint=t==='night'?{tint:[30,40,110,.45]}:t==='sunset'?{tint:[255,150,90,.15]}:null,ex=excite>0?1:0;
  for(let s=0;s<2;s++){const ks=PFLAGS[fs[s].d.party]||['esp'];
    FANX[s].forEach((px,i)=>{const k=ks[i%ks.length],sw=Math.sin(T*(ex?7:2.4)+i*1.7+s*2)*(ex?5:2.5),top=150+((i*7)%9)-Math.round(Math.abs(Math.sin(T*(ex?9:3)+i))*(ex?4:1)),x=Math.round(bx+px+sw);
      g.fillStyle='#4a3a2a';for(let yy=top;yy<200;yy++)g.fillRect(Math.round(x-sw*(yy-top)/50),yy,1,1);
      flagSp(k,20,20,T*1.3+i+s,20,13,1);flush(2);const r=finish(tint);if(r)g.drawImage(sCan,r.x,r.y,r.w,r.h,x+1+r.x-20,top+r.y-20,r.w,r.h);});}}
/* fons (darrere dels lluitadors) */
const flashes=[];
function drawStageBack(g,cam,t,T,excite){
  g.drawImage(STG.sky[t],0,0);
  if(t==='night'){for(let k=0;k<14;k++){const tw=Math.sin(T*3+k*2.1);if(tw>.6){g.fillStyle='#fff';g.fillRect((hash(k+7)*VW)|0,(hash(k+31)*100)|0,1,1);}}}
  const cl=STG.clouds[t],cps=[[40,22,0,5],[250,40,1,3.2],[420,16,2,4.2],[160,58,1,2.4],[560,30,0,3.6]];
  for(const p of cps){const c=cl[p[2]],x=((p[0]+T*p[3]-cam*.12)%(VW+160)+VW+160)%(VW+160)-80;g.drawImage(c,Math.round(x+c.dx),p[1]+c.dy);}
  g.drawImage(STG.far[t],-Math.round(cam*FARF)-2,0);
  const bx=-Math.round(cam*BF);
  g.drawImage((GM&&GM.lionsOut?STG.bldN:STG.bld)[t],bx,0);
  /* banderes */
  flagSp('esp',20,20,T,22,14,1);flush(2);let r=finish(t==='night'?{tint:[30,40,110,.45]}:t==='sunset'?{tint:[255,150,90,.15]}:null);if(r)g.drawImage(sCan,r.x,r.y,r.w,r.h,bx+181+r.x-20,51+r.y-20,r.w,r.h);
  flagSp('eu',20,20,T+1.3,22,14,1);flush(2);r=finish(t==='night'?{tint:[30,40,110,.45]}:t==='sunset'?{tint:[255,150,90,.15]}:null);if(r)g.drawImage(sCan,r.x,r.y,r.w,r.h,bx+429+r.x-20,51+r.y-20,r.w,r.h);
  /* terra amb perspectiva */
  const fl=STG.floor[t];for(let y=FLY;y<VH;y++)g.drawImage(fl,Math.round(80+cam*floorF(y)),y-FLY,VW,1,0,y,VW,1);
  /* públic */
  for(const p of STG.crowd){const up=!p.guard&&(excite>0?Math.sin(T*14+p.ph)>-.2:Math.sin(T*2.2+p.ph)>.86),c=p.g[t][up?1:0],bob=p.guard?0:Math.round(Math.sin(T*(excite>0?16:5)+p.ph)*(excite>0?1.2:.6));
  drawFans(g,bx,t,T,excite);
    g.drawImage(c,bx+p.x+c.dx,p.y+c.dy-bob);}
}
/* primer pla i il·luminació (davant dels lluitadors) */
function drawStageFront(g,cam,t,T,excite){
  const fx=-Math.round(cam*FGF)-8,bx=-Math.round(cam*BF);
  g.drawImage(STG.fg[t],fx,Math.round(excite>0?Math.sin(T*18)*1.2:0));
  /* flaixos */
  if(rnd()<(excite>0?.5:.012)){const src=rnd()<.6?STG.fgFlash.map(p=>[fx+p[0],p[1]]):STG.crowd.filter(p=>p.cam).map(p=>[bx+p.x+1,p.y-42]);if(src.length){const p=src[(rnd()*src.length)|0];flashes.push({x:p[0],y:p[1],t:0});}}
  for(let k=flashes.length-1;k>=0;k--){const f=flashes[k];f.t+=1;const r=f.t<3?7:f.t<5?4:2;g.fillStyle='#fff';g.fillRect(f.x-r,f.y,r*2+1,1);g.fillRect(f.x,f.y-r,1,r*2+1);g.fillRect(f.x-1,f.y-1,3,3);
    if(f.t<4){g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,34);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(f.x-34,f.y-34,68,68);g.globalCompositeOperation='source-over';}
    if(f.t>6)flashes.splice(k,1);}
  /* llum ambiental */
  if(t==='day'||t==='sunset'){g.globalCompositeOperation='lighter';const col=t==='day'?'255,250,220':'255,170,90';
    for(let k=0;k<4;k++){const a=(.035+.02*Math.sin(T*.6+k*1.7))*(t==='day'?1:1.5),x0=-60+k*95-cam*.2;const gr=g.createLinearGradient(x0,0,x0+150,VH);gr.addColorStop(0,'rgba('+col+','+a.toFixed(3)+')');gr.addColorStop(1,'rgba('+col+',0)');
      g.fillStyle=gr;g.beginPath();g.moveTo(x0,0);g.lineTo(x0+38,0);g.lineTo(x0+200,VH);g.lineTo(x0+120,VH);g.fill();}
    g.globalCompositeOperation='source-over';}
  if(t==='sunset'){const gr=g.createLinearGradient(0,0,VW,0);gr.addColorStop(0,'rgba(255,150,70,.13)');gr.addColorStop(1,'rgba(110,50,150,.12)');g.fillStyle=gr;g.fillRect(0,0,VW,VH);}
  if(t==='night'){g.globalCompositeOperation='lighter';for(const lx of[92,516]){const gx=bx+lx,fl=.9+.1*Math.sin(T*9+lx);const gr=g.createRadialGradient(gx,150,0,gx,150,90);gr.addColorStop(0,'rgba(255,214,140,'+(.42*fl).toFixed(3)+')');gr.addColorStop(.3,'rgba(255,190,110,.14)');gr.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=gr;g.fillRect(gx-90,60,180,180);
      const g2=g.createRadialGradient(gx,GY+6,0,gx,GY+6,70);g2.addColorStop(0,'rgba(255,200,120,.16)');g2.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=g2;g.save();g.translate(0,GY+6);g.scale(1,.3);g.translate(0,-(GY+6));g.fillRect(gx-70,GY-64,140,140);g.restore();}
    g.globalCompositeOperation='source-over';}
  g.drawImage(STG.vig,0,0);
}
