/* 音と読み上げ。高い音は使わず、1.3kHzより上をけずる */
(() => {
let ac,bus;const A={sound:true,voice:true,rate:1.5,hasVoice:null};
const ctx=()=>{if(!ac){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return null;ac=new C();const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=1300;bus=ac.createGain();bus.gain.value=.5;bus.connect(f);f.connect(ac.destination)}if(ac.state!=='running'&&!document.hidden)ac.resume();return ac};
const tone=(f,t=0,d=.25,v=.2,type='triangle',to)=>{if(!A.sound||!ctx())return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(bus);o.start(s);o.stop(s+d+.03)};
const noise=(d,v,f0,f1)=>{if(!A.sound||!ctx())return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.25);g.gain.linearRampToValueAtTime(0,t+d);s.connect(f);f.connect(g);g.connect(bus);s.start()};
const N=[196,220,262,294,330,392,440,523];
Object.assign(A,{unlock:ctx,ctx,pause:()=>{if(ac?.state==='running')ac.suspend()},wake:()=>ac&&ctx(),stroke:i=>tone(N[Math.min(i+1,7)],0,.35,.22),tap:()=>tone(262,0,.1,.1),oops:()=>tone(220,0,.28,.13,'sine',196),
 done:g=>[0,2,4].slice(0,g).forEach((n,i)=>tone(N[n+2],i*.13,.45,.2)),attack:()=>noise(.4,.35,300,1000),hit:()=>{tone(130,0,.22,.35,'sine',70);noise(.16,.2,500,200)},
 heal:()=>[262,330,392].forEach((f,i)=>tone(f,i*.12,.5,.13,'sine')),star:i=>{tone(N[2+i*2]||392,0,.7,.2,'sine');tone((N[2+i*2]||392)/2,0,.7,.12)},win:()=>[262,330,392,523].forEach((f,i)=>tone(f,i*.17,.6,.2)),
 evolve:()=>[196,220,262,294,330,392].forEach((f,i)=>tone(f,i*.32,.9,.16,'sine')),
 cry(id){const c=DATA.MON[id]?.cry;if(!c)return;const[f,r,d]=c;tone(f,0,d,.22,'triangle',f*r);tone(f/2,0,d*1.2,.14,'sine',f*r/2);tone(f*r,d*.85,d*.9,.16,'triangle',f)}});
// スマホの声は、同じ数字でもパソコンより速く聞こえるので、別の速さにする
const PHONE={.8:.7,1.2:.85,1.5:1,1.8:1.2,2.2:1.45};A.phone=!!globalThis.matchMedia?.('(pointer:coarse)').matches;A.speed=()=>A.phone?PHONE[A.rate]||1:A.rate;
let voice=null;const S=globalThis.speechSynthesis;
const pick=()=>{if(!S)return;const v=S.getVoices().filter(v=>/^ja/i.test(v.lang));voice=v.find(x=>/natural|nanami|kyoko|o-ren|google/i.test(x.name))||v[0]||null;if(S.getVoices().length)A.hasVoice=!!voice};
if(S){pick();S.addEventListener?.('voiceschanged',pick)}else A.hasVoice=false;
A.say=(t,force)=>{A.lastSay=t;if(!S||(!A.voice&&!force))return;pick();S.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';if(voice)u.voice=voice;u.rate=A.speed();u.pitch=1;const me=A.saying=u,end=()=>{if(A.saying===me)Music.talk(0)};u.onend=u.onerror=end;Music.talk(3000+t.length*260/A.speed());S.speak(u)};
A.hush=()=>{A.saying=null;Music.talk(0);S?.cancel()};globalThis.Snd=A;
})();
