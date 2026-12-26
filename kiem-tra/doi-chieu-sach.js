process.chdir(require('path').join(__dirname,'..'));
const fs=require('fs');const F=['bai.js','bai2.js','bai3.js','tv.js','ta.js','bai4.js','tv2.js','ta2.js','art.js','tv3.js','k1.js','ta3.js','k2.js','k3.js','k4.js'];
const{SUBJ,SACH}=new Function(F.map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return{SUBJ,SACH}')();
for(const s in SACH)for(const g in SACH[s]){const h=SUBJ[s][g].map(t=>t.id),u=SACH[s][g].flatMap(r=>r[2].split(' '));console.log(s,g,'bài',SACH[s][g].length,'trỏ sai:',u.filter(x=>!h.includes(x)),'bến ngoài sách:',h.filter(x=>!u.includes(x)))}
