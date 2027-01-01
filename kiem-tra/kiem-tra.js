process.chdir(require('path').join(__dirname,'..'));
const fs=require('fs');const code=[...fs.readFileSync('index.html','utf8').matchAll(/src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!/^(buoi|giong|app|caidat)/.test(f)).map(f=>fs.readFileSync(f,'utf8')).join('\n');
const X=new Function(code+';return{LES,SUBJ,F,ERR,fastQ,EN,UN,PS}')();const{SUBJ,F,ERR,fastQ,EN}=X;EN.ok=true;
const bad={},add=(k,q)=>(bad[k]??=[]).push(q);let tot=0;const uniq={};
const plain=s=>s.replace(/<span class="fr"><b>(\d+)<\/b><b>(\d+)<\/b><\/span>/g,'($1/$2)').replace(/<[^>]+>/g,' ').replace(/\u00a0/g,'').replace(/(\d) (?=000)/g,'$1');
const E=x=>eval(x.replace(/,/g,'.').replace(/×/g,'*').replace(/:/g,'/').replace(/−/g,'-'));
for(const s in SUBJ)for(const g of Object.keys(SUBJ[s].ch)){console.log(s,g,SUBJ[s][g].length,'bến');for(const t of SUBJ[s][g])if(!X.LES[t.id])add('thiếu bài giảng',t.id);for(const t of SUBJ[s][g])for(const l of[1,2,3])for(let i=0;i<400;i++){tot++;const k=t.id+'.'+l;let q;try{q=t.g(l)}catch(e){add(k+' nổ',e.stack.slice(0,250));continue}
 (uniq[k]??=new Set()).add(q.ask+(q.read||'')+q.ans+(q.pic||'')+(q.say||''));const js=JSON.stringify({...q,pic:0});if(/NaN|undefined|null|Infinity|\d\.\d{5}/.test(js))add(k+' rỗng',js.slice(0,300));
 for(const v of Object.values(q.traps))if(!ERR[v[0]]||!v[1])add(k+' tag',v);if(q.ek&&!ERR[q.ek])add(k+' ek',q.ek);
 if(q.kind=='mc'){if(new Set(q.opts).size!=q.opts.length||!q.opts.includes(q.ans))add(k+' opts',q.opts);const min=q.opts[0]=='Đúng'?2:t.id=='3W6'||t.id=='4W6'?3:/T/.test(t.id)&&q.opts[0]=='Đúng'?2:t.id=='3V8'&&l==1?2:/3W4|3W5|4W4/.test(t.id)&&l==1?3:/3M6|3V4|3N2|4P10|4A8|4A9|4A15|4X2|4A17/.test(t.id)||(t.id=='4e'&&l==3)?3:4;if(q.opts.length<min)add(k+' ít',q.ask+q.opts)}
 if(q.kind=='tiles'&&[...q.tiles].sort().join()!=(q.sep?q.ans.split(q.sep):[...q.ans]).sort().join()&&s!='tv')add(k+' tiles',js);
 if(q.kind=='match'&&(new Set(q.L).size!=4||new Set(q.Rr).size!=4))add(k+' match',js);
 if(q.kind=='num'){if(!Number.isFinite(+q.ans)||+q.ans<0&&!q.neg||q.neg&&!Number.isInteger(+q.ans)||q.ans.length>8)add(k+' ans',js);if(q.col&&eval(q.col.a+{'+':'+','−':'-','×':'*'}[q.col.o]+q.col.b)!=q.ans)add(k+' col',js)}
 if(s=='toan'&&(q.kind=='num'||q.kind=='mc')){const last=plain(q.steps.at(-1)).replace(/[()]/g,''),w=q.kind=='num'?plain(F(+q.ans)):plain(q.ans).replace(/[()]/g,'').replace(/\/1$/,'');if(!last.includes(w)&&k!='4e.1')add(k+' step',last+'|'+w);
  for(const st of q.steps){const p=plain(st);if(/dư/.test(p)||/(^|[ (:=])−[\d(]/.test(p))continue;for(const m of p.matchAll(/((?:\(?[\d,\/]+\)? [+−×:] )+\(?[\d,\/]+\)?(?: [+−×:] \(?[\d,\/]+\)?)*) = \(?([\d,\/]+)/g))try{if(Math.abs(E(m[1])-E(m[2].replace(/,$/,'')))>1e-6)add(k+' math',p)}catch(e){add(k+' ev',p)}}
  const m=/%/.test(q.ask)?null:plain(q.ask).match(/^([\d,()\/ +−×:]+) = \?/);if(m)try{if(Math.abs(E(m[1])-E(plain(String(q.ans)).replace(/[%\u00a0 ]/g,'')))>1e-6)add(k+' ask',q.ask+q.ans)}catch(e){add(k+' ev',q.ask)}}}}
for(const s in SUBJ)for(const g of Object.keys(SUBJ[s].ch))for(let i=0;i<1500;i++){const f=fastQ(g,s);if(new Set(f.o).size!=4||!f.o.includes(f.a))add('đua '+s+g,f)}
for(const k in bad)console.log(k,bad[k].length,bad[k][0]);console.log('tổng',tot,'loại lỗi',Object.keys(bad).length);
console.log('ít câu khác nhau:',Object.entries(uniq).filter(([k,v])=>v.size<10).map(([k,v])=>k+'='+v.size).join(' '));
if(process.argv[2])for(const s of['toan','tv','ta'])for(const g of['41'])for(const t of SUBJ[s][g].filter(t=>/^4[AXY]/.test(t.id)||/^4[ST](1|5|10)$/.test(t.id)))for(const l of[1,2,3]){const q=t.g(l);console.log(t.id,l,q.kind,plain(q.ask),(q.opts||q.tiles||q.cards||[]).map(x=>plain(String(x))).join(' | '),'=>',plain(q.ans),s=='toan'?'':'')}
