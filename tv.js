/* Tiếng Việt kỳ 2 lớp 3, 4 */
const cap=s=>s[0].toUpperCase()+s.slice(1),low=s=>s[0].toLowerCase()+s.slice(1);
const ch=(ask,ans,bad,tag,hint,steps,o={})=>pick(ask,ans,shuf([...new Set(bad)].filter(x=>x!==''&&x!==undefined&&x!=ans)).map(x=>[x,tag,typeof hint=='function'?hint(x):hint]),steps,{fb:hint&&typeof hint!='function'?hint:0,ek:tag,...o});
const rows=s=>s.trim().split('\n').map(x=>x.trim().split('|'));
/* trạng ngữ | loại | chủ ngữ | ai/con/cái | vị ngữ | làm gì/thế nào */
const PS=rows(`Sáng sớm|tg|đàn chim sẻ|con|ríu rít trên cành bưởi|lg
Mùa hè|tg|hoa phượng|cai|nở đỏ rực|tn
Tối qua|tg|bố em|ai|sửa xong chiếc quạt|lg
Giờ ra chơi|tg|các bạn nam|ai|đá cầu rất vui|lg
Chiều chủ nhật|tg|cả nhà em|ai|dọn vườn|lg
Đêm rằm|tg|ánh trăng|cai|sáng vằng vặc|tn
Mỗi buổi tối|tg|bà nội|ai|kể chuyện cổ tích cho em nghe|lg
Cuối thu|tg|lá bàng|cai|đỏ như lửa|tn
Trên cành cây|nc|chú sóc nhỏ|con|chuyền thoăn thoắt|lg
Dưới ao|nc|đàn vịt|con|bơi lội tung tăng|lg
Ngoài đồng|nc|lúa chín|cai|vàng óng|tn
Trong lớp|nc|cô giáo|ai|giảng bài say sưa|lg
Bên bờ sông|nc|mấy bác nông dân|ai|nghỉ chân uống nước|lg
Trước sân nhà|nc|cây hoa giấy|cai|rực rỡ sắc hồng|tn
Ở góc bếp|nc|chú mèo mướp|con|nằm sưởi ấm|lg
Giữa hồ|nc|những bông sen|cai|thơm ngát|tn
Vì trời mưa to|nn|trận bóng|cai|phải dừng lại|lg
Nhờ chăm chỉ luyện tập|nn|bạn Hà|ai|bơi rất giỏi|tn
Do thức khuya|nn|anh Tuấn|ai|ngáp suốt buổi sáng|lg
Vì bị ốm|nn|bé Na|ai|nghỉ học hai ngày|lg
Nhờ có mưa|nn|cánh đồng|cai|xanh tươi trở lại|tn
Tại chủ quan|nn|chú thỏ|con|thua cuộc|lg
Vì nắng gắt|nn|mặt đường|cai|nóng rát|tn
Nhờ bà chăm sóc|nn|vườn rau|cai|xanh mướt|tn
Để giữ sạch lớp học|md|cả tổ em|ai|quét nhà mỗi ngày|lg
Để có sức khoẻ tốt|md|ông em|ai|tập thể dục đều đặn|lg
Để kịp chuyến xe|md|chị Hoa|ai|dậy từ bốn giờ|lg
Để bảo vệ đàn con|md|gà mẹ|con|xoè rộng đôi cánh|lg
Để mẹ vui|md|hai anh em|ai|tự giác nấu cơm|lg
Để có bóng mát|md|nhà trường|ai|trồng thêm cây|lg
Để chuẩn bị cho mùa đông|md|đàn kiến|con|tha mồi về tổ|lg
Để đất nước giàu mạnh|md|học sinh cả nước|ai|thi đua học tốt|lg
Bằng đôi tay khéo léo|pt|chú thợ mộc|ai|đẽo một con ngựa gỗ|lg
Bằng chiếc thuyền nhỏ|pt|bác lái đò|ai|đưa khách qua sông|lg
Với chiếc kính lúp|pt|bạn Nam|ai|quan sát con kiến|lg
Bằng giọng ấm áp|pt|cô phát thanh viên|ai|đọc bản tin|lg
Với chiếc vòi dài|pt|chú voi|con|cuốn khúc gỗ lên|lg
Bằng những viên gạch cũ|pt|ông em|ai|xây bồn hoa|lg
Với chiếc mỏ cứng|pt|chim gõ kiến|con|bắt sâu trong thân cây|lg
Bằng rơm khô|pt|bà|ai|bện một cái ổ cho gà|lg`).map(([t,k,c,ct,v,vt])=>({t,k,c,ct,v,vt,s:cap(c)+' '+v,f:`${t}, ${c} ${v}`}));
const TK={tg:['thời gian','Khi nào?'],nc:['nơi chốn','Ở đâu?'],nn:['nguyên nhân','Vì sao?'],md:['mục đích','Để làm gì?'],pt:['phương tiện','Bằng gì? Với cái gì?']},TKs=Object.keys(TK);
const CT={ai:'Ai?',con:'Con gì?',cai:'Cái gì?'},b=s=>`<b class="hl">${s}</b>`,qt=s=>`<q>${s}.</q>`;
const others=(p,f,n=3)=>shuf(PS.filter(x=>x!==p&&f(x))).slice(0,n);
const cuts=(ws,k,sep)=>shuf(ws.map((_,i)=>i).filter(i=>i>0&&i!=k)).map(i=>ws.slice(0,i).join(' ')+sep+ws.slice(i).join(' '));
const qKind=(ks,l)=>{const p=P(PS.filter(x=>ks.includes(x.k)));if(l==3){const o=TKs.filter(k=>k!=p.k&&!(p.k=='md'&&k=='nn')&&!(p.k=='nn'&&k=='md')).map(k=>P(PS.filter(x=>x.k==k)));return ch(`Chọn trạng ngữ chỉ <u>${TK[p.k][0]}</u> để điền vào chỗ trống:<br>..., ${p.c} ${p.v}.`,p.t,o.map(x=>x.t),'loai',x=>`“${x}” là trạng ngữ chỉ ${TK[PS.find(y=>y.t==x).k][0]}.`,[`Trạng ngữ chỉ ${TK[p.k][0]} trả lời câu hỏi “${TK[p.k][1]}”`,`Điền được: ${p.t}`])}
 const i=l-1;return ch(`${b(p.t)}, ${p.c} ${p.v}.<br>${i?'Phần tô màu trả lời câu hỏi nào?':'Trạng ngữ tô màu chỉ gì?'}`,cap(TK[p.k][i]),TKs.filter(k=>k!=p.k).map(k=>cap(TK[k][i])),'loai','Thử đặt câu hỏi Khi nào, Ở đâu, Vì sao, Để làm gì, Bằng gì cho phần tô màu.',[`Hỏi: ${TK[p.k][1]} Trả lời: ${p.t}`,`Đây là trạng ngữ chỉ ${TK[p.k][0]}: ${cap(TK[p.k][i])}`])};
/* so sánh: sự vật | đặc điểm | từ so sánh | sự vật 2 */
const SS=rows(`Trăng rằm|tròn vành vạnh|như|cái đĩa bạc
Mặt biển lúc lặng gió|phẳng|tựa|tấm gương
Đôi mắt bé|đen láy|như|hai hạt nhãn
Tiếng suối|trong veo|như|tiếng hát
Mái tóc bà|bạc trắng|như|mây
Dòng sông|uốn lượn|như|dải lụa mềm
Bàn tay em bé|mũm mĩm|như|búp măng
Tán bàng|xoè rộng|như|chiếc ô xanh
Quả ớt chín|đỏ chót|như|ngọn lửa nhỏ
Chú voi|to lớn|như|quả đồi
Ngôi sao đêm|lấp lánh|như|viên kim cương
Bé ngủ|ngoan|như|chú mèo con
Cánh diều|cong|tựa|vầng trăng khuyết
Nước đá|lạnh buốt|như|băng`).map(([a,d,w,z])=>({a,d,w,z,s:`${a} ${d} ${w} ${z}`}));
const SYN=rows('chăm chỉ|siêng năng\nto|lớn\nđẹp|xinh\nnhanh|mau\nvui|mừng\nnhìn|trông\nquả|trái\nbao la|mênh mông\ndũng cảm|gan dạ\nyên tĩnh|lặng lẽ\nđất nước|non sông\nxe lửa|tàu hoả\nmáy bay|phi cơ\nba|bố\nhiền lành|hiền hậu\ngiữ gìn|bảo vệ\ngọn gàng|ngăn nắp\nthông minh|sáng dạ');
const ANT=rows('cao|thấp\ndài|ngắn\nnóng|lạnh\nsáng|tối\nchăm chỉ|lười biếng\nmở|đóng\nvui|buồn\nkhô|ướt\nđầu|cuối\ntrước|sau\nmới|cũ\nrộng|hẹp\nnặng|nhẹ\nkhoẻ|yếu\nnhanh|chậm\nđúng|sai\ncứng|mềm\nsạch|bẩn\nđông đúc|vắng vẻ\nồn ào|yên tĩnh\ndũng cảm|nhút nhát\ngần|xa\nđoàn kết|chia rẽ\nkhó|dễ');
const WC={sv:['chỉ sự vật','dòng sông, ngọn núi, quyển sách, bác sĩ, con thuyền, đám mây, cái cốc, ngôi nhà, cây tre, cô giáo, cánh đồng, chiếc lá'.split(', ')],hd:['chỉ hoạt động','chạy, nhảy, đọc, viết, trồng, tưới, gặt, bơi, nấu, hát, vẽ, quét'.split(', ')],dd:['chỉ đặc điểm','xanh, ngọt, tròn, cao, hiền, mềm, thơm, trắng tinh, đỏ thắm, chua, dài, mập mạp'.split(', ')]};
const SK={ke:['Câu kể','.','kể, tả hoặc giới thiệu'],hoi:['Câu hỏi','?','hỏi điều chưa biết'],khien:['Câu khiến','!','yêu cầu, nhờ vả, đề nghị'],cam:['Câu cảm','!','bộc lộ cảm xúc']};
const SN=rows(`ke|Bà em trồng một luống rau cải
ke|Mặt trời lên cao dần
ke|Lớp em có ba mươi hai bạn
ke|Chú mèo nằm ngủ trên mái nhà
ke|Hôm nay em được đi thăm ông bà
hoi|Bạn đã làm bài tập chưa
hoi|Vì sao lá cây có màu xanh
hoi|Ai là người trực nhật hôm nay
hoi|Quyển sách này giá bao nhiêu
hoi|Khi nào thì trường mình khai giảng
khien|Con hãy mặc áo ấm vào
khien|Các em đừng hái hoa trong công viên
khien|Bạn cho mình mượn cái thước với
khien|Chúng ta hãy cùng trồng cây đi
khien|Đừng chạy ra đường khi có xe
cam|Ôi, bông hoa này đẹp quá
cam|Chao ôi, biển rộng thật
cam|A, mẹ đã về rồi
cam|Bức tranh em vẽ tuyệt quá
cam|Trời ơi, chú chó này dễ thương ghê`).map(([k,s])=>({k,s}));
const MK={':':'Dấu hai chấm','–':'Dấu gạch ngang','“ ”':'Dấu ngoặc kép'};
const MS=rows(`:|Trong vườn có nhiều loại quả □ xoài, ổi, mít và na.|báo hiệu phần liệt kê
:|Em cần mang theo □ bút, thước và vở nháp.|báo hiệu phần liệt kê
:|Lan hỏi mẹ □ “Mẹ ơi, mấy giờ rồi ạ?”|báo hiệu lời nói của nhân vật
:|Bạn Minh reo lên □ “Tuyệt quá!”|báo hiệu lời nói của nhân vật
:|Một năm có bốn mùa □ xuân, hạ, thu, đông.|báo hiệu phần liệt kê
:|Nhà em nuôi ba con vật □ chó, mèo và gà.|báo hiệu phần liệt kê
–|Cô giáo hỏi:<br>□ Ai xung phong lên bảng?|đánh dấu lời nói của nhân vật ở đầu dòng
–|Cậu bé đáp:<br>□ Cháu cảm ơn bà ạ!|đánh dấu lời nói của nhân vật ở đầu dòng
–|Bác bảo vệ dặn:<br>□ Các cháu xếp hàng nhé!|đánh dấu lời nói của nhân vật ở đầu dòng
–|Mẹ bảo:<br>□ Con đi ngủ sớm đi.|đánh dấu lời nói của nhân vật ở đầu dòng
“ ”|Bố bảo: □Con làm tốt lắm!□|đánh dấu lời nói trực tiếp viết cùng dòng
“ ”|Em thích nhất truyện □Cây khế□.|đánh dấu tên truyện
“ ”|Cả lớp hát bài □Lớp chúng ta đoàn kết□.|đánh dấu tên bài hát
“ ”|Bà nói: □Đi đường cẩn thận nhé!□|đánh dấu lời nói trực tiếp viết cùng dòng`);
const LK=rows(`Trong cặp có|sách|vở|bút|thước
Mẹ mua|cam|táo|xoài|chuối
Vườn nhà em trồng|rau cải|cà chua|su hào|bắp cải
Các bạn chơi|nhảy dây|đá cầu|bắn bi|trốn tìm
Buổi sáng em|đánh răng|rửa mặt|ăn sáng|đi học
Chú sóc có bộ lông|mềm|mượt|dày|đẹp
Trên trời có|mây|chim|diều|máy bay`);
/* chính tả: đúng | sai */
const SP=rows('con trâu|con châu\nbức tranh|bức chanh\ncái chổi|cái trổi\nchăm chỉ|trăm chỉ\ntrồng cây|chồng cây\nche chở|tre trở\ntrong trẻo|chong chẻo\ndòng sông|dòng xông\nxanh biếc|sanh biếc\nngôi sao|ngôi xao\nxinh xắn|sinh sắn\nsạch sẽ|xạch xẽ\nhoa sen|hoa xen\nxe đạp|se đạp\nchia sẻ|chia xẻ\nquả na|quả la\nlúa nếp|lúa lếp\nnon nước|lon lước\nlong lanh|nong nanh\nnắng vàng|lắng vàng\nhoa lan|hoa nan\nrực rỡ|dực dỡ\ngia đình|da đình\nra vào|da vào\ndịu dàng|rịu ràng\ngiữ gìn|dữ dìn\nrừng cây|dừng cây\ngiọt sương|dọt sương\nnghỉ ngơi|ngỉ ngơi\ncon nghé|con ngé\nghế gỗ|gế gỗ\nkể chuyện|cể chuyện\nngoằn ngoèo|ngoằn nghèo\nkhúc khuỷu|khúc khỷu');
const TH={'hiện tượng thiên nhiên':'mưa, bão, sấm chớp, cầu vồng, lũ lụt, sương mù','cảnh vật ở nông thôn':'cánh đồng, luỹ tre, ao làng, đống rơm, cây đa, bờ ruộng','cảnh vật ở thành phố':'nhà cao tầng, đèn giao thông, siêu thị, đường nhựa đông xe, tàu điện, vỉa hè','hoạt động trong lễ hội':'rước kiệu, đua thuyền, đấu vật, kéo co, múa lân, thi thổi cơm','việc làm bảo vệ môi trường':'trồng cây, nhặt rác, tiết kiệm nước, phân loại rác, dọn bãi biển, tắt điện khi ra khỏi phòng'};
Object.keys(TH).forEach(k=>TH[k]=TH[k].split(', '));
const TN=rows('Có công mài sắt,|có ngày|nên kim|Kiên trì thì sẽ thành công\nĂn quả|nhớ kẻ|trồng cây|Biết ơn người giúp mình\nLá lành|đùm|lá rách|Giúp đỡ người khó khăn\nMột cây làm|chẳng nên non,|ba cây chụm lại|nên hòn núi cao|Đoàn kết tạo nên sức mạnh\nBầu ơi|thương lấy|bí cùng|Người chung một nước phải thương yêu nhau\nGần mực|thì đen,|gần đèn|thì rạng|Chọn bạn tốt mà chơi\nUống nước|nhớ|nguồn|Biết ơn cội nguồn\nThương người|như thể|thương thân|Yêu thương mọi người như chính mình').map(a=>({p:a.slice(0,-1),m:a.at(-1)}));
/* bài đọc tự viết: [tên, đoạn, [câu hỏi, đúng, sai, sai, sai, chỗ có đáp án]] */
const RD={3:[['Cây ổi của ông','Sau nhà ông có một cây ổi già. Thân cây nhẵn bóng, màu nâu nhạt. Mùa hè, ổi chín thơm khắp vườn. Ông thường chọn quả to nhất để dành cho Na. Một hôm bão lớn làm gãy cành ổi. Na buồn lắm. Ông xoa đầu Na: “Cháu đừng lo, cây còn gốc thì sẽ lại đâm chồi.” Ít lâu sau, từ chỗ gãy nhú lên những mầm xanh bé xíu.',[['Cây ổi được trồng ở đâu?','Sau nhà ông','Trước cổng trường','Bên bờ ao','Trong công viên','Sau nhà ông có một cây ổi già.'],['Vì sao cành ổi bị gãy?','Vì có bão lớn','Vì Na trèo cây','Vì ông chặt','Vì sâu ăn','Một hôm bão lớn làm gãy cành ổi.'],['Ông thường dành quả ổi nào cho Na?','Quả to nhất','Quả bé nhất','Quả xanh nhất','Quả rụng dưới đất','Ông thường chọn quả to nhất để dành cho Na.'],['Câu nào có thể nói về ý của câu chuyện?','Còn hi vọng thì sẽ vượt qua khó khăn','Không nên trồng cây ổi','Bão đến thì phải ở trong nhà','Ổi chín thì phải hái ngay','Cây gãy cành vẫn nhú mầm xanh.'],['Từ nào trong bài chỉ đặc điểm của thân cây?','nhẵn bóng','thơm','to nhất','bé xíu','Thân cây nhẵn bóng, màu nâu nhạt.']]],
['Đôi bạn đom đóm và dế','Đêm hè, Dế Con tập kéo đàn trong bụi cỏ. Trời tối quá, Dế không nhìn thấy dây đàn. Đom Đóm bay qua, bèn đậu xuống, bật chiếc đèn nhỏ lên. Nhờ có ánh đèn, Dế kéo đàn hay hẳn. Nghe tiếng đàn, Đom Đóm quên cả mệt. Từ đó, tối nào hai bạn cũng chơi cùng nhau: một bạn thắp đèn, một bạn kéo đàn.',[['Dế Con gặp khó khăn gì?','Trời tối nên không thấy dây đàn','Đàn bị đứt dây','Trời mưa to','Bị lạc đường','Trời tối quá, Dế không nhìn thấy dây đàn.'],['Đom Đóm giúp Dế bằng cách nào?','Bật đèn soi sáng','Mua đàn mới','Dạy Dế hát','Đưa Dế về nhà','Đom Đóm đậu xuống, bật chiếc đèn nhỏ lên.'],['Câu chuyện khuyên em điều gì?','Bạn bè nên giúp đỡ nhau','Không nên chơi buổi tối','Phải học kéo đàn','Nên bay thật nhanh','Hai bạn giúp nhau nên cùng vui.'],['Câu chuyện xảy ra khi nào?','Đêm hè','Sáng mùa xuân','Trưa mùa đông','Chiều thu','Đêm hè, Dế Con tập kéo đàn trong bụi cỏ.'],['Dấu hai chấm ở câu cuối dùng để làm gì?','Báo hiệu phần giải thích, liệt kê phía sau','Kết thúc câu hỏi','Thể hiện cảm xúc','Đánh dấu tên truyện','... chơi cùng nhau: một bạn thắp đèn, một bạn kéo đàn.']]],
['Phiên chợ quê','Chợ quê họp từ lúc trời còn mờ sương. Các bà, các mẹ gánh rau xanh, trứng gà, cá tươi đến bán. Tiếng chào mời, tiếng cười nói rộn rã. Tí theo bà đi chợ, mắt nhìn không chớp mấy con tò he đủ màu. Bà mỉm cười, mua cho Tí một chú gà trống bằng bột. Tí nâng niu chú gà như giữ một báu vật.',[['Chợ quê họp khi nào?','Từ lúc trời còn mờ sương','Vào buổi trưa','Lúc chiều tối','Vào nửa đêm','Chợ quê họp từ lúc trời còn mờ sương.'],['Bà mua gì cho Tí?','Một chú gà trống bằng bột','Một con gà thật','Một quả trứng','Một cái kẹo','Bà mua cho Tí một chú gà trống bằng bột.'],['Câu nào trong bài có hình ảnh so sánh?','Tí nâng niu chú gà như giữ một báu vật.','Chợ quê họp từ lúc trời còn mờ sương.','Bà mỉm cười.','Tiếng chào mời, tiếng cười nói rộn rã.','Từ “như” là từ so sánh.'],['Từ nào tả âm thanh ở chợ?','rộn rã','mờ sương','xanh','đủ màu','Tiếng chào mời, tiếng cười nói rộn rã.'],['Tí cảm thấy thế nào khi được bà cho quà?','Rất quý món quà','Không thích','Sợ hãi','Giận dỗi','Tí nâng niu chú gà như giữ một báu vật.']]]],
4:[['Người gác đèn biển','Trên hòn đảo nhỏ có một ngọn đèn biển. Mỗi chiều, bác Lâm leo một trăm hai mươi bậc thang để thắp đèn. Có đêm giông bão, sóng đánh ầm ầm, bác vẫn thức trắng canh cho đèn không tắt. Nhờ ánh đèn ấy, bao con thuyền tìm được đường về bến. Có người hỏi bác sống một mình có buồn không. Bác cười hiền: “Mỗi con thuyền về bến an toàn là một người bạn ghé thăm tôi.”',[['Công việc của bác Lâm là gì?','Thắp và canh đèn biển','Đánh cá','Lái thuyền chở khách','Xây cầu thang','Bác leo bậc thang để thắp đèn, thức canh cho đèn không tắt.'],['Vì sao bác thức trắng trong đêm giông bão?','Để canh cho đèn không tắt','Vì sợ sóng','Để đón khách','Vì không ngủ được','Bác vẫn thức trắng canh cho đèn không tắt.'],['Dấu ngoặc kép trong bài dùng để làm gì?','Đánh dấu lời nói của bác Lâm','Đánh dấu tên tác phẩm','Giải thích một từ','Liệt kê đồ vật','Bác cười hiền: “...”'],['Trong câu “Mỗi chiều, bác Lâm leo một trăm hai mươi bậc thang”, đâu là trạng ngữ?','Mỗi chiều','bác Lâm','leo','bậc thang','Mỗi chiều trả lời câu hỏi Khi nào?'],['Bài đọc ca ngợi điều gì ở bác Lâm?','Sự tận tuỵ, hết lòng vì người khác','Tài lái thuyền','Sự giàu có','Tính thích yên tĩnh','Bác vất vả canh đèn để thuyền về an toàn.']]],
['Hạt thóc giống của bà','Mỗi vụ gặt, bà chọn những bông lúa mẩy nhất, buộc thành túm, treo lên gác bếp. Lan hỏi: “Sao bà không đem xay luôn ạ?” Bà bảo đó là thóc giống. Thóc giống phải khô, chắc, không lép thì vụ sau lúa mới tốt. Năm ấy lụt lớn, nhiều nhà mất sạch thóc. Bà gỡ từng túm lúa trên gác bếp, chia cho cả xóm. Mùa sau, cánh đồng lại xanh rì. Lan chợt hiểu vì sao bà quý những bông lúa ấy đến thế.',[['Bà treo thóc giống ở đâu?','Trên gác bếp','Ngoài sân','Trong kho','Dưới gốc cây','Buộc thành túm, treo lên gác bếp.'],['Thóc giống tốt phải như thế nào?','Khô, chắc, không lép','To và ướt','Mới gặt, còn xanh','Đã xay thành gạo','Thóc giống phải khô, chắc, không lép.'],['Khi lụt lớn, bà đã làm gì?','Chia thóc giống cho cả xóm','Bán thóc giống','Cất thóc kỹ hơn','Chuyển đi nơi khác','Bà gỡ từng túm lúa, chia cho cả xóm.'],['Chủ ngữ trong câu “Mùa sau, cánh đồng lại xanh rì” là gì?','cánh đồng','Mùa sau','lại xanh rì','xanh rì','Cái gì lại xanh rì? Cánh đồng.'],['Em thấy bà là người thế nào?','Lo xa và giàu lòng thương người','Hay quên','Nóng tính','Ích kỷ','Bà để dành thóc giống và chia cho xóm.']]],
['Cây cầu tre','Con mương trước làng ngăn lũ trẻ với trường học. Mùa mưa, nước dâng cao, nhiều bạn phải nghỉ. Để các cháu được đến lớp, bác Tư cùng dân làng chặt tre, đóng cọc, bắc một cây cầu. Cầu hẹp, đi phải vịn tay, nhưng chắc chắn. Ngày đầu tiên qua cầu, lũ trẻ reo vang cả khúc mương. Bác Tư đứng nhìn theo, chiếc áo nâu còn lấm bùn.',[['Vì sao mùa mưa nhiều bạn phải nghỉ học?','Vì nước mương dâng cao','Vì trường đóng cửa','Vì bị ốm','Vì đường xa','Mùa mưa, nước dâng cao, nhiều bạn phải nghỉ.'],['“Để các cháu được đến lớp” là trạng ngữ chỉ gì?','Mục đích','Thời gian','Nơi chốn','Phương tiện','Trả lời câu hỏi Để làm gì?'],['Cây cầu được làm bằng gì?','Tre','Gỗ lim','Sắt','Đá','Bác Tư cùng dân làng chặt tre, đóng cọc.'],['Chi tiết nào cho thấy bác Tư vất vả?','Chiếc áo nâu còn lấm bùn','Lũ trẻ reo vang','Cầu hẹp','Nước dâng cao','Câu cuối tả chiếc áo của bác.'],['Tâm trạng lũ trẻ ngày đầu qua cầu thế nào?','Vui sướng','Lo sợ','Buồn bã','Thờ ơ','Lũ trẻ reo vang cả khúc mương.']]]]};
const read=g=>l=>{const [n,p,qs]=P(RD[g]),q=l==1?qs[R(0,2)]:P(qs);return ch(q[0],q[1],q.slice(2,5),'doc','Đọc lại đoạn văn, tìm câu có chứa đáp án.',[`Trong bài: ${q[5]}`,`Đáp án: ${q[1]}`],{read:`<b>${n}</b><br>${p}`})};
/* ngoặc kép, ngoặc đơn */
const NG=rows(`k|Em rất thích truyện “Dế Mèn phiêu lưu ký”.|Đánh dấu tên tác phẩm
k|Bài thơ “Tiếng gà trưa” gợi nhớ về bà.|Đánh dấu tên tác phẩm
k|Báo “Nhi đồng” ra vào thứ hai hằng tuần.|Đánh dấu tên tác phẩm
k|Mẹ dặn: “Con nhớ khoá cửa nhé!”|Đánh dấu lời nói trực tiếp
k|Bác Hồ dạy: “Học tập tốt, lao động tốt.”|Đánh dấu lời nói trực tiếp
k|Cô khen: “Bài của em rất sạch.”|Đánh dấu lời nói trực tiếp
d|Hà Nội (thủ đô của nước ta) có Hồ Gươm.|Đánh dấu phần chú thích
d|Nguyễn Du (1765 – 1820) là nhà thơ lớn.|Đánh dấu phần chú thích
d|Cà phê được trồng nhiều ở Tây Nguyên (Đắk Lắk, Gia Lai).|Đánh dấu phần chú thích
d|Bạn Hùng (lớp trưởng) điểm danh cả lớp.|Đánh dấu phần chú thích
k|Cả lớp cùng hát bài “Lớp chúng mình”.|Đánh dấu tên tác phẩm
k|Em vừa đọc xong truyện “Cây tre trăm đốt”.|Đánh dấu tên tác phẩm
k|Ông bảo: “Cháu ra tưới cây giúp ông.”|Đánh dấu lời nói trực tiếp
k|Lan reo lên: “Diều bay cao quá!”|Đánh dấu lời nói trực tiếp
d|Sông Hương (Huế) chảy êm đềm qua thành phố.|Đánh dấu phần chú thích
d|Cô Mai (giáo viên âm nhạc) dạy chúng em thổi sáo.|Đánh dấu phần chú thích`);
const BR=rows(`Em đang đọc truyện|Sọ Dừa|.\nLớp em tập hát bài|Em yêu trường em|.\nTối nay ti vi chiếu phim|Tấm Cám|.\nChị em thuộc bài thơ|Lượm|.\nCả nhà cùng xem vở kịch|Thánh Gióng|.\nBà kể cho em nghe truyện|Cây khế|.\nCô giáo đọc bài thơ|Mẹ ốm|.\nChúng em múa bài|Cánh cò|.\nAnh trai tặng em cuốn|Đất rừng phương Nam|.\nBố thích xem phim|Đất phương Nam|.`);
/* tên cơ quan: các bộ phận, * là tên riêng, ~ là từ nối */
const ORG=rows(`trường|tiểu học|*kim đồng\ntrường|tiểu học|*nguyễn trãi\ntrường|trung học cơ sở|*lê quý đôn\nnhà xuất bản|*kim đồng\nnhà xuất bản|giáo dục|*việt nam\nbộ|giáo dục|~và|đào tạo\nđài|truyền hình|*việt nam\nbảo tàng|dân tộc học|*việt nam\nbảo tàng|lịch sử|quốc gia\nthư viện|quốc gia|*việt nam\nbệnh viện|nhi|trung ương\nviện|khoa học|giáo dục|*việt nam\nnhà hát|múa rối|*thăng long\nhội|chữ thập đỏ|*việt nam`);
const capw=s=>s.split(' ').map(cap).join(' '),org=(a,f)=>a.map(p=>p[0]=='~'?p.slice(1):p[0]=='*'?f(p.slice(1),1):f(p,0)).join(' ');
/* chọn từ: câu | đúng | sai | sai | sai | lý do */
const CW=rows(`Dòng suối chảy ... qua khe đá.|róc rách|lộp bộp|rì rào|xào xạc|Róc rách là tiếng nước chảy nhẹ.
Mưa rơi ... trên mái tôn.|lộp độp|róc rách|vi vu|thánh thót|Lộp độp là tiếng hạt mưa rơi trên vật cứng.
Gió thổi ... qua kẽ lá.|xào xạc|ầm ầm|lách cách|tí tách|Xào xạc là tiếng lá cây va vào nhau.
Đêm khuya, làng xóm ... trong giấc ngủ.|yên tĩnh|ồn ào|tấp nập|rộn ràng|Đêm khuya ngủ thì phải yên tĩnh.
Bộ đội ta chiến đấu rất ...|dũng cảm|rụt rè|nhút nhát|lười biếng|Chiến đấu thì cần lòng dũng cảm.
Bác nông dân ... làm việc từ sáng sớm.|cần cù|thờ ơ|lười nhác|vội vã|Cần cù là chăm chỉ, chịu khó.
Bà ... ôm cháu vào lòng.|âu yếm|giận dữ|hờ hững|lạnh lùng|Âu yếm thể hiện tình thương.
Mặt trời ... sau dãy núi phía tây.|lặn|mọc|nhô lên|ló ra|Phía tây, chiều tối thì mặt trời lặn.
Lan đã ... lỗi với bạn.|xin|biếu|cho|tặng|Ta nói xin lỗi.
Cháu ... bà gói bánh.|biếu|cho|đưa cho|ném cho|Với người lớn tuổi, dùng từ biếu cho lễ phép.
Ông cụ đã ... ở tuổi chín mươi, cả làng thương tiếc.|qua đời|bỏ đi|ngủ quên|ra về|Qua đời là cách nói trang trọng.
Cánh đồng lúa ... trải dài tới chân trời.|mênh mông|chật hẹp|nhỏ bé|gồ ghề|Trải dài tới chân trời thì rất rộng.
Đường phố giờ tan tầm rất ...|đông đúc|vắng tanh|hoang vu|tĩnh mịch|Giờ tan tầm nhiều người đi lại.
Chú ếch nhảy ... xuống ao.|tõm|rào rào|vù vù|lách tách|Tõm là tiếng vật nhỏ rơi xuống nước.
Hoa ... hương thơm ngát khắp vườn.|toả|đổ|ném|rắc|Hương thơm thì toả ra.
Cô giáo ... giảng bài cho học sinh.|ân cần|cáu kỉnh|uể oải|thờ ơ|Ân cần là quan tâm, chu đáo.`);
const V=(g,i,n,d,f)=>({id:g+'V'+i,n,d,g:f});
SUBJ.tv={n:'Tiếng Việt',w:5,3:[
V(3,1,'So sánh','Tìm hình ảnh so sánh',l=>{const x=P(SS);if(l==1)return ch(`${qt(x.s)}<br>Từ nào là từ so sánh?`,x.w,[x.a.split(' ')[0].toLowerCase(),x.d.split(' ')[0],x.z.split(' ').at(-1)],'loai','Từ so sánh nối hai sự vật giống nhau: như, tựa, giống như, là.',[`Hai sự vật giống nhau: ${low(x.a)} và ${x.z}`,`Từ nối ở giữa: ${x.w}`]);
 if(l==2)return ch(`${qt(x.s)}<br>${x.a} được so sánh với gì?`,x.z,shuf(SS.filter(y=>y.z!=x.z)).slice(0,3).map(y=>y.z),'doc',`Nhìn phần đứng sau từ “${x.w}”.`,[`Tìm từ so sánh: ${x.w}`,`Ngay sau đó là: ${x.z}`]);
 return ch('Câu nào có hình ảnh so sánh?',x.s+'.',others({},p=>!p.v.includes('như')).map(p=>p.s+'.'),'loai','Câu so sánh có hai sự vật và từ như, tựa ở giữa.',['Tìm câu có từ như, tựa, giống như',`${x.a} giống ${x.z}: ${x.s}.`])}),
V(3,2,'Khi nào, ở đâu, vì sao','Trả lời câu hỏi cho bộ phận câu',l=>{const p=P(PS.filter(x=>l>1||'tg nc'.includes(x.k)));if(l<3)return ch(`${b(p.t)}, ${p.c} ${p.v}.<br>Phần tô màu trả lời câu hỏi nào?`,TK[p.k][1],TKs.filter(k=>k!=p.k).map(k=>TK[k][1]),'cau','Thử dùng từng câu hỏi để hỏi, xem phần tô màu có trả lời được không.',[`Hỏi thử: ${TK[p.k][1]}`,`Trả lời: ${p.t}. Vậy câu hỏi là: ${TK[p.k][1]}`]);const o=TKs.filter(k=>k!=p.k&&!(p.k+k=='mdnn'||p.k+k=='nnmd')).map(k=>P(PS.filter(x=>x.k==k)).t);return ch(`Cụm từ nào trả lời câu hỏi sau?<br>${b(TK[p.k][1])}`,p.t,o,'cau',x=>`“${x}” trả lời câu hỏi “${TK[PS.find(y=>y.t==x).k][1]}”.`,[`Đọc câu hỏi: ${TK[p.k][1]}`,`Trả lời được: ${p.t}`])}),
V(3,3,'Cùng nghĩa, trái nghĩa','Tìm từ gần nghĩa và trái nghĩa',l=>{const s=l==1?1:l==2?0:R(0,1),A=s?SYN:ANT;if(l==2&&R(0,1))return match('Nối hai từ trái nghĩa.',shuf(ANT).slice(0,4),'tu',['Trái nghĩa là nghĩa ngược nhau','Đọc từng cặp: cao và thấp, dài và ngắn']);const x=P(A),r=R(0,1),bad=shuf([...new Set([...SYN,...ANT].flat())].filter(w=>![...SYN,...ANT].some(p=>p.includes(w)&&(p.includes(x[0])||p.includes(x[1])))&&!x.includes(w))).slice(0,4),tr=(s?ANT:SYN).find(p=>p.includes(x[r]));if(tr){bad.unshift(tr.find(w=>w!=x[r]));bad.length=3}const B=bad.slice(0,3);return ch(`Từ nào ${s?'cùng nghĩa':'trái nghĩa'} với “${x[r]}”?`,x[1-r],B,'tu',s?'Cùng nghĩa là thay cho nhau được trong câu.':'Trái nghĩa là nghĩa ngược hẳn nhau.',[s?`Thử thay “${x[r]}” bằng từ khác mà nghĩa không đổi`:`Tìm từ có nghĩa ngược với “${x[r]}”`,`${cap(x[r])} và ${x[1-r]} ${s?'cùng nghĩa':'trái nghĩa'}`])}),
V(3,4,'Sự vật, hoạt động, đặc điểm','Nhận ra ba nhóm từ',l=>{const ks=shuf(Object.keys(WC)),k=ks[0],w=P(WC[k][1]);if(l==1)return ch(`Từ “${w}” là từ chỉ gì?`,cap(WC[k][0].slice(4)),ks.slice(1).map(x=>cap(WC[x][0].slice(4))),'loai','Sự vật gọi tên người, vật. Hoạt động là việc làm. Đặc điểm tả màu, hình, tính nết.',[k=='sv'?`Đây là gì? ${cap(w)}`:k=='hd'?`Làm gì? ${cap(w)}`:`Như thế nào? ${cap(w)}`,`Từ chỉ ${WC[k][0].slice(4)}: ${cap(WC[k][0].slice(4))}`]);
 if(l==2)return ch(`Từ nào là từ ${WC[k][0]}?`,w,[P(WC[ks[1]][1]),P(WC[ks[2]][1]),P(WC[ks[1]][1])],'loai',x=>`“${x}” là từ ${WC[Object.keys(WC).find(y=>WC[y][1].includes(x))][0]}.`,['Hỏi từng từ: là gì, làm gì hay thế nào?',`Từ ${WC[k][0]}: ${w}`]);
 return ch('Từ nào khác nhóm với các từ còn lại?',w,shuf(WC[ks[1]][1]).slice(0,3),'loai',`Ba từ kia cùng là từ ${WC[ks[1]][0]}.`,[`Ba từ là từ ${WC[ks[1]][0]}`,`Từ ${WC[k][0]} là: ${w}`])}),
V(3,5,'Kể, hỏi, khiến, cảm','Bốn kiểu câu',l=>{const s=P(SN),K=SK[s.k];if(l<3)return ch(`<q>${s.s}${l==1?K[1]:''}</q><br>Đây là kiểu câu gì?`,K[0],Object.keys(SK).filter(k=>k!=s.k).map(k=>SK[k][0]),'loai',x=>`${x} dùng để ${Object.values(SK).find(y=>y[0]==x)[2]}. Câu này thì không phải.`,[`Câu này dùng để ${K[2]}`,`Vậy là: ${K[0]}`]);const o=shuf(Object.keys(SK).filter(k=>k!=s.k)).map(k=>P(SN.filter(x=>x.k==k)).s);return ch(`Dòng nào là ${low(K[0])}?`,s.s,o,'loai',x=>`Đó là ${low(SK[SN.find(y=>y.s==x).k][0])}.`,[`${K[0]} dùng để ${K[2]}`,`Chọn: ${s.s}`])}),
V(3,6,'Hai chấm, gạch ngang, ngoặc kép','Chọn dấu câu phù hợp',l=>{const m=P(MS),u=m[2];if(l<3)return ch(`Chọn dấu điền vào ô trống:<br>${m[1]}`,MK[m[0]],[...Object.values(MK),'Dấu chấm hỏi'],'dau','Liệt kê hay dẫn lời thì cần dấu hai chấm. Đầu dòng lời thoại cần gạch ngang. Ngoặc kép bao quanh lời nói, tên truyện.',[`Chỗ này cần dấu để ${u}`,`Điền: ${MK[m[0]]}`]);const us=[...new Set(MS.map(x=>cap(x[2])))];return ch(`${m[1].replace(/□/,m[0][0]).replace('□',m[0].at(-1))}<br>${MK[m[0]]} trong câu dùng để làm gì?`,cap(u),us,'dau','Nhìn phần đứng ngay sau dấu: là lời nói, danh sách hay tên truyện?',['Nhìn phần đứng sau dấu câu',`Dùng để: ${cap(u)}`])}),
V(3,7,'Dấu chấm, dấu phẩy','Đặt dấu đúng chỗ trong câu',l=>{if(l==1){const s=P(SN.filter(x=>x.k!='khien')),K=SK[s.k],nm={'.':'Dấu chấm','?':'Dấu chấm hỏi','!':'Dấu chấm than'};return ch(`Câu này kết thúc bằng dấu gì?<br><q>${s.s} ...</q>`,nm[K[1]],[...Object.values(nm),'Dấu phẩy'],'dau','Hỏi thì dùng dấu hỏi, cảm xúc mạnh thì dùng chấm than, kể thì dùng dấu chấm.',[`Câu dùng để ${K[2]}`,`Điền: ${nm[K[1]]}`])}
 if(l==2){const [h,...w]=P(LK),[x,y,z,t]=shuf(w);if(h.startsWith('Buổi')){const [p,q,r,s]=w;return ch('Dòng nào đặt dấu phẩy đúng?',`${h} ${p}, ${q}, ${r} rồi ${s}.`,[`${h} ${p} ${q}, ${r} rồi ${s}.`,`${h}, ${p} ${q} ${r} rồi ${s}.`,`${h} ${p}, ${q} ${r}, rồi ${s}.`],'dau','Dấu phẩy ngăn cách các việc liệt kê đứng cạnh nhau.',['Các việc đứng cạnh nhau thì ngăn bằng dấu phẩy',`${h} ${p}, ${q}, ${r} rồi ${s}.`])}return ch('Dòng nào đặt dấu phẩy đúng?',`${h} ${x}, ${y}, ${z} và ${t}.`,[`${h} ${x} ${y}, ${z} và ${t}.`,`${h}, ${x} ${y} ${z} và ${t}.`,`${h} ${x}, ${y} ${z}, và ${t}.`],'dau','Dấu phẩy ngăn cách các từ liệt kê đứng cạnh nhau, trước chữ và thì không cần.',['Các từ liệt kê ngăn nhau bằng dấu phẩy',`${h} ${x}, ${y}, ${z} và ${t}.`])}
 const p=P(PS.filter(x=>'tg nc'.includes(x.k))),ws=`${p.t} ${p.c} ${p.v}`.split(' ');return ch('Dòng nào đặt dấu phẩy đúng?',p.f+'.',cuts(ws,p.t.split(' ').length,', ').map(x=>x+'.').slice(0,3),'dau',`Dấu phẩy đứng sau phần chỉ ${TK[p.k][0]} ở đầu câu.`,[`Phần chỉ ${TK[p.k][0]}: ${p.t}`,`${p.f}.`])}),
V(3,8,'Chính tả','ch/tr, s/x, l/n, r/d/gi, ng/ngh',l=>{const o=shuf(SP);if(l<3||R(0,1)){const n=l==1?1:3;return ch(l==1?'Từ nào viết đúng?':'Từ nào viết đúng chính tả?',o[0][0],l==1?[o[0][1]]:o.slice(1,4).map(x=>x[1]),'chinhta',x=>`Viết đúng là “${SP.find(y=>y[1]==x)[0]}”.`,['Đọc chậm từng tiếng, nhớ lại chữ đã gặp trong sách',`Viết đúng: ${o[0][0]}`])}return ch('Từ nào viết sai chính tả?',o[0][1],o.slice(1,4).map(x=>x[0]),'chinhta',x=>`“${x}” viết đúng rồi.`,[`Phải viết là “${o[0][0]}”`,`Từ viết sai: ${o[0][1]}`])}),
V(3,9,'Mở rộng vốn từ','Thiên nhiên, quê hương, lễ hội, tục ngữ',l=>{const ks=shuf(Object.keys(TH)),k=ks[0],w=P(TH[k]);if(l==1)return ch(`Từ nào chỉ ${k}?`,w,ks.slice(1,4).map(x=>P(TH[x])),'tu',x=>`“${x}” chỉ ${ks.find(y=>TH[y].includes(x))}.`,[`Tìm từ nói về ${k}`,`Đó là: ${w}`]);if(l==2)return ch('Từ nào khác nhóm với các từ còn lại?',w,shuf(TH[ks[1]]).slice(0,3),'tu',`Ba từ kia cùng chỉ ${ks[1]}.`,[`Ba từ cùng chỉ ${ks[1]}`,`Khác nhóm: ${w}`]);const t=P(TN);return R(0,1)?{kind:'tiles',txt:1,ask:'Xếp lại thành câu tục ngữ, ca dao.',tiles:shuf(t.p),sep:' ',ans:t.p.join(' '),ek:'tu',fb:'Đọc nhẩm xem câu nào nghe quen và có vần.',traps:{},steps:[`Ý nghĩa: ${t.m}`,t.p.join(' ')]}:ch(`<q>${t.p.join(' ')}</q><br>Câu này khuyên điều gì?`,t.m,TN.filter(x=>x!==t&&!(/Biết ơn/.test(x.m)&&/Biết ơn/.test(t.m))&&!(/yêu|thương|Giúp/i.test(x.m)&&/yêu|thương|Giúp/i.test(t.m))).map(x=>x.m),'tu','Nghĩ đến hình ảnh trong câu, rồi suy ra lời khuyên.',['Hình ảnh trong câu gợi ra một lời khuyên',`Khuyên: ${t.m}`])}),
V(3,10,'Đọc hiểu','Đọc đoạn văn rồi trả lời',read(3))],
4:[
V(4,1,'Câu và hai thành phần','Câu đủ ý, có chủ ngữ và vị ngữ',l=>{const p=P(PS);if(l==1)return ch('Dòng nào đã thành câu?',p.s+'.',[cap(p.c)+'.',cap(p.v)+'.',p.t+'.'],'cau','Câu phải cho biết ai hoặc cái gì, và làm gì hoặc thế nào.',[`Hỏi ${CT[p.ct]} ${cap(p.c)}`,`Đủ cả hai phần: ${p.s}.`]);const ws=p.s.split(' '),k=p.c.split(' ').length;if(l==2||R(0,1))return ch('Dấu gạch chéo tách đúng chủ ngữ và vị ngữ ở dòng nào?',ws.slice(0,k).join(' ')+' / '+ws.slice(k).join(' '),cuts(ws,k,' / ').slice(0,3),'cau',`Hỏi “${CT[p.ct]}” để tìm chủ ngữ. Phần còn lại là vị ngữ.`,[`${CT[p.ct]} ${cap(p.c)}`,`${cap(p.c)} / ${p.v}`]);const o=others(p,x=>x.ct!=p.ct);return ch(`${qt(p.s)}<br>Phần “${p.v}” là gì trong câu?`,'Vị ngữ',['Chủ ngữ','Trạng ngữ','Cả câu'],'cau','Phần nói về hoạt động, đặc điểm của sự vật là vị ngữ.',[`Chủ ngữ: ${p.c}`,`Phần còn lại là: Vị ngữ`])}),
V(4,2,'Chủ ngữ','Ai, con gì, cái gì',l=>{const p=P(PS);if(l==2)return ch(`${b(cap(p.c))} ${p.v}.<br>Chủ ngữ tô màu trả lời câu hỏi nào?`,CT[p.ct],[...Object.values(CT),'Làm gì?'],'cau','Chỉ người thì hỏi Ai, chỉ con vật thì hỏi Con gì, chỉ đồ vật, cây cối thì hỏi Cái gì.',[`“${cap(p.c)}” chỉ ${p.ct=='ai'?'người':p.ct=='con'?'con vật':'sự vật'}`,`Câu hỏi: ${CT[p.ct]}`]);return ch(`<q>${l==1?p.s:p.f}.</q><br>Đâu là chủ ngữ?`,p.c,[p.v,l==1?p.v.split(' ').slice(-2).join(' '):p.t,l==1?p.c+' '+p.v.split(' ')[0]:p.c+' '+p.v],'cau',`Đặt câu hỏi “${CT[p.ct]}” cho câu này.`,[`${CT[p.ct]} ${p.v}?`,`Chủ ngữ: ${p.c}`])}),
V(4,3,'Vị ngữ','Làm gì, thế nào, là gì',l=>{if(l==2){const x=R(0,2),L=rows('Hà Nội|là thủ đô của nước ta\nMẹ em|là y tá\nCá heo|là loài vật thông minh\nHoa sen|là loài hoa em yêu nhất\nBạn Dũng|là đội trưởng đội bóng'),p=x==2?P(L).slice():null,s=x<2?P(PS.filter(y=>y.vt==(x?'tn':'lg')&&!['phải dừng lại','nở đỏ rực','bơi rất giỏi','thua cuộc'].includes(y.v))):null,a=['Làm gì?','Thế nào?','Là gì?'][x];return ch(`${p?p[0]:cap(s.c)} ${b(p?p[1]:s.v)}.<br>Vị ngữ tô màu trả lời câu hỏi nào?`,a,['Làm gì?','Thế nào?','Là gì?','Khi nào?'],'cau','Vị ngữ nói về việc làm, đặc điểm hay giới thiệu?',[x==0?'Vị ngữ nêu việc làm':x==1?'Vị ngữ nêu đặc điểm':'Vị ngữ bắt đầu bằng từ là, dùng để giới thiệu',`Câu hỏi: ${a}`])}const p=P(PS);return ch(`<q>${l==1?p.s:p.f}.</q><br>Đâu là vị ngữ?`,p.v,[p.c,l==1?p.c+' '+p.v.split(' ')[0]:p.t,p.v.split(' ').slice(1).join(' ')],'cau','Tìm chủ ngữ trước, phần nói về chủ ngữ là vị ngữ.',[`Chủ ngữ: ${p.c}`,`Vị ngữ: ${p.v}`])}),
V(4,4,'Trạng ngữ','Phần đứng đầu câu bổ sung ý nghĩa',l=>{const p=P(PS);if(l==1)return ch(`${qt(p.f)}<br>Đâu là trạng ngữ?`,p.t,[p.c,p.v,p.c+' '+p.v],'cau','Trạng ngữ thường đứng đầu câu, ngăn bằng dấu phẩy.',['Nhìn phần đứng trước dấu phẩy',`Trạng ngữ: ${p.t}`]);if(l==2)return ch('Câu nào có trạng ngữ?',p.f+'.',others(p,()=>1).map(x=>x.s+'.'),'cau','Tìm câu có phần đứng đầu, ngăn bằng dấu phẩy, nói rõ khi nào, ở đâu, vì sao...',[`Trạng ngữ là: ${p.t}`,p.f+'.']);const ws=`${p.t} ${p.c} ${p.v}`.split(' ');return ch('Dòng nào đặt dấu phẩy đúng sau trạng ngữ?',p.f+'.',cuts(ws,p.t.split(' ').length,', ').map(x=>x+'.').slice(0,3),'dau','Đọc câu, tìm hết phần trạng ngữ rồi mới đặt dấu phẩy.',[`Trạng ngữ: ${p.t}`,p.f+'.'])}),
V(4,5,'Thời gian, nơi chốn','Trạng ngữ trả lời khi nào, ở đâu',l=>qKind(['tg','nc'],l)),
V(4,6,'Nguyên nhân, mục đích','Và trạng ngữ chỉ phương tiện',l=>qKind(['nn','md','pt'],l)),
V(4,7,'Ngoặc kép, ngoặc đơn','Công dụng của hai loại dấu',l=>{const x=P(NG),k=x[0]=='k'?'Dấu ngoặc kép':'Dấu ngoặc đơn';if(l==1)return ch(`${x[1]}<br>${k} trong câu dùng để làm gì?`,x[2],['Đánh dấu tên tác phẩm','Đánh dấu lời nói trực tiếp','Đánh dấu phần chú thích','Kết thúc câu hỏi'],'dau','Nhìn phần nằm trong dấu: là tên truyện, lời nói hay lời giải thích thêm?',['Đọc phần nằm trong dấu',`Dùng để: ${x[2]}`]);if(l==2){const y=x[1].replace(/[“”()]/g,'');return ch(`Câu này đang thiếu một cặp dấu. Đó là dấu gì?<br>${y}`,k,['Dấu ngoặc kép','Dấu ngoặc đơn','Dấu gạch chéo','Dấu chấm hỏi'],'dau','Lời nói, tên tác phẩm thì dùng ngoặc kép. Lời giải thích thêm thì dùng ngoặc đơn.',[x[1],`Cần: ${k}`])}const [a,n]=P(BR);return ch('Dòng nào dùng dấu ngoặc kép đúng?',`${a} “${n}”.`,[`“${a}” ${n}.`,`${a.split(' ').slice(0,-1).join(' ')} “${a.split(' ').at(-1)}” ${n}.`,`“${a} ${n}”.`],'dau','Ngoặc kép chỉ bao quanh tên tác phẩm.',[`Tên tác phẩm: ${n}`,`${a} “${n}”.`])}),
V(4,8,'Tên cơ quan, tổ chức','Viết hoa đúng từng bộ phận',l=>{const a=P(ORG),ok=org(a,(s,r)=>r?capw(s):cap(s)),bad=[org(a,s=>capw(s)),cap(org(a,(s,r)=>r?capw(s):s)),cap(org(a,(s,r)=>r?cap(s):s)),org(a,s=>s),cap(org(a,s=>s))];if(l==1){const n=a.filter(x=>x[0]!='~').length;return R(0,1)&&a.length>2?num(`Tên “${ok}” gồm mấy bộ phận?`,n,[[ok.split(' ').length,'loai','Đó là số tiếng. Mỗi bộ phận có thể gồm nhiều tiếng.'],[1,'loai','Nhìn các chữ viết hoa đầu bộ phận.']],[`Tách ra: ${org(a,(s,r)=>(r?capw(s):cap(s))+' |').replace(/ \|$/,'')}`,`Có ${n} bộ phận`]):ch('Tên nào viết hoa đúng?',ok,bad.slice(1),'chinhta','Viết hoa chữ đầu của mỗi bộ phận. Tên riêng thì viết hoa mọi tiếng.',['Mỗi bộ phận viết hoa chữ cái đầu',`Viết đúng: ${ok}`])}return ch(`Viết đúng tên này: “${org(a,s=>s)}”`,ok,bad.slice(0,l==2?4:3),'chinhta','Viết hoa chữ đầu của mỗi bộ phận. Tên riêng thì viết hoa mọi tiếng.',[`Tách bộ phận: ${org(a,s=>s+' |').replace(/ \|$/,'')}`,`Viết đúng: ${ok}`])}),
V(4,9,'Lựa chọn từ ngữ','Chọn từ hay và đúng nghĩa',l=>{const i=l==1?R(0,9):R(0,15),x=CW[i];return ch(`Chọn từ điền vào chỗ trống:<br>${x[0]}`,x[1],x.slice(2,5),'tu','Đặt thử từng từ vào câu rồi đọc to xem có hợp không.',[x[5],`Điền: ${x[1]}`])}),
V(4,10,'Đọc hiểu','Đọc đoạn văn rồi trả lời',read(4))]};
