/* Đợt 4: sơ đồ cho bài giảng Ngữ văn lớp 6 đến 9 */
{const S=(w,h,s,l)=>an(svg(w,h,s,l)),T=(x,y,t,a)=>tx(x,y,t,a);
const doc=(A,lab,ngang)=>{if(ngang){const n=A.length,w=(272-(n-1)*14)/n;let s='';A.forEach((t,i)=>{const x=4+i*(w+14);s+=`<g><rect x="${x}" y="8" width="${w}" height="46" rx="10" class="${i%2?'on':'sh'}"/>`+T(x+w/2,37,t)+(i<n-1?`<path d="M${x+w+2} 31h10m-4-4 4 4-4 4" class="ax" style="fill:none"/>`:'')+'</g>'});return S(280,62,s,lab)}
 let s='',y=4;A.forEach((t,i)=>{s+=`<g><rect x="30" y="${y}" width="220" height="32" rx="10" class="${i%2?'on':'sh'}"/>`+T(140,y+21,t);y+=32;if(i<A.length-1){s+=`<path d="M140 ${y+1}v9m-4-4 4 4 4-4" class="ax" style="fill:none"/>`;y+=12}s+='</g>'});return S(280,y+4,s,lab)};
const nhanh=(goc,A,lab)=>{const n=A.length,w=(272-(n-1)*8)/n;let s=`<rect x="70" y="4" width="140" height="30" rx="10" class="on"/>`+T(140,24,goc);A.forEach((t,i)=>{const x=4+i*(w+8),cx=x+w/2;s+=`<path d="M140 34L${cx} 56" class="ax"/><rect x="${x}" y="56" width="${w}" height="30" rx="10" class="sh"/>`+T(cx,76,t)});return S(280,92,s,lab)};
const tho=(R,lab)=>{let s='',y=8;R.forEach(([n,t])=>{s+='<g>';for(let i=0;i<n;i++)s+=`<circle cx="${22+i*22}" cy="${y+8}" r="8" class="${i==n-1?'mk':'sh'}"/>`;s+=T(22+n*22+6,y+13,t,'start')+'</g>';y+=26});return S(280,y+2,s,lab)};
const bon=(A,lab)=>{let s='';A.forEach(([a,b],i)=>{const x=4+(i%2)*140,y=4+Math.floor(i/2)*48;s+=`<g><rect x="${x}" y="${y}" width="132" height="42" rx="10" class="${(i+Math.floor(i/2))%2?'on':'sh'}"/>`+T(x+66,y+18,a)+T(x+66,y+35,b)+'</g>'});return S(280,4+Math.ceil(A.length/2)*48,s,lab)};
const DOC5=doc(['1. Đọc nhan đề, đoán nội dung','2. Đọc lướt cả bài','3. Đọc câu hỏi, gạch từ khoá','4. Tìm câu trả lời trong bài','5. Đối chiếu rồi chọn'],'Năm bước đọc hiểu');
const ON=doc(['Đọc lại phần Ghi nhớ','Làm thử, xem lỗi sai','Sửa lỗi, làm lại câu sai'],'Cách ôn tập');
const R5=[2,DOC5];
const G={
'6V4':[2,tho([[6,'câu lục (6)'],[8,'câu bát (8)']],'Thể thơ lục bát')],'9V5':[0,tho([[7,'câu thất'],[7,'câu thất'],[6,'câu lục'],[8,'câu bát']],'Song thất lục bát: 7-7-6-8')],'7V4':[0,tho([[4,'thơ bốn chữ'],[5,'thơ năm chữ']],'Đếm tiếng mỗi dòng')],
'8V4':[0,doc(['Đề: 2 câu đầu','Thực: câu 3, 4','Luận: câu 5, 6','Kết: 2 câu cuối'],'Bố cục thơ thất ngôn bát cú')],
'7W2':[0,bon([['Phép lặp','lặp lại từ'],['Phép thế','thay bằng từ khác'],['Phép nối','vì thế, tuy nhiên'],['Liên tưởng','từ cùng chủ đề']],'Các phép liên kết')],
'8W3':[0,doc(['Giải thích','Biểu hiện','Nguyên nhân','Tác hại hoặc ý nghĩa','Giải pháp, bài học'],'Nghị luận xã hội')],
'6W3':[0,doc(['Ý kiến','Lí lẽ','Bằng chứng'],'Văn nghị luận',1)],'7W3':[0,doc(['Luận điểm','Lí lẽ','Bằng chứng'],'Bài nghị luận',1)],'7V6':[1,doc(['Nhận xét','Dẫn chứng','Phân tích'],'Phân tích nhân vật',1)],
'8V6':[1,doc(['Trước chuyến đi','Trong chuyến đi','Sau chuyến đi'],'Kể lại chuyến đi',1)],'9V3':[0,doc(['Gặp gỡ','Tai biến','Đoàn tụ'],'Mô hình truyện thơ Nôm',1)],
'9W3':[0,doc(['Nêu vấn đề','Giải thích','Bàn luận, dẫn chứng','Bài học'],'Dàn ý nghị luận xã hội')],'6W5':[1,doc(['Nêu ý kiến','Giải thích lí do','Đưa ví dụ'],'Trình bày ý kiến',1)],
'7W1':[1,doc(['Câu chuyện','Nhân vật làm gì','Bài học'],'Đọc truyện ngụ ngôn',1)]};
for(const k of ['6R1','6R2','6R3','6R4','7R1','7R2','7R3','7R4','8R1','8R2','8R3','8R4','9R1','9R2','9R3','9R4'])G[k]=R5;
for(const id in G){const L=LES[id],[k,h]=G[id];if(L&&L[k])L[k][1]=h}}
