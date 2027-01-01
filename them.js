/* Khung thêm lớp mới. Mỗi bến: H(mã, tên, mô tả, hàm sinh câu theo mức, bài giảng) */
const H=(id,n,d,g,les)=>{LES[id]=les;return T_(id,n,d,g)};
const B3=(...f)=>l=>f[Math.min(l,f.length)-1](l),any=(...f)=>l=>P(f)(l);
const em=(n,e,row=5)=>`<div class="demh" role="img" aria-label="${n} hình">${Array.from({length:Math.ceil(n/row)},(_,i)=>`<span>${e.repeat(Math.min(row,n-i*row))}</span>`).join('')}</div>`;
const em2=(a,e,b,f)=>`<div class="duo">${em(a,e)}${em(b,f)}</div>`;
const VAT=[['🍎','quả táo'],['🐥','con gà con'],['🌸','bông hoa'],['⭐','ngôi sao'],['🐟','con cá'],['🎈','quả bóng'],['🍓','quả dâu'],['🚗','ô tô']];
const near=(v,k='khac',m='Em đếm lại thật chậm nhé.')=>[1,-1,2,-2,3].map(d=>[v+d,k,m]).filter(x=>x[0]>=0);
const ssR=(a,b)=>()=>{const x=R(a,b),y=R(0,4)?R(a,b):x;return cmp(x,y,F(x),F(y),x==y?'Hai số bằng nhau.':'So từng hàng từ trái sang phải.')};
const old_=ids=>l=>{let q,n=0;do{const i=R(0,ids.length-1);q=SUBJ.toan[4].find((t,_,A)=>t.id==ids[i]).g(l)}while(!/num|mc/.test(q.kind)&&n++<30);return q};
const NEW={};
/* key: '11' = lớp 1 kỳ 1 ... ; DS = [[tên chặng,[bến...]],...] */
const lop=(s,key,DS)=>{SUBJ[s].ch[key]=DS.map(d=>d[0]);SUBJ[s][key]=DS.flatMap(([,A],i)=>A.map(t=>(t.c=i,t)));(NEW[key]??=[]).push(s)};
const onTap=(id,n,A)=>H(id,n,'Trộn các dạng của cả học kỳ',l=>{let q,i=0;do q=P(A).g(l);while(!/num|mc/.test(q.kind)&&i++<30);return q},[['Ôn tập là lúc xem mình đã nhớ những gì. Em làm chậm, đọc kỹ đề.',chips(...A.slice(0,4).map(t=>t.n))],['Câu nào sai thì mở lại bài giảng của bến đó, rồi làm lại.',chips('đọc đề','làm nháp','thử lại')]]);
/* ============ TIẾNG ANH: thêm Unit ============ */
const unitTA=(key,g,A,CH)=>{A.forEach(u=>{UN.push(u);const k=g+'E'+u.i;
 SUBJ.ta.x.push(T_(k,u.n+': từ vựng',`Unit ${u.i}. ${u.vi}`,wq(u)),T_(g+'S'+u.i,u.n+': mẫu câu',`Unit ${u.i}. Hỏi đáp, điền từ, xếp câu`,l=>{let q,n=0;do q=sq(u)(l==3&&u.g<3?P([1,2,3]):l);while(q.kind=='mc'&&/<small>/.test(q.ask)&&n++<60);return q}));
 const W=u.w,m=Math.ceil(W.length/2),card=a=>`<div class="wcs an">${a.map(wcard).join('')}</div>`;
 LES[k]=[[`Unit ${u.i}: ${u.n}. Bấm vào từng thẻ để nghe và đọc theo.`,card(W.slice(0,m)),W.slice(0,m).map(x=>x[0])],['Thêm mấy từ nữa. Đọc to từng từ hai lần nhé.',card(W.slice(m)),W.slice(m).map(x=>x[0])]];
 LES[g+'S'+u.i]=[['Bấm vào từng câu để nghe rồi đọc theo.',talk(...u.s.slice(0,2)),u.s.slice(0,2).flatMap(x=>x.slice(0,2))],['Thêm mẫu câu nữa.',talk(...u.s.slice(2)),u.s.slice(2).flatMap(x=>x.slice(0,2))],['Điều cần nhớ khi đặt câu.',`<div class="tips an">${u.f.slice(0,3).map(enTip).join('')}</div>`,u.f.slice(0,3).map(f=>f[0].replace(/ \([^)]*\)/g,'').replace(/[^\x20-\x7e]/g,'').replace('___',f[1]).replace(/ - /g,' ').trim())]];
 if(TX[k]){const x=TX[k],f=tq(u,k);SUBJ.ta.x.push(T_(g+'T'+u.i,u.n+': đọc hiểu',`Unit ${u.i}. Đọc bài “${x.n}”`,f));LES[g+'T'+u.i]=[[`Nghe và đọc thầm bài “${x.n}”.`,`<div class="story"><h3>${x.n}</h3><p>${x.t}</p></div>`,[x.t]],['Đọc lại cùng bản dịch, xem từ nào em chưa nhớ.',`<div class="story"><p>${x.v}</p></div>`]]}});
 SACH.ta[key]=A.map(u=>['Unit '+u.i,u.n,['E','S','T'].map(c=>g+c+u.i).filter(x=>LES[x]).join(' ')]);
 const by=Object.fromEntries(SUBJ.ta.x.map(t=>[t.id,t]));lop('ta',key,CH.map(([n,is])=>[n,is.flatMap(i=>['E','S','T'].map(c=>by[g+c+i]).filter(Boolean))]))};
/* ============ TIẾNG VIỆT ============ */
const docH=(id,n,d,A)=>H(id,n,d,l=>rq(A,l),[['Bến này có bài đọc: '+A.map(x=>'“'+x[0]+'”').join(', ')+'.',chips(...A.map(x=>x[0]))],['Vừa đọc vừa tự hỏi: ai, ở đâu, chuyện gì xảy ra?',chips('ai','ở đâu','chuyện gì')],['Muốn trả lời, em tìm câu trong bài có từ giống câu hỏi.',chips('đọc câu hỏi','tìm trong bài','trả lời')]]);
const cl=(A,ask,why)=>l=>{const x=P(A);return ch(ask(x[0]),x[1],x.slice(2),'loai',why,[why,`Đáp án: ${x[1]}`])};
/* đọc hiểu: nhiều bài, mỗi bài '# tên|đoạn' rồi các dòng câu hỏi */
const docs=s=>s.trim().split(/\n?# /).filter(Boolean).map((b,i)=>{const[h,...q]=b.trim().split('\n'),[n,p]=h.split('|');ILL[n]??=[3,['palm,hut,palm','hut,rice,hut','palm,lotus,palm'][i%3]];return[n,p,rows(q.join('\n'))]});
const xep=s=>{const A=rows(s).map(x=>x[0]);return l=>{const o=A.filter(x=>x.split(' ').length<=(l==1?5:l==2?7:12)),c=P(o),e=c.at(-1),w=c.slice(0,-1).split(' ');return tile('Xếp các tiếng thành câu đúng.',w,' ',c.slice(0,-1),{ek:'cau',end:e,fb:'Tiếng viết hoa đứng đầu câu.',steps:[`Bắt đầu bằng: ${w[0]}`,c]})}};
const xepD=s=>{const A=rows(s);return l=>{const p=P(A),a=p.slice(0,l==1?3:4);let t;do t=shuf(a);while(t.join()==a.join());return{kind:'tiles',txt:1,long:1,ask:'Xếp các câu thành đoạn văn hợp lý.',tiles:t,sep:' ',ans:a.join(' '),ek:'cau',fb:'Tìm câu mở đầu trước, rồi để ý các từ chỉ thứ tự.',traps:{},steps:[`Câu mở đầu: ${a[0]}`,a.join(' ')]}}};
const ct=s=>spell(rows(s),'Đọc chậm từng tiếng, nhớ lại chữ đã gặp trong sách');
const loai=(dt,s)=>nhom(Object.fromEntries(rows(s).map(([k,v])=>[k,v.split(', ')])),dt);
const bk=(...a)=>l=>P(a)(l);
