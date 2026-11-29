/* ---------------- Personatges ---------------- */
const SKA='#f0c39c',SKB='#e5b188',SKC='#f6d2b4';
const C={
sanchez:{cm:190,name:'Sánchez',party:'PSOE',col:'#e30613',skin:SKB,hair:'#2e2c33',hair2:'#8f8f99',style:'coiffed',jaw:'square',nose:2,brow:2,smile:2,age:1,suit:'#263a6a',shirt:'#ffffff',tie:'#c8102e',
  pw:'El pentinat',pd:'Es pentina i esquiva tots els atacs durant 6 s.'},
feijoo:{cm:178,name:'Feijóo',party:'PP',col:'#1d8fe0',skin:SKC,hair:'#b2b4bc',hair2:'#d8d9de',style:'side',jaw:'long',nose:2,brow:1,browc:'#7a7a82',age:2,smile:2,suit:'#1b2544',shirt:'#eef3fa',tie:'#1d6b52',
  pw:'Ayuso borda',pd:'Treu Ayuso a bordar: 50% fa mal al rival, 50% et borda a tu i et deixa immòbil.'},
rufian:{cm:177,name:'Rufián',party:'ERC',col:'#f5a800',skin:SKB,hair:'#1c1b1f',style:'quiff',jaw:'oval',nose:1,brow:2,smile:1,beard:'trim',bc:'#2a221e',suit:'#2b52a8',shirt:'#18181c',turtle:1,pants:'#22242c',
  pw:'Tuits',pd:'Envia 3 ocells piuladors contra el rival.'},
nogueras:{cm:168,name:'Nogueras',party:'JUNTS',col:'#00b5a5',f:1,skin:SKA,hair:'#d6b47c',hair2:'#7a5a3a',style:'long',len:27,center:1,jaw:'pointed',smile:2,top:'knit',suit:'#d8c6a6',shirt:'#d8c6a6',pants:'#2e2c3a',lip:'#c4506a',
  pw:'Truc de màgia',pd:'Puigdemont surt de sota una estelada: doble de mal 6 s.'},
colau:{cm:163,name:'Colau',party:'Frente Amplio',short:'F. Amplio',col:'#d6246e',f:1,skin:SKA,hair:'#cfc8b6',hair2:'#a39a86',style:'pixie',jaw:'round',smile:2,age:1,suit:'#efede6',shirt:'#ffffff',scarf:1,pants:'#2e3440',lip:'#c47a7a',
  pw:'Casa de fusta',pd:'Construeix una casa de fusta i es protegeix 6 s.'},
montero:{cm:164,name:'Montero',party:'Podemos',col:'#7a34a0',f:1,skin:SKB,hair:'#2c1d16',style:'bob',len:19,part:1,jaw:'pointed',smile:2,ear:'#e0b040',suit:'#c6aede',shirt:'#f6f0fa',pants:'#3a2f4a',lip:'#c23a52',
  pw:'Iglesias TV',pd:'Pablo Iglesias surt per la tele: doble de mal 6 s.'},
matute:{cm:178,name:'Matute',party:'EH Bildu',col:'#3fae6a',skin:SKA,hair:'#c9c9cd',style:'buzz',jaw:'oval',nose:1,brow:1,browc:'#8a8a90',age:1,smile:1,top:'shirt',suit:'#9cb5da',shirt:'#9cb5da',pants:'#3a4252',
  pw:'Otegi i la ikurriña',pd:'Otegi oneja la ikurriña: doble de mal 6 s.'},
vaquero:{cm:162,name:'Vaquero',party:'PNB',col:'#1f8a3b',f:1,skin:SKC,hair:'#1c181a',style:'curly',jaw:'oval',smile:2,age:1,ear:'#d8d8e0',top:'blouse',suit:'#f4f4f2',shirt:'#f4f4f2',pants:'#3f5f94',lip:'#c8102e',
  pw:'Casa de formigó',pd:'Casa de formigó amb ikurriña: invencible 6 s.'},
rego:{cm:172,name:'Rego',party:'BNG',col:'#5aa7dd',skin:SKA,hair:'#4a4038',style:'bald',jaw:'round',nose:1,brow:1,browc:'#4a4038',age:1,beard:'full',bc:'#8c7e6e',top:'sweater',collar:'#e8e8ec',suit:'#7a2e2c',shirt:'#7a2e2c',pants:'#3a3a44',
  pw:'A estreleira',pd:'Oneja la bandera gallega: doble de mal 6 s.'},
valido:{cm:163,name:'Valido',party:'Coalición Canaria',short:'CC',col:'#e0b400',f:1,skin:SKB,hair:'#b8935a',hair2:'#7a5a36',style:'wavy',len:24,jaw:'oval',age:1,smile:1,top:'blouse',suit:'#24a050',shirt:'#24a050',pants:'#e9e4d6',lip:'#c4506a',
  pw:'El drago',pd:'Planta un drago: immune 6 s.'},
abascal:{cm:180,name:'Abascal',party:'VOX',col:'#63be21',skin:SKB,hair:'#3a3532',hair2:'#8e8a86',style:'swept',jaw:'square',nose:1,brow:2,angry:1,age:1,beard:'big',bc:'#5e5853',bc2:'#aaa49e',suit:'#232a40',shirt:'#ffffff',tie:'#7a1e2e',broad:1,
  pw:'La bufada del llop',pd:'Bufa com el llop: l\'efecte depèn del rival.'},
hereu:{cm:182,name:'Hereu',party:'PSOE',col:'#e30613',skin:SKC,hair:'#a4a4aa',style:'thin',jaw:'round',fat:1,nose:1,brow:1,browc:'#7a7a80',smile:1,age:2,suit:'#3a3e48',shirt:'#c4d8ee',tie:'#1e2a5a',
  pw:'Súper Sánchez',pd:'Sánchez arriba amb capa de superheroi: doble de mal 6 s.'},
albiol:{cm:201,name:'Albiol',party:'PP',col:'#1d8fe0',skin:SKA,hair:'#4a4a52',hair2:'#9a9aa2',style:'side',jaw:'long',nose:2,brow:2,browc:'#3a3a40',age:1,glasses:'rect',gcol:'#6a4426',suit:'#1e2c52',shirt:'#c4d8ee',tie:'#1c2440',broad:1,
  pw:'Gegant',pd:'Es torna gegant i fa el doble de mal 6 s.'},
aizcorbe:{cm:175,name:'Aizcorbe',party:'VOX',col:'#63be21',skin:SKC,hair:'#e6e6e8',style:'receding',jaw:'oval',nose:1,brow:1,browc:'#9a9aa0',age:2,smile:1,glasses:'round',gcol:'#7a4a2a',suit:'#243566',shirt:'#cfe0f2',tie:'#2e5aa8',
  pw:'Abascal i la bandera',pd:'Surt Abascal amb la bandera: rep la meitat de mal 6 s.'},
graupera:{cm:180,name:'Graupera',party:'Alhora',col:'#5a5cf0',skin:SKB,hair:'#9a8a80',style:'bald',jaw:'oval',nose:1,brow:1,browc:'#3a3028',smile:2,age:1,beard:'full',bc:'#4e4844',bc2:'#a49e98',glasses:'rect',gcol:'#3e2618',top:'shirt',suit:'#f4f4f0',shirt:'#f4f4f0',pants:'#2c303c',
  pw:'Pluja de llibres',pd:'Fa ploure llibres: els que li cauen li tornen energia, els que toquen el rival li treuen vida.'},
/* secundaris */
/* Ayuso segons foto: melena ondulada castanya amb reflexos, llavis vermells, brusa texana blau clar */
ayuso:{name:'Ayuso',f:1,skin:SKA,hair:'#4a2a1c',hair2:'#7e4c2e',style:'wavy',len:22,part:1,jaw:'pointed',smile:2,top:'blouse',suit:'#93b2d8',shirt:'#93b2d8',pants:'#2c3142',lip:'#c8102e'},
/* Puigdemont segons foto: serrell gris fosc, ulleres rodones de pasta transparent, vestit gris fosc, camisa blau cel i corbata blau marí */
puigdemont:{name:'Puigdemont',skin:SKA,hair:'#55504c',hair2:'#8e8a86',style:'mop',jaw:'round',nose:2,brow:1,browc:'#4a4644',smile:0,age:2,glasses:'round',gcol:'#c8b8a0',suit:'#2e2e34',shirt:'#9cbde4',tie:'#1e2440',pin:'#ffd21e'},
/* Iglesias segons foto: cabell curt fosc, perilla i bigoti amb canes, arracades, polo negre amb vores vermelles */
iglesias:{name:'Iglesias',skin:SKB,hair:'#2e241e',style:'short',jaw:'oval',nose:2,brow:2,browc:'#2e241e',age:1,smile:1,beard:'goatee',bc:'#5e4c40',ear:'#20202a',top:'polo',trim:'#c8202e',suit:'#18181c',shirt:'#18181c',pants:'#2b3a5a'},
/* Otegi segons foto: cabell curt castany fosc amb canes, cara allargada, nas marcat, arracada, americana grisa i samarreta negra */
otegi:{name:'Otegi',skin:SKA,hair:'#4a3e36',hair2:'#8a8078',style:'short',jaw:'long',nose:2,brow:2,browc:'#3a302a',age:2,smile:1,ear:'#d8d8e0',suit:'#6c6c70',shirt:'#1a1a1e',pants:'#2a2a32'}
};
C.aznar={name:'Aznar',skin:SKA,hair:'#4a3e36',hair2:'#8a8078',style:'swept',jaw:'long',nose:2,brow:2,browc:'#3a302a',age:2,smile:2,suit:'#4a4e58',shirt:'#dce6f2',tie:'#3a3e48'};
C.franco={name:'Franco',skin:'#e8d0b4',hair:'#3a3632',style:'receding',jaw:'round',fat:1,nose:1,brow:2,browc:'#2a2622',age:2,beard:'mous',bc:'#2a2622',suit:'#6b6a4a',shirt:'#c8c4b0',tie:'#5a5a3e',pants:'#5a5a3e',pin:'#c8a030'};
/* Junqueras segons foto: cabell curt fosc, barba plena blanca i grisa, americana blau marí i camisa blanca oberta */
C.junqueras={name:'Junqueras',skin:SKA,hair:'#3e342e',style:'short',jaw:'round',fat:1,nose:2,brow:2,browc:'#3a302a',age:2,smile:1,beard:'full',bc:'#8a827a',bc2:'#dcd8d2',suit:'#1e2a4a',shirt:'#ffffff',open:1};
C.sanchezR=Object.assign({},C.sanchez,{suit:'#d4141c',shirt:'#d4141c',tie:null,top:'sweater',pants:'#2a3a5a'});
C.albiolJ=Object.assign({},C.albiol,{suit:'#0b8a3e',shirt:'#0b8a3e',tie:null,top:'jersey',tank:1,shorts:1,pants:'#141418',num:'7'});
for(const k in C)C[k].id=k;
/* alçades en cm: Sánchez, Albiol, Feijóo i Rufián segons la premsa; Abascal i Montero segons fòrums d'alçades;
   la resta són estimacions a partir de fotos. El cap no s'escala (caricatura): l'alçada canvia cames, tors i braços. */
const ALL=['sanchez','feijoo','rufian','nogueras','colau','montero','matute','vaquero','rego','valido','abascal','graupera','hereu','albiol','aizcorbe'];
/* tots els súper poders necessiten la barra plena i tenen 10 s d'espera */
for(const id of ALL){C[id].cost=100;C[id].cd=10;}
function sameParty(a,b){return !!(a&&b&&C[a]&&C[b]&&C[a].party===C[b].party);}
const MW=M('#f6f2ea'),MK=M('#1a1622'),MWH=M('#ffffff'),MRED=M('#8a1c26'),MWOOD=M('#8a6238'),MMET=M('#8d93a3');
function prep(d){if(d.M)return d.M;const pants=d.dress?d.skin:(d.pants||d.suit);
  return d.M={skin:M(d.skin,'skin'),hair:M(d.hair),hair2:M(d.hair2||d.hair),beard:M(d.bc||d.hair),stub:M(mixHex(d.skin,d.bc||d.hair,.42),'skin'),shave:M(mixHex(d.skin,d.hair,.3),'skin'),
    suit:M(d.suit),suitB:M(litHex(d.suit,.74)),pants:d.dress?M(d.skin,'skin'):M(pants),pantsB:d.dress?M(litHex(d.skin,.86),'skin'):M(litHex(pants,.74)),
    shirt:M(d.shirt||d.suit),tie:d.tie?M(d.tie):0,shoe:M(d.f?'#3a2230':'#231a16'),lip:M(d.lip||'#b0605a'),eye:M(d.eye||'#3a2414'),brow:M(d.browc||litHex(d.hair,.7)),pin:M(d.pin||d.col||'#ffd21e'),beard2:M(d.bc2||d.bc||d.hair),gl:d.gcol?M(d.gcol):0,ear:d.ear?M(d.ear):0,trim:M(d.trim||'#ffffff'),collar:M(d.collar||d.shirt||'#ffffff')};}

/* ---------------- Banderes ---------------- */
const FLC={};function FM(h){return FLC[h]||(FLC[h]=M(h));}
/* sigles de 3x5 píxels centrades a la bandera; y0 = fila superior */
const FTX={H:'101101111101101',B:'110101110101110',I:'111010010010111',L:'100100100100111',D:'110101101101110',U:'101101101101111',P:'111101111100100',S:'111100111001111',O:'111101101101111',E:'111100110100111',R:'110101110101101',C:'111100100100111'};
function flagTxt(str,i,j,w,y0){const W=str.length*4-1,x0=Math.round((w-W)/2),yy=j-Math.round(y0),xx=i-x0;if(yy<0||yy>4||xx<0||xx>=W||xx%4===3)return false;
  const g=FTX[str[(xx/4)|0]];return !!g&&g[yy*3+xx%4]==='1';}
/* estrella de cinc puntes dibuixada píxel a píxel (5x5, escalada si la bandera és gran); (cx,cy) = centre */
const STAR5=['00100','11111','01110','01010','10001'];
function star5(i,j,cx,cy,sc){const n=5*sc,l=Math.round(cx-n/2),t=Math.round(cy-n/2),u=Math.floor((i-l)/sc),v=Math.floor((j-t)/sc);return u>=0&&u<5&&v>=0&&v<5&&STAR5[v][u]==='1';}
function flagCol(k,i,j,w,h){
  if(k==='ikur'){if(Math.abs(i-w/2+.5)<2.1||Math.abs(j-h/2+.5)<2.1)return'#ffffff';const d=i*h/w;if(Math.abs(j-d)<2.3||Math.abs(j-(h-1-d))<2.3)return'#0a8a3a';return'#d52b1e';}
  {const dx=i-w/2+.5,dy=j-h/2+.5,ax=Math.abs(dx),ay=Math.abs(dy);
  const star=(cx,cy,r)=>{const x=i-cx,y=j-cy;return Math.abs(x)+Math.abs(y)<r*1.3&&(Math.abs(x)<r*.45||Math.abs(y)<r*.45||Math.abs(x)+Math.abs(y)<r*.85);};
  if(k==='rep')return j<h/3?'#c60b1e':j<h*2/3?'#ffc400':'#6a2a7a';
  if(k==='lgtb')return['#e40303','#ff8c00','#ffed00','#008026','#004dff','#750787'][Math.min(5,Math.floor(j*6/h))];
  if(k==='can')return i<w/3?'#ffffff':i<w*2/3?'#0768a9':'#ffcc00';
  if(k==='pp'){if(Math.abs(dy+2-ax*.45)<1.3&&ax<w*.34)return'#1d8fe0';if(ay<1&&ax<1)return'#1d8fe0';return'#ffffff';}
  /* PSOE: rosa blanca a dalt i les sigles a sota, com a les banderes dels mítings */
  if(k==='psoe'){const rr=Math.hypot(i-w/2+.5,j-h*.24);if(rr<2.4)return rr<1?'#e30613':'#ffffff';if(flagTxt('PSOE',i,j,w,h*.52))return'#ffffff';return'#e30613';}
  if(k==='vox'){const top=-h*.32,yy=dy-top;if(yy>=0&&yy<h*.64&&Math.abs(ax-(h*.64-yy)*.42)<1.2)return'#ffffff';return'#5aa832';}
  /* EH Bildu: el nom en verd (Pantone 2240) sobre blanc, en dues línies */
  if(k==='bildu'){if(flagTxt('EH',i,j,w,h*.08)||flagTxt('BILDU',i,j,w,h*.55))return'#00a88f';return'#ffffff';}
  if(k==='junts'){if((Math.abs(dx-2)<1&&dy>-h*.3&&dy<h*.15)||(Math.hypot(dx+.5,dy-h*.15)<3&&Math.hypot(dx+.5,dy-h*.15)>1.6&&dy>h*.12))return'#ffffff';return'#00b5a5';}
  /* EAJ-PNB: cercle amb una ona vermella a dalt i una de verda a baix, separades per una franja blanca, i el text eaj/pnv */
  if(k==='pnv'){const cx=w*.34,cy=h/2-.5,r=h*.42,x=i-cx,y=j-cy;
    if(x*x+y*y<=r*r){const s=y+Math.sin(x/r*PI)*r*.32;if(Math.abs(s)<r*.2)return'#ffffff';return s<0?'#be1824':'#046e44';}
    const tx=i-w*.68;if(tx>=0&&tx<w*.26&&((Math.abs(j-h*.36)<1.1)||(Math.abs(j-h*.66)<1.1))&&((tx|0)%3!==2))return'#1c1c19';return'#ffffff';}
  /* ERC: estrella blanca petita i les sigles */
  if(k==='erc'){if(star(w/2-.5,h*.22,2.4))return'#ffffff';if(flagTxt('ERC',i,j,w,h*.5))return'#ffffff';return'#f5a800';}
  if(k==='alhora'){const yy=dy+h*.32;if(yy>=0&&yy<h*.64&&(Math.abs(ax-yy*.42)<1.1||(Math.abs(dy-h*.08)<.7&&ax<yy*.42)))return'#ffffff';return'#5a5cf0';}
  if(k==='fem'){const r=Math.hypot(dx,dy+2.2);if(Math.abs(r-h*.2)<.9)return'#ffffff';if(ax<.8&&dy>h*.02&&dy<h*.4)return'#ffffff';if(ay-h*.3<.8&&Math.abs(dy-h*.28)<.8&&ax<2.5)return'#ffffff';return'#7a2a9a';}
  if(k==='podemos'){const r=Math.hypot(dx,dy);if(r<=h*.42&&r>=h*.25)return'#ffffff';return'#6b2d8b';}}
  if(k==='gal'){const sc=Math.max(1,Math.round(h/13));if(star5(i,j,w/2,h/2,sc))return'#d4141c';if(Math.abs(j-i*h/w)<h*.23)return'#3a9be0';return'#ffffff';}
  if(k==='fra'){const b=Math.round(h/4);if(Math.abs(i-w*.36)<4&&Math.abs(j-h/2+.5)<3.2||(Math.abs(i-w*.36)<7&&Math.abs(j-h/2+1.5)<1.2))return'#26222a';return(j<b||j>=h-b)?'#c60b1e':'#ffc400';}
  if(k==='esp'){const b=Math.round(h/4);if(j>=b&&j<h-b&&Math.abs(i-w*.3)<2&&Math.abs(j-h/2+.5)<2)return'#a8322a';return(j<b||j>=h-b)?'#c60b1e':'#ffc400';}
  if(k==='eu'){const dx=i-w/2+.5,dy=j-h/2+.5,r=Math.hypot(dx,dy*1.15);return(Math.abs(r-h*.3)<1&&((Math.atan2(dy,dx)/PI*6+12.25)%1)<.5)?'#ffd21e':'#1e3fae';}
  if(k==='est'){const d=Math.abs(j-h/2+.5),sc=Math.max(1,Math.round(h/13));if(i<(h/2-d)*1.1+(star5(i,j,h*.2+.5,h/2,sc)?2:0)){return star5(i,j,h*.2+.5,h/2,sc)?'#ffffff':'#1e4fc4';}return((j*9/h)|0)%2?'#c60b1e':'#ffd21e';}
  return'#ffffff';
}
/* bandera onejant dins del sprite actual; (x,y) cantonada del pal, dir sentit */
function flagSp(k,x,y,T,w,h,dir){x=Math.round(x);y=Math.round(y);dir=dir||1;
  for(let i=0;i<w;i++){const ph=T*8-i*.42,oy=Math.round(Math.sin(ph)*2.2*(i/w)),c=Math.cos(ph),t=i<2?3:c>.45?4:c<-.5?2:3;
    for(let j=0;j<h;j++){const xx=x+dir*i,yy=y+j+oy;if(xx<2||yy<2||xx>SPW-3||yy>SPH-3)continue;sMat[yy*SPW+xx]=FM(flagCol(k,i,j,w,h));sTn[yy*SPW+xx]=t;}}
  bb(Math.max(2,Math.min(x,x+dir*w)),Math.max(2,y-3),Math.min(SPW-3,Math.max(x,x+dir*w)),Math.min(SPH-3,y+h+3));}
/* bandera onejant amb memòria cau: cada fase de l'onada (16 per període) i cada tint es rasteritzen una sola vegada */
const FLAGIMG={};
function flagImg(k,T,w,h,fx,mode){
  const N=16,PER=PI*2/8,ph=((Math.floor(T/PER*N)%N)+N)%N,key=k+'|'+w+'|'+h+'|'+ph+'|'+(mode|0)+'|'+(fx&&fx.tint?fx.tint.join(','):'');
  const e=FLAGIMG[key];if(e!==undefined)return e;
  flagSp(k,20,20,ph*PER/N,w,h,1);flush(mode|0);const r=finish(fx);if(!r)return FLAGIMG[key]=null;
  const c=mkc(r.w,r.h);c.getContext('2d').drawImage(sCan,r.x,r.y,r.w,r.h,0,0,r.w,r.h);
  return FLAGIMG[key]={c:c,dx:r.x-20,dy:r.y-20};}
function drawFlag(g,k,T,w,h,fx,mode,x,y){const e=flagImg(k,T,w,h,fx,mode);if(e)g.drawImage(e.c,x+e.dx,y+e.dy);}

/* ---------------- Caps (caricatures) ---------------- */
const HX=17,HY=18,HDW=52,HDH=64,HPX=HX+9,HPY=HY+25;
const HEADS={};
function getHead(d,ex,messy){const k=d.id+'|'+ex+(messy?'m':'');return HEADS[k]||(HEADS[k]=paintHead(d,ex,messy));}
function paintHead(d,ex,messy){
  const m=prep(d),S=m.skin,H=m.hair,H2=m.hair2,BD=m.beard,BR=m.brow,st=d.style,X=HX,Y=HY,age=d.age||0,f=d.f,jw=d.jaw||'oval',lg=jw==='long'?2:0;
  const longish=st==='long'||st==='bob'||st==='wavy',len=d.len||(st==='bob'?16:24),hiL=(x1,y1,x2,y2,t)=>{sMode=1;ln(X+x1,Y+y1,X+x2,Y+y2,H,t||4);sMode=0;};
  /* --- cabell del darrere --- */
  if(longish){ell(X+4,Y+10,10.5,12.5,H);rect(X-6,Y+10,15,len-2,H);ell(X+1.5,Y+len+4,7.5,5,H);rect(X+19,Y+3,5,Math.min(len,17),H);ell(X+21.5,Y+3+Math.min(len,17),2.5,3.5,H);
    if(st==='wavy'){for(let k=0;k<6;k++){disc(X-6+(k%2?-1.5:1),Y+12+k*((len-6)/5),3.4,H);}disc(X+23,Y+12,2.6,H);disc(X+22,Y+18,2.6,H);}
    sMode=1;ln(X-3,Y+13,X-3,Y+len+5,H,4);ln(X+1,Y+18,X+1,Y+len+6,H,2);if(st==='wavy')for(let k=0;k<5;k++)ln(X-5,Y+14+k*4,X-2,Y+16+k*4,H,2);sMode=0;}
  else if(st==='curly'){ell(X+3,Y+9,10,10.5,H);for(const q of[[-6,6,4],[-7,12,3.8],[-5,17,3.6],[-1,19,3.4],[3,18,3],[-3,2,4]])disc(X+q[0],Y+q[1],q[2],H);}
  else if(st==='pixie'){ell(X+3.5,Y+9,9.5,10.5,H);ell(X-1,Y+15,5,4,H);}
  else if(st==='mop'){ell(X+3,Y+11,8.5,11,H);}
  flush(0);
  /* --- crani i cara --- */
  ell(X+11,Y+10.5,11.5,11,S);
  const J={square:[3,23,8,20,26.5],oval:[5,23,10.5,18.5,26.5],pointed:[6,22,12.5,17,26.5],round:[3,22.5,8,19.5,25.5],long:[4,24.5,10,19,28.5]}[jw];
  poly([X,Y+10,X+1,Y+18,X+J[0],Y+J[1],X+J[2],Y+J[4],X+J[3],Y+J[4],X+21,Y+20+lg,X+22.5,Y+12],S);
  if(jw==='round'){ell(X+8,Y+18.5,6.5,5.5,S);ell(X+16,Y+20,5,4.5,S);}
  if(jw==='square'){rect(X+4,Y+20,15,5,S);}
  if(d.fat){ell(X+7,Y+19.5,8,6.5,S);ell(X+15,Y+22,6.5,4.6,S);}
  ell(X+2.3,Y+13.5,2.3,3.3,S);
  const ns=d.nose|0;
  if(ns>=2){poly([X+19,Y+11,X+24.4,Y+16.6,X+19,Y+18.4],S);}else if(ns===1){poly([X+19,Y+12,X+23.6,Y+16.4,X+19,Y+18],S);}else{poly([X+20,Y+13,X+23,Y+16.3,X+20,Y+17.6],S);}
  sMode=1;rect(X-1,Y+5,4,14,S,2);poly([X+1,Y+18,X+4,Y+18,X+8,Y+26+lg,X+4,Y+26+lg],S,2);rect(X+12,Y+23+lg,6,1,S,2);ell(X+2.3,Y+13.5,1.5,2.5,S,3);
  if(st==='bald'||st==='receding'||st==='thin'){ln(X+8,Y+1,X+14,Y,S,4);ln(X+10,Y+2,X+15,Y+1,S,4);}
  if(d.fat){ln(X+9,Y+22,X+13,Y+24,S,2);ln(X+5,Y+19,X+7,Y+21,S,2);}
  sMode=0;
  px(X+2,Y+12,S,4);px(X+2,Y+13,S,1);px(X+3,Y+14,S,1);
  if(st==='bald'){sMode=3;sFilt=S;rect(X-1,Y+4,7,7,m.shave);rect(X-1,Y+10,2,8,m.shave);rect(X+5,Y+9,1,4,m.shave);sMode=0;sFilt=0;}
  /* --- barba --- */
  const bd=d.beard;
  if(bd==='full'||bd==='big'||bd==='trim'){sMode=3;sFilt=S;const t=bd==='trim'?1:0;
    poly([X+2,Y+12+t,X+6,Y+14+t,X+11,Y+18+t,X+11,Y+31,X+2,Y+31],BD);rect(X+11,Y+18+t,13,13,BD);rect(X+12,Y+17+t,8,1,BD);
    if(bd==='full'&&d.bc2){sFilt=BD;for(let v=14;v<31;v+=2)for(let u=2+(v%4?1:0);u<24;u+=3)if(hash(u*7+v*13)>.45)px(X+u,Y+v,m.beard2,3);px(X+14,Y+28,m.beard2,3);px(X+16,Y+29,m.beard2,3);px(X+18,Y+28,m.beard2,3);sFilt=S;}
    if(bd==='trim'){sFilt=BD;for(let v=16;v<29;v+=3)for(let u=4+(v%2?2:0);u<22;u+=4)px(X+u,Y+v,BD,2);ell(X+6,Y+16,3,2,S);}
    sMode=0;sFilt=0;
    if(bd==='big'){ell(X+13,Y+27.5+lg,8.5,4.2,BD);ell(X+7,Y+25+lg,5,4,BD);
      sMode=3;sFilt=BD;ell(X+14,Y+28+lg,6.5,3.2,m.beard2);rect(X+11,Y+24+lg,9,2,m.beard2);
      for(let k=0;k<7;k++)px(X+6+k*2,Y+22+(k%3),m.beard2,3);sMode=0;sFilt=0;}}
  else if(bd==='goatee'){sMode=3;sFilt=S;rect(X+12,Y+18,8,2,BD);rect(X+12,Y+20,2,3,BD);rect(X+18,Y+20,2,3,BD);rect(X+11,Y+23,10,7,BD);sMode=0;sFilt=0;}
  else if(bd==='mous'){sMode=3;sFilt=S;rect(X+13,Y+18,7,1,BD);sMode=0;sFilt=0;}
  else if(bd==='stubble'){sMode=3;sFilt=S;for(let v=14;v<30;v+=2)for(let u=3+(v%4?1:0);u<23;u+=3)px(X+u,Y+v,m.stub,2);sMode=0;sFilt=0;}
  /* --- ulls --- */
  const K=MK,W=MW,E=m.eye,lash=f?1:0;
  if(ex==='blink'){rect(X+9,Y+13,4,1,K,3);rect(X+17,Y+13,3,1,K,3);}
  else if(ex==='win'){px(X+9,Y+13,K);px(X+10,Y+12,K);px(X+11,Y+12,K);px(X+12,Y+13,K);px(X+17,Y+13,K);px(X+18,Y+12,K);px(X+19,Y+12,K);px(X+20,Y+13,K);}
  else if(ex==='hit'){px(X+9,Y+11,K);px(X+10,Y+12,K);px(X+11,Y+13,K);px(X+10,Y+14,K);px(X+9,Y+15,K);px(X+20,Y+11,K);px(X+19,Y+12,K);px(X+18,Y+13,K);px(X+19,Y+14,K);px(X+20,Y+15,K);}
  else if(ex==='ko'){for(let k=0;k<3;k++){px(X+9+k,Y+11+k,K);px(X+11-k,Y+11+k,K);px(X+17+k,Y+11+k,K);px(X+19-k,Y+11+k,K);}}
  else{const nar=ex==='atk'||ex==='blow'?1:0,sq=(d.smile===2&&!nar)?1:0;
    rect(X+9,Y+12+nar,4,2-nar,W,3);rect(X+11,Y+12+nar,2,2-nar,E,3);rect(X+9-lash,Y+11+nar,4+lash,1,K,3);if(!nar)px(X+12,Y+12,K);
    rect(X+17,Y+12+nar,3,2-nar,W,3);rect(X+18,Y+12+nar,2,2-nar,E,3);rect(X+17,Y+11+nar,3+lash,1,K,3);if(!nar)px(X+19,Y+12,K);
    if(sq){rect(X+9,Y+14,4,1,S,1);rect(X+17,Y+14,3,1,S,1);}
    if(f){px(X+8,Y+10,K);}
    if(age>=2){rect(X+9,Y+15,4,1,S,2);rect(X+17,Y+15,3,1,S,2);px(X+22,Y+13,S,2);px(X+22,Y+14,S,2);}}
  const bt=d.brow||1,ang=(d.angry||ex==='atk'||ex==='blow')?1:0,sad=ex==='hit'||ex==='ko'?1:0,by=Y+9+(ex==='win'?-1:0);
  if(f){rect(X+8,by-1,2,1,BR,3);rect(X+9,by-2,4,1,BR,3);rect(X+17,by-2,3,1,BR,3);rect(X+20,by-1,1,1,BR,3);}
  else{for(let t=0;t<bt;t++){ln(X+8,by-t-(ang?1:0)+(sad?1:0),X+13,by-t+(ang?1:0)-(sad?1:0),BR,3);ln(X+16,by-t+(ang?1:0)-(sad?1:0),X+20,by-t-(ang?1:0)+(sad?1:0),BR,3);}}
  if(f){px(X+15,Y+16,S,2);px(X+16,Y+17,S,2);px(X+19,Y+15,S,4);}
  else{rect(X+15,Y+11,1,5,S,2);px(X+15,Y+16,S,2);rect(X+16,Y+17,3,1,S,1);px(X+15,Y+17,S,2);px(X+20,Y+14,S,4);px(X+21,Y+15,S,4);if(ns>=2){px(X+19,Y+18,S,2);px(X+22,Y+17,S,2);}}
  if(age>=1&&!f&&!bd){px(X+13,Y+18,S,2);px(X+12,Y+19,S,2);px(X+12,Y+20,S,2);}
  if(age>=2){rect(X+10,Y+5,8,1,S,2);}
  /* --- boca --- */
  const LP=f?m.lip:(bd==='big'||bd==='full'||bd==='trim'?MK:S),lt=f?3:1,my=Y+21+lg;
  if(ex==='win'){rect(X+12,my-1,7,2,W,3);rect(X+12,my+1,7,1,LP,f?3:1);px(X+11,my-1,K);px(X+19,my-1,K);px(X+11,my-2,LP,lt);px(X+19,my-2,LP,lt);rect(X+12,my-2,7,1,LP,lt);}
  else if(ex==='hit'||ex==='ko'){rect(X+13,my-1,5,4,MRED,3);rect(X+13,my-1,5,1,W,3);rect(X+13,my-2,5,1,LP,lt);if(ex==='ko'){rect(X+15,my+2,2,2,M('#e8707a'),3);}}
  else if(ex==='shout'){rect(X+12,my-2,7,5,MRED,3);rect(X+12,my-2,7,1,W,3);rect(X+13,my+2,5,1,M('#e8707a'),3);rect(X+12,my-3,7,1,LP,lt);}
  else if(ex==='atk'){rect(X+12,my-1,7,2,W,3);rect(X+12,my-2,7,1,K,3);rect(X+12,my+1,7,1,K,3);px(X+14,my,K);px(X+16,my,K);px(X+18,my-1,K);}
  else if(ex==='blow'){const BB=(bd==='full'||bd==='big'||bd==='trim')?BD:S;ell(X+19,Y+19,4.5,4.2,BB);if(bd==='big'){sMode=3;sFilt=BD;ell(X+19,Y+20,3,2.4,m.beard2);sMode=0;sFilt=0;}rect(X+21,my-1,3,3,MRED,3);px(X+22,my,K);sMode=1;ln(X+16,Y+17,X+20,Y+16,S,4);sMode=0;}
  else if(d.smile===2){rect(X+12,my-1,8,2,W,3);rect(X+12,my-2,8,1,LP,lt);rect(X+13,my+1,6,1,LP,lt);px(X+11,my-2,LP,lt);px(X+20,my-2,LP,lt);if(f)rect(X+13,my+2,6,1,LP,4);}
  else if(d.smile){rect(X+12,my,7,1,LP,lt);px(X+11,my-1,LP,lt);px(X+19,my-1,LP,lt);if(f)rect(X+13,my+1,5,1,LP,4);}
  else{rect(X+12,my,7,1,LP,lt);if(f){rect(X+13,my+1,5,1,LP,4);px(X+12,my,LP,2);}else if(d.angry){px(X+12,my+1,S,1);px(X+18,my+1,S,1);}}
  if(f&&ex!=='hit'&&ex!=='ko'){px(X+7,Y+17,S,2);px(X+8,Y+18,M('#f0a0a0','skin'),3);px(X+7,Y+18,M('#f0a0a0','skin'),3);}
  flush(0);
  /* --- cabell del davant --- */
  if(st==='short'){ell(X+10.5,Y+.5,12.3,3.7,H);rect(X-2,Y+1,8,6,H);rect(X-2,Y+6,3,11,H2);rect(X-2,Y+1,3,6,H);rect(X+5,Y+7,1,5,H2);
    hiL(3,-1,13,-2);hiL(6,1,15,0,2);}
  else if(st==='side'){ell(X+10.5,Y+.2,12.4,4,H);rect(X-2,Y+1,8,6,H);rect(X-2,Y+6,3,11,H2);rect(X+5,Y+7,1,5,H2);
    poly([X+6,Y-3,X+16,Y-4.5,X+23,Y-1.5,X+23,Y+2.5,X+17,Y+1.5,X+10,Y+2.5],H);
    sMode=1;ln(X+7,Y-3,X+8,Y+1,H,2);ln(X+9,Y-3,X+21,Y-2,H,4);ln(X+10,Y-1,X+22,Y+1,H,4);ln(X+12,Y+1,X+20,Y+1,H,2);ln(X-1,Y+3,X+4,Y+3,H2,4);sMode=0;}
  else if(st==='quiff'){ell(X+10.5,Y+.5,12.2,3.6,H);rect(X-2,Y+1,7,6,H);rect(X-2,Y+6,3,10,H);rect(X+4,Y+7,1,5,H);
    poly([X+6,Y-2,X+13,Y-7,X+20,Y-7.5,X+24.5,Y-4,X+23.5,Y+1.5,X+12,Y+1],H);
    sMode=1;ln(X+9,Y-4,X+19,Y-7,H,4);ln(X+12,Y-2,X+23,Y-4,H,4);ln(X+14,Y,X+23,Y-1,H,2);sMode=0;}
  else if(st==='buzz'){ell(X+10.5,Y+1.2,12,3.4,H);rect(X-2,Y+2,7,6,H);rect(X-2,Y+7,3,8,H);rect(X+20,Y+1,3,3,H);
    sMode=1;for(let v=-1;v<14;v+=2)for(let u=-1+(v%4?1:0);u<22;u+=3)px(X+u,Y+v,H,(u+v)%2?4:2);sMode=0;}
  else if(st==='coiffed'){ell(X+10.5,Y-.5,12.5,4.8,H);ell(X+17,Y-2,6.5,4.6,H);rect(X-2,Y+1,3,5,H);rect(X-2,Y+3,8,5,H2);rect(X-2,Y+7,3,10,H2);rect(X+5,Y+8,1,4,H2);
    hiL(4,-3,12,-5);hiL(13,-4,21,-3);hiL(8,-1,18,0,2);sMode=1;ln(X,Y+4,X+5,Y+4,H2,4);sMode=0;}
  else if(st==='swept'){ell(X+10,Y,12.6,4.4,H);poly([X+10,Y+2,X+21,Y+2,X+16.5,Y+6],H);rect(X-2,Y+1,8,7,H);rect(X-2,Y+6,3,11,H2);rect(X+4,Y+8,2,6,H2);
    hiL(2,0,14,-3);hiL(6,2,17,-1,2);sMode=1;ln(X-1,Y+4,X+5,Y+3,H2,4);ln(X+1,Y+6,X+4,Y+6,H2,4);sMode=0;}
  else if(st==='receding'){ell(X+3,Y+2.5,6.5,4.6,H);rect(X-2,Y+3,8,5,H);rect(X-2,Y+7,3,10,H);rect(X+5,Y+8,1,4,H);hiL(0,1,6,0);}
  else if(st==='thin'){ell(X+3,Y+3.5,6.5,4.2,H);rect(X-2,Y+4,8,4,H);rect(X-2,Y+7,3,10,H);rect(X+5,Y+8,1,4,H);
    cap(X+5,Y,1.3,X+12,Y-3,.7,H);cap(X+8,Y-1,1.3,X+16,Y-3,.7,H);cap(X+11,Y,1.1,X+19,Y-1,.6,H);cap(X+3,Y+1,1.2,X+8,Y-2,.6,H);hiL(0,2,5,1);}
  else if(st==='pixie'){ell(X+10.5,Y-.3,13,5,H);rect(X-3,Y+1,9,11,H);rect(X+4,Y+9,2,5,H);
    poly([X+5,Y-3,X+23.5,Y-.5,X+23.5,Y+4,X+19,Y+3,X+13,Y+7,X+9,Y+5,X+6,Y+6],H);
    sMode=1;ln(X+4,Y-2,X+15,Y-5,H,4);ln(X+9,Y,X+22,Y+1,H,4);ln(X+12,Y+3,X+18,Y+2,H,2);ln(X-1,Y+3,X-1,Y+10,H2,2);ln(X+2,Y+2,X+2,Y+9,H2,4);sMode=0;}
  else if(st==='curly'){for(const q of[[0,2,4.6],[4,-2,4.6],[9,-3.5,4.8],[14,-3,4.5],[19,-1.5,4.2],[22.5,2,3],[-2,7,4.2],[-2,12,3.8],[1,14,3.2],[11,1,3],[17,1.5,2.6],[6,2,3.2]])disc(X+q[0],Y+q[1],q[2],H);
    sMode=1;for(let k=0;k<34;k++){const u=-4+hash(k*3.1)*28,v=-6+hash(k*7.7)*20,t=k%3;px(X+u,Y+v,H,t===0?4:t===1?2:1);px(X+u+1,Y+v,H,t===0?4:2);}sMode=0;}
  else if(longish){ell(X+10,Y-.5,13,4.4,H);rect(X-3,Y+1,7,len+1,H);ell(X+.5,Y+len+2,4.2,4,H);
    if(d.center){poly([X+3,Y-1,X+12,Y-3.5,X+8,Y+6,X+5,Y+12],H);poly([X+12,Y-3.5,X+24,Y+.5,X+24,Y+12,X+21.5,Y+5],H);px(X+12,Y-3,S,3);px(X+12,Y-2,S,2);}
    else if(d.part){poly([X+4,Y-1,X+15,Y-3,X+8,Y+6,X+4,Y+10],H);poly([X+15,Y-3,X+23,Y+1,X+23,Y+7,X+21,Y+5],H);px(X+14,Y-3,H,1);px(X+15,Y-2,H,1);}
    else{poly([X+4,Y-1,X+11,Y-2,X+7,Y+7,X+4,Y+10],H);poly([X+11,Y-3,X+23,Y+1,X+23,Y+6,X+20,Y+4],H);px(X+11,Y-3,H,1);px(X+11,Y-2,H,1);}
    if(st==='wavy'){disc(X+1,Y+len,3,H);disc(X-1,Y+len-6,3,H);}
    hiL(1,0,9,-3);hiL(13,-3,21,0);hiL(-1,5,-1,len);hiL(2,9,2,len+2,2);
    if(d.hair2){sMode=3;sFilt=H;ell(X+11,Y-2,10,2.2,H2);rect(X+5,Y-1,3,4,H2);sMode=0;sFilt=0;}}
  else if(st==='mop'){ell(X+10.5,Y-.5,13.5,6,H);rect(X+3,Y+2,20,5,H);for(let u=5;u<23;u+=2)px(X+u,Y+7,H,0);rect(X-3,Y+2,8,14,H);ell(X+1,Y+15,4.6,3.5,H);
    hiL(2,-2,12,-5);hiL(10,-1,20,-2);hiL(7,3,19,4,2);hiL(-1,6,-1,14);}
  if(messy){cap(X+3,Y-3,1.6,X-1,Y-10,.5,H);cap(X+9,Y-4,1.6,X+9,Y-12,.5,H);cap(X+15,Y-4,1.6,X+19,Y-11,.5,H);cap(X+20,Y-2,1.4,X+27,Y-5,.5,H);cap(X-1,Y+2,1.4,X-7,Y-1,.5,H);cap(X+13,Y+2,2,X+21,Y+8,1,H);}
  if(st!=='bald')castSh(S);
  flush(1);
  /* --- ulleres i arracades --- */
  const gl=d.glasses;
  if(gl){const G=m.gl||(gl==='thin'?MMET:MK),r=gl==='round'?1:0;
    rect(X+8+r,Y+10,7-2*r,1,G,3);rect(X+8+r,Y+15,7-2*r,1,G,3);rect(X+8,Y+10+r,1,6-2*r,G,3);rect(X+14,Y+10+r,1,6-2*r,G,3);
    rect(X+16+r,Y+10,6-r,1,G,3);rect(X+16+r,Y+15,6-r,1,G,3);rect(X+16,Y+10+r,1,6-2*r,G,3);rect(X+22-r,Y+10+r,1,6-2*r,G,3);
    if(gl==='rect'&&m.gl){rect(X+8,Y+11,7,1,G,2);rect(X+16,Y+11,6,1,G,2);}
    px(X+15,Y+11,G);rect(X+2,Y+11,6,1,G,3);if(gl!=='thin'){px(X+10,Y+12,MWH,3);px(X+18,Y+12,MWH,3);}}
  if(m.ear){const E2=m.ear;px(X+2,Y+17,E2,4);px(X+1,Y+18,E2,3);px(X+3,Y+18,E2,3);px(X+1,Y+19,E2,3);px(X+3,Y+19,E2,2);px(X+2,Y+20,E2,2);}
  flush(2);
  return grab(0,0,HDW,HDH);
}

