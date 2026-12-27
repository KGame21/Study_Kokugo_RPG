/* 音楽。録音は使わず、楽譜から作る。いちばん高い音はレ（587Hz）、1.1kHzより上はけずる
   楽譜の書き方： 音の名前/長さ（8 で 1小節。bar:6 の曲は 6）。slow=ゆっくりの曲 run=低い音がはずむ曲。- は休み。和音は 1小節に 1つ */
(() => {
const SONG={
 title:{n:'はじまり',bpm:88,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,
  ch:'C G Am F C G F G Am Em F C Dm G C C',
  m:'G4/3 E4/1 C4/2 E4/2 D4/2 G4/2 B4/4 C5/3 B4/1 A4/2 E4/2 F4/2 A4/2 C5/4 G4/3 E4/1 C4/2 E4/2 D4/2 G4/2 D5/4 C5/2 A4/2 F4/2 A4/2 G4/6 -/2 A4/2 C5/2 C5/3 B4/1 B4/2 G4/2 E4/4 A4/3 G4/1 F4/2 A4/2 G4/2 E4/2 C4/4 D4/2 F4/2 A4/2 F4/2 G4/2 B4/2 D5/2 B4/2 C5/6 -/2 -/8'},
 town:{n:'まち',bpm:100,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,
  ch:'F C Dm Bb F Am Bb C Bb C Am Dm Gm C F F',
  m:'C4/2 F4/2 A4/3 G4/1 G4/2 E4/2 C4/4 D4/2 F4/2 A4/2 C5/2 Bb4/3 A4/1 F4/4 C4/2 F4/2 A4/3 G4/1 C5/3 A4/1 E4/4 D4/2 F4/2 Bb4/2 A4/2 G4/6 -/2 D5/3 C5/1 Bb4/2 F4/2 C5/3 Bb4/1 G4/2 E4/2 A4/2 C5/2 A4/2 E4/2 F4/6 -/2 Bb4/2 A4/2 G4/2 D4/2 E4/2 G4/2 Bb4/2 G4/2 F4/6 -/2 -/8'},
 mori:{n:'もり',bpm:92,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,
  ch:'G Em C D G Bm C D Em C G D C D G G',
  m:'D4/2 G4/2 B4/3 A4/1 G4/2 E4/2 B4/4 C5/3 B4/1 G4/2 E4/2 F#4/2 A4/2 D5/4 B4/3 A4/1 G4/2 D4/2 F#4/2 B4/2 D5/4 C5/2 B4/2 G4/2 E4/2 A4/6 -/2 B4/2 G4/2 E4/4 C5/2 G4/2 E4/2 G4/2 B4/3 A4/1 G4/2 B4/2 A4/2 F#4/2 D4/4 E4/2 G4/2 C5/2 B4/2 A4/2 F#4/2 D4/2 F#4/2 G4/6 -/2 -/8'},
 minato:{n:'みなと',bpm:108,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,bar:6,
  ch:'Bb F Gm Eb Bb F Eb F Gm Dm Eb Bb Cm F Bb Bb',
  m:'F4/2 Bb4/2 D5/2 C5/4 A4/2 Bb4/2 G4/2 D4/2 Eb4/2 G4/2 Bb4/2 D5/4 Bb4/2 C5/2 A4/2 F4/2 G4/2 Bb4/2 G4/2 F4/4 -/2 Bb4/4 G4/2 A4/2 F4/2 D4/2 G4/2 Bb4/2 Eb4/2 F4/4 D4/2 Eb4/2 G4/2 C5/2 A4/2 C5/2 A4/2 Bb4/4 -/2 -/6'},
 kazan:{n:'かざん',bpm:108,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,drum:.2,
  ch:'Am Am F G Am Em F G C G Am Em F G Am Am',
  m:'A4/2 E4/1 E4/1 A4/2 B4/2 C5/2 B4/1 A4/1 E4/4 F4/2 A4/1 A4/1 C5/2 A4/2 B4/3 A4/1 G4/4 A4/2 E4/1 E4/1 A4/2 C5/2 B4/2 G4/2 E4/4 F4/2 A4/2 C5/2 A4/2 G4/2 B4/2 D5/4 C5/2 G4/1 G4/1 E4/2 G4/2 B4/2 G4/1 G4/1 D4/4 C5/2 A4/1 A4/1 E4/2 A4/2 G4/2 B4/2 E4/4 A4/2 F4/2 C4/2 F4/2 G4/2 B4/2 D5/2 B4/2 A4/6 -/2 -/8'},
 hon:{n:'としょかん',bpm:84,vol:.026,arp:.09,pad:.035,bass:.16,mel:.2,bar:6,
  ch:'F Dm Bb C F Am Bb C Dm Am Bb F Gm C F F',
  m:'A4/4 C5/2 A4/2 F4/2 D4/2 F4/4 Bb4/2 G4/6 A4/4 F4/2 C5/4 A4/2 Bb4/2 A4/2 F4/2 G4/4 -/2 F4/2 A4/2 D5/2 C5/4 E4/2 D4/2 F4/2 Bb4/2 A4/6 Bb4/2 G4/2 D4/2 E4/2 G4/2 C5/2 F4/4 -/2 -/6'},
 shiro:{n:'おしろ',bpm:96,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,
  ch:'D A Bm G D A G A Bm F#m G D Em A D D',
  m:'D4/3 F#4/1 A4/4 C#5/3 B4/1 A4/4 B4/2 D5/2 B4/2 F#4/2 G4/2 B4/2 D5/4 A4/3 F#4/1 D4/2 F#4/2 E4/2 A4/2 C#5/4 B4/2 G4/2 D4/2 G4/2 A4/6 -/2 D5/3 C#5/1 B4/4 C#5/3 A4/1 F#4/4 B4/2 G4/2 D4/4 F#4/2 A4/2 D5/4 B4/2 G4/2 E4/2 G4/2 A4/2 E4/2 C#4/2 E4/2 D4/6 -/2 -/8'},
 battle:{n:'バトル',bpm:126,vol:.032,arp:.05,pad:.03,bass:.15,mel:.2,drum:.3,run:1,
  ch:'Dm Dm Bb C Dm Dm Gm A F C Bb F Gm Bb C C',
  m:'D4/2 F4/1 G4/1 A4/3 F4/1 G4/2 F4/1 E4/1 D4/4 D4/2 F4/1 Bb4/1 A4/3 F4/1 G4/2 E4/2 C4/2 E4/2 D4/2 F4/1 G4/1 A4/3 C5/1 D5/3 C5/1 A4/4 Bb4/2 A4/2 G4/2 D4/2 E4/2 A4/2 G4/2 E4/2 C5/3 A4/1 F4/2 A4/2 G4/3 E4/1 C4/2 G4/2 F4/3 Bb4/1 D5/2 Bb4/2 A4/6 -/2 G4/2 Bb4/2 D5/2 Bb4/2 F4/2 Bb4/2 D5/3 C5/1 C5/2 G4/2 E4/2 G4/2 E4/2 F4/1 G4/1 E4/2 C4/2'},
 boss:{n:'ボス',bpm:116,vol:.032,arp:.05,pad:.045,bass:.16,mel:.19,drum:.34,run:1,
  ch:'Am F G Em Am F Dm E F G C Am Dm F E E',
  m:'A4/3 C5/1 B4/2 A4/2 F4/2 A4/2 C5/4 B4/3 A4/1 G4/2 D4/2 E4/2 G4/2 B4/4 C5/3 B4/1 A4/2 E4/2 A4/2 F4/2 C4/4 D4/2 F4/2 A4/2 D5/2 B4/2 G#4/2 E4/4 A4/2 C5/2 A4/2 F4/2 B4/2 D5/2 B4/2 G4/2 C5/3 B4/1 G4/2 E4/2 A4/2 E4/2 C4/4 D4/2 F4/2 A4/2 F4/2 C5/2 A4/2 F4/2 A4/2 G#4/2 B4/2 E4/2 G#4/2 B4/4 E4/4'},
 write:{n:'かくとき',bpm:66,vol:.016,slow:1,arp:0,pad:.07,bass:.07,mel:.13,
  ch:'C Am F G C Em F G Am Em F C Dm G C C',
  m:'E4/4 G4/4 C4/8 A4/6 G4/2 D4/8 E4/4 G4/4 B4/4 G4/4 A4/8 G4/8 C5/6 B4/2 G4/8 A4/4 F4/4 E4/8 F4/4 A4/4 G4/6 D4/2 C4/8 -/8'},
 pal:{n:'なかま',bpm:76,vol:.018,slow:1,arp:0,pad:.07,bass:.07,mel:.13,
  ch:'G D Em C G D C D C D Bm Em Am D G G',
  m:'B4/4 D5/4 A4/6 F#4/2 G4/4 B4/4 G4/6 E4/2 B4/4 G4/4 A4/8 E4/4 G4/4 F#4/6 -/2 G4/4 C5/4 A4/4 D5/4 B4/6 F#4/2 G4/8 C5/4 A4/4 F#4/4 A4/4 G4/8 -/8'},
 talk:{n:'おはなし',bpm:72,vol:.020,slow:1,arp:0,pad:.07,bass:.07,mel:.13,
  ch:'F C Dm Am Bb F Gm C F C Dm Am Bb C F F',
  m:'C5/4 A4/4 G4/8 F4/4 A4/4 E4/8 D4/4 F4/4 A4/6 F4/2 G4/4 Bb4/4 G4/8 A4/4 F4/4 E4/4 G4/4 D4/4 F4/4 C4/8 D4/4 F4/4 E4/4 G4/4 F4/8 -/8'},
 end:{n:'エンディング',bpm:84,vol:.030,arp:.09,pad:.035,bass:.16,mel:.2,
  ch:'F C Dm Bb F C Bb C Dm Am Bb F Gm C F F',
  m:'C4/2 F4/2 A4/3 G4/1 G4/4 C5/4 A4/2 F4/2 D4/2 F4/2 Bb4/3 A4/1 F4/4 A4/2 C5/2 C5/3 A4/1 G4/4 E4/4 D4/2 F4/2 Bb4/2 D5/2 C5/6 -/2 D5/3 C5/1 A4/4 C5/3 A4/1 E4/4 D5/2 Bb4/2 F4/2 Bb4/2 A4/6 F4/2 G4/2 Bb4/2 D5/2 Bb4/2 G4/2 E4/2 C4/2 E4/2 F4/6 -/2 -/8'}};
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pc=s=>SEMI[s[0]]+(s[1]==='#'?1:s[1]==='b'?-1:0),hz=n=>440*2**((n-69)/12);
const chord=s=>{const r=pc(s),m=s.endsWith('m');return[r,r+(m?3:4),r+7]},up=(p,lo)=>{while(p<lo)p+=12;while(p>=lo+12)p-=12;return p};
const RATE=22050,TAIL=2.5;
function notes(id){const s=SONG[id],e=30/s.bpm,B=s.bar||8,out=[];let t=0; // e=8分音符の秒数
 for(const x of s.m.split(' ')){const[a,d]=x.split('/');if(a!=='-')out.push(['mel',12*(+a.at(-1)+1)+pc(a),t,d*e]);t+=d*e}
 s.ch.split(' ').forEach((c,b)=>{const p=chord(c),t0=b*B*e,root=up(p[0],40),v=p.map(q=>up(q,55)).sort((x,y)=>x-y);
  for(const q of v)out.push(['pad',q,t0,B*e]);
  if(s.run)for(const k of[0,2,3,4,6,7])out.push(['bass',k===6?up(p[2],40):root,t0+k*e,e*1.3]);else if(s.slow)out.push(['bass',root,t0,B*e]);else if(B===6)out.push(['bass',root,t0,2.5*e],['bass',up(p[2],40),t0+3*e,2.5*e]);else out.push(['bass',root,t0,3.5*e],['bass',up(p[2],40),t0+4*e,3.5*e]);
  if(s.arp)(B===6?[0,1,2,2,1,2]:[0,1,2,1,0,1,2,1]).forEach((q,k)=>{if(!s.run||k%2)out.push(['arp',v[q],t0+k*e,e*1.6])});
  if(s.drum)for(const k of[0,4])out.push(['drum',0,t0+k*e,.2])});
 return{list:out,len:t}}
async function render(id){const s=SONG[id],{list,len}=notes(id),O=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext,ac=new O(1,Math.ceil((len+TAIL)*RATE),RATE);
 const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1100;f.Q.value=.5;f.connect(ac.destination);
 const osc=(type,h,t,end,g,to)=>{const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(h,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+.12);o.connect(g);o.start(t);o.stop(end)};
 for(const[k,n,t,d]of list){const g=ac.createGain(),v=s[k],h=hz(n);g.connect(f);g.gain.setValueAtTime(0,t);
  if(k==='pad'){const end=t+d+.5;g.gain.linearRampToValueAtTime(v,t+Math.min(.9,d*.4));g.gain.setValueAtTime(v,t+d*.75);g.gain.linearRampToValueAtTime(0,end);osc('sine',h*.9985,t,end,g);osc('sine',h*1.0015,t,end,g)}
  else if(k==='drum'){g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);g.gain.linearRampToValueAtTime(0,t+d+.02);osc('sine',120,t,t+d+.03,g,62)}
  else{const slow=s.slow,end=t+Math.min(TAIL-.1,d*1.15+(slow?.9:.25));g.gain.linearRampToValueAtTime(v,t+(slow?.06:.022));g.gain.exponentialRampToValueAtTime(v*.02,end-.03);g.gain.linearRampToValueAtTime(0,end);osc(k==='bass'||slow?'sine':'triangle',h,t,end,g)}}
 const buf=await new Promise((ok,ng)=>{ac.oncomplete=e=>ok(e.renderedBuffer);const p=ac.startRendering();p?.catch?.(ng)});
 // 終わりの余韻を頭に重ねて、つなぎ目を消す。大きさもそろえる
 const x=buf.getChannelData(0),n=Math.round(len*RATE),y=new Float32Array(n);for(let i=0;i<x.length;i++)y[i%n]+=x[i];
 let q=0;for(const v of y)q+=v*v;const k=s.vol/Math.sqrt(q/n);for(let i=0;i<n;i++)y[i]*=k;return y}
const LV=v=>v*.36,store={}; // 音量は 0〜10
let master,duck,cur=null,want='',low=false,talkT=0,level=6;
// 作った曲は5つまで覚えておく（書く時とバトルの曲は、いつも残す）
const get=id=>{const p=store[id]||render(id).catch(e=>{console.warn('music',e);return null});delete store[id];store[id]=p;const old=Object.keys(store).filter(k=>k!=='write'&&k!=='battle');while(old.length>3)delete store[old.shift()];return p};
const setup=ac=>{if(master)return;master=ac.createGain();duck=ac.createGain();master.gain.value=LV(level);duck.connect(master);master.connect(ac.destination)};
const glide=(p,v,ac,s)=>{p.cancelScheduledValues(ac.currentTime);p.setTargetAtTime(v,ac.currentTime,s)};
const stop=ac=>{if(!cur)return;const c=cur;cur=null;glide(c.g.gain,0,ac,.3);c.s.stop(ac.currentTime+1.8)};
const mix=()=>{const ac=master&&Snd.ctx();if(ac)glide(duck.gain,(low?.5:1)*(talkT?.45:1),ac,.25)};
async function start(){const id=want,ac=Snd.ctx();if(!ac)return;setup(ac);if(cur&&cur.id!==id)stop(ac);if(!id||!level||cur)return;
 const y=await get(id);if(!y||want!==id||cur||!level)return;
 const b=ac.createBuffer(1,y.length,RATE);b.getChannelData(0).set(y);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g);g.connect(duck);s.start(ac.currentTime+.05);glide(g.gain,1,ac,.5);cur={id,s,g};
 for(const k of['write','battle'])await get(k)} // 次の曲を先に用意しておく
const M={SONG,notes,render,get now(){return want},get playing(){return cur?.id||''},
 play(id){low=false;if(!touched){want=id;return}if(id!==want||(id&&!cur)){want=id;start()}mix()},
 low(v){low=v;mix()},
 level(v){if(v===level)return;level=v;if(!master)return;const ac=Snd.ctx();glide(master.gain,LV(v),ac,.15);if(!v)stop(ac);else start()},
 talk(ms){clearTimeout(talkT);talkT=ms?setTimeout(()=>{talkT=0;mix()},ms):0;mix()}};
// 音は、さいしょに画面にさわった時から鳴らす（ブラウザの決まり）
let touched=false;const touch=()=>{if(touched)return;touched=true;if(want)start()};for(const e of['pointerup','keydown','click'])globalThis.addEventListener?.(e,touch,{capture:true,passive:true});
globalThis.Music=M;
})();
