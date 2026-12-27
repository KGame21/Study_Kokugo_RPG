/* 書き順ときれいさの採点。座標は109×109のマス。画面に依存しない */
(() => {
const N=64, dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// ---- SVGの線を点の列にする ----
function pathPoints(d){
  const t=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g);let i=0,c='',x=0,y=0,sx=0,sy=0,px=0,py=0;const out=[],n=()=>+t[i++];
  const cub=(a,b,e,f,g,h)=>{const x0=x,y0=y;for(let k=1;k<=14;k++){const u=k/14,v=1-u;out.push([v*v*v*x0+3*v*v*u*a+3*v*u*u*e+u*u*u*g,v*v*v*y0+3*v*v*u*b+3*v*u*u*f+u*u*u*h])}px=e;py=f;x=g;y=h};
  while(i<t.length){if(/[a-zA-Z]/.test(t[i]))c=t[i++];const r=c===c.toLowerCase(),ox=r?x:0,oy=r?y:0,C=c.toUpperCase();
    if(C==='M'){x=ox+n();y=oy+n();sx=x;sy=y;out.push([x,y]);c=r?'l':'L';px=x;py=y}
    else if(C==='L'){x=ox+n();y=oy+n();out.push([x,y]);px=x;py=y}
    else if(C==='H'){x=ox+n();out.push([x,y]);px=x;py=y}
    else if(C==='V'){y=oy+n();out.push([x,y]);px=x;py=y}
    else if(C==='C')cub(ox+n(),oy+n(),ox+n(),oy+n(),ox+n(),oy+n());
    else if(C==='S'){const a=2*x-px,b=2*y-py;cub(a,b,ox+n(),oy+n(),ox+n(),oy+n())}
    else if(C==='Z'){x=sx;y=sy;out.push([x,y])}
    else throw Error('未対応の線 '+c)}
  return out}
const len=p=>{let s=0;for(let i=1;i<p.length;i++)s+=dist(p[i-1],p[i]);return s};
function resample(p,n=N){const L=len(p);if(L<.01)return Array.from({length:n},()=>[...p[0]]);const out=[[...p[0]]];let acc=0,k=1,want=L/(n-1);
  for(let i=1;i<p.length;i++){const s=dist(p[i-1],p[i]);while(k<n-1&&acc+s>=want*k){const u=(want*k-acc)/(s||1);out.push([p[i-1][0]+(p[i][0]-p[i-1][0])*u,p[i-1][1]+(p[i][1]-p[i-1][1])*u]);k++}acc+=s}
  while(out.length<n)out.push([...p[p.length-1]]);return out}
const mean=p=>{let x=0,y=0;for(const q of p){x+=q[0];y+=q[1]}return[x/p.length,y/p.length]};
const avgDist=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=dist(a[i],b[i]);return s/a.length};
const shift=(p,v)=>p.map(q=>[q[0]+v[0],q[1]+v[1]]);
// 位置も形も合わせた近さ（小さいほど近い）
function cost(u,r){const a=mean(u),b=mean(r),off=dist(a,b),shape=avgDist(shift(u,[b[0]-a[0],b[1]-a[1]]),r);const lr=Math.abs(Math.log((len(u)+4)/(len(r)+4)));return shape+off*.55+lr*5}
const refs={};
const ref=ch=>refs[ch]||(refs[ch]=globalThis.STROKES[ch].map(d=>resample(pathPoints(d))));

/* 1画ずつの判定。done=書き終えた画数。戻り値 kind: ok / order / reverse / short / miss */
function judgeStroke(ch,done,raw,level=1){
  const R=ref(ch),r=R[done];if(!r)return{kind:'miss'};
  const L=len(raw);if(raw.length<2||L<Math.min(5,len(r)*.3))return{kind:'short'};
  const u=resample(raw),c=cost(u,r),lim=[0,20,22,25][level];
  const back=cost([...u].reverse(),r);
  if(back<c*.6&&back<lim&&len(r)>9)return{kind:'reverse',pts:u};
  let bj=-1,bc=1e9;for(let j=done+1;j<R.length;j++){const q=Math.min(cost(u,R[j]),cost([...u].reverse(),R[j]));if(q<bc){bc=q;bj=j}}
  if(bj>=0&&bc<c*.6&&bc<lim*.75&&c>(R.length>6?8:7))return{kind:'order',wrote:bj,pts:u};
  return c<=lim?{kind:'ok',pts:u,cost:c}:{kind:'miss',pts:u}}

const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
/* 1字ぶんの採点。strokes=合格した画の点列、errs=[{i,kind}] */
function scoreChar(ch,strokes,errs=[],level=1){
  const R=ref(ch),soft=[0,1.4,1.15,1][level]; // 段階が低いほど甘い
  // 全体の位置と大きさのずれは、そっと合わせてから形を見る
  const all=strokes.flat(),ra=R.flat(),cu=mean(all),cr=mean(ra);
  const sp=(p,c)=>Math.sqrt(p.reduce((s,q)=>s+(q[0]-c[0])**2+(q[1]-c[1])**2,0)/p.length);
  const su=sp(all,cu),sr=sp(ra,cr),z=clamp(sr/(su||1),.7,1.4);
  const fit=strokes.map(s=>s.map(q=>[(q[0]-cu[0])*z+cr[0],(q[1]-cu[1])*z+cr[1]]));
  const per=fit.map((u,i)=>{const r=R[i],a=mean(u),b=mean(r),sh=avgDist(shift(u,[b[0]-a[0],b[1]-a[1]]),r),off=[a[0]-b[0],a[1]-b[1]],lr=(len(u)+3)/(len(r)+3);
    const wob=wobble(u,r),q=clamp(100-(Math.max(0,sh-1.2)*13+Math.max(0,Math.hypot(...off)-1.8)*5)/soft);return{sh,off,lr,wob,q}});
  const av=f=>per.reduce((s,p)=>s+f(p),0)/per.length;
  const shape=clamp(100-Math.max(0,av(p=>p.sh)-.7)*28/soft);
  const bal=clamp(100-(Math.max(0,av(p=>Math.hypot(...p.off))-1)*20+Math.max(0,dist(cu,cr)-7)*1.6+Math.max(0,Math.abs(Math.log(su/(sr||1)))-.14)*70)/soft);
  const order=clamp(100-errs.filter(e=>e.kind==='order').length*30-errs.filter(e=>e.kind==='reverse').length*20);
  const care=clamp(100-(Math.max(0,av(p=>p.wob)-.35)*34+Math.max(0,70-Math.min(...per.map(p=>p.q)))*.35)/soft);
  const total=Math.round(shape*.35+order*.25+bal*.25+care*.15);
  return{total,shape:Math.round(shape),order:Math.round(order),balance:Math.round(bal),care:Math.round(care),per,advice:advise(ch,per,errs,{cu,cr,su,sr})}}
// 線のふるえ：お手本より余計に曲がった量
function wobble(u,r){const f=q=>{const p=q.filter((_,i)=>i%3===0);let s=0;for(let i=1;i<p.length-1;i++)s+=Math.hypot(p[i-1][0]-2*p[i][0]+p[i+1][0],p[i-1][1]-2*p[i][1]+p[i+1][1]);return s/p.length};return Math.max(0,f(u)-f(r))}
/* ほめる言葉を1つと、直す所を1つだけ選ぶ */
function advise(ch,per,errs,g){
  const R=ref(ch),k=i=>`${i+1}かくめ`,clean=per.map((_,i)=>i).filter(i=>!errs.some(e=>e.i===i)),best=clean.reduce((b,i)=>b<0||per[i].q>per[b].q?i:b,-1);
  const good=errs.length===0&&per.length>1?'かきじゅんが ぜんぶ あってるよ！':best>=0&&per[best].q>=70?`${k(best)}が とても きれい！`:'さいごまで かけたね！';
  const e=errs.find(x=>x.kind==='order');if(e)return{good,fix:`${k(e.i)}の じゅんばんに きをつけよう。`,at:e.i};
  const v=errs.find(x=>x.kind==='reverse');if(v)return{good,fix:`${k(v.i)}は、はんたいの むきから かこう。`,at:v.i};
  const c=[];per.forEach((p,i)=>{
    if(p.lr<.82)c.push([(1-p.lr)*130,i,'を、もうすこし ながく しよう。']);if(p.lr>1.22)c.push([(p.lr-1)*110,i,'を、もうすこし みじかく しよう。']);
    const[x,y]=p.off;if(Math.abs(x)>4||Math.abs(y)>4)c.push([Math.hypot(x,y)*3,i,Math.abs(x)>Math.abs(y)?(x>0?'を、もうすこし ひだりに かこう。':'を、もうすこし みぎに かこう。'):(y>0?'を、もうすこし うえに かこう。':'を、もうすこし したに かこう。')]);
    if(p.sh>4&&p.lr>.82&&p.lr<1.22)c.push([p.sh*4,i,'は、おてほんの まがりかたを よくみよう。']);if(p.wob>.9)c.push([p.wob*12,i,'は、ゆっくり すっと かこう。'])});
  const s=g.su/(g.sr||1);if(s<.78)c.push([(1-s)*90,-1,'もうすこし おおきく かこう。']);if(s>1.25)c.push([(s-1)*70,-1,'もうすこし ちいさく かこう。']);
  c.sort((a,b)=>b[0]-a[0]);if(!c.length)return{good,fix:'このちょうし！ つぎも ていねいに かこう。',at:-1};
  return{good,fix:(c[0][1]<0?'':k(c[0][1]))+c[0][2],at:c[0][1]}}
const grade=t=>t>=85?3:t>=65?2:1;
globalThis.Score={ref,resample,pathPoints,judgeStroke,scoreChar,grade,len};
})();
