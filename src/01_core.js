"use strict";
/* ============ POLITIC FIGHTER 29N — sàtira en pixel art. Un sol fitxer HTML, sense dependències. ============ */
const VW=480,VH=270,GY=236,STW=640;
const rnd=Math.random,PI=Math.PI,rad=a=>a*PI/180,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
function hash(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);}
function mkc(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function c2d(c){const x=c.getContext('2d');x.imageSmoothingEnabled=false;return x;}

/* ---------------- Color ---------------- */
function hex2rgb(h){const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255];}
function rgb2hex(r,g,b){return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
  if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return[h,s,l];}
function hsl2rgb(h,s,l){h=((h%360)+360)%360/360;s=clamp(s,0,1);l=clamp(l,0,1);const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,
  f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
  return[Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)];}
function pack(r,g,b){return((255<<24)|(b<<16)|(g<<8)|r)>>>0;}
function packHex(h){const c=hex2rgb(h);return pack(c[0],c[1],c[2]);}
let RIMC=packHex('#fff2d0');
function mixHex(a,b,t){const A=hex2rgb(a),B=hex2rgb(b);return rgb2hex(Math.round(lerp(A[0],B[0],t)),Math.round(lerp(A[1],B[1],t)),Math.round(lerp(A[2],B[2],t)));}
function litHex(h,f){const c=hex2rgb(h),k=rgb2hsl(c[0],c[1],c[2]),o=hsl2rgb(k[0],k[1],clamp(k[2]*f,0,1));return rgb2hex(o[0],o[1],o[2]);}
function hueTo(h,target,amt){const d=((target-h+540)%360)-180;return Math.abs(d)<=amt?target:(h+Math.sign(d)*amt+360)%360;}

/* ---------------- Materials (rampes de 4 tons amb canvi de to) ---------------- */
const PAL=[null],MC={};
function M(hex,kind){const k=hex+(kind||'');if(MC[k])return MC[k];
  const c=hex2rgb(hex),q=rgb2hsl(c[0],c[1],c[2]),h=q[0],s=q[1],l=q[2];
  const mk=(hh,ss,ll)=>{const o=hsl2rgb(hh,ss,ll);return pack(o[0],o[1],o[2]);};
  let dk,sh,hi;
  if(kind==='skin'){sh=mk(hueTo(h,358,7),s*.96+.02,l*.83);hi=mk(hueTo(h,42,6),s*.95,l+(1-l)*.38);dk=mk(hueTo(h,345,16),s*.85+.1,l*.36);}
  else if(s<.09){sh=mk(238,.10+s,l*(.68+.12*l));hi=mk(48,.06,l+Math.max(.09,(1-l)*.4));dk=mk(245,.28,l*.28+.02);}
  else{sh=mk(hueTo(h,252,14),Math.min(1,s*1.06),l*(.66+.1*l));hi=mk(hueTo(h,52,11),s*.88,l+Math.max(.08,(1-l)*.36));dk=mk(hueTo(h,256,24),Math.min(1,s*.9+.06),l*.27+.01);}
  PAL.push(Uint32Array.of(0,dk,sh,pack(c[0],c[1],c[2]),hi));return MC[k]=PAL.length-1;}

/* ---------------- Motor de sprites: rasteritzador per programari amb ombrejat i contorn automàtics ---------------- */
const SPW=256,SPH=192,sMat=new Uint16Array(SPW*SPH),sTn=new Uint8Array(SPW*SPH);
const sCan=mkc(SPW,SPH),sCtx=sCan.getContext('2d'),sImg=sCtx.createImageData(SPW,SPH),sOut=new Uint32Array(sImg.data.buffer);
let lx0=SPW,ly0=SPH,lx1=-1,ly1=-1,ox0=SPW,oy0=SPH,ox1=-1,oy1=-1,sMode=0,sFilt=0;
/* sMode: 0 escriu · 1 només to sobre píxels existents · 2 només on és buit · 3 repinta material sobre píxels existents (retall) */
function plot(i,m,t){
  if(sMode===0){sMat[i]=m;sTn[i]=t;}
  else if(sMode===1){if(sMat[i]&&(!sFilt||sMat[i]===sFilt))sTn[i]=t;}
  else if(sMode===2){if(!sMat[i]){sMat[i]=m;sTn[i]=t;}}
  else{if(sMat[i]&&(!sFilt||sMat[i]===sFilt)){sMat[i]=m;sTn[i]=t;}}
}
function bb(x0,y0,x1,y1){if(x0<lx0)lx0=x0;if(y0<ly0)ly0=y0;if(x1>lx1)lx1=x1;if(y1>ly1)ly1=y1;}
function rect(x,y,w,h,m,t){x=Math.round(x);y=Math.round(y);let x1=Math.min(SPW-3,x+w-1),y1=Math.min(SPH-3,y+h-1);x=Math.max(2,x);y=Math.max(2,y);
  if(x1<x||y1<y)return;bb(x,y,x1,y1);t=t|0;for(let yy=y;yy<=y1;yy++){let i=yy*SPW+x;for(let xx=x;xx<=x1;xx++,i++)plot(i,m,t);}}
function px(x,y,m,t){rect(x,y,1,1,m,t===undefined?3:t);}
function ell(cx,cy,rx,ry,m,t){const x0=Math.max(2,Math.floor(cx-rx-1)),x1=Math.min(SPW-3,Math.ceil(cx+rx+1)),y0=Math.max(2,Math.floor(cy-ry-1)),y1=Math.min(SPH-3,Math.ceil(cy+ry+1));
  if(x1<x0||y1<y0)return;bb(x0,y0,x1,y1);t=t|0;const ix=1/((rx+.3)*(rx+.3)),iy=1/((ry+.3)*(ry+.3));
  for(let y=y0;y<=y1;y++){const dy=y-cy,k=dy*dy*iy;if(k>1)continue;let i=y*SPW+x0;for(let x=x0;x<=x1;x++,i++){const dx=x-cx;if(dx*dx*ix+k<=1)plot(i,m,t);}}}
function disc(cx,cy,r,m,t){ell(cx,cy,r,r,m,t);}
function cap(x1,y1,r1,x2,y2,r2,m,t){const R=Math.max(r1,r2)+1,X0=Math.max(2,Math.floor(Math.min(x1,x2)-R)),X1=Math.min(SPW-3,Math.ceil(Math.max(x1,x2)+R)),
  Y0=Math.max(2,Math.floor(Math.min(y1,y2)-R)),Y1=Math.min(SPH-3,Math.ceil(Math.max(y1,y2)+R));if(X1<X0||Y1<Y0)return;bb(X0,Y0,X1,Y1);t=t|0;
  const dx=x2-x1,dy=y2-y1,L2=dx*dx+dy*dy||1;
  for(let y=Y0;y<=Y1;y++){let i=y*SPW+X0;for(let x=X0;x<=X1;x++,i++){let u=((x-x1)*dx+(y-y1)*dy)/L2;u=u<0?0:u>1?1:u;
    const qx=x1+dx*u-x,qy=y1+dy*u-y,r=r1+(r2-r1)*u+.3;if(qx*qx+qy*qy<=r*r)plot(i,m,t);}}}
function poly(p,m,t){const n=p.length>>1;let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;for(let k=0;k<n;k++){const x=p[k*2],y=p[k*2+1];if(x<X0)X0=x;if(x>X1)X1=x;if(y<Y0)Y0=y;if(y>Y1)Y1=y;}
  X0=Math.max(2,Math.floor(X0));Y0=Math.max(2,Math.floor(Y0));X1=Math.min(SPW-3,Math.ceil(X1));Y1=Math.min(SPH-3,Math.ceil(Y1));if(X1<X0||Y1<Y0)return;bb(X0,Y0,X1,Y1);t=t|0;
  for(let y=Y0;y<=Y1;y++){let i=y*SPW+X0;for(let x=X0;x<=X1;x++,i++){let pos=false,neg=false;
    for(let k=0;k<n;k++){const xa=p[k*2],ya=p[k*2+1],kb=(k+1)%n,c=(x-xa)*(p[kb*2+1]-ya)-(y-ya)*(p[kb*2]-xa);if(c>.01)pos=true;else if(c<-.01)neg=true;}
    if(!(pos&&neg))plot(i,m,t);}}}
function ln(x1,y1,x2,y2,m,t){x1=Math.round(x1);y1=Math.round(y1);x2=Math.round(x2);y2=Math.round(y2);const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1));t=t===undefined?3:t;
  for(let k=0;k<=n;k++){const x=Math.round(x1+(x2-x1)*(n?k/n:0)),y=Math.round(y1+(y2-y1)*(n?k/n:0));if(x<2||y<2||x>SPW-3||y>SPH-3)continue;bb(x,y,x,y);plot(y*SPW+x,m,t);}}
function ob(x0,y0,x1,y1){if(x0<ox0)ox0=x0;if(y0<oy0)oy0=y0;if(x1>ox1)ox1=x1;if(y1>oy1)oy1=y1;}
/* flush: ombreja la capa i la bolca a sOut. mode 0 contorn complet · 1 contorn només sobre buit · 2 sense contorn */
function flush(mode){
  if(lx1<lx0){lx0=SPW;ly0=SPH;lx1=-1;ly1=-1;return;}
  const x0=Math.max(1,lx0-1),y0=Math.max(1,ly0-1),x1=Math.min(SPW-2,lx1+1),y1=Math.min(SPH-2,ly1+1),W=SPW;mode=mode|0;
  for(let y=y0;y<=y1;y++){let i=y*W+x0;for(let x=x0;x<=x1;x++,i++){const m=sMat[i];
    if(m){let t=sTn[i];
      if(!t){if(!sMat[i-1]||!sMat[i+W])t=2;
        else if(!sMat[i+1]||!sMat[i-W])t=4;
        else if((!sMat[i-2]||!sMat[i+W+W])&&sMat[i+2]&&sMat[i-W-W])t=2;else t=3;}
      sOut[i]=PAL[m][t];}
    else if(mode!==2){const n=sMat[i-1]||sMat[i+1]||sMat[i-W]||sMat[i+W];if(n&&(mode===0||!sOut[i]))sOut[i]=PAL[n][1];}}}
  for(let y=y0;y<=y1;y++){sMat.fill(0,y*W+x0,y*W+x1+1);sTn.fill(0,y*W+x0,y*W+x1+1);}
  ob(x0,y0,x1,y1);lx0=SPW;ly0=SPH;lx1=-1;ly1=-1;
}
/* ombra projectada: els píxels de sOut just sota la vora inferior de la capa actual passen de base a ombra */
function castSh(m){const b=PAL[m][3],s=PAL[m][2],h=PAL[m][4];for(let y=ly0;y<=ly1;y++){let i=y*SPW+lx0;for(let x=lx0;x<=lx1;x++,i++){
  if(sMat[i]&&!sMat[i+SPW]){const o=sOut[i+SPW];if(o===b||o===h)sOut[i+SPW]=s;}}}}
function blitRot(src,sw,sh,pvx,pvy,dx,dy,ang){
  if(!ang){const X=Math.round(dx-pvx),Y=Math.round(dy-pvy);for(let y=0;y<sh;y++){const yy=Y+y;if(yy<0||yy>=SPH)continue;for(let x=0;x<sw;x++){const c=src[y*sw+x];if(c){const xx=X+x;if(xx>=0&&xx<SPW)sOut[yy*SPW+xx]=c;}}}
    ob(Math.max(0,X),Math.max(0,Y),Math.min(SPW-1,X+sw-1),Math.min(SPH-1,Y+sh-1));return;}
  const a=rad(ang),c=Math.cos(a),s=Math.sin(a),R=Math.ceil(Math.hypot(sw,sh));
  const X0=Math.max(0,Math.floor(dx-R)),X1=Math.min(SPW-1,Math.ceil(dx+R)),Y0=Math.max(0,Math.floor(dy-R)),Y1=Math.min(SPH-1,Math.ceil(dy+R));
  let a0=SPW,b0=SPH,a1=-1,b1=-1;
  for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++){const rx=x-dx,ry=y-dy,u=Math.round(rx*c+ry*s+pvx),v=Math.round(-rx*s+ry*c+pvy);
    if(u<0||v<0||u>=sw||v>=sh)continue;const q=src[v*sw+u];if(q){sOut[y*SPW+x]=q;if(x<a0)a0=x;if(x>a1)a1=x;if(y<b0)b0=y;if(y>b1)b1=y;}}
  if(a1>=a0)ob(a0,b0,a1,b1);
}
/* extreu la regió pintada com a Uint32Array i neteja */
function grab(x,y,w,h){const o=new Uint32Array(w*h);for(let j=0;j<h;j++){const r=(y+j)*SPW+x;o.set(sOut.subarray(r,r+w),j*w);sOut.fill(0,r,r+w);}ox0=SPW;oy0=SPH;ox1=-1;oy1=-1;return o;}
/* acaba el sprite: efectes, bolcat al canvas compartit i neteja. Retorna el rectangle. fx: {flash:0..1, tint:[r,g,b,a], ring:packed} */
const fxTmp=new Uint32Array(SPW*SPH);let fxN=0;
function finish(fx){
  if(ox1<ox0){ox0=SPW;oy0=SPH;ox1=-1;oy1=-1;return null;}
  let x0=ox0,y0=oy0,x1=ox1,y1=oy1;
  if(fx){
    if(fx.rim){const rc=RIMC,rr=rc&255,rg=rc>>8&255,rb=rc>>16&255;fxN=0;for(let y=Math.max(y0,2);y<=y1;y++){let i=y*SPW+x0;for(let x=x0;x<=x1;x++,i++){const c=sOut[i];if(c&&(c>>>24)===255&&sOut[i-SPW]&&!sOut[i-2*SPW])fxTmp[fxN++]=i;}}
      for(let k=0;k<fxN;k++){const i=fxTmp[k],c=sOut[i];let r=c&255,g=c>>8&255,b=c>>16&255;r+=(rr-r)*.5;g+=(rg-g)*.5;b+=(rb-b)*.5;sOut[i]=((255<<24)|(b<<16)|(g<<8)|r)>>>0;}}
    if(fx.ring){x0=Math.max(1,x0-2);y0=Math.max(1,y0-2);x1=Math.min(SPW-2,x1+2);y1=Math.min(SPH-2,y1+2);
      for(let pass=0;pass<2;pass++){fxN=0;for(let y=y0;y<=y1;y++){let i=y*SPW+x0;for(let x=x0;x<=x1;x++,i++){if(!sOut[i]&&(sOut[i-1]||sOut[i+1]||sOut[i-SPW]||sOut[i+SPW]))fxTmp[fxN++]=i;}}
        const col=pass?((fx.ring&0xffffff)|(0x70<<24))>>>0:fx.ring;for(let k=0;k<fxN;k++)sOut[fxTmp[k]]=col;}}
    if(fx.flash||fx.tint){const f=fx.flash||0,tn=fx.tint;for(let y=y0;y<=y1;y++){let i=y*SPW+x0;for(let x=x0;x<=x1;x++,i++){const c=sOut[i];if(!c||(c>>>24)<255)continue;
      let r=c&255,g=c>>8&255,b=c>>16&255;if(tn){r+=(tn[0]-r)*tn[3];g+=(tn[1]-g)*tn[3];b+=(tn[2]-b)*tn[3];}if(f){r+=(255-r)*f;g+=(255-g)*f;b+=(255-b)*f;}
      sOut[i]=((255<<24)|(b<<16)|(g<<8)|r)>>>0;}}}
    if(fx.sil!==undefined){for(let y=y0;y<=y1;y++){let i=y*SPW+x0;for(let x=x0;x<=x1;x++,i++)if(sOut[i])sOut[i]=fx.sil;}}
  }
  const w=x1-x0+1,h=y1-y0+1;sCtx.putImageData(sImg,0,0,x0,y0,w,h);
  for(let y=y0;y<=y1;y++)sOut.fill(0,y*SPW+x0,y*SPW+x1+1);
  ox0=SPW;oy0=SPH;ox1=-1;oy1=-1;return{x:x0,y:y0,w,h};
}
/* crea un canvas independent amb el sprite acabat */
function bake(fx){const r=finish(fx);if(!r)return mkc(1,1);const c=mkc(r.w,r.h);c2d(c).drawImage(sCan,r.x,r.y,r.w,r.h,0,0,r.w,r.h);sCtx.clearRect(r.x,r.y,r.w,r.h);c.ox=r.x;c.oy=r.y;return c;}

/* ---------------- Tipografia de píxels 5x7 ---------------- */
const GL={},GLY=`A01110100011000111111100011000110001 B11110100011000111110100011000111110 C01110100011000010000100001000101110 D11110100011000110001100011000111110
E11111100001000011110100001000011111 F11111100001000011110100001000010000 G01110100011000010111100011000101111 H10001100011000111111100011000110001
I01110001000010000100001000010001110 J00111000100001000010000101001001100 K10001100101010011000101001001010001 L10000100001000010000100001000011111
M10001110111010110101100011000110001 N10001110011010110011100011000110001 O01110100011000110001100011000101110 P11110100011000111110100001000010000
Q01110100011000110001101011001001101 R11110100011000111110101001001010001 S01111100001000001110000010000111110 T11111001000010000100001000010000100
U10001100011000110001100011000101110 V10001100011000110001100010101000100 W10001100011000110101101011101110001 X10001100010101000100010101000110001
Y10001100010101000100001000010000100 Z11111000010001000100010001000011111 001110100011001110101110011000101110 100100011000010000100001000010001110
201110100010000100010001000100011111 311110000010000101110000010000111110 400010001100101010010111110001000010 511111100001111000001000011000101110
600110010001000011110100011000101110 711111000010001000100010000100001000 801110100011000101110100011000101110 901110100011000101111000010001001100
.00000000000000000000000000110001100 ,00000000000000000000000000110000100 :00000011000110000000011000110000000 !00100001000010000100001000000000100
?01110100010000100010001000000000100 -00000000000000011111000000000000000 +00000001000010011111001000010000000 /00001000100001000100010000100010000
(00010001000100001000010000010000010 )01000001000001000010000100010001000 '00100001000100000000000000000000000 "01010010100000000000000000000000000
·00000000000000001100011000000000000 *00100001001111101110011101101110001 %11001110100001000100010000101110011 =00000000001111100000111110000000000
<00010001100111011110011100011000010 >01000011000111001111011100110001000 ^00000001000010001110011101111100000 _00000111110111001110001000010000000
x00000100010101000100010101000100000 &01100100101010001000101011001001101 #01010010101111101010111110101001010 [01110010000100001000010000100001110
]01110000100001000010000100001001110 |00100001000010000100001000010000100 ~00000000000100110101100100000000000 @01110100011011110101101111000001110`;
GLY.split(/\s+/).forEach(s=>{if(s)GL[s[0]]=s.slice(1);});GL[' ']='0'.repeat(35);
const ACC={'À':'A`','Á':"A'",'È':'E`','É':"E'",'Í':"I'",'Ï':'I:','Ò':'O`','Ó':"O'",'Ú':"U'",'Ü':'U:','Ç':'C,','Ñ':'N~'};
const ACB={'`':['01000','00100'],"'":['00010','00100'],':':['00000','01010'],'~':['01101','10010'],',':['00100','01100']};
const TXC=new Map();
/* estil: {s:escala, c:color o [bandes], o:contorn, sh:ombra, b:negreta, i:cursiva, sp:espaiat} */
function textCan(str,st){
  const key=(st._k||(st._k=JSON.stringify(st)))+str;let cv=TXC.get(key);if(cv)return cv;
  str=String(str).toUpperCase();const s=st.s||1,b=st.b?1:0,adv=6+b+(st.sp||0),n=str.length,w0=n*adv+2,h0=13,top=3;
  const mk=new Uint8Array(w0*h0);
  for(let k=0;k<n;k++){let ch=str[k],ac=null;if(ACC[ch]){ac=ACC[ch][1];ch=ACC[ch][0];}const gd=GL[ch]||GL['?'],bx=1+k*adv,bd=b&&ch!=='.'&&ch!==':'&&ch!=='·'&&ch!==',';
    for(let r=0;r<7;r++)for(let c=0;c<5;c++)if(gd[r*5+c]==='1'){mk[(top+r)*w0+bx+c]=1;if(bd)mk[(top+r)*w0+bx+c+1]=1;}
    if(ac){const ab=ACB[ac],below=ac===',';for(let r=0;r<2;r++)for(let c=0;c<5;c++)if(ab[r][c]==='1'){const yy=below?top+7+r:r;mk[yy*w0+bx+c]=1;if(b)mk[yy*w0+bx+c+1]=1;}}}
  const sh=st.i?Math.ceil(h0*s*.22):0,pad=(st.o?(st.ow||1):0)+1,W=w0*s+sh+pad*2+(st.sh?s:0),H=h0*s+pad*2+(st.sh?s:0);
  const buf=new Uint32Array(W*H),cols=(Array.isArray(st.c)?st.c:[st.c||'#ffffff']).map(packHex);
  for(let y=0;y<h0;y++)for(let x=0;x<w0;x++)if(mk[y*w0+x]){const rr=clamp(y-top,0,6),col=cols[Math.min(cols.length-1,Math.floor(rr/7*cols.length))];
    for(let yy=0;yy<s;yy++){const Y=pad+y*s+yy,off=st.i?Math.round((h0*s-(y*s+yy))*.22):0;for(let xx=0;xx<s;xx++)buf[Y*W+pad+x*s+xx+off]=col;}}
  if(st.o){const oc=packHex(st.o);for(let it=0;it<(st.ow||1);it++){const add=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;
    if(!buf[i]&&(buf[i-1]||buf[i+1]||buf[i-W]||buf[i+W]||buf[i-W-1]||buf[i-W+1]||buf[i+W-1]||buf[i+W+1]))add.push(i);}for(const i of add)buf[i]=oc;}}
  if(st.sh){const sc=packHex(st.sh),src=buf.slice();for(let y=0;y<H-s;y++)for(let x=0;x<W-s;x++)if(src[y*W+x]){const j=(y+s)*W+x+s;if(!buf[j])buf[j]=sc;}}
  cv=mkc(W,H);const id=new ImageData(new Uint8ClampedArray(buf.buffer),W,H);cv.getContext('2d').putImageData(id,0,0);
  cv.tw=n*adv*s;cv.pad=pad;cv.top=top*s+pad;cv.th=7*s;
  if(TXC.size>900)TXC.clear();TXC.set(key,cv);return cv;
}
/* dibuixa text: (x,y) = cantonada superior de l'alçada de majúscula. al: 0 esquerra, .5 centre, 1 dreta */
function txt(ctx,str,x,y,st,al){const c=textCan(str,st);ctx.drawImage(c,Math.round(x-c.pad-(al||0)*c.tw),Math.round(y-c.top));return c.tw;}
function txtW(str,st){return String(str).length*(6+(st.b?1:0)+(st.sp||0))*(st.s||1);}
function wrapText(str,maxc){const out=[];let cur='';for(const w of String(str).split(' ')){if((cur+' '+w).trim().length>maxc){if(cur)out.push(cur);cur=w;}else cur=(cur+' '+w).trim();}if(cur)out.push(cur);return out;}
