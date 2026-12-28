/* もじの一覧・区切り・けんさく。画面に依存しない */
(() => {
const {CH,ORDER,WORDS,YOMI,kata,hira}=DATA,KJ=['kanji','kanji2','kanji3','kanji4','kanji5','kanji6'];
// 都道府県名や熟字で使い、小学校で出会う読み
for(const[c,k]of[['阪','（さか）'],['媛','（ひめ）']])READ[c]=READ[c].replace(/\|(.*)$/,(_,x)=>'|'+(x?x+'、':'')+k);
READ['后']=READ['后'].replace('|','、（ゴウ）|');
const SETS=[['hira','ひらがな'],['kata','カタカナ'],...KJ.map((k,i)=>[k,`${i+1}ねん`]),['all','かんじ ぜんぶ']],GR={};KJ.forEach((k,i)=>ORDER[k].forEach(c=>GR[c]=i+1));
const isK=s=>s!=='hira'&&s!=='kata',chars=s=>s==='all'?KJ.flatMap(k=>ORDER[k]):ORDER[s];
// 読み {t:ひらがなの読み, stem:送りがなの前, lim:使い方が限られる}
const reads=c=>READ[c]?READ[c].split(/[、|]/).filter(Boolean).map(x=>{const lim=x[0]==='（',y=hira(x.replace(/[（）]/g,'')),[a,b='']=y.split('.');return{t:a+b,stem:a,ok:b,on:/[ァ-ヶ]/.test(x),lim}}):[];
const main=c=>{const l=reads(c),m=l.filter(x=>!x.lim);return m.length?m:l};
const onkun=c=>(READ[c]||'|').split('|').map(x=>x.replace(/\.([ぁ-ん]+)/g,'<i>$1</i>'));
const ROW=[['あ','あいうえお'],['か','かきくけこがぎぐげご'],['さ','さしすせそざじずぜぞ'],['た','たちつてとだぢづでど'],['な','なにぬねの'],['は','はひふへほばびぶべぼぱぴぷぺぽ'],['ま','まみむめも'],['や','やゆよ'],['ら','らりるれろ'],['わ','わをん']];
const KROW=[['あぎょう','あいうえお'],['かぎょう','かきくけこ'],['さぎょう','さしすせそ'],['たぎょう','たちつてと'],['なぎょう','なにぬねの'],['はぎょう','はひふへほ'],['まぎょう','まみむめも'],['やぎょう','やゆよ'],['らぎょう','らりるれろ'],['わぎょう','わをん'],['がぎょう','がぎぐげご'],['ざぎょう','ざじずぜぞ'],['だぎょう','だぢづでど'],['ばぎょう','ばびぶべぼ'],['ぱぎょう','ぱぴぷぺぽ'],['ちいさい じ','っゃゅょー']];
const cmp=(a,b)=>a<b?-1:a>b?1:0;
// ひとまとまりを、10字までに均等に分ける
const cut=l=>{const n=Math.ceil(l.length/10),o=[];for(let i=0;i<n;i++)o.push(l.slice(Math.round(i*l.length/n),Math.round((i+1)*l.length/n)));return o};
const byN=l=>{const m=new Map();for(const c of l){const n=STROKES[c].length;m.has(n)?m.get(n).push(c):m.set(n,[c])}return[...m].sort((a,b)=>a[0]-b[0])};
/* 分けかた。戻り値は [{id,n:名前,secs:[{n:見出し,l:[字]}],groups:[{n:名前,l:[字]}]}]。groups は10字まで */
function parts(set,by){const L=chars(set),num=l=>cut(l).map((g,i,a)=>({n:a.length>1?`${i+1}`:'',l:g}));
 if(by==='kaku')return byN(L).map(([n,l])=>{const secs=set==='all'?KJ.map((_,i)=>({n:`${i+1}ねん`,l:l.filter(c=>GR[c]===i+1)})).filter(x=>x.l.length):[{n:'',l}];return{id:'k'+n,n:`${n}かく`,secs,groups:secs.flatMap(x=>num(x.l).map(g=>({n:[`${n}かく`,x.n,g.n].filter(Boolean).join(' '),l:g.l})))}});
 if(by==='yomi'&&isK(set)){const first=x=>x.stem;return ROW.map(([r,cs])=>{const seen=new Map();for(const c of L)for(const x of main(c))if(cs.includes(x.t[0])&&(!seen.has(c)||cmp(first(x),seen.get(c))<0))seen.set(c,first(x));
   const l=[...seen].sort((a,b)=>cmp(a[1],b[1])||GR[a[0]]-GR[b[0]]);const secs=[...cs].map(k=>({n:k,l:l.map(x=>[x[0],main(x[0]).map(y=>y.stem).filter(y=>y[0]===k).sort(cmp)[0]]).filter(x=>x[1]).sort((a,b)=>cmp(a[1],b[1])||GR[a[0]]-GR[b[0]]).map(x=>x[0])})).filter(x=>x.l.length);
   return{id:'y'+r,n:r+'ぎょう',secs,groups:cut(l).map(g=>({n:g[0][1]===g.at(-1)[1]?g[0][1]:`${g[0][1]}〜${g.at(-1)[1]}`,l:g.map(x=>x[0])}))}}).filter(p=>p.secs.length)}
 if(!isK(set))return[{id:'gy',n:'',secs:KROW.map(([n,cs])=>({n,l:[...cs].map(c=>set==='kata'&&c!=='ー'?String.fromCharCode(c.charCodeAt(0)+96):c).filter(c=>L.includes(c))})).filter(x=>x.l.length),get groups(){return this.secs}}];
 return(set==='all'?KJ:[set]).map(k=>({id:'g'+k,n:`${KJ.indexOf(k)+1}ねん`,secs:byN(ORDER[k]).map(([n,l])=>({n:`${n}かく`,l})),groups:cut(ORDER[k]).map((l,i)=>({n:`${KJ.indexOf(k)+1}ねん ${i+1}`,l}))}))}
/* けんさく：漢字そのもの、読み（ひらがな・カタカナ）、言葉の読み、「8かく」のような画数 */
function search(q){q=hira(String(q||'').normalize('NFKC').trim().replace(/\s/g,''));if(!q)return[];const all=chars('all'),out=[],add=c=>{if(GR[c]&&!out.includes(c))out.push(c)};
 const n=/^(\d+)(かく|画)?$/.exec(q);if(n)return all.filter(c=>STROKES[c].length===+n[1]);
 for(const c of q)add(c);if(out.length)return out;if(!/^[ぁ-んー]+$/.test(q))return[];
 const S=all.map(c=>{let v=0;for(const x of reads(c))v=Math.max(v,x.t===q?5:x.stem===q?4:q.length>1&&q.startsWith(x.stem)&&(x.stem+x.ok).startsWith(q)?3:x.t.startsWith(q)?2:0);return[c,v]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
 for(const[c,v]of S)if(v>3)add(c);for(const w in YOMI)if(YOMI[w]===q)for(const c of w)add(c);for(const[c]of S)add(c);return out}
const words=c=>{const o=[];for(const k of KJ)for(const w of WORDS[k])if(w.w.includes(c)&&YOMI[w.w]&&!o.some(x=>x.w===w.w))o.push({w:w.w,y:YOMI[w.w],e:w.e});return o.slice(0,3)};
globalThis.Lists={SETS,KJ,GR,isK,chars,reads,onkun,parts,search,words};
})();
