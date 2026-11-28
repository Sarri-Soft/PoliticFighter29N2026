/* ---------------- Música (seqüenciador chiptune propi) ---------------- */
const MUS={on:true,cur:null,tr:null,step:0,next:0,gain:null,pulse:null,noise:null};
try{if(localStorage.getItem('pf_music')==='0')MUS.on=false;}catch(e){}
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midi(t){const m=/^([A-G])([#b]?)(\d)$/.exec(t);return 12*(+m[3]+1)+NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);}
function chordOf(n){const m=/^([A-G][#b]?)(m?)$/.exec(n),r=NOTE[m[1][0]]+(m[1][1]==='#'?1:m[1][1]==='b'?-1:0);return{root:r,tones:[0,m[2]?3:4,7].map(i=>r+i)};}
function mkTrack(o){
  const L=o.lead.join(' ').split(/\s+/),n=L.length,lead=new Array(n).fill(null);
  for(let i=0;i<n;i++){const t=L[i];if(t==='.'||t==='-')continue;let d=1;while(i+d<n&&L[i+d]==='-')d++;lead[i]={m:midi(t),d};}
  return Object.assign({},o,{lead,len:n,ch:o.chords.map(chordOf)});}
const TRACKS={
 fight:mkTrack({bpm:150,loop:1,bass:'drive',arp:'16',lead:[
  'A4 - - C5 - - E5 - D5 - C5 - B4 - C5 -','A4 - - - - - F4 - A4 - C5 - F5 - E5 -','D5 - - B4 - - G4 - D5 - - - B4 - D5 -','E5 - - - - - - - . . E5 D5 B4 - G4 -',
  'A4 - - C5 - - E5 - D5 - C5 - B4 - C5 -','A4 - - - - - F4 - A4 - C5 - F5 - E5 -','D5 - - B4 - - G4 - D5 - - - B4 - D5 -','E5 - - - - - - - - - - - . . . .',
  'F5 - - E5 - - D5 - A4 - D5 - F5 - A5 -','G5 - - E5 - - C5 - E5 - - - A4 - C5 -','B4 - - G#4 - - E4 - B4 - D5 - E5 - G#5 -','B5 - - - - - - - E5 - - - G#4 - B4 -'],
  chords:['Am','F','G','Em','Am','F','G','Em','Dm','Am','E','E'],
  drums:['x.h.S.hkx.hkS.hh','x.h.S.hkx.hkS.hh','x.h.S.hkx.hkS.hh','x.h.S.hkx.S.SSSS']}),
 menu:mkTrack({bpm:116,loop:1,bass:'march',arp:'8',lead:[
  'E5 - - - D5 - C5 - G4 - - - C5 - E5 -','A5 - - - G5 - E5 - C5 - - - E5 - - -','F5 - - - E5 - D5 - C5 - - - A4 - C5 -','D5 - - - - - - - G4 - B4 - D5 - - -',
  'E5 - - - D5 - C5 - G4 - - - C5 - E5 -','A5 - - - B5 - C6 - B5 - A5 - G5 - - -','F5 - - - A5 - - - G5 - F5 - E5 - D5 -','C5 - - - - - - - . . . . . . . .'],
  chords:['C','Am','F','G','C','Am','F','C'],
  drums:['x.h.S.h.x.h.S.h.','x.h.S.h.x.h.S.h.','x.h.S.h.x.h.S.h.','x.h.S.h.x.hkS.SS']}),
 win:mkTrack({bpm:150,loop:0,next:'menu',bass:'hit',arp:'none',lead:['G4 C5 E5 G5 - - E5 G5 C6 - - - - - - -','. . . . . . . . . . . . . . . .'],chords:['C','C'],drums:['x.h.x.h.S.......','................']})
};
function musInit(){if(MUS.gain||!AC)return;MUS.gain=AC.createGain();MUS.gain.gain.value=MUS.on?.55:0;MUS.gain.connect(AC.destination);
  const N=256,re=new Float32Array(33),im=new Float32Array(33);for(let h=1;h<33;h++){let a=0,b=0;for(let k=0;k<N;k++){const x=k<N*.25?1:-1;a+=x*Math.cos(2*PI*h*k/N);b+=x*Math.sin(2*PI*h*k/N);}re[h]=a*2/N;im[h]=b*2/N;}
  MUS.pulse=AC.createPeriodicWave(re,im);
  const nb=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;MUS.noise=nb;}
function musPlay(name){if(MUS.cur===name)return;MUS.cur=name;MUS.tr=name?TRACKS[name]:null;MUS.step=0;MUS.next=AC?AC.currentTime+.06:0;}
function musToggle(){MUS.on=!MUS.on;try{localStorage.setItem('pf_music',MUS.on?'1':'0');}catch(e){}if(MUS.gain)MUS.gain.gain.setTargetAtTime(MUS.on?.55:0,AC.currentTime,.05);}
function tone(type,f,t,dur,vol,slide){const o=AC.createOscillator(),g=AC.createGain();if(type==='pulse')o.setPeriodicWave(MUS.pulse);else o.type=type;
  o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.setValueAtTime(vol*.75,t+Math.min(dur*.5,.08));g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(g);g.connect(MUS.gain);o.start(t);o.stop(t+dur+.02);}
function noiseHit(t,dur,vol,hp){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=MUS.noise;f.type='highpass';f.frequency.value=hp;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(MUS.gain);s.start(t);s.stop(t+dur+.02);}
const hz=m=>440*Math.pow(2,(m-69)/12);
function musStep(tr,i,t){
  const sd=60/tr.bpm/4,bar=(i>>4),s=i&15,ch=tr.ch[bar%tr.ch.length],r=ch.root;
  const L=tr.lead[i];if(L)tone('pulse',hz(L.m),t,L.d*sd*.92,.085);
  if(tr.bass==='drive'&&s%2===0){const pat=[0,12,0,12,0,12,7,12];tone('triangle',hz(36+r+(r>7?-12:0)+pat[s>>1]),t,sd*1.8,.2);}
  if(tr.bass==='march'&&s%4===0){const pat=[0,7,12,7];tone('triangle',hz(36+r+(r>7?-12:0)+pat[s>>2]),t,sd*3.6,.2);}
  if(tr.bass==='hit'&&s===0)tone('triangle',hz(36+r),t,sd*8,.22);
  if(tr.arp==='16'||(tr.arp==='8'&&s%2===0)){const tn=ch.tones[(tr.arp==='16'?s:s>>1)%3];tone('square',hz(60+tn+(tn>7?0:12)),t,sd*.8,.022);}
  const dr=tr.drums[bar%tr.drums.length][s];
  if(dr==='x'||dr==='k'){tone('sine',150,t,.13,.5,40);}
  if(dr==='S'||dr==='s'){noiseHit(t,.13,.22,1400);tone('triangle',190,t,.06,.12,120);}
  if(dr==='h'||dr==='x'||dr==='S')noiseHit(t,.035,.07,7000);
}
function musTick(){
  if(!AC||AC.state!=='running')return;musInit();const tr=MUS.tr;if(!tr)return;
  if(MUS.next<AC.currentTime-.25)MUS.next=AC.currentTime+.05;
  const sd=60/tr.bpm/4;
  while(MUS.next<AC.currentTime+.14){
    if(MUS.step>=tr.len){if(tr.loop)MUS.step=0;else{const n=tr.next;MUS.cur=null;MUS.tr=null;if(n){musPlay(n);MUS.next=AC.currentTime+.6;}return;}}
    musStep(tr,MUS.step,MUS.next);MUS.step++;MUS.next+=sd;}
}
/* ---------------- Efectes de so dels poders ---------------- */
TRACKS.fight3=mkTrack({bpm:168,loop:1,bass:'drive',arp:'16',lead:[
  'E5 - E5 - G5 - B5 - A5 - G5 - E5 - D5 -','E5 - - - C5 - - - E5 - G5 - E5 - C5 -','F#5 - - - D5 - - - F#5 - A5 - F#5 - D5 -','D#5 - - - B4 - - - D#5 - F#5 - B5 - - -',
  'E5 - E5 - G5 - B5 - A5 - G5 - E5 - D5 -','G5 - - - E5 - - - C6 - B5 - G5 - E5 -','A5 - - - F#5 - - - D6 - C6 - A5 - F#5 -','B5 - - - - - - - D#5 - F#5 - B5 - D#6 -',
  'C6 - B5 - A5 - E5 - A5 - - - C6 - E6 -','D6 - - - B5 - G5 - E5 - - - G5 - B5 -','D#6 - - - B5 - - - F#5 - - - D#5 - - -','B5 - - - - - - - . . . . . . . .'],
  chords:['Em','C','D','B','Em','C','D','B','Am','Em','B','B'],
  drums:['xhkhShkhxhkhShkh','xhkhShkhxhkhShkh','xhkhShkhxhkhShkh','xhkhShkhSSSSSSSS']});
let FXG=null;
function fxOsc(type,f0,f1,dur,vol,del){const t=AC.currentTime+(del||0),o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(FXG);o.start(t);o.stop(t+dur+.05);}
function fxNoise(dur,vol,ft,f0,f1,del,q){const t=AC.currentTime+(del||0),s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=MUS.noise;s.loop=true;fl.type=ft||'lowpass';fl.Q.value=q||1;
  fl.frequency.setValueAtTime(f0,t);if(f1&&f1!==f0)fl.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.05,dur*.3));g.gain.exponentialRampToValueAtTime(.001,t+dur);
  s.connect(fl);fl.connect(g);g.connect(FXG);s.start(t);s.stop(t+dur+.05);}
const FXDEF={
 comb:()=>{for(let i=0;i<5;i++)fxNoise(.06,.12,'highpass',5000,5000,i*.09);},
 birds:()=>{for(let i=0;i<4;i++)fxOsc('sine',2200,3400,.08,.12,i*.09);},
 magic:()=>{[880,1108,1320,1760,2217].forEach((f,i)=>fxOsc('triangle',f,f,.25,.1,i*.06));fxNoise(.5,.05,'highpass',6000,9000);},
 build:()=>{for(let i=0;i<3;i++){fxNoise(.08,.3,'lowpass',900,500,i*.13);fxOsc('sine',140,70,.12,.25,i*.13);}},
 build2:()=>{fxOsc('sine',90,40,.5,.4);fxNoise(.5,.3,'lowpass',400,120);fxNoise(.08,.25,'bandpass',1800,1800,.3);},
 tv:()=>{fxNoise(.4,.12,'bandpass',2500,2500,0,.6);fxOsc('sawtooth',60,60,.4,.05);},
 flag:()=>{for(let i=0;i<5;i++)fxNoise(.09,.1,'bandpass',900+i*120,1400,i*.07,2);},
 tree:()=>{fxNoise(.7,.12,'bandpass',1500,3000,0,.8);fxOsc('sine',70,110,.6,.2);},
 wind:()=>{fxNoise(.9,.3,'bandpass',300,1600,0,1.5);},
 books:()=>{for(let i=0;i<8;i++)fxNoise(.05,.12,'bandpass',3200,2600,i*.07,3);},
 super:()=>{fxNoise(.6,.15,'bandpass',400,4000,0,1);[523,659,784,1046].forEach((f,i)=>fxOsc('square',f,f,.18,.06,.25+i*.1));},
 giant:()=>{fxOsc('sine',180,40,.8,.45);fxNoise(.6,.2,'lowpass',300,80);},
 heart:()=>{fxOsc('sine',600,1300,.1,.18);},
 gun:()=>{fxNoise(.35,.6,'lowpass',3000,200);fxOsc('sine',160,35,.3,.5);},
 vortex:()=>{fxNoise(1.2,.2,'bandpass',300,1800,0,4);for(let i=0;i<6;i++)fxOsc('sine',2400,3600,.06,.08,i*.15);},
 pelota:()=>{fxOsc('sine',1600,900,.04,.3);fxNoise(.05,.25,'bandpass',2500,2500);},
 zen:()=>{fxOsc('sine',220,218,2,.25);fxOsc('sine',331,330,1.6,.15);fxOsc('sine',554,552,1.2,.08);},
 mega:()=>{fxOsc('square',260,240,.7,.09);fxOsc('sawtooth',263,250,.7,.06);fxNoise(.7,.05,'bandpass',1800,1800,0,2);},
 volcano:()=>{fxNoise(2,.35,'lowpass',180,60);fxOsc('sine',60,30,1.6,.4);fxNoise(.4,.3,'lowpass',800,200,.2);},
 dark:()=>{fxOsc('sawtooth',55,52,2.2,.12);fxOsc('sawtooth',82,80,2.2,.07);fxNoise(1.8,.12,'lowpass',200,600);},
 wave:()=>{fxNoise(1,.25,'bandpass',600,2400,0,1);for(let i=0;i<6;i++)fxNoise(.05,.1,'bandpass',3200,2600,.1+i*.08,3);},
 laser:()=>{fxOsc('square',2000,250,.25,.12);fxOsc('sawtooth',1000,120,.3,.06);},
 night:()=>{fxOsc('sine',880,440,1,.06);fxOsc('sine',1320,660,1,.04,.1);},
 lion:()=>{fxNoise(.8,.4,'lowpass',500,200);fxOsc('sawtooth',95,60,.7,.2);},
 fire:()=>{fxNoise(.6,.3,'bandpass',800,300,0,.7);},
 gloves:()=>{fxOsc('triangle',1320,1318,1,.15);fxOsc('triangle',1760,1758,.8,.08);},
 banner:()=>{fxNoise(1.2,.18,'bandpass',900,1300,0,.7);},
 glass:()=>{fxNoise(.4,.35,'highpass',4000,6000);for(let i=0;i<5;i++)fxOsc('triangle',2500+i*400,2500+i*400,.15,.05,i*.04);},
 limit:()=>{fxOsc('sine',90,40,.9,.5);fxNoise(.5,.3,'lowpass',1200,200);[392,523,659,784].forEach((f,i)=>fxOsc('sawtooth',f,f*1.01,.5,.05,.1+i*.05));},
 bull:()=>{fxNoise(.35,.4,'lowpass',900,250);fxNoise(.3,.35,'lowpass',800,220,.45);fxOsc('sawtooth',85,60,.5,.12,.05);},
 hoof:()=>{fxOsc('sine',110,45,.07,.3);fxNoise(.05,.18,'lowpass',600,300);},
 charge:()=>{fxOsc('sawtooth',120,70,.7,.16);fxNoise(.9,.3,'lowpass',400,120,0,1);},
 bball:()=>{fxOsc('sine',200,120,.08,.35);},
};
function fxs(n){try{if(!AC||(GM&&GM.demo))return;musInit();if(!FXG){FXG=AC.createGain();FXG.gain.value=.7;FXG.connect(AC.destination);}const f=FXDEF[n];if(f)f();}catch(e){}}
