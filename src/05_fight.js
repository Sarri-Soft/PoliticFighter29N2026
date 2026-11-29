/* ---------------- Pantalla ---------------- */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const scn=mkc(VW,VH),g=c2d(scn),act=mkc(VW,VH),ga=c2d(act),hudc=mkc(VW,VH),gh=c2d(hudc);
let SK=4;
/* Mida interna del llenç: VW×SK. A l'ordinador s'arrodoneix cap amunt (píxels nítids); als dispositius tàctils
   (mòbils i tauletes) es limita a ×2–×3 i s'arrodoneix al més proper: el navegador acaba d'escalar-ho i cada
   fotograma copia menys de la meitat de píxels, que és el que més pesa als mòbils. */
const COARSE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
function fit(){const dpr=window.devicePixelRatio||1,r=cv.getBoundingClientRect(),q=(r.width||960)*dpr/VW;
  SK=COARSE?clamp(Math.round(q),2,3):clamp(Math.ceil(q),2,6);if(cv.width!==VW*SK){cv.width=VW*SK;cv.height=VH*SK;}ctx.imageSmoothingEnabled=false;}
addEventListener('resize',fit);
function present(M){ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
  let z=1,sx=0,sy=0,fx=VW/2,fy=VH/2;if(M){z=(M.zoom||1)*(1+(M.zp>0?M.zp*.35:0));fx=M.zx||fx;fy=M.zy||fy;if(M.shake>0){const a=Math.min(1,M.shake/.25);sx=Math.round((rnd()-.5)*8*a);sy=Math.round((rnd()-.5)*6*a);}}
  /* el fons negre només es veu si la imatge es desplaça (tremolor) o s'allunya; si no, l'escena el tapa tot */
  if(sx||sy||z<1){ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);}
  ctx.setTransform(SK*z,0,0,SK*z,(fx*(1-z)+sx)*SK,(fy*(1-z)+sy)*SK);ctx.drawImage(scn,0,0);ctx.setTransform(SK,0,0,SK,0,0);ctx.drawImage(hudc,0,0);}

/* ---------------- So ---------------- */
let AC=null;
const SFX={hit:['square',170,55,.12,.16],hit2:['sawtooth',120,40,.16,.2],block:['triangle',320,200,.06,.1],jump:['square',280,560,.1,.05],whoosh:['triangle',520,160,.09,.05],sp:['sawtooth',180,900,.4,.1],cut:['square',90,700,.5,.09],
  ko:['sawtooth',320,36,.8,.22],ui:['square',660,880,.06,.05],ui2:['square',440,990,.12,.06],bark:['square',520,240,.12,.14],win:['triangle',520,1040,.5,.12],bell:['triangle',880,860,.5,.12]};
function sfx(k,force){try{if(!AC||(GM&&GM.demo&&!force))return;const t=AC.currentTime,o=AC.createOscillator(),v=AC.createGain();o.connect(v);v.connect(AC.destination);const P=SFX[k];
  o.type=P[0];o.frequency.setValueAtTime(P[1],t);o.frequency.exponentialRampToValueAtTime(P[2],t+P[3]);v.gain.setValueAtTime(P[4],t);v.gain.exponentialRampToValueAtTime(.001,t+P[3]);o.start(t);o.stop(t+P[3]);}catch(e){}}
function initAudio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}else if(AC.state==='suspended')AC.resume();}

/* ---------------- Entrada ---------------- */
const keys=new Set(),pressed=new Set();
let mx=-1,my=-1,mdown=false,mclick=false,anyKey=false;
let frameNo=0,lastKey={code:'',n:-1};
addEventListener('keydown',e=>{initAudio();lastKey={code:e.code,n:frameNo};if(!keys.has(e.code)){pressed.add(e.code);anyKey=true;}keys.add(e.code);
  if(e.code.startsWith('Arrow')||e.code==='Space'||e.code==='Tab')e.preventDefault();});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>keys.clear());
function ptr(e){const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*VW;my=(e.clientY-r.top)/r.height*VH;}
cv.addEventListener('pointermove',ptr);
cv.addEventListener('pointerdown',e=>{ptr(e);initAudio();mdown=true;e.preventDefault();
  /* si la casella del codi té el focus (teclat del mòbil obert), tocar la pantalla el tanca perquè els botons responguin */
  const ae=document.activeElement;if(ae&&ae.id==='codein')ae.blur();});
cv.addEventListener('pointerup',e=>{ptr(e);if(mdown)mclick=true;mdown=false;});
cv.addEventListener('pointerleave',()=>{mdown=false;});
const KM={p1:{left:['KeyA'],right:['KeyD'],up:['KeyW'],down:['KeyS'],punch:['KeyF'],kick:['KeyG'],special:['KeyH']},
          p2:{left:['ArrowLeft'],right:['ArrowRight'],up:['ArrowUp'],down:['ArrowDown'],punch:['KeyI','Numpad1'],kick:['KeyO','Numpad2'],special:['KeyP','Numpad3']}};
KM.p1.sweep=['KeyJ'];KM.p2.sweep=['KeyL','Numpad4'];
const ACTS=['left','right','up','down','punch','kick','sweep','special'];
const KM_DEF=JSON.parse(JSON.stringify(KM));
const PADMAP_DEF={up:[4,5],punch:[2],kick:[0],sweep:[1],special:[3]};let PADMAP=JSON.parse(JSON.stringify(PADMAP_DEF));
try{const sv=JSON.parse(localStorage.getItem('pf_keys')||'null');if(sv&&sv.p1&&sv.p2)for(const p of['p1','p2'])for(const a of ACTS){const v=sv[p][a];if(Array.isArray(v)&&v.length&&v.every(x=>typeof x==='string'&&x.length<40))KM[p][a]=v.slice(0,3);}}catch(e){}
try{const sp=JSON.parse(localStorage.getItem('pf_pad')||'null');if(sp)for(const a in PADMAP_DEF){const v=sp[a];if(Array.isArray(v)&&v.every(x=>Number.isInteger(x)&&x>=0&&x<20))PADMAP[a]=v.slice(0,3);}}catch(e){}
function saveControls(){try{localStorage.setItem('pf_keys',JSON.stringify({p1:KM.p1,p2:KM.p2}));localStorage.setItem('pf_pad',JSON.stringify(PADMAP));}catch(e){}}
function codesFor(ctrl,a){if(ctrl==='solo')return codesFor('p1',a).concat(codesFor('p2',a));const pl=ctrl==='p1'?0:1;return KM[ctrl][a].concat(['G'+pl+':'+a],pl===0?['T:'+a]:[]);}
function readInput(f){if(f.ctrl==='net'){netRead(f);return;}const i=f.inp,h=a=>codesFor(f.ctrl,a).some(c=>keys.has(c)),p=a=>codesFor(f.ctrl,a).some(c=>pressed.has(c));
  i.left=h('left');i.right=h('right');i.up=h('up')||p('up');i.down=h('down');i.punch=p('punch');i.kick=p('kick');i.special=p('special');i.sweep=p('sweep');}
/* comandaments (Gamepad API, disposició estàndard) */
const PADS={n:0,seen:[false,false],prev:[{},{}],btnPrev:[[],[]],last:{i:-1,n:-1},names:[]};
function padPoll(){let gps=[];try{gps=navigator.getGamepads?Array.from(navigator.getGamepads()):[];}catch(e){return;}
  let idx=0;const seen=[false,false];PADS.names=[];
  for(const gp of gps){if(!gp||!gp.connected||idx>1)continue;const pl=idx++;seen[pl]=true;PADS.names.push(gp.id||'');
    const b=i=>!!(gp.buttons[i]&&(gp.buttons[i].pressed||gp.buttons[i].value>.5)),ax=gp.axes||[];
    const st={left:b(14)||ax[0]<-.5,right:b(15)||ax[0]>.5,up:b(12)||ax[1]<-.65,down:b(13)||ax[1]>.6};
    for(const a in PADMAP)for(const bi of PADMAP[a])if(b(bi))st[a]=true;
    for(const a of ACTS)hold('G'+pl+':'+a,!!st[a]);
    const bp=PADS.btnPrev[pl];for(let i=0;i<gp.buttons.length;i++){const v=b(i);if(v&&!bp[i]){PADS.last={i,n:frameNo};initAudio();}bp[i]=v;}
    const pv=PADS.prev[pl],edge=(id,code,v)=>{if(v&&!pv[id]){pressed.add(code);anyKey=true;}pv[id]=v;};
    edge('start','Escape',b(9));
    const menu=!(SCR&&SCR.name==='fight'&&GM&&!GM.paused);
    edge('l','ArrowLeft',menu&&st.left);edge('r','ArrowRight',menu&&st.right);edge('u','ArrowUp',menu&&st.up);edge('d','ArrowDown',menu&&st.down);
    edge('a','Enter',menu&&b(0));edge('b','Escape',menu&&b(1));}
  for(let pl=0;pl<2;pl++)if(PADS.seen[pl]&&!seen[pl])for(const a of ACTS)keys.delete('G'+pl+':'+a);
  PADS.seen=seen;PADS.n=idx;}
addEventListener('gamepadconnected',()=>{initAudio();});
const KEYN={ArrowLeft:'<',ArrowRight:'>',ArrowUp:'^',ArrowDown:'_',Space:'ESPAI',Enter:'ENTER',NumpadEnter:'NUM ENT',ShiftLeft:'MAJ',ShiftRight:'MAJ D',ControlLeft:'CTRL',ControlRight:'CTRL D',AltLeft:'ALT',AltRight:'ALT GR',Tab:'TAB',Backspace:'RETROC',Semicolon:'Ñ',Quote:"'",BracketLeft:'[',BracketRight:']',Comma:',',Period:'.',Slash:'-',Minus:"'",Equal:'¡',Backquote:'º',IntlBackslash:'<>',Backslash:'Ç'};
function keyName(c){if(!c)return'-';if(KEYN[c])return KEYN[c];if(/^Key[A-Z]$/.test(c))return c.slice(3);if(/^Digit\d$/.test(c))return c.slice(5);if(/^Numpad\d$/.test(c))return'NUM'+c.slice(6);return c.replace(/(Left|Right)$/,'').toUpperCase().slice(0,7);}
const PADN=['A','B','X','Y','LB','RB','LT','RT','SELECT','START','L3','R3','^','_','<','>','HOME'];
function padName(i){return PADN[i]||('B'+i);}
const touchEl=document.getElementById('touch');
function hold(k,on){if(on){if(!keys.has(k))pressed.add(k);keys.add(k);}else keys.delete(k);}
touchEl.querySelectorAll('#acts button').forEach(b=>{const k=b.dataset.k;
  const dn=e=>{e.preventDefault();initAudio();hold(k,true);b.classList.add('on');},up=e=>{e.preventDefault();hold(k,false);b.classList.remove('on');};
  b.addEventListener('pointerdown',dn);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);b.addEventListener('contextmenu',e=>e.preventDefault());});
const padEl=document.getElementById('pad'),knob=document.getElementById('knob');let padId=null;
function padMove(e){const r=padEl.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/R,dy=(e.clientY-r.top-R)/R;const L=Math.hypot(dx,dy);if(L>1){dx/=L;dy/=L;}
  knob.style.transform='translate('+(dx*R*.6)+'px,'+(dy*R*.6)+'px)';
  hold('T:left',dx<-.35);hold('T:right',dx>.35);hold('T:up',dy<-.62);hold('T:down',dy>.5);}
function padEnd(e){if(e&&e.pointerId!==padId)return;padId=null;knob.style.transform='';['T:left','T:right','T:up','T:down'].forEach(k=>keys.delete(k));}
padEl.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();padId=e.pointerId;try{padEl.setPointerCapture(e.pointerId);}catch(_){ }padMove(e);});
padEl.addEventListener('pointermove',e=>{if(e.pointerId===padId){e.preventDefault();padMove(e);}});
padEl.addEventListener('pointerup',padEnd);padEl.addEventListener('pointercancel',padEnd);
document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());
/* Botons tàctils: només en mòbils i tauletes (punter principal tàctil). En un ordinador amb pantalla tàctil
   apareixen si es toca la pantalla, i s'amaguen en tornar a fer servir el teclat o el ratolí. */
let isTouch=COARSE;
function setTouchUI(v){if(isTouch===v)return;isTouch=v;document.body.classList.toggle('touchui',v);}
document.body.classList.toggle('touchui',isTouch);
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setTouchUI(true);else if(e.pointerType==='mouse'&&!COARSE)setTouchUI(false);},true);
addEventListener('keydown',()=>{if(!COARSE)setTouchUI(false);},true);

/* ---------------- Sprites d'efectes i attrezzo ---------------- */
const FXS={};
function headCan(d,ex,messy){const k='HC'+ex+(messy?'m':'');if(d[k])return d[k];const b=getHead(d,ex,messy),c=mkc(HDW,HDH);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(b.buffer.slice(0)),HDW,HDH),0,0);return d[k]=c;}
const P_BUST={lean:2,head:0,aF1:4,aF2:12,aN1:-2,aN2:8,lF1:4,lF2:0,lN1:-4,lN2:-2};
function bustCan(d,ex){const k='BC'+(ex||'n');if(d[k])return d[k];sCtx.clearRect(0,0,SPW,SPH);renderChar(d,P_BUST,{ex:ex||'n'});const r=finish(),c=mkc(56,60),x=c2d(c);const kb=bodyK(d),TH=20*kb;
  x.drawImage(sCan,ORX-26,Math.round(ORY-(TH*2+3)-(30.5*kb+35.5)),56,60,0,0,56,60);sCtx.clearRect(r.x,r.y,r.w,r.h);return d[k]=c;}
function initFx(){
  const W=MWH,Yl=M('#ffe24a'),Or=M('#ff8a1e'),Rd=M('#e23a1a'),Bl=M('#9fdcff'),Bl2=M('#3a9be0');
  FXS.hit=[];FXS.blk=[];FXS.dust=[];FXS.bird=[];FXS.gust=[];
  for(let k=0;k<6;k++){const X=70,Y=70,p=k/5,r=7+p*17,off=k*.22;
    const star=(m,rr,th)=>{for(let a=0;a<8;a++){const an=a*PI/4+off,len=rr*(a%2?.6:1),r0=rr*(.15+p*.55);cap(X+Math.cos(an)*r0,Y+Math.sin(an)*r0,th*(1-p*.7),X+Math.cos(an)*len,Y+Math.sin(an)*len,.3,m,3);}};
    star(Rd,r+3,3.6);if(p<.8)disc(X,Y,(1-p)*9+1.5,Rd,3);flush(2);star(Or,r+1.5,2.9);if(p<.8)disc(X,Y,(1-p)*8+1,Or,3);flush(2);star(Yl,r,2.2);if(p<.7)disc(X,Y,(1-p)*7,Yl,3);flush(2);
    if(p<.5){star(W,r*.8,1.5);disc(X,Y,(1-p*1.8)*5.5,W,3);flush(2);}FXS.hit.push(bakeAt(X,Y));}
  for(let k=0;k<5;k++){const X=50,Y=50,p=k/4,r=5+p*11;for(let a=0;a<6;a++){const an=a*PI/3+.3;cap(X+Math.cos(an)*r*.5,Y+Math.sin(an)*r*.5,1.8*(1-p),X+Math.cos(an)*r,Y+Math.sin(an)*r,.3,Bl2,3);}flush(2);
    for(let a=0;a<6;a++){const an=a*PI/3+.3;cap(X+Math.cos(an)*r*.5,Y+Math.sin(an)*r*.5,1.1*(1-p),X+Math.cos(an)*r*.9,Y+Math.sin(an)*r*.9,.2,Bl,3);}if(p<.5)disc(X,Y,(1-p*2)*4,W,3);flush(2);FXS.blk.push(bakeAt(X,Y));}
  {const DU=M('#ddd3c0');for(let k=0;k<6;k++){const X=50,Y=50,p=k/5;for(const q of[[-1,0,6],[1,-.2,5],[-.5,-1,4.5],[.6,-.9,4],[0,-.4,5.5]]){const rr=q[2]*(1-p*.75);if(rr>.7)disc(X+q[0]*(4+p*12),Y+q[1]*(2+p*9)-p*3,rr,DU);}flush(2);FXS.dust.push(bakeAt(X,Y));}}
  {const X=20,Y=40;cap(X,Y,.5,X+42,Y,4.4,Yl,3);flush(2);cap(X+8,Y,.4,X+42,Y,2.8,W,3);flush(2);FXS.smP=bakeAt(X,Y);}
  {const X=60,Y=60;disc(X,Y,27,Yl,3);disc(X-9,Y+2,26,0,0);flush(2);disc(X+1,Y,25,W,3);disc(X-5,Y+1,25,0,0);flush(2);FXS.smK=bakeAt(X,Y);}
  for(let k=0;k<3;k++){const X=40,Y=40,BL=M('#1da1f2'),WG=M('#8fd6ff');
    poly([X-5,Y-1,X-12,Y-4,X-11,Y+3],BL);ell(X,Y,6.2,4.4,BL);disc(X+5,Y-3,3.8,BL);poly([X+8,Y-5,X+13,Y-3,X+8,Y-1],M('#ffb300'));flush(0);
    px(X+6,Y-4,MK);px(X+6,Y-5,MWH);ell(X-1,Y+1.5,3.5,2,M('#d8f0ff'),3);flush(2);
    const wy=[-9,-3,6][k];poly([X-4,Y-1,X+3,Y-1,X-3,Y+wy],WG);flush(0);FXS.bird.push(bakeAt(X,Y));}
  for(let k=0;k<2;k++){const X=20,Y=40;for(let i=0;i<30;i++){const u=i/29,xx=X+u*60,yy=Y+Math.sin(u*PI*2+k*PI)*5*(1-u*.3);disc(xx,yy,2.4*Math.sin(u*PI)+.4,Bl,3);}flush(2);
    for(let i=4;i<26;i++){const u=i/29,xx=X+u*60,yy=Y+Math.sin(u*PI*2+k*PI)*5*(1-u*.3);disc(xx,yy,1.2*Math.sin(u*PI),W,3);}flush(2);FXS.gust.push(bakeAt(X,Y));}
  FXS.lion=mkLion();
  /* llibres */
  FXS.books=['#c0392b','#2e86c1','#27ae60','#e1b12c','#8e44ad','#e67e22'].map(col=>{const CV=M(col),PG=M('#f4efe2');const out=[];
    for(let a=0;a<8;a++){const X=30,Y=30,an=a*PI/4,c=Math.cos(an),s=Math.sin(an),P=(u,v)=>[X+u*c-v*s,Y+u*s+v*c];
      const q=[P(-6,-4),P(6,-4),P(6,4),P(-6,4)];poly([].concat(...q),CV);flush(0);
      const p2=[P(-5,2),P(5,2),P(5,4),P(-5,4)];poly([].concat(...p2),PG);const sp=[P(-6,-4),P(-4.5,-4),P(-4.5,4),P(-6,4)];poly([].concat(...sp),CV,2);flush(2);out.push(bakeAt(X,Y));}
    return out;});
  /* drago */
  {const X=110,Y=160,TR=M('#93826c'),LF=M('#3f8f45');
   cap(X,Y,7,X,Y-48,6,TR);cap(X-9,Y,3,X-4,Y-9,3,TR);cap(X+9,Y,3,X+4,Y-9,3,TR);cap(X,Y-46,5,X-17,Y-66,4,TR);cap(X,Y-46,5,X+17,Y-66,4,TR);cap(X,Y-48,5,X,Y-70,4,TR);cap(X-17,Y-66,3.5,X-29,Y-75,3,TR);cap(X+17,Y-66,3.5,X+29,Y-75,3,TR);
   sMode=1;for(let k=0;k<6;k++){ln(X-4,Y-5-k*7,X-2,Y-10-k*7,TR,2);ln(X+2,Y-8-k*7,X+4,Y-12-k*7,TR,4);}sMode=0;flush(0);
   for(let k=0;k<24;k++){const a=PI+k*PI/23,xx=X+Math.cos(a)*40,yy=Y-79+Math.sin(a)*17;cap(xx,yy,1.8,xx+Math.cos(a)*6,yy+Math.sin(a)*6-1,.4,LF);}
   for(const p of[[-30,-80,11],[-14,-87,12],[2,-91,13],[18,-87,12],[32,-79,11],[-22,-74,9],[24,-73,9],[0,-78,10]])disc(X+p[0],Y+p[1],p[2],LF);
   sMode=1;for(let k=0;k<30;k++){const a=hash(k)*PI*2,r=hash(k+9)*30,xx=X+Math.cos(a)*r*1.25,yy=Y-82+Math.sin(a)*r*.42;ln(xx,yy,xx+2,yy-4,LF,k%2?4:2);}sMode=0;flush(0);FXS.drago=bakeAt(X,Y);}
  /* tele */
  {const X=60,Y=130,WD=M('#7a5230'),DK=M('#2a2a34');cap(X-10,Y,1.6,X-3,Y-30,1.6,DK);cap(X+10,Y,1.6,X+3,Y-30,1.6,DK);rect(X-12,Y-2,5,3,DK);rect(X+8,Y-2,5,3,DK);
   ln(X-5,Y-70,X-17,Y-90,DK,3);ln(X+5,Y-70,X+17,Y-90,DK,3);disc(X-17,Y-91,1.5,MMET);disc(X+17,Y-91,1.5,MMET);flush(0);
   rect(X-23,Y-70,46,42,WD);rect(X-19,Y-66,30,34,DK,3);rect(X+13,Y-66,7,34,M('#5a3c22'),3);disc(X+16.5,Y-60,2.2,MMET);disc(X+16.5,Y-52,2.2,MMET);for(let k=0;k<4;k++)rect(X+14,Y-44+k*3,5,1,DK,3);flush(0);FXS.tv=bakeAt(X,Y);}
  /* cases */
  const hs=(w,h,fn)=>{const c=mkc(w,h);B=c2d(c);fn();return c;};
  FXS.woodB=hs(104,124,()=>{const P=['#a9713d','#b98248','#96602f'];
    for(let i=0;i<10;i++){fr(13+i*8,40,8,84,P[(i*7)%3]);fr(13+i*8,40,1,84,'#6b4421');fr(14+i*8,40,1,84,'#cf9a5c');for(let k=0;k<5;k++)fr(16+i*8+(k%3),48+k*15+(i%4)*3,1,5,'#8a5a2b');}
    fr(24,50,56,74,'#2e1e12');fr(24,50,56,3,'#1c120a');fr(21,47,62,3,'#d9a566');fr(21,47,3,77,'#c48f52');fr(80,47,3,77,'#7a4f26');
    for(let y=0;y<40;y++){const hw=Math.round(8+y*1.15);fr(52-hw,y+2,hw*2,1,(y>>2)%2?'#a0502c':'#8a4324');if(y%4===3)fr(52-hw,y+2,hw*2,1,'#5e2c14');for(let x=52-hw+((y>>2)%2)*4;x<52+hw;x+=8)if(y%4!==3)fr(x,y+2,1,1,'#5e2c14');fr(52-hw,y+2,2,1,'#c9703e');fr(52+hw-2,y+2,2,1,'#5e2c14');}
    fr(4,40,96,3,'#5e2c14');fr(48,0,8,4,'#c9703e');fr(64,8,7,16,'#8d8d94');fr(64,8,7,2,'#b9b9c0');fr(63,6,9,2,'#6e6e76');});
  FXS.woodF=hs(104,124,()=>{const P=['#b98248','#c9925a','#a9713d'];
    for(let k=0;k<6;k++){fr(13,84+k*7,78,7,P[k%3]);fr(13,84+k*7,78,1,'#7a4f26');fr(13,85+k*7,78,1,'#dcae74');for(let i=0;i<6;i++)fr(20+i*13+(k%2)*5,87+k*7,4,1,'#96602f');}
    fr(11,80,82,4,'#e0b47a');fr(11,80,82,1,'#f3d3a0');fr(11,84,82,1,'#7a4f26');fr(13,84,2,40,'#7a4f26');fr(89,84,2,40,'#6b4421');
    fr(18,72,30,9,'#7a4f26');fr(19,73,28,2,'#96602f');for(let i=0;i<7;i++){fr(20+i*4,68-(i%2)*2,3,5,'#3f8f45');fr(20+i*4,66-(i%2)*2,2,2,['#e23a4a','#ffd21e','#ff8ac0'][i%3]);}
    fr(66,92,16,32,'#7a4f26');fr(67,93,14,31,'#96602f');fr(67,93,14,1,'#c9925a');fr(79,108,2,2,'#ffd21e');fr(72,98,4,3,'#5e3a1c');fr(73,101,2,2,'#5e3a1c');});
  FXS.concB=hs(120,128,()=>{fr(8,38,104,90,'#9c9ca2');fr(8,38,2,90,'#bcbcc2');fr(108,38,4,90,'#7c7c84');
    for(let y=0;y<4;y++){fr(8,38+y*23,104,1,'#7c7c84');fr(8,39+y*23,104,1,'#b4b4ba');}for(let x=0;x<5;x++)fr(8+x*26,38,1,90,'#84848c');
    for(let y=0;y<4;y++)for(let x=0;x<5;x++){fr(18+x*26,48+y*23,2,2,'#5e5e66');fr(18+x*26,48+y*23,1,1,'#40404a');}
    for(let k=0;k<7;k++)fr(14+k*15,40,2,10+hash(k)*30,'rgba(70,70,84,.35)');
    fr(28,52,64,76,'#22222a');fr(28,52,64,4,'#14141a');fr(25,49,70,3,'#c4c4ca');fr(25,49,3,79,'#b0b0b6');fr(92,49,3,79,'#6c6c74');
    fr(0,26,120,12,'#8a8a92');fr(0,26,120,2,'#c8c8ce');fr(0,36,120,2,'#5e5e66');for(let k=0;k<8;k++)fr(6+k*15,29,8,1,'#7a7a82');fr(100,6,2,20,'#55555e');});
  FXS.concF=hs(120,128,()=>{fr(8,84,104,44,'#a8a8ae');fr(8,84,104,2,'#d0d0d6');fr(8,86,104,1,'#8c8c94');fr(8,84,2,44,'#c0c0c6');fr(108,84,4,44,'#84848c');fr(8,106,104,1,'#84848c');fr(8,107,104,1,'#bcbcc2');
    for(let x=0;x<5;x++){fr(8+x*26,86,1,20,'#8c8c94');fr(21+x*26,107,1,21,'#8c8c94');}for(let x=0;x<5;x++){fr(18+x*26,94,2,2,'#5e5e66');fr(30+x*26,116,2,2,'#5e5e66');}
    fr(40,92,40,5,'#22222a');fr(40,92,40,1,'#14141a');for(let k=0;k<6;k++)fr(12+k*17,88,2,6+hash(k+3)*16,'rgba(70,70,84,.3)');});
}

/* ---------------- Combat ---------------- */
let GM=null;
const DIFF={easy:{int:.5,agg:.35,blk:.08,sp:.05,dm:.7,dodge:.35},normal:{int:.28,agg:.6,blk:.3,sp:.1,dm:1,dodge:.65},hard:{int:.13,agg:.88,blk:.6,sp:.2,dm:1.1,dodge:.9}};
const WALLL=22,WALLR=STW-22;
function mkF(id,ctrl,side,diff){prep(C[id]);return{id,d:C[id],ctrl,side,wins:0,perfW:[],limitUsed:false,inp:{},ai:ctrl==='cpu'?Object.assign({t:0},DIFF[diff||'normal']):null};}
function resetF(f){f.x=STW/2+(f.side?76:-76);f.y=0;f.vx=0;f.vy=0;f.face=f.side?-1:1;f.st='idle';f.t=0;f.T=rnd()*3;f.hp=100;f.dhp=100;f.en=50;f.cd=2.5;f.atk=null;f.at=0;f.hitDone=false;f.blocking=false;f.guard=0;f.messy=false;f.comp=null;f.sdir=1;
  f.flash=0;f.blink=1+rnd()*3;f.trail=[];f.trT=0;f.hitLow=0;f.land=0;f.usedSp=0;f.dmgTaken=0;
  f.fx={dodge:0,dbl:0,immune:0,house:null,giant:0,resist:0,frozen:0,flag:0,tri:0,gloves:0,banner:0,zen:0,franco:0,outfit:0,pelota:0,limAura:0,hoop:0};f.frz=null;f.hearts=0;f.lhit=[false,false];for(const k in f.inp)f.inp[k]=false;}
function startMatch(cfg){
  const solo=(cfg.a.ctrl==='cpu')!==(cfg.b.ctrl==='cpu');
  const fa=mkF(cfg.a.id,cfg.a.ctrl==='cpu'?'cpu':(solo?'solo':cfg.a.ctrl),0,cfg.diff),fb=mkF(cfg.b.id,cfg.b.ctrl==='cpu'?'cpu':(solo?'solo':cfg.b.ctrl),1,cfg.diff);
  fa.tag=cfg.a.ctrl==='cpu'?'CPU':cfg.a.ctrl==='p2'?'J2':'J1';fb.tag=cfg.b.ctrl==='cpu'?'CPU':(cfg.b.ctrl==='p2'||cfg.b.ctrl==='net')?'J2':'J1';
  GM={cfg,f:[fa,fb],round:1,phase:'intro',pt:0,time:60,proj:[],books:[],ents:[],bw:0,night:0,parts:[],floats:[],events:[],fx:[],shake:0,banner:null,T:0,msg:'',stop:0,cut:null,cam:80,slow:0,zoom:1,wflash:0,excite:0,demo:!!cfg.demo,tod:cfg.demo?'sunset':'day',paused:false};
  fa.o=fb;fb.o=fa;resetF(fa);resetF(fb);
  return GM;
}
function say(x,y,txt,col,big,bub,life){GM.floats.push({x,y,txt,col:col||'#ffffff',t:0,big,bub,life});}
function banner(txt,sub,col){GM.banner={txt,sub,col:col||'#ffd21e',t:1.6};}
function addFx(k,x,y,dir,o){GM.fx.push(Object.assign({k,x,y,dir:dir||1,t:0},o||{}));}
function spark(x,y,c,n,sp){for(let i=0;i<(n||8);i++)GM.parts.push({x,y,vx:(rnd()-.5)*(sp||240),vy:(rnd()-.85)*(sp||240),t:.25+rnd()*.3,c,gr:600,w:2,h:2});}
function later(t,fn){GM.events.push({t,fn});}
function scaleOf(f){const gi=f.fx.giant,gm=f.fx.giantMax||6;return gi>0?1+.5*clamp(Math.min((gm-gi)/.25,gi/.25),0,1):1;}
function atkBox(f){
  const s=scaleOf(f);let b=null,dmg=0,k='';
  if(f.st==='punch'&&f.t>.05&&f.t<.17){b=[8,46,-82,-58];dmg=6;k='punch';}
  else if(f.st==='kick'&&f.t>.09&&f.t<.25){b=[8,58,-62,-28];dmg=8;k='kick';}
  else if(f.st==='slide'&&f.t>.05&&f.t<.4){b=[0,50,-24,0];dmg=9;k='slide';}
  else if(f.st==='jump'&&f.atk==='ap'&&f.at<.3){b=[0,42,-86,-36];dmg=8;k='ap';}
  else if(f.st==='jump'&&f.atk==='ak'&&f.at<.35){b=[0,54,-60,-8];dmg=10;k='ak';}
  if(!b)return null;
  const dir=f.st==='slide'?f.sdir:f.face,x1=f.x+dir*b[0]*s,x2=f.x+dir*b[1]*s;
  const hk=s*heightK(f.d);return{x1:Math.min(x1,x2),x2:Math.max(x1,x2),y1:f.y+b[2]*hk,y2:f.y+b[3]*hk,dmg,k};
}
function hurtBox(f){const s=scaleOf(f),top=(f.st==='crouch'||f.st==='slide')?-60:-100;return{x1:f.x-12*s,x2:f.x+12*s,y1:f.y+top*s*heightK(f.d),y2:f.y};}
function ko(f){f.hp=0;const M=GM;if(M.phase!=='fight')return;const o=f.o;f.st='ko';f.t=0;f.vy=-250;f.vx=-f.face*150;f.fx.house=null;f.fx.giant=0;f.fx.dodge=0;M.phase='ko';M.pt=0;M.msg='ko';M.winner=o;o.wins++;M.perfect=o.dmgTaken<=0;o.perfW.push(M.perfect);
  M.final=o.wins>=2;sfx('ko');M.shake=.5;M.stop=.22;M.slow=M.final?1.3:.7;M.wflash=.3;M.excite=3;M.zx=clamp(f.x-M.cam,100,VW-100);M.zy=GY-50;addFx('ring',f.x,GY+f.y-50,1);}
/* mal directe (especials). Retorna true si ha fet mal */
function hurt(o,dmg,dir,opt){
  const M=GM;if(o.st==='ko'||o.st==='down'||o.st==='getup'||M.phase!=='fight')return false;opt=opt||{};
  if(o.fx.dodge>0){say(o.x,o.y-108,'ESQUIVA!','#9fd3ff');return false;}
  if(o.fx.house||o.fx.immune>0){say(o.x,o.y-108,'IMMUNE!','#9dff9d');sfx('block');addFx('blk',o.x,GY+o.y-56,1);return false;}
  if(o.fx.zen>0){say(o.x,o.y-108,'ZEN','#9fe0ff');return false;}
  if(opt.by===o)dmg*=.5;/* el propi LÍMIT fa la meitat de mal */
  if(o.fx.resist>0)dmg*=.5;if(o.fx.franco>0)dmg*=.5;
  o.hp-=dmg;o.dmgTaken+=dmg;o.flash=.09;
  if(!opt.quiet){o.st='hit';o.t=0;o.vx=(dir||-o.face)*170;o.atk=null;o.hitLow=opt.low?1:0;
    if(opt.knock){o.st='fall';o.vy=-230;o.vx=(dir||-o.face)*95;o.y=Math.min(o.y,-2);say(o.x,o.y-120,'A TERRA!','#ffe24a',1);}}
  const hy=opt.hy!==undefined?opt.hy:GY+o.y-62*scaleOf(o)*heightK(o.d);
  addFx('hit',opt.hx!==undefined?opt.hx:o.x,hy,dir||1);spark(opt.hx!==undefined?opt.hx:o.x,hy,'#ffe24a',6);sfx(dmg>=9?'hit2':'hit');M.shake=Math.max(M.shake,dmg>=9?.22:.12);if(dmg>=9&&M.phase==='fight'&&!M.demo){M.zp=.22;M.zx=clamp(o.x-M.cam,80,VW-80);M.zy=GY-60;addFx('lines',opt.hx!==undefined?opt.hx:o.x,hy,1);for(let i=0;i<6;i++)M.parts.push({x:o.x,y:GY-3,vx:(dir||1)*(40+rnd()*80),vy:-20-rnd()*40,t:.4,c:'#d8d0c0',w:2,h:2,gr:300});}M.stop=Math.max(M.stop,dmg>=9?.1:.065);
  say(o.x+(rnd()-.5)*10,o.y-112,String(Math.round(dmg)),dmg>=12?'#ff6a3a':'#ffe24a',dmg>=12?2:1);
  if(o.hp<=0)ko(o);return true;
}
function applyHit(a,o,dmg,kind,hx,hy){
  const dir=Math.sign(o.x-a.x)||a.face;
  if(o.fx.house){say(o.x,-120,'TOC!','#dddddd');sfx('block');addFx('blk',hx,hy,1);a.st='hit';a.t=0;a.vx=-dir*220;a.atk=null;a.hitLow=0;GM.stop=.05;return;}
  if(o.fx.dodge>0){say(o.x,o.y-108,'ESQUIVA!','#9fd3ff');return;}
  if(o.fx.immune>0){say(o.x,o.y-108,'IMMUNE!','#9dff9d');sfx('block');addFx('blk',hx,hy,1);return;}
  dmg*=(a.fx.dbl>0?2:1)*(a.fx.tri>0?3:1)*(a.fx.franco>0?2:1)*(a.ai?a.ai.dm:1);
  if(o.fx.zen>0){say(o.x,o.y-112,'KARMA!','#9fe0ff',1);addFx('blk',hx,hy,1);hurt(a,dmg,-dir,{hx:a.x,hy:GY+a.y-60});return;}
  if(o.blocking&&o.y>=0&&['idle','walk','crouch'].includes(o.st)&&(kind!=='slide'||o.st==='crouch')){dmg*=.2;o.guard=.28;o.hp-=dmg;o.dmgTaken+=dmg;o.x+=dir*6;a.en=Math.min(100,a.en+3);sfx('block');addFx('blk',hx,hy,1);GM.stop=.04;if(o.hp<=0)ko(o);return;}
  if(hurt(o,dmg,dir,{hx,hy,low:kind==='kick'||kind==='slide',knock:kind==='slide'})){a.en=Math.min(100,a.en+8);if(a.fx.tri>0){shock(hx,hy,1);burst(hx,hy,['#ff2a2a','#ffe24a','#ffffff'],22,260);GM.zp=.3;GM.shake=.3;GM.stop=Math.max(GM.stop,.12);}}
}

/* ---------------- Súper poders ---------------- */
function trySpecial(f){
  const d=f.d,o=f.o,M=GM;
  if(limitReady(f)){doLimit(f);return;}
  if(f.cd>0)return;
  if(f.en<d.cost){say(f.x,f.y-112,'BARRA NO PLENA','#aab0c8');f.cd=.5;return;}
  f.en-=d.cost;f.cd=d.cd;f.st='cast';f.t=0;f.castPose='cast';f.castDur=.5;f.atk=null;sfx('sp');
  if(!f.usedSp){f.usedSp=1;M.cut={f,t:0,dur:.75};sfx('cut');}else banner(d.pw,d.name,d.col);
  fxs({sanchez:'comb',rufian:'birds',nogueras:'magic',colau:'build',montero:'tv',matute:'flag',vaquero:'build2',rego:'flag',valido:'tree',abascal:'wind',graupera:'books',hereu:'super',albiol:'giant',aizcorbe:'flag'}[f.id]);
  const comp=(kind,t)=>{f.comp={kind,t,age:0,x:f.x-40*f.face,y:0,face:f.face};};
  switch(f.id){
    case'sanchez':f.castPose='comb';f.castDur=.75;f.fx.dodge=6;f.messy=false;break;
    case'feijoo':comp('ayuso',6);f.comp.x=f.x+26*f.face;
      later(.45,()=>{if(!f.comp||f.comp.kind!=='ayuso')return;sfx('bark');f.comp.bark=.7;
        if(rnd()<.5){say(f.comp.x+10*f.face,-104,'GUAU! GUAU!','#20202a',0,1);M.proj.push({kind:'bark',x:f.comp.x+16*f.face,y:GY-62,vx:340*f.face,owner:f,dmg:21,t:0});}
        else{f.comp.face=-f.face;say(f.comp.x,-104,'GUAU! A TU!','#c81a2a',0,1);hurt(f,7,-f.face,{quiet:1});freeze(f,3,'stun');}});break;
    case'rufian':for(let i=0;i<3;i++)later(.1+i*.16,()=>{if(f.st==='ko')return;M.proj.push({kind:'bird',x:f.x+22*f.face,y:GY-70+(i-1)*14+f.y,vx:(230+i*36)*f.face,owner:f,dmg:7,t:rnd()});sfx('jump');});break;
    case'nogueras':comp('puigdemont',6);f.fx.dbl=6;later(.55,()=>{if(f.comp){for(let k=0;k<14;k++)M.parts.push({x:f.comp.x+(rnd()-.5)*30,y:GY-20-rnd()*80,vx:(rnd()-.5)*60,vy:-30-rnd()*60,t:.5+rnd()*.5,c:k%2?'#ffd21e':'#ffffff',w:2,h:2,star:1});addFx('dust',f.comp.x,GY-4,1);}});break;
    case'colau':f.fx.house={type:'wood',t:6,age:0};f.st='house';f.vx=0;f.y=0;addFx('dust',f.x-30,GY-2,-1);addFx('dust',f.x+30,GY-2,1);M.shake=.15;break;
    case'montero':comp('tv',6);f.fx.dbl=6;break;
    case'matute':comp('otegi',6);f.fx.dbl=6;break;
    case'vaquero':f.fx.house={type:'conc',t:6,age:0};f.st='house';f.vx=0;f.y=0;addFx('dust',f.x-34,GY-2,-1);addFx('dust',f.x+34,GY-2,1);M.shake=.25;break;
    case'rego':f.fx.flag=6;f.fx.dbl=6;break;
    case'valido':comp('drago',6);f.comp.x=f.x-30*f.face;f.fx.immune=6;addFx('dust',f.comp.x,GY-2,1);break;
    case'graupera':f.castPose='rain';f.castDur=1;f.refund=40;later(.5,()=>bookRain(f));break;
    case'abascal':f.castPose='blow';f.castDur=.8;later(.3,()=>blow(f,o));break;
    case'hereu':comp('super',6);f.comp.x=f.x-260*f.face;f.fx.dbl=6;break;
    case'albiol':f.fx.giant=6;f.fx.giantMax=6;f.fx.dbl=6;M.shake=.2;addFx('ring',f.x,GY-50,1);break;
    case'aizcorbe':comp('abflag',6);f.fx.resist=6;break;
  }
}
const GALEGO=['CARALLO!','BOAS NOITES!','MORRIÑA!','GRAZAS!','LUSCOFUSCO!','RIQUIÑO!'];
function blow(a,o){
  const M=GM;if(a.st==='ko'||M.phase!=='fight')return;
  const dir=a.face;sfx('sp');M.shake=.12;
  for(let i=0;i<54;i++)M.parts.push({x:a.x+dir*(20+rnd()*50),y:GY-90+rnd()*76,vx:dir*(330+rnd()*260),vy:(rnd()-.5)*40,t:.5+rnd()*.5,c:i%3?'#ffffff':'#cfe8ff',w:6+((rnd()*8)|0),h:1});
  for(let i=0;i<10;i++)M.parts.push({x:a.x+dir*(20+rnd()*40),y:GY-80+rnd()*70,vx:dir*(220+rnd()*200),vy:-40+rnd()*60,t:.8+rnd()*.5,c:i%2?'#5fb65a':'#c9a23a',w:2,h:2,gr:120});
  for(let i=0;i<4;i++)addFx('gust',a.x+dir*(24+i*10),GY-86+i*20,dir,{vx:dir*(300+i*40),fr:i%2});
  const msg=(t,c)=>say(o.x,-128,t,c||'#ffffff',1);
  switch(o.id){
    case'sanchez':o.messy=true;msg('DESPENTINAT! (PERÒ NI UNA RASCADA)','#9fd3ff');break;
    case'feijoo':if(o.comp&&o.comp.kind==='ayuso'){o.comp.fly=dir;o.comp.t=1.2;msg('AYUSO SURT VOLANT!');}hurt(o,15,dir);break;
    case'nogueras':if(o.comp&&o.comp.kind==='puigdemont'){msg('PUIGDEMONT LI TORNA LA BUFADA!','#ffd21e');
        for(let i=0;i<34;i++)M.parts.push({x:o.x-dir*30,y:GY-90+rnd()*76,vx:-dir*(330+rnd()*260),vy:(rnd()-.5)*40,t:.5+rnd()*.4,c:'#ffd21e',w:6+((rnd()*8)|0),h:1});
        later(.25,()=>hurt(a,15,-dir));}else hurt(o,15,dir);break;
    case'colau':if(o.fx.house){o.fx.house=null;o.st='idle';msg('CASA ENSORRADA!');for(let i=0;i<46;i++)M.parts.push({x:o.x+(rnd()-.5)*70,y:GY-rnd()*100,vx:dir*(90+rnd()*260),vy:-rnd()*260,t:.6+rnd()*.7,c:['#a9713d','#8a4324','#c9925a'][i%3],gr:650,w:3+((rnd()*5)|0),h:2+((rnd()*3)|0)});M.shake=.35;addFx('dust',o.x,GY-4,dir);addFx('dust',o.x+dir*30,GY-4,dir);}else hurt(o,15,dir);break;
    case'matute':o.fx.dbl=Math.max(o.fx.dbl,10);msg('BILDU ES FA MÉS FORT!','#9dff9d');addFx('ring',o.x,GY-50,1);break;
    case'vaquero':if(o.fx.house){a.fx.frozen=10;msg('EL FORMIGÓ AGUANTA! ABASCAL IMMÒBIL','#9dff9d');}else hurt(o,15,dir);break;
    case'rego':for(let i=0;i<3;i++)later(i*.22,()=>M.proj.push({kind:'word',txt:GALEGO[(rnd()*GALEGO.length)|0],x:a.x+dir*24,y:GY-88+i*20,vx:dir*280,owner:a,dmg:5,t:0}));break;
    case'valido':if(o.comp&&o.comp.kind==='drago'){o.comp.fall=Math.sign(a.x-o.comp.x)||1;o.comp.t=1.7;o.comp.ft=0;o.comp.target=a;o.fx.immune=0;msg('EL DRAGO CAU SOBRE ABASCAL!','#9dff9d');}else hurt(o,15,dir);break;
    default:hurt(o,15,dir);
  }
}

/* ---------------- Pluja de llibres ---------------- */
function bookRain(f){const M=GM;if(f.st==='ko'||M.phase!=='fight')return;M.shake=.1;sfx('sp');
  for(let k=0;k<28;k++)later(k*.085,()=>{if(M.phase!=='fight')return;M.books.push({x:M.cam+12+rnd()*(VW-24),y:-14-rnd()*30,vx:(rnd()-.5)*24,vy:70+rnd()*60,r:rnd()*7,vr:(rnd()-.5)*12,c:(rnd()*6)|0,owner:f,land:0});});}
function updBooks(dt){const M=GM;for(let k=M.books.length-1;k>=0;k--){const b=M.books[k];
  if(b.land){b.land-=dt;if(b.land<=0)M.books.splice(k,1);continue;}
  b.vy+=260*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;let gone=false;
  if(M.phase==='fight')for(const t of M.f){if(t.st==='ko'||t.st==='thrown'||(b.rock&&t===b.owner))continue;const u=hurtBox(t);if(b.x>u.x1-4&&b.x<u.x2+4&&b.y-GY>u.y1&&b.y-GY<u.y2){gone=true;
      if(t===b.owner){const g=Math.min(5,t.refund||0);if(g>0){t.refund-=g;t.en=Math.min(100,t.en+g);say(t.x,t.y-118,'+'+g+' ENERGIA','#7fd0ff');sfx('ui');for(let i=0;i<6;i++)M.parts.push({x:b.x,y:b.y,vx:(rnd()-.5)*80,vy:-40-rnd()*60,t:.4,c:'#7fd0ff',star:1,w:2,h:2});}else{addFx('blk',b.x,b.y,1);}}
      else{hurt(t,b.dmg||5,Math.sign(t.x-b.x)||1,{quiet:1,hx:b.x,hy:b.y});}
      break;}}
  if(!gone&&b.y>=GY-2){b.y=GY-2;b.land=.5;b.vx=0;b.vy=0;addFx('dust',b.x,GY-3,1);if(b.rock){burst(b.x,GY-4,['#ff7a1a','#ffd21e','#6a4a3a'],12,200);M.shake=Math.max(M.shake,.12);}}
  if(gone)M.books.splice(k,1);}}

/* ---------------- Agafar i llançar ---------------- */
function canThrow(f,o){return Math.abs(o.x-f.x)<36*Math.max(scaleOf(f),scaleOf(o))&&o.y>=0&&f.y>=0&&['idle','walk','crouch','punch','sad'].includes(o.st)&&!o.fx.house&&o.fx.immune<=0&&o.fx.dodge<=0&&o.fx.zen<=0&&o.comp?.kind!=='drago'||false;}
function startThrow(f,o){f.st='throw';f.t=0;f.tdir=f.face;f.turned=0;o.throwR=0;f.atk=null;o.st='thrown';o.t=0;o.atk=null;o.vx=0;o.vy=0;o.throwK=0;sfx('block');GM.stop=.06;say(f.x,f.y-124,o.d.f?'AGAFADA!':'AGAFAT!','#ffe24a',1);}
function updThrow(f,dt){const o=f.o,k=f.t,T1=.14,T2=.3,T3=.52,d=f.tdir,s=scaleOf(f);
  if(k>=T1&&!f.turned){f.turned=1;f.face=-d;addFx('dust',f.x+d*6,GY-3,d);sfx('whoosh');}
  if(o.st==='thrown'){let x,y,r;
    if(k<T1){const v=k/T1;x=lerp(32,24,v);y=0;r=0;}
    else if(k<T2){const v=(k-T1)/(T2-T1);x=lerp(24,6,v);y=lerp(0,34,v);r=lerp(0,70,v);}
    else{const v=Math.min(1,(k-T2)/(T3-T2)),e=v*v*(3-2*v);x=lerp(6,-38,e);y=(1-v)*34+30*Math.sin(PI*v);r=lerp(70,270,e);}
    o.x=f.x+d*x*s;o.y=-y*s;o.throwR=r;o.face=-d;
    if(k>=T3){o.x=clamp(f.x-d*38*s,WALLL,WALLR);o.y=0;o.throwR=0;const dmg=14*(f.fx.dbl>0?2:1)*(f.ai?f.ai.dm:1);
      hurt(o,dmg,-d,{quiet:1,hx:o.x,hy:GY-12});if(o.st!=='ko'){o.st='down';o.t=0;o.face=-d;}
      addFx('dust',o.x,GY-3,-d);addFx('dust',o.x-d*26,GY-3,-d);addFx('ring',o.x,GY-8,1);GM.shake=Math.max(GM.shake,.34);GM.stop=Math.max(GM.stop,.09);sfx('hit2');say(o.x,-118,'LLANÇAMENT!','#ff8a3a',1);f.en=Math.min(100,f.en+10);}}
  if(k>.9){f.st='idle';f.t=0;f.turned=0;}}

/* ---------------- IA ---------------- */
function ai(f,dt){
  const A=f.ai,o=f.o,inp=f.inp,dx=o.x-f.x,dist=Math.abs(dx);
  inp.punch=inp.kick=inp.special=false;
  if(f.st==='jump'&&!f.atk&&f.vy>-90&&dist<58&&rnd()<A.agg*dt*10){inp[rnd()<.5?'kick':'punch']=true;}
  {const k=GM.f.indexOf(f);let bu=GM.ents.find(e=>e.type==='bull'&&e.ph==='run'&&!e.done);if(bu&&bu.passed[k===GM.f.indexOf(bu.tgt)?0:1])bu=null;
    if(!bu){bu=GM.ents.find(e=>e.type==='wave'&&!e.hit&&e.age>.2&&(e.back?e.owner:e.tgt)===f);if(bu){bu.ai=bu.ai||{};bu.v=50+190*Math.min(1,bu.age/.7);}}
    if(!bu){const fl=GM.ents.find(e=>e.type==='flame'&&e.tgt===f&&Math.sign(f.x-e.x)===e.dir&&Math.abs(f.x-e.x)<100&&Math.abs(f.x-e.x)>40);
      if(fl){fl.ai=fl.ai||{};if(fl.ai[k]===undefined)fl.ai[k]=rnd()<(A.dodge??.6);if(fl.ai[k]){if(f.y>=0&&f.fx.frozen<=0){inp.up=true;inp.left=inp.right=inp.down=false;}return;}}}
    if(!bu){const vx=GM.ents.find(e=>e.type==='vortex'&&!e.hit&&!(e.pass>0)&&(e.back?e.owner:e.tgt)===f&&e.age>.4);
      if(vx&&Math.abs(f.x-vx.x)<34){vx.ai=vx.ai||{};const key=k+':'+Math.floor(vx.age);if(vx.ai[key]===undefined)vx.ai[key]=rnd()<(A.dodge??.6);if(vx.ai[key]){if(f.y>=0&&f.fx.frozen<=0){inp.up=true;inp.left=inp.right=inp.down=false;}return;}}}
    if(bu){const ah=(f.x-bu.x)*bu.dir;if(ah>0&&(ah-40)/Math.max(bu.v,150)<.28){if(bu.ai[k]===undefined)bu.ai[k]=rnd()<(A.dodge??.6);if(bu.ai[k]){if(f.y>=0&&f.fx.frozen<=0){inp.up=true;inp.left=inp.right=inp.down=false;}return;}}}}
  A.t-=dt;if(A.t>0)return;
  A.t=A.int*(.6+rnd()*.8);
  inp.left=inp.right=inp.up=inp.down=false;
  const tw=dx>0?'right':'left',aw=dx>0?'left':'right';
  if(f.fx.house){if((o.fx.frozen>0||f.fx.house.age>3)&&rnd()<.25)inp.special=true;return;}
  if(limitReady(f)&&rnd()<.6){inp.special=true;return;}
  if(f.cd<=0&&f.en>=f.d.cost&&rnd()<A.sp){
    let ok=!(f.fx.dbl>0||f.fx.immune>0||f.fx.dodge>0||f.fx.resist>0||f.comp);
    if((f.id==='hereu'||f.id==='aizcorbe')&&f.hp<40)ok=false;
    if(f.id==='abascal'&&A.int<.4&&(o.id==='sanchez'||o.id==='matute'||(o.id==='vaquero'&&o.fx.house)||(o.id==='nogueras'&&o.comp)||(o.id==='valido'&&o.comp)))ok=false;
    if((f.id==='rufian'||f.id==='abascal')&&(o.fx.immune>0||o.fx.dodge>0))ok=false;
    if(ok){inp.special=true;return;}
  }
  const threat=['punch','kick','slide'].includes(o.st)||(o.st==='jump'&&o.atk);
  if(threat&&dist<72&&rnd()<A.blk){inp[aw]=true;return;}
  if((o.fx.house||o.fx.immune>0||o.fx.dodge>0)&&o.fx.frozen<=0){if(dist<110)inp[aw]=true;return;}
  if(dist>62){inp[tw]=true;if(rnd()<.14)inp.up=true;else if(dist<125&&rnd()<A.agg*.3){inp.down=true;inp.kick=true;}}
  else if(dist<34&&rnd()<A.agg*.35)inp.punch=true;
  else if(rnd()<A.agg){const k=rnd();if(k<.4)inp.punch=true;else if(k<.72)inp.kick=true;else if(k<.86){inp.down=true;inp.kick=true;}else{inp.up=true;if(rnd()<.6)inp[tw]=true;}}
  else if(rnd()<.45)inp[aw]=true;
}

/* ---------------- Actualització ---------------- */
function updF(f,dt){
  const M=GM,o=f.o,i=f.inp,fx=f.fx;f.T+=dt;f.t+=dt;
  for(const k of['dodge','dbl','immune','giant','resist','frozen','flag','tri','gloves','banner','zen','franco','outfit','pelota','limAura','hoop'])if(fx[k]>0)fx[k]=Math.max(0,fx[k]-dt);
  if(f.cd>0)f.cd=Math.max(0,f.cd-dt);if(f.guard>0)f.guard-=dt;if(f.land>0)f.land-=dt;
  f.blink-=dt;if(f.blink<-.12)f.blink=1.5+rnd()*3.5;
  f.en=Math.min(100,f.en+4*dt);
  if(fx.house){fx.house.t-=dt;fx.house.age+=dt;if(fx.house.t<=0||(i.special&&fx.house.age>.5)){fx.house=null;if(f.st==='house')f.st='idle';addFx('dust',f.x,GY-4,1);}}
  if(f.comp){const c=f.comp;c.t-=dt;c.age+=dt;if(c.bark>0)c.bark-=dt;
    if(c.fly){c.x+=c.fly*420*dt;c.y-=200*dt;c.rot=(c.rot||0)+dt*500*c.fly;}
    else if(c.kind==='drago'){if(c.fall){c.ft+=dt;if(c.ft>.55&&c.target){const tg=c.target;c.target=null;M.shake=.4;addFx('dust',c.x+c.fall*60,GY-4,c.fall);addFx('dust',c.x+c.fall*90,GY-4,c.fall);if(Math.abs(tg.x-c.x)<220)hurt(tg,15,c.fall);}}}
    else{const tx=c.kind==='ayuso'?f.x+26*f.face:c.kind==='super'?f.x-16*f.face:f.x-40*f.face;c.x+=(tx-c.x)*Math.min(1,dt*(c.kind==='super'?3:5));if(c.kind!=='ayuso')c.face=f.face;}
    if(c.t<=0){if(!c.fly&&c.kind!=='super'&&c.kind!=='drago')addFx('dust',c.x,GY-4,1);f.comp=null;}}
  f.blocking=false;
  const grav=1100;
  if(f.st==='ko'){f.vy+=grav*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;if(f.y>=0){f.y=0;if(f.vy>160){f.vy*=-.32;f.vx*=.5;addFx('dust',f.x-f.face*20,GY-3,-f.face);M.shake=Math.max(M.shake,.15);}else{f.vy=0;f.vx*=Math.pow(.001,dt);}}}
  else if(f.st==='win'||f.st==='sad'){}
  else if(f.st==='house'){}
  else if(f.st==='throw')updThrow(f,dt);
  else if(f.st==='prejump'){if(f.t>.05){f.st='jump';f.t=0;f.vy=-415;f.vx=f.pjv||0;f.atk=null;sfx('jump');addFx('dust',f.x,GY-3,f.face);}}
  else if(f.st==='zen'){if(fx.zen<=0){f.st='idle';f.t=0;}}
  else if(f.st==='pelota')updPelota(f,dt);
  else if(f.st==='hoop')updHoop(f,dt);
  else if(f.st==='thrown'){}
  else if(f.st==='fall'){f.vy+=grav*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;if(f.y>=0&&f.t>.08){f.y=0;f.vy=0;f.st='down';f.t=0;addFx('dust',f.x,GY-3,f.face);addFx('dust',f.x-f.face*30,GY-3,-f.face);M.shake=Math.max(M.shake,.18);sfx('hit2');}}
  else if(f.st==='down'){if(f.t>.8){f.st='getup';f.t=0;}}
  else if(f.st==='getup'){if(f.t>.28){f.st='idle';f.t=0;}}
  else if(f.st==='hit'){f.x+=f.vx*dt;f.vx*=Math.pow(.02,dt);if(f.y<0||f.vy<0){f.vy+=grav*dt;f.y=Math.min(0,f.y+f.vy*dt);}if(f.t>.27&&f.y>=0){f.st='idle';f.t=0;}}
  else if(f.st==='cast'){if(f.y<0){f.vy+=grav*dt;f.y=Math.min(0,f.y+f.vy*dt);}if(f.t>f.castDur){f.st='idle';f.t=0;}}
  else if(f.st==='punch'){if(f.t>.28){f.st='idle';f.t=0;}}
  else if(f.st==='kick'){if(f.t>.4){f.st='idle';f.t=0;}}
  else if(f.st==='slide'){f.x+=f.sdir*270*dt*(1-f.t/.62);if(rnd()<dt*30)M.parts.push({x:f.x-f.sdir*10,y:GY-2,vx:-f.sdir*40,vy:-30-rnd()*40,t:.3,c:'#ddd3c0',w:2,h:2});if(f.t>.48){f.st='idle';f.t=0;}}
  else if(f.st==='jump'){f.vy+=grav*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;if(f.atk)f.at+=dt;
    if(!f.atk&&fx.frozen<=0){if(i.punch){f.atk='ap';f.at=0;f.hitDone=false;sfx('whoosh');addFx('ring',f.x,GY+f.y-60,1);}else if(i.kick){f.atk='ak';f.at=0;f.hitDone=false;sfx('whoosh');addFx('ring',f.x,GY+f.y-40,1);}}
    if(f.y>=0){f.y=0;f.st='idle';f.t=0;f.atk=null;f.land=.09;addFx('dust',f.x,GY-3,f.face);}}
  else if(fx.frozen>0){f.st='idle';}
  else if(M.phase==='fight'){
    f.face=o.x>=f.x?1:-1;const back=f.face>0?i.left:i.right;f.blocking=back;
    if(i.special)trySpecial(f);
    else if((i.kick&&i.down)||i.sweep){f.st='slide';f.t=0;f.hitDone=false;f.sdir=i.left?-1:i.right?1:f.face;sfx('whoosh');addFx('dust',f.x-f.sdir*8,GY-3,-f.sdir);}
    else if(i.punch&&canThrow(f,o))startThrow(f,o);
    else if(i.punch){f.st='punch';f.t=0;f.hitDone=false;sfx('whoosh');}
    else if(i.kick){f.st='kick';f.t=0;f.hitDone=false;sfx('whoosh');}
    else if(i.up){f.st='prejump';f.t=0;f.pjv=(i.left?-1:i.right?1:0)*150;f.atk=null;}
    else if(i.down){f.st='crouch';}
    else if(i.left||i.right){f.st='walk';f.x+=(i.left?-1:1)*(back?90:118)*dt;if(rnd()<dt*5)M.parts.push({x:f.x-f.face*6,y:GY-2,vx:-(i.left?-1:1)*25,vy:-12-rnd()*10,t:.35,c:'#d8d0c0',w:2,h:2});}
    else f.st='idle';
  }else if(['walk','crouch'].includes(f.st))f.st='idle';
  f.x=clamp(f.x,Math.max(WALLL,M.cam+16),Math.min(WALLR,M.cam+VW-16));
  /* estela */
  const tr=fx.dodge>0||f.st==='slide'||(f.st==='jump'&&(f.atk||Math.abs(f.vx)>1))||(f.st==='thrown'&&f.o.t>.28)||(f.st==='punch'&&f.t>.05&&f.t<.13)||(f.st==='kick'&&f.t>.09&&f.t<.2)||(f.st==='throw'&&f.t>.3&&f.t<.5);
  f.trT-=dt;if(tr&&f.trT<=0){f.trT=.045;const po=fighterPose(f);f.trail.push({x:f.x,y:f.y+po.hop,face:po.face,p:po.p,o:po.o,sc:scaleOf(f),t:.22});}
  for(let k=f.trail.length-1;k>=0;k--)if((f.trail[k].t-=dt)<=0)f.trail.splice(k,1);
}
function setTod(M){M.tod=M.demo?'sunset':TIMES[(M.round-1)%3];}
function updGame(dt){
  const M=GM,[a,b]=M.f;
  if(M.paused){return;}
  M.T+=dt;
  if(M.shake>0)M.shake-=dt;if(M.zp>0)M.zp-=dt;if(M.wflash>0)M.wflash-=dt;if(M.excite>0)M.excite-=dt;if(M.banner&&(M.banner.t-=dt)<=0)M.banner=null;
  for(const f of M.f){f.dhp+=(f.hp-f.dhp)*Math.min(1,dt*5);if(f.flash>0)f.flash-=dt;}
  /* partícules, textos i efectes sempre vius */
  for(let k=M.parts.length-1;k>=0;k--){const p=M.parts[k];p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.gr)p.vy+=p.gr*dt;if(p.conf){p.vx+=Math.sin(M.T*6+p.ph)*60*dt;if(p.y>GY+20)p.t=0;}if((p.t-=dt)<=0)M.parts.splice(k,1);}
  for(let k=M.floats.length-1;k>=0;k--){const p=M.floats[k];p.t+=dt;if(p.t>(p.life||(p.big===1||p.bub?1.7:.8)))M.floats.splice(k,1);}
  for(let k=M.fx.length-1;k>=0;k--){const e=M.fx[k];e.t+=dt;if(e.vx)e.x+=e.vx*dt;if(e.t>(e.k==='ring'?.45:e.k==='gust'?.5:e.k==='dust'?.36:.3))M.fx.splice(k,1);}
  if(M.cut){M.cut.t+=dt;M.cut.f.t=Math.min(.14,M.cut.f.t+dt);M.cut.f.T+=dt;if(M.cut.t>=M.cut.dur){M.cut=null;M.wflash=.12;}return;}
  if(M.stop>0){M.stop-=dt;return;}
  if(M.slow>0){M.slow-=dt;dt*=.3;}
  M.pt+=dt;
  if(M.phase==='ko'){const tz=M.pt<1.1?(M.final?1.16:1.08):1;M.zoom+=(tz-M.zoom)*Math.min(1,dt*(tz>1?14:3));}else if(M.phase!=='done')M.zoom=1;
  for(const f of M.f){if(f.ctrl==='cpu'){if(M.phase==='fight')ai(f,dt);}else if(!M.demo)readInput(f);}
  if(M.phase==='intro'){if(M.pt>1.9){M.phase='fight';M.msg='';sfx('bell');}}
  for(const f of M.f)updF(f,dt);
  if(M.phase==='intro')for(const f of M.f){const home=STW/2+(f.side?76:-76),k=ease(M.pt/.8);f.x=home+(f.side?1:-1)*140*(1-k);f.st=M.pt<.8?'walk':'idle';f.face=f.side?-1:1;}
  const ct=clamp((a.x+b.x)/2-VW/2,0,STW-VW);M.cam+=(ct-M.cam)*Math.min(1,dt*7);
  if(M.phase==='fight'){
    M.time-=dt;
    for(const f of M.f){const o=f.o,hb=atkBox(f);if(hb&&!f.hitDone&&o.st!=='ko'&&o.st!=='down'&&o.st!=='getup'&&o.st!=='thrown'){const u=hurtBox(o);
      if(hb.x1<u.x2&&hb.x2>u.x1&&hb.y1<u.y2&&hb.y2>u.y1){f.hitDone=true;const hx=clamp((Math.max(hb.x1,u.x1)+Math.min(hb.x2,u.x2))/2,u.x1,u.x2),hy=GY+(Math.max(hb.y1,u.y1)+Math.min(hb.y2,u.y2))/2;applyHit(f,o,hb.dmg,hb.k,hx,hy);}}}
    /* col·lisió entre cossos */
    if(a.y>-30&&b.y>-30&&a.st!=='ko'&&b.st!=='ko'&&a.st!=='throw'&&b.st!=='throw'){const d=b.x-a.x,min=34;if(Math.abs(d)<min){const p=(min-Math.abs(d))/2*(d>=0?1:-1);
      if(!a.fx.house)a.x-=p*(b.fx.house?2:1);if(!b.fx.house)b.x+=p*(a.fx.house?2:1);a.x=clamp(a.x,WALLL,WALLR);b.x=clamp(b.x,WALLL,WALLR);}}
    for(let k=M.events.length-1;k>=0;k--){const e=M.events[k];if((e.t-=dt)<=0){M.events.splice(k,1);e.fn();}}
    for(let k=M.proj.length-1;k>=0;k--){const p=M.proj[k],o=p.owner.o;p.x+=p.vx*dt;p.t+=dt;let dead=p.x<M.cam-60||p.x>M.cam+VW+60;
      if(!dead&&M.phase==='fight'&&o.st!=='down'&&o.st!=='getup'&&o.st!=='thrown'){const u=hurtBox(o),py=p.y-GY;if(p.x>u.x1-6&&p.x<u.x2+6&&py>u.y1&&py<u.y2+2){dead=true;
        if(p.kind==='word')hurt(o,p.dmg,Math.sign(p.vx),{hx:p.x,hy:p.y});else applyHit(p.owner,o,p.dmg,'proj',p.x,p.y);}}
      if(dead)M.proj.splice(k,1);}
    if(M.phase==='fight'&&M.time<=0){M.time=0;M.phase='ko';M.pt=0;M.excite=2;
      if(Math.abs(a.hp-b.hp)<.5){M.msg='draw';M.winner=null;M.final=false;}else{M.msg='time';M.winner=a.hp>b.hp?a:b;M.winner.wins++;M.perfect=M.winner.dmgTaken<=0;M.winner.perfW.push(M.perfect);M.final=M.winner.wins>=2;const l=M.winner.o;l.st='sad';l.t=0;l.fx.house=null;}}
  }
  if(M.phase==='ko'){M.events.length=0;
    const w=M.winner;if(w&&M.pt>.8&&w.st!=='win'&&w.y>=0&&w.st!=='ko'){w.st='win';w.t=0;w.fx.house=null;sfx('win');if(M.final&&!M.demo)musPlay('win');
      const cols=[w.d.col,'#ffffff','#ffd21e',w.d.col];for(let k=0;k<(M.final?90:40);k++)M.parts.push({x:M.cam+rnd()*VW,y:-10-rnd()*120,vx:(rnd()-.5)*30,vy:50+rnd()*50,t:5,c:cols[k%4],w:2+(k%2),h:2+((k>>1)%2),conf:1,ph:rnd()*6});}
    if(M.perfect&&!M.perfSnd&&M.pt>1.15){M.perfSnd=1;sfx('win');sfx('ui2');M.wflash=.18;}
    if(M.pt>(M.final?4:3.2)+(M.perfect?1.1:0)){if(w&&M.final){endMatch(w);return;}
      M.round++;if(M.round>=3&&!M.demo)musPlay('fight3');M.perfect=false;M.perfSnd=0;M.books.length=0;M.ents.length=0;M.bw=0;M.night=0;M.phase='intro';M.pt=0;M.time=60;M.proj.length=0;M.parts.length=0;M.winner=null;M.msg='';setTod(M);resetF(a);resetF(b);M.cam=80;}}
  updBooks(dt);updEnts2(dt);updEnts(dt);if(M.phase==='fight')limFx(dt);
  /* flames del doble de mal */
  for(const f of M.f)if(f.fx.dbl>0&&rnd()<dt*34)M.parts.push({x:f.x+(rnd()-.5)*30,y:GY+f.y-rnd()*50,vx:(rnd()-.5)*14,vy:-60-rnd()*60,t:.45,c:rnd()<.5?'#ff7a1a':'#ffd21e',w:2,h:2});
}
function endMatch(w){const M=GM,cfg=M.cfg;if(M.ended)return;M.ended=1;cfg.onEnd(w.side,w,M);}
