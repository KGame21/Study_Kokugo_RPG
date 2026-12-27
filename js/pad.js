/* 文字を書くマス */
(() => {
const css=v=>v;
class Pad{
 constructor(el,o){this.o=o;this.ch=o.ch;this.level=this.minLevel=o.level;this.cross=o.cross;this.strokes=[];this.errs=[];this.miss=0;this.cur=null;this.hint=null;
  el.innerHTML='<div class="pad"><canvas aria-label="文字を書くマス" role="img"></canvas></div>';this.box=el.firstChild;this.cv=this.box.firstChild;this.g=this.cv.getContext('2d');
  this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(this.box);this.fit();
  const c=this.cv,pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*109,(e.clientY-r.top)/r.height*109]};
  c.addEventListener('pointerdown',e=>{if(this.locked||this.pid!=null||this.full||(e.pointerType==='touch'&&this.pen))return;if(e.pointerType==='pen')this.pen=true;e.preventDefault();this.pid=e.pointerId;try{c.setPointerCapture(e.pointerId)}catch{}this.hint=null;this.cur=[pt(e)];this.draw()});
  c.addEventListener('pointermove',e=>{if(e.pointerId!==this.pid)return;const l=e.getCoalescedEvents?.()||[];for(const q of l.length?l:[e])this.cur.push(pt(q));this.draw()});
  const up=e=>{if(e.pointerId!==this.pid)return;this.pid=null;const s=this.cur;this.cur=null;if(e.type==='pointercancel'){this.draw();return}this.end(s)};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
 get n(){return STROKES[this.ch].length}get full(){return this.strokes.length>=this.n}
 fit(){const w=this.box.clientWidth,d=Math.min(3,devicePixelRatio||1);if(!w)return;this.cv.width=this.cv.height=Math.round(w*d);this.draw()}
 end(raw){const i=this.strokes.length,j=Score.judgeStroke(this.ch,i,raw,this.level);
  if(j.kind==='ok'){this.strokes.push(j.pts);this.miss=0;Snd.stroke(i);this.draw();this.o.onStroke?.(this.strokes.length,this.n);return}
  if(j.kind==='short'){this.draw();return}
  this.miss++;Snd.oops();if((j.kind==='order'||j.kind==='reverse')&&!this.errs.some(e=>e.i===i))this.errs.push({i,kind:j.kind,pts:j.pts});
  const m={order:`さきに ${i+1}かくめを かこう`,reverse:'はんたいの むきから かこう',miss:'おしい！ もういちど ゆっくり'}[j.kind];this.o.onMessage?.(m);
  if(j.kind!=='miss'||this.miss>1||this.level<3)this.showHint(i);else this.draw()}
 showHint(i=this.strokes.length){if(this.full)return;const t0=performance.now(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;const me=this.hint={i,p:still?1:0};const f=t=>{if(this.hint!==me||!this.cv.isConnected)return;me.p=still?1:Math.min(1,(t-t0)/1100);this.draw();if(t-t0<2600)requestAnimationFrame(f);else{this.hint=null;this.draw()}};requestAnimationFrame(f)}
 undo(){if(this.strokes.length){this.strokes.pop();this.draw();this.o.onStroke?.(this.strokes.length,this.n,true)}}
 setLevel(l){if(l>this.level&&this.strokes.length){this.strokes=[];this.errs=[];this.minLevel=l;this.o.onStroke?.(0,this.n,true)}this.level=l;this.minLevel=this.strokes.length||l<this.minLevel?Math.min(this.minLevel,l):l;this.hint=null;this.draw()}
 result(){return{...Score.scoreChar(this.ch,this.strokes,this.errs,this.minLevel),level:this.minLevel,strokes:this.strokes,errs:this.errs}}
 draw(){Pad.paint(this.g,this.cv.width,{ch:this.ch,cross:this.cross,ghost:this.level===1,next:this.level===1&&!this.cur?this.strokes.length:-1,strokes:this.strokes,cur:this.cur,hint:this.hint})}
 static line(g,k,p,color,w=7.2,upto=1){if(!p?.length)return;const n=Math.max(1,Math.round((p.length-1)*upto));g.strokeStyle=color;g.lineWidth=w*k;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0][0]*k,p[0][1]*k);for(let i=1;i<=n&&i<p.length-1;i++)g.quadraticCurveTo(p[i][0]*k,p[i][1]*k,(p[i][0]+p[i+1][0])/2*k,(p[i][1]+p[i+1][1])/2*k);if(upto>=1){const e=p[p.length-1];g.lineTo(e[0]*k,e[1]*k)}if(p.length<2)g.lineTo(p[0][0]*k+.1,p[0][1]*k);g.stroke()}
 static badge(g,k,p,n,c='#d8432e'){g.fillStyle=c;g.beginPath();g.arc(p[0]*k,p[1]*k,5.4*k,0,7);g.fill();g.fillStyle='#fff';g.font=`700 ${7.4*k}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,p[0]*k,(p[1]+.4)*k)}
 static paint(g,W,o){const k=W/109,R=Score.ref(o.ch);g.clearRect(0,0,W,W);
  if(o.cross){g.strokeStyle='#a9c3e6';g.lineWidth=Math.max(1,.55*k);g.setLineDash([3*k,2.6*k]);g.beginPath();g.moveTo(W/2,2*k);g.lineTo(W/2,W-2*k);g.moveTo(2*k,W/2);g.lineTo(W-2*k,W/2);g.stroke();g.setLineDash([])}
  // 小さい字は、書く場所を点線のわくで示す
  if(DATA.CH[o.ch]?.small){const a=R.flat(),x=a.map(q=>q[0]),y=a.map(q=>q[1]),m=7,x0=Math.min(...x)-m,y0=Math.min(...y)-m;g.strokeStyle='#e6b877';g.lineWidth=.8*k;g.setLineDash([2.4*k,2*k]);g.strokeRect(x0*k,y0*k,(Math.max(...x)+m-x0)*k,(Math.max(...y)+m-y0)*k);g.setLineDash([])}
  if(o.ghost)R.forEach(r=>Pad.line(g,k,r,'#dedad0',7.6));
  (o.strokes||[]).forEach((s,i)=>Pad.line(g,k,s,o.colors?.[i]||Pad.ink,o.width||7.2));
  if(o.next>=0&&R[o.next]&&!o.hint)Pad.badge(g,k,R[o.next][0],o.next+1);
  if(o.hint&&R[o.hint.i]){Pad.line(g,k,R[o.hint.i],'#ffd9a8',7.6);Pad.line(g,k,R[o.hint.i],'#f08a3c',7.6,o.hint.p);Pad.badge(g,k,R[o.hint.i][0],o.hint.i+1)}
  if(o.cur)Pad.line(g,k,o.cur,Pad.ink)}
}
Pad.ink='#1d2140';globalThis.Pad=Pad;
})();
