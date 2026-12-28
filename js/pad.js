/* 文字を書くマス */
(() => {
const css=v=>v;
class Pad{
 constructor(el,o){this.o=o;this.ch=o.ch;this.level=this.minLevel=o.level;this.cross=o.cross;this.strokes=[];this.ends=[];this.errs=[];this.miss=0;this.missAll=0;this.cur=null;this.hint=null;
  el.innerHTML='<div class="pad"><canvas aria-label="文字を書くマス" role="img"></canvas></div>';this.box=el.firstChild;this.cv=this.box.firstChild;this.g=this.cv.getContext('2d');
  this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(this.box);this.fit();
  const c=this.cv,pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*109,(e.clientY-r.top)/r.height*109,e.timeStamp]};
  c.addEventListener('pointerdown',e=>{if(this.locked||this.pid!=null||this.full||(e.pointerType==='touch'&&this.pen))return;if(e.pointerType==='pen')this.pen=true;e.preventDefault();this.pid=e.pointerId;try{c.setPointerCapture(e.pointerId)}catch{}this.hint=null;this.cur=[pt(e)];this.draw()});
  c.addEventListener('pointermove',e=>{if(e.pointerId!==this.pid)return;const l=e.getCoalescedEvents?.()||[];for(const q of l.length?l:[e])this.cur.push(pt(q));this.draw()});
  const up=e=>{if(e.pointerId!==this.pid)return;this.pid=null;const s=this.cur;this.cur=null;if(e.type==='pointercancel'){this.draw();return}this.end(s,e.timeStamp)};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
 get n(){return STROKES[this.ch].length}get full(){return this.strokes.length>=this.n}
 fit(){const w=this.box.clientWidth,d=Math.min(3,devicePixelRatio||1);if(!w)return;this.cv.width=this.cv.height=Math.round(w*d);this.draw()}
 end(raw,up){let i=this.strokes.length;const j=Score.judgeStroke(this.ch,i,raw,this.level,this.miss,this.strokes);
  if(j.kind==='ok'){this.strokes.push(j.pts);this.ends.push(Pad.ends?Score.ending(this.ch,i,raw,up):null);this.miss=0;Snd.stroke(i);this.draw();this.o.onStroke?.(this.strokes.length,this.n);return}
  if(j.kind==='short'){this.draw();return}
  this.miss++;if(j.kind==='miss')this.missAll++;Snd.oops();if(j.redo){this.strokes.pop();this.ends.pop();i--;this.o.onStroke?.(i,this.n,true)}if((j.kind==='order'||j.kind==='reverse')&&!this.errs.some(e=>e.i===i))this.errs.push({i,kind:j.kind,pts:j.pts});
  if(this.o.quiet){this.draw();this.o.onMessage?.(this.miss>2?'わからない ときは 「わからない」を おしてね':'おや？ もういちど かいて みよう');return} // テストでは、書き順の答えを見せない
  const m={order:`さきに ${i+1}かくめを かこう`,reverse:'はんたいの むきから かこう',miss:'おしい！ もういちど ゆっくり'}[j.kind];this.o.onMessage?.(m);
  if(j.kind!=='miss'||this.miss>1||this.level<3)this.showHint(i);else this.draw()}
 showHint(i=this.strokes.length){if(this.full)return;const t0=performance.now(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;const me=this.hint={i,p:still?1:0};const f=t=>{if(this.hint!==me||!this.cv.isConnected)return;me.p=still?1:Math.min(1,(t-t0)/1100);this.draw();if(t-t0<2600)requestAnimationFrame(f);else{this.hint=null;this.draw()}};requestAnimationFrame(f)}
 undo(){if(this.strokes.length){this.strokes.pop();this.ends.pop();this.draw();this.o.onStroke?.(this.strokes.length,this.n,true)}}
 setLevel(l){if(l>this.level&&this.strokes.length){this.strokes=[];this.ends=[];this.errs=[];this.missAll=0;this.minLevel=l;this.o.onStroke?.(0,this.n,true)}this.level=l;this.minLevel=this.strokes.length||l<this.minLevel?Math.min(this.minLevel,l):l;this.hint=null;this.draw()}
 result(){return{...Score.scoreChar(this.ch,this.strokes,this.errs,this.minLevel,this.missAll),level:this.minLevel,strokes:this.strokes,errs:this.errs,ends:this.ends.filter(Boolean)}}
 draw(){Pad.paint(this.g,this.cv.width,{ch:this.ch,cross:this.cross,ghost:this.level===1,next:this.level===1&&!this.cur?this.strokes.length:-1,strokes:this.strokes,cur:this.cur,hint:this.hint})}
 static line(g,k,p,color,w=7.2,upto=1){if(!p?.length)return;const n=Math.max(1,Math.round((p.length-1)*upto));g.strokeStyle=color;g.lineWidth=w*k;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0][0]*k,p[0][1]*k);for(let i=1;i<=n&&i<p.length-1;i++)g.quadraticCurveTo(p[i][0]*k,p[i][1]*k,(p[i][0]+p[i+1][0])/2*k,(p[i][1]+p[i+1][1])/2*k);if(upto>=1){const e=p[p.length-1];g.lineTo(e[0]*k,e[1]*k)}if(p.length<2)g.lineTo(p[0][0]*k+.1,p[0][1]*k);g.stroke()}
 static badge(g,k,p,n,c='#d8432e',t=1){t=Math.max(.8,t);g.fillStyle=c;g.beginPath();g.arc(p[0]*k,p[1]*k,5.4*k*t,0,7);g.fill();g.fillStyle='#fff';g.font=`700 ${7.4*k*t}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,p[0]*k,(p[1]+.4)*k)}
 // なぞる時、次の画の終わりに「とめ・はね・はらい」を小さく出す。書き始めの番号とは重ねない
 static tip(g,k,r,e,st){const t={t:'とめ',h:'はね',r:'はらい'}[e];if(!t)return;const a=r[r.length-1],b=r[r.length-6],d=Math.hypot(a[0]-b[0],a[1]-b[1])||1,w=t.length*6+4,cl=(v,m)=>Math.max(m,Math.min(109-m,v));let x,y;for(const[s,p]of[[1,0],[0,1],[0,-1],[-1,0]]){const u=(a[0]-b[0])/d,v=(a[1]-b[1])/d;x=cl(a[0]+(u*s-v*p)*(w/2+5),w/2+2);y=cl(a[1]+(v*s+u*p)*10,6);if(Math.hypot(x-st[0],y-st[1])>w/2+7&&Math.hypot(x-a[0],y-a[1])>6)break}
  g.fillStyle='#e3f1ee';g.strokeStyle='#2c7a68';g.lineWidth=.6*k;g.beginPath();g.roundRect?g.roundRect((x-w/2)*k,(y-4.6)*k,w*k,9.2*k,3*k):g.rect((x-w/2)*k,(y-4.6)*k,w*k,9.2*k);g.fill();g.stroke();g.fillStyle='#1d5a4c';g.font=`700 ${6*k}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x*k,(y+.3)*k)}
 static paint(g,W,o){const k=W/109,R=Score.ref(o.ch),t=Math.max(.62,1-Math.max(0,R.length-8)*.045); // t=画数の多い字は線を細くして、つぶれないようにする
  g.clearRect(0,0,W,W);
  if(o.cross){g.strokeStyle='#a9c3e6';g.lineWidth=Math.max(1,.55*k);g.setLineDash([3*k,2.6*k]);g.beginPath();g.moveTo(W/2,2*k);g.lineTo(W/2,W-2*k);g.moveTo(2*k,W/2);g.lineTo(W-2*k,W/2);g.stroke();g.setLineDash([])}
  // 小さい字は、書く場所を点線のわくで示す
  if(DATA.CH[o.ch]?.small){const a=R.flat(),x=a.map(q=>q[0]),y=a.map(q=>q[1]),m=7,x0=Math.min(...x)-m,y0=Math.min(...y)-m;g.strokeStyle='#e6b877';g.lineWidth=.8*k;g.setLineDash([2.4*k,2*k]);g.strokeRect(x0*k,y0*k,(Math.max(...x)+m-x0)*k,(Math.max(...y)+m-y0)*k);g.setLineDash([])}
  if(o.ghost)R.forEach(r=>Pad.line(g,k,r,'#dedad0',7.6*t));
  (o.strokes||[]).forEach((s,i)=>Pad.line(g,k,s,o.colors?.[i]||Pad.ink,(o.width||7.2)*t));
  const nx=o.hint?.i??o.next;if(Pad.ends&&o.ghost&&!o.cur&&R[nx])Pad.tip(g,k,R[nx],ENDS[o.ch]?.[nx],R[nx][0]);
  if(o.next>=0&&R[o.next]&&!o.hint)Pad.badge(g,k,R[o.next][0],o.next+1,undefined,t);
  if(o.hint&&R[o.hint.i]){Pad.line(g,k,R[o.hint.i],'#ffd9a8',7.6*t);Pad.line(g,k,R[o.hint.i],'#f08a3c',7.6*t,o.hint.p);Pad.badge(g,k,R[o.hint.i][0],o.hint.i+1,undefined,t)}
  if(o.cur)Pad.line(g,k,o.cur,Pad.ink,7.2*t)}
}
Pad.ink='#1d2140';Pad.ends=true;globalThis.Pad=Pad;
})();
