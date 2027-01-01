/* Toán lớp 6 đến lớp 9: hàm dùng chung */
const nz=(a,v,T,s,o={})=>num(a,v,T,s,{neg:1,...o}),pr=n=>n<0?`(${F(n)})`:F(n),sup=n=>String(n).replace(/./g,c=>c=='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]),nx=(a,b)=>{let x;do x=R(a,b);while(!x);return x};
/* viết đa thức: pl([2,-3,1]) thành 2x² − 3x + 1 */
const pl=(c,x='x')=>{const n=c.length-1;let s='';c.forEach((a,i)=>{if(!a)return;const e=n-i,b=Math.abs(a),t=(b==1&&e?'':F(b))+(e?x+(e>1?sup(e):''):'');s+=s?(a<0?' − ':' + ')+t:(a<0?'−':'')+t});return s||'0'};
const sai=(k,m,...a)=>a.map(x=>[String(x),k,m]),mq=(a,v,B,s,o)=>mch(a,v,B,s,o);
const rfr=(a,b)=>{if(b<0){a=-a;b=-b}const g=gcd(Math.abs(a),b)||1;a/=g;b/=g;return b==1?F(a):(a<0?'−':'')+fr(Math.abs(a),b)};
const fig=(s,l)=>an(svg(280,130,s,l));
const E2=(...a)=>eq(...a),li=(...a)=>chips(...a);
const divs=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i==0),lcm=(a,b)=>a*b/gcd(a,b),isP=n=>n>1&&divs(n).length==2;
