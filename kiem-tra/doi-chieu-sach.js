process.chdir(require('path').join(__dirname,'..'));
const fs=require('fs');const F=[...fs.readFileSync('index.html','utf8').matchAll(/src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!/^(buoi|giong|app)/.test(f));
const{SUBJ,SACH}=new Function(F.map(f=>fs.readFileSync(f,'utf8')).join('\n')+';return{SUBJ,SACH}')();
for(const s in SACH)for(const g in SACH[s]){const h=SUBJ[s][g].map(t=>t.id),u=SACH[s][g].flatMap(r=>r[2].split(' '));console.log(s,g,'bài',SACH[s][g].length,'trỏ sai:',u.filter(x=>!h.includes(x)),'bến ngoài sách:',h.filter(x=>!u.includes(x)))}
