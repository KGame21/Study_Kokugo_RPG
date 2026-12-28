/* 1ステージで書く字数の計画。合計が MIN〜MAX 字になるように、場面ごとの字数を決める。画面に依存しない
   n=このステージで書いた字数  need=なかまにするのに要る★の数（もう なかまなら0）  boss=ボスのいるステージか */
(() => {
const MIN=10,MAX=15,spare=need=>need?1:0; // spare=なまえ書きで1回失敗してもよい余裕
const practice=need=>need?1:2,gateMax=boss=>boss?3:4;
/* バトルで書く字数 [最少,最多]。最少より前には倒れず、最多で必ず倒す。round: 1,2,3=ボス */
function battle(round,boss,need,n){
 const last=round===(boss?3:2),base=need?2:3;let lo=base,hi;
 if(last){lo=boss?base+1:base;lo=Math.max(lo,MIN-need-n);hi=MAX-need-spare(need)-n;hi=Math.min(hi,lo+2,Math.max(lo,6))}
 else if(boss){const rest=MAX-need-spare(need)-(base+1)-(round===1?base:0);hi=Math.min(lo+1,rest-n)}
 else hi=lo+2;
 return[lo,Math.max(lo,hi)]}
/* 言葉のバトルで、次に長さLの言葉を出してよいか。言葉の途中で終わらないように選ぶ */
const wordOK=(L,done,[lo,hi])=>done+L<=hi&&(done+L>=lo||hi-done-L>=2);
/* なまえ書きの最多字数。あと何字書けるかと、要る★の数の多いほう */
const nameMax=(need,n)=>Math.max(need,MAX-n);
globalThis.Plan={MIN,MAX,practice,gateMax,battle,wordOK,nameMax};
})();
