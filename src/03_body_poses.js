/* ---------------- Cossos articulats ---------------- */
const RC={tip:[0,0]};
const ORX=128,ORY=178,T_LEN=28,UA=15,FA=14;
/* proporció del cos segons l'alçada real (1 = 180 cm) i alçada total relativa del sprite */
function bodyK(d){return d&&d.cm?clamp(((d.cm/180*96)-25)/71,.8,1.25):1;}
function heightK(d){return (25+71*bodyK(d))/96;}
/* p: posa (angles en graus). Extremitats: 0 = cap avall, positiu = endavant. N = costat proper (davant), F = costat llunyà.
   o: {ex,messy,flag,T,cape,comb,v,air} */
function renderChar(d,p,o){
  o=o||{};const m=prep(d),kb=bodyK(d),TH=20*kb,rot=p.rot||0,f=d.f,br=d.broad?1.5:0;
  const hd=getHead(d,o.ex||'n',o.messy);
  const R=rad(rot),cR=Math.cos(R),sR=Math.sin(R),rotP=(x,y)=>[x*cR-y*sR,x*sR+y*cR];
  const lr=rad(p.lean+rot),Ux=Math.sin(lr),Uy=-Math.cos(lr),Vx=Math.cos(lr),Vy=Math.sin(lr);
  const J=(q,a,l)=>{const r=rad(a-rot);return[q[0]+l*Math.sin(r),q[1]+l*Math.cos(r)];};
  const hN=rotP(-2.5,0),hF=rotP(2,0);
  const kN=J(hN,p.lN1,TH),aN=J(kN,p.lN2,TH),kF=J(hF,p.lF1,TH),aF=J(kF,p.lF2,TH);
  const pt0=(v,u)=>(u*=kb,[v*Vx+u*Ux,v*Vy+u*Uy]);
  const sN=pt0(-4.2,23),sF=pt0(7.2,23.5);
  const eN=J(sN,p.aN1,UA*kb),wN=J(eN,p.aN2,FA*kb),eF=J(sF,p.aF1,UA*kb),wF=J(eF,p.aF2,FA*kb);
  const hp=pt0(1,30.5);
  /* peus */
  const air=o.air||rot,gl=Math.max(aN[1],aF[1]);
  const foot=(a,ang)=>(!air&&a[1]>gl-3.5)?[a[0]+7.5,a[1]+1]:J(a,ang+72,7.5);
  const tN=foot(aN,p.lN2),tF=foot(aF,p.lF2);
  let low=Math.max(aN[1]+3.2,aF[1]+3.2,tN[1]+2.6,tF[1]+2.6);
  if(rot||p.low){const hb=pt0(-9,2),sb=pt0(-9.5,22);low=Math.max(low,hb[1]+1,sb[1]+2,hp[1]+(Math.abs(rot)>50?9:0),wN[1]+3,wF[1]+3,rotP(0,6)[1]);}
  const ox=ORX+(p.hx||0),oy=ORY-low;
  const P=(q)=>[q[0]+ox,q[1]+oy],pt=(v,u)=>(u*=kb,[v*Vx+u*Ux+ox,v*Vy+u*Uy+oy]);
  const SK=m.skin,SU=m.suit;
  /* capa de superheroi */
  if(o.cape){const a=pt(-8,25),b=pt(6,25),w=Math.sin((o.T||0)*9)*3,c=pt(-30-w,6+w),e=pt(-34+w,20-w);const CP=M('#d4141c');
    poly([a[0],a[1],b[0],b[1],c[0],c[1],e[0],e[1]],CP);sMode=1;ln(a[0],a[1],(c[0]+e[0])/2,(c[1]+e[1])/2,CP,2);sMode=0;flush(0);}
  const arm=(s,e,w,sl,near)=>{s=P(s);e=P(e);w=P(w);if(d.tank){cap(s[0],s[1],3.8,e[0],e[1],3.4,SK);cap(e[0],e[1],3.3,w[0],w[1],2.9,SK);disc(s[0],s[1],4.6,M('#141418'));}else{cap(s[0],s[1],4.4+br*.4,e[0],e[1],3.9,sl);cap(e[0],e[1],3.9,w[0],w[1],3.2,sl);}
    const dx=w[0]-e[0],dy=w[1]-e[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
    if(m.shirt!==SU&&!f)cap(w[0]-ux*1.5,w[1]-uy*1.5,3.5,w[0],w[1],3.5,m.shirt);
    const fx=w[0]+ux*3,fy=w[1]+uy*3;if(o.gloves)disc(fx,fy,5.2,M('#d01020'));else disc(fx,fy,3.8,SK);
    return[fx,fy,ux,uy];};
  const leg=(h,k,a,t,pm)=>{h=P(h);k=P(k);a=P(a);t=P(t);cap(h[0],h[1],f?5.4:5.9,k[0],k[1],4.6,pm);cap(k[0],k[1],4.5,a[0],a[1],3.3,d.shorts?SK:pm);if(d.shorts){const kx=k[0]+(h[0]-k[0])*.25,ky=k[1]+(h[1]-k[1])*.25;cap(h[0],h[1],6.2,kx,ky,5.4,pm);cap(a[0],a[1],3.4,a[0]+(k[0]-a[0])*.35,a[1]+(k[1]-a[1])*.35,3.4,MWH);}
    disc(a[0],a[1],3.2,m.shoe);cap(a[0],a[1],3,t[0],t[1],2.3,m.shoe);};
  /* braç llunyà */
  arm(sF,eF,wF,m.suitB,0);flush(0);
  /* cames */
  leg(hF,kF,aF,tF,m.pantsB);flush(0);
  leg(hN,kN,aN,tN,m.pants);
  if(d.dress){const a=pt(-9,2),b=pt(9,2),kn=P(kN),kf=P(kF);poly([a[0],a[1],b[0],b[1],Math.max(kf[0],kn[0])+6,Math.max(kf[1],kn[1])-3,Math.min(kf[0],kn[0])-6,Math.max(kf[1],kn[1])-3],SU);}
  flush(0);
  /* tors */
  { const n0=pt(.5,26),n1=pt(1,31);if(d.turtle)cap(n0[0],n0[1],3.7,n1[0],n1[1],3.5,m.shirt);else cap(n0[0],n0[1],3.4,n1[0],n1[1],3.2,SK,2);
    const wb=f?-7.2:-8.4,wf=f?6.8:8,sb=(f?-9.6:-11.2)-br,sf=(f?9:10.2)+br*.6,cf=(f?10:10.8)+br;
    const q=[[wb,4],[wf,4],[cf,17],[sf,24.5],[4,28],[-3,28],[sb,24.5],[sb+.5,14]].map(a=>pt(a[0],a[1]));
    poly([].concat(...q),SU);
    const h1=pt(wb-.6,-4.5),h2=pt(wf+.6,-4.5),h3=pt(wf,4),h4=pt(wb,4);poly([h1[0],h1[1],h2[0],h2[1],h3[0],h3[1],h4[0],h4[1]],SU);
    const s1=pt(sf-3,23.5),s2=pt(sb+3,23.5);disc(s1[0],s1[1],3.6,SU);disc(s2[0],s2[1],3.8,SU);
    /* detalls retallats al tors */
    sMode=3;sFilt=SU;
    const tri=(a,b,c,mm,t)=>{a=pt(a[0],a[1]);b=pt(b[0],b[1]);c=pt(c[0],c[1]);poly([a[0],a[1],b[0],b[1],c[0],c[1]],mm,t);};
    const top=d.top;
    if(top==='jersey'){const BK=M('#141418');tri([1.4,28.5],[8,28.5],[4.8,21.5],SK,3);sMode=1;sFilt=SU;
      const v1=pt(1.2,28.4),v2=pt(4.8,21.2),v3=pt(8.2,28.4);sMode=3;ln(v1[0],v1[1],v2[0],v2[1],BK,3);ln(v3[0],v3[1],v2[0],v2[1],BK,3);
      const a1=pt(wb+1,4),a2=pt(sb+1.5,22);ln(a1[0],a1[1],a2[0],a2[1],BK,3);const b1=pt(wf-1,4),b2=pt(sf-1.5,22);ln(b1[0],b1[1],b2[0],b2[1],BK,3);
      const w1=pt(wb,4),w2=pt(wf,4);ln(w1[0],w1[1],w2[0],w2[1],BK,3);
      const n0=pt(3,15);rect(n0[0]-1,n0[1]-3,1,6,MWH,3);rect(n0[0]-2,n0[1]-3,3,1,MWH,3);sMode=0;sFilt=0;}
    else if(top==='sweater'){if(d.collar){tri([1.6,28.5],[4.6,28.5],[3.6,24.5],m.collar,4);tri([5,28.5],[8,28.5],[6.2,24.5],m.collar,3);}
      sMode=1;const c1=pt(1,27),c2=pt(8,27);ln(c1[0],c1[1],c2[0],c2[1],SU,1);const w1=pt(wb,5),w2=pt(wf,5);ln(w1[0],w1[1],w2[0],w2[1],SU,2);for(let k=7;k<26;k+=3){const a=pt(-2,k),b=pt(-1,k-1);px(a[0],a[1],SU,2);px(b[0],b[1],SU,4);}}
    else if(top==='shirt'||top==='blouse'){const bl=top==='blouse';tri([2,28.5],[7.6,28.5],[4.8,bl?19:23.5],SK,3);
      tri([0.6,28.6],[3.8,28.6],[3.2,bl?20:23],SU,4);tri([5.8,28.6],[8.6,28.6],[6.6,bl?20:23],SU,4);
      sMode=1;const p1=pt(4.8,bl?19:23),p2=pt(4.8,0);ln(p1[0],p1[1],p2[0],p2[1],SU,2);for(let k=bl?16:20;k>1;k-=5){const b=pt(5.6,k);px(b[0],b[1],SU,4);}
      const w1=pt(wb,2),w2=pt(wf,2);ln(w1[0],w1[1],w2[0],w2[1],SU,2);}
    else if(top==='knit'){tri([1.4,28.5],[7.8,28.5],[4.8,18],SK,3);sMode=1;for(let k=1;k<27;k+=3){const a=pt(wb,k),b=pt(wf+1,k);ln(a[0],a[1],b[0],b[1],SU,k%2?2:4);}}
    else if(top==='polo'){tri([2.4,28.5],[7.2,28.5],[4.8,23],SK,3);const TM=m.trim;tri([0.6,28.6],[3.6,28.6],[3,24.5],SU,4);tri([6,28.6],[8.8,28.6],[6.8,24.5],SU,4);
      sMode=1;const a=pt(.6,28.4),b=pt(3,24.6),c=pt(8.8,28.4),e=pt(6.8,24.6);sMode=3;sFilt=0;ln(a[0],a[1],b[0],b[1],TM,3);ln(c[0],c[1],e[0],e[1],TM,3);}
    else if(d.turtle){tri([.6,28.5],[8.6,28.5],[5,10],m.shirt,0);sMode=1;sFilt=m.shirt;for(let k=24;k<29;k+=2){const a=pt(1,k),b=pt(8,k);ln(a[0],a[1],b[0],b[1],m.shirt,4);}sFilt=SU;}
    else if(f){tri([1.2,28.5],[7.6,28.5],[4.8,19],SK,3);
      if(m.shirt!==SU){tri([2.6,22.5],[7.4,22.5],[5,-6],m.shirt,0);tri([2.6,22.5],[7.4,22.5],[5,19],m.shirt,0);}}
    else{tri([1,28.5],[8.4,28.5],[5.4,11],m.shirt,3);
      if(d.open)tri([3.2,28.5],[7.2,28.5],[5.2,22.5],SK,2);
      if(m.tie){const a=pt(4,27.6),b=pt(6.8,27.6),c=pt(7.2,15.5),e=pt(5.5,12.2),g=pt(3.8,15.5);poly([a[0],a[1],b[0],b[1],c[0],c[1],e[0],e[1],g[0],g[1]],m.tie,0);sMode=1;sFilt=m.tie;const k1=pt(4,25.4),k2=pt(6.8,25.4);ln(k1[0],k1[1],k2[0],k2[1],m.tie,2);sMode=3;sFilt=SU;}}
    /* solapes, plecs i ombra de l'esquena */
    sMode=1;sFilt=0;
    if(!d.top){const l1=pt(1,28.5),l2=pt(5.4,f?19:11),l3=pt(8.4,28.5);sFilt=SU;ln(l1[0],l1[1],l2[0],l2[1],SU,1);ln(l3[0],l3[1],l2[0],l2[1],SU,1);
      const b1=pt(5.6,7),b2=pt(5.8,1),b3=pt(5.4,f?19:11),b4=pt(5.9,-4);ln(b3[0],b3[1],b4[0],b4[1],SU,2);px(b1[0],b1[1],SU,1);px(b2[0],b2[1],SU,1);sFilt=0;
      const pk=pt(-1.5,20);sMode=3;sFilt=SU;rect(pk[0]-1,pk[1],3,1,m.pin,3);sMode=1;sFilt=0;}
    sFilt=SU;const bk=[[sb,25],[sb+4,25],[wb+3.4,-4],[wb-.6,-4]].map(a=>pt(a[0],a[1]));poly([].concat(...bk),SU,2);
    const f1=pt(2.5,19),f2=pt(1,10);ln(f1[0],f1[1],f2[0],f2[1],SU,2);sFilt=0;sMode=0;
  }
  if(d.scarf){const SC=M('#2a2a30');const q=(v,u)=>pt(v,u);let a1=q(-3,27.5),a2=q(8.5,27.8);cap(a1[0],a1[1],2.6,a2[0],a2[1],2.6,SC);a1=q(3,27);a2=q(2.2,9);cap(a1[0],a1[1],2.2,a2[0],a2[1],2.4,SC);a1=q(6.5,27);a2=q(7.4,13);cap(a1[0],a1[1],1.8,a2[0],a2[1],2,SC);
    for(let y=ly0;y<=ly1;y++)for(let x=lx0;x<=lx1;x++){const i=y*SPW+x;if(sMat[i]===SC&&(((x+y)%4===0)||((x-y+400)%4===0))){sMat[i]=MW;sTn[i]=3;}}
    a1=q(2.2,9);rect(a1[0]-2,a1[1]+1,5,2,SC);}
  flush(0);
  /* cap */
  const ha=(p.lean*.35+(p.head||0))+rot,hq=P(hp);
  blitRot(hd,HDW,HDH,HPX,HPY,hq[0],hq[1],Math.round(ha/3)*3);
  /* braç proper i objectes */
  const hand=arm(sN,eN,wN,SU,1);
  if(o.v||p.v){const hx=hand[0],hy=hand[1];cap(hx-1,hy-2,1.3,hx-3.5,hy-9,1.1,SK);cap(hx+1.5,hy-2,1.3,hx+3.5,hy-9,1.1,SK);}
  if(o.mega){const hx=hand[0],hy=hand[1],ux=hand[2],uy=hand[3],nx=-uy,ny=ux,GR=M('#d8dce6'),RD=M('#c8202e'),DK=M('#2a2a34');
    const P2=(a,b)=>[hx+ux*a+nx*b,hy+uy*a+ny*b];const q=[P2(-2,-2.5),P2(3,-3),P2(17,-8),P2(17,8),P2(3,3),P2(-2,2.5)];poly([].concat(...q),GR);
    const r1=[P2(7,-4.5),P2(10,-5.6),P2(10,5.6),P2(7,4.5)];poly([].concat(...r1),RD,0);cap(hx-ux*1,hy-uy*1,1.6,hx+nx*5,hy+ny*5,1.4,DK);flush(0);
    const m1=P2(17,-8),m2=P2(17,8);ln(m1[0],m1[1],m2[0],m2[1],DK,3);RC.tip=[hx+ux*19-ORX,hy+uy*19-ORY];}
  if(o.ballHand){const hx=hand[0],hy=hand[1],ux=hand[2],uy=hand[3],bx=hx+ux*4,by=hy+uy*4,OR=M('#e8701e');disc(bx,by,5.6,OR);flush(0);const S2=M('#1a1010');ln(bx-5,by,bx+5,by,S2,3);ln(bx,by-5,bx,by+5,S2,3);RC.tip=[bx-ORX,by-ORY];}
  if(o.gun){const hx=hand[0],hy=hand[1],ux=hand[2],uy=hand[3],GN=M('#34343c');cap(hx-ux*1,hy-uy*1,1.9,hx+ux*11,hy+uy*11,1.7,GN);cap(hx,hy,2.2,hx-uy*4.5*(1),hy+ux*4.5,1.8,GN);RC.tip=[hx+ux*13-ORX,hy+uy*13-ORY];}
  if(o.xistera){const hx=hand[0],hy=hand[1],ux=hand[2],uy=hand[3],XS=M('#b8843e');for(let i=0;i<=8;i++){const t=i/8,bend=Math.sin(t*PI*.9)*5;const cx=hx+ux*(2+t*20)-uy*bend,cy=hy+uy*(2+t*20)+ux*bend;disc(cx,cy,2.4-t*.6,XS);}RC.tip=[hx+ux*22-ORX,hy+uy*22-ORY];}
  if(o.comb){const hx=hand[0],hy=hand[1],CB=M('#2a2a34');rect(hx-6,hy-5,9,2,CB,3);for(let k=0;k<5;k++)rect(hx-6+k*2,hy-3,1,3,CB,3);}
  if(o.flag){const hx=Math.round(hand[0]),hy=Math.round(hand[1]);rect(hx,hy-44,2,52,MWOOD);rect(hx-1,hy-46,4,2,M('#e0b020'));
    flush(0);flagSp(o.flag,hx+2,hy-43,o.T||0,34,22,1);disc(hand[0],hand[1],3.8,SK);}
  flush(0);
}
/* dibuixa el sprite acabat al món: (x,y) = punt de terra */
function putSprite(ctx,r,x,y,face,sc,qx,qy){if(!r)return;sc=sc||1;ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face*sc*(qx||1),sc*(qy||1));ctx.drawImage(sCan,r.x,r.y,r.w,r.h,r.x-ORX,r.y-ORY,r.w,r.h);ctx.restore();}

/* ---------------- Poses ---------------- */
const PO={
 idle:{lean:6,head:0,aF1:52,aF2:102,aN1:16,aN2:150,lF1:27,lF2:-4,lN1:-26,lN2:-40},
 crouch:{lean:18,head:-8,aF1:50,aF2:122,aN1:20,aN2:128,lF1:78,lF2:-28,lN1:40,lN2:-78},
 jumpU:{lean:6,head:0,aF1:30,aF2:110,aN1:-10,aN2:100,lF1:62,lF2:-42,lN1:22,lN2:-72},
 jumpD:{lean:2,head:4,aF1:60,aF2:150,aN1:-30,aN2:60,lF1:30,lF2:-6,lN1:-8,lN2:-40},
 punch0:{lean:4,head:0,aF1:72,aF2:86,aN1:-42,aN2:96,lF1:32,lF2:-4,lN1:-30,lN2:-42},
 punch:{lean:20,head:-4,aF1:-44,aF2:96,aN1:88,aN2:90,lF1:44,lF2:-2,lN1:-40,lN2:-46},
 kick0:{lean:-10,head:4,aF1:50,aF2:112,aN1:-20,aN2:118,lF1:-2,lF2:-8,lN1:100,lN2:-34},
 kick:{lean:-30,head:18,aF1:40,aF2:122,aN1:-52,aN2:18,lF1:-6,lF2:-12,lN1:92,lN2:92},
 ap:{lean:22,head:-6,aF1:88,aF2:90,aN1:-38,aN2:96,lF1:82,lF2:-58,lN1:28,lN2:-96},
 ak:{lean:-34,head:22,aF1:62,aF2:132,aN1:-58,aN2:-8,lF1:96,lF2:-30,lN1:84,lN2:86},
 ak0:{lean:-14,head:10,aF1:50,aF2:130,aN1:-30,aN2:40,lF1:70,lF2:-60,lN1:95,lN2:-40},
 ap0:{lean:8,head:-2,aF1:20,aF2:120,aN1:-30,aN2:110,lF1:75,lF2:-55,lN1:30,lN2:-90},
 slide:{lean:-48,head:30,aF1:12,aF2:74,aN1:-62,aN2:-22,lF1:100,lF2:56,lN1:80,lN2:84,low:1},
 hit:{lean:-18,head:-22,aF1:-30,aF2:24,aN1:-52,aN2:-8,lF1:18,lF2:-8,lN1:-24,lN2:-30},
 hit2:{lean:28,head:22,aF1:44,aF2:104,aN1:30,aN2:110,lF1:30,lF2:-20,lN1:-12,lN2:-46},
 block:{lean:-6,head:6,aF1:64,aF2:172,aN1:50,aN2:166,lF1:24,lF2:-6,lN1:-22,lN2:-36},
 win:{lean:-4,head:-6,aF1:-28,aF2:52,aN1:120,aN2:154,lF1:10,lF2:2,lN1:-8,lN2:-6,v:1},
 cast:{lean:-6,head:-8,aF1:140,aF2:160,aN1:150,aN2:166,lF1:22,lF2:-4,lN1:-22,lN2:-30},
 comb:{lean:0,head:-4,aF1:-24,aF2:50,aN1:158,aN2:-172,lF1:10,lF2:2,lN1:-8,lN2:-6},
 blow:{lean:26,head:10,aF1:-48,aF2:-38,aN1:-40,aN2:-28,lF1:34,lF2:0,lN1:-30,lN2:-38},
 wave:{lean:-2,head:-4,aF1:-26,aF2:50,aN1:152,aN2:172,lF1:12,lF2:2,lN1:-10,lN2:-8},
 fly:{lean:0,head:-50,aF1:-8,aF2:40,aN1:176,aN2:178,lF1:6,lF2:8,lN1:-2,lN2:2,rot:78},
 ko:{lean:0,head:-8,aF1:24,aF2:40,aN1:-70,aN2:-96,lF1:-18,lF2:4,lN1:10,lN2:14,rot:-90},
 koAir:{lean:-10,head:-20,aF1:60,aF2:90,aN1:-80,aN2:-100,lF1:40,lF2:10,lN1:10,lN2:-20,rot:-40},
 stun:{lean:12,head:22,aF1:6,aF2:14,aN1:2,aN2:10,lF1:16,lF2:-8,lN1:-14,lN2:-30},
 bark:{lean:22,head:-6,aF1:-30,aF2:-10,aN1:-20,aN2:20,lF1:30,lF2:0,lN1:-26,lN2:-34}
};
const PKEYS=['lean','head','aF1','aF2','aN1','aN2','lF1','lF2','lN1','lN2','rot'];
function mix(a,b,k){const o={};for(const n of PKEYS)o[n]=(a[n]||0)+((b[n]||0)-(a[n]||0))*k;o.v=k>.5?b.v:a.v;o.low=b.low||a.low;return o;}
PO.tGrab={lean:14,head:-4,aF1:80,aF2:84,aN1:72,aN2:80,lF1:36,lF2:-2,lN1:-30,lN2:-42};
PO.tLoad={lean:30,head:-14,aF1:165,aF2:215,aN1:160,aN2:210,lF1:58,lF2:-34,lN1:-8,lN2:-56};
PO.tBow={lean:62,head:-22,aF1:62,aF2:38,aN1:52,aN2:30,lF1:52,lF2:-8,lN1:-46,lN2:-52};
PO.rainDn={lean:10,head:6,aF1:70,aF2:60,aN1:62,aN2:50,lF1:24,lF2:-6,lN1:-24,lN2:-38};
PO.kneel={lean:26,head:16,aF1:24,aF2:100,aN1:30,aN2:110,lF1:82,lF2:2,lN1:-4,lN2:-92};
PO.cheer={lean:-4,head:-10,aF1:162,aF2:174,aN1:166,aN2:178,lF1:16,lF2:-4,lN1:-16,lN2:-26};
PO.think={lean:4,head:10,aF1:24,aF2:84,aN1:28,aN2:162,lF1:12,lF2:-2,lN1:-12,lN2:-24};
PO.zen={lean:0,head:0,aF1:38,aF2:72,aN1:32,aN2:66,lF1:84,lF2:-100,lN1:80,lN2:-82};
PO.mega={lean:6,head:-4,aF1:30,aF2:110,aN1:138,aN2:96,lF1:26,lF2:-4,lN1:-24,lN2:-38};
PO.gunFwd={lean:4,head:-2,aF1:20,aF2:40,aN1:92,aN2:94,lF1:22,lF2:-4,lN1:-22,lN2:-34};
PO.gunUp={lean:-6,head:-10,aF1:24,aF2:44,aN1:174,aN2:178,lF1:22,lF2:-4,lN1:-22,lN2:-34};
PO.pelA={lean:-8,head:-6,aF1:50,aF2:90,aN1:-80,aN2:-40,lF1:30,lF2:-6,lN1:-34,lN2:-46};
PO.pelB={lean:22,head:4,aF1:-20,aF2:30,aN1:150,aN2:140,lF1:44,lF2:-2,lN1:-40,lN2:-50};
PO.thrown={lean:0,head:-12,aF1:150,aF2:170,aN1:120,aN2:150,lF1:30,lF2:10,lN1:-10,lN2:-20};
/* interpolació per fotogrames clau amb suavitzat */
function keys2(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const a=K[i-1],b=K[i],u=(t-a[0])/(b[0]-a[0]||1);return mix(a[1],b[1],u*u*(3-2*u));}return K[K.length-1][1];}
function q12(T){return Math.floor(T*15)/15;}
function idlePose(T){T=q12(T);const b=Math.sin(T*7.5),p=Object.assign({},PO.idle);p.lF1+=3*b;p.lF2-=3*b;p.lN1-=3*b;p.lN2-=3*b;p.aF2+=6*b;p.aN2+=5*b;p.aF1+=2*b;p.lean+=b;return p;}
function walkPose(T,back){T=q12(T);const ph=T*13*(back?-1:1),s=Math.sin(ph),c=Math.cos(ph),p=Object.assign({},PO.idle);
  p.lF1=4+24*s;p.lF2=p.lF1-8-22*Math.max(0,c);p.lN1=-2-24*s;p.lN2=p.lN1-8-22*Math.max(0,-c);p.aF1+=6*s;p.aN1-=6*s;p.lean=back?2:9;return p;}
