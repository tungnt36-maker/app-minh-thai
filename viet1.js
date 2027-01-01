/* Tiếng Việt lớp 1 */
{const HV=`🐱 mèo m eo huyền
🐔 gà g a huyền
🐮 bò b o huyền
🐟 cá c a sắc
🐝 ong - ong ngang
🦋 bướm b ươm sắc
🌸 hoa h oa ngang
🍌 chuối ch uôi sắc
🍎 táo t ao sắc
🥭 xoài x oai huyền
🍇 nho nh o ngang
🏠 nhà nh a huyền
🚗 xe x e ngang
⛵ thuyền th uyên huyền
📖 sách s ach sắc
🐢 rùa r ua huyền
🐸 ếch - êch sắc
🐘 voi v oi ngang
🐯 hổ h ô hỏi
🐻 gấu g âu sắc
🦆 vịt v it nặng
🐜 kiến k iên sắc
🌙 trăng tr ăng ngang
⭐ sao s ao ngang
☁️ mây m ây ngang
🌳 cây c ây ngang
👁️ mắt m ăt sắc
👂 tai t ai ngang
👃 mũi m ui ngã
🦷 răng r ăng ngang
🥚 trứng tr ưng sắc
🍚 cơm c ơm ngang
🍞 bánh b anh sắc
🧦 tất t ât sắc
🥁 trống tr ông sắc
🔔 chuông ch uông ngang
🛏️ giường gi ương huyền
🐑 cừu c ưu huyền
🐴 ngựa ng ưa nặng
🍉 dưa d ưa ngang
🥕 cà rốt|
🦐 tôm t ôm ngang
🐍 rắn r ăn sắc
🌽 ngô ng ô ngang
☂️ ô - ô ngang
🦀 cua c ua ngang
🐶 chó ch o sắc
🐐 dê d ê ngang
🍐 lê l ê ngang
🔥 lửa l ưa hỏi`.split('\n').filter(x=>!x.includes('|')).map(x=>x.split(' ')),pic=e=>({pic:`<div class="emo">${e}</div>`}),TH={ngang:'không dấu',huyền:'dấu huyền',sắc:'dấu sắc',hỏi:'dấu hỏi',ngã:'dấu ngã',nặng:'dấu nặng'};
const am=l=>{const x=P(HV.filter(x=>x[2]!='-'&&(l>1||x[2].length==1))),o=shuf([...new Set(HV.map(y=>y[2]))].filter(y=>y!='-'&&y!=x[2]&&(l>2||y.length==1)&&!(/^(c|k)$/.test(y)&&/^(c|k)$/.test(x[2])))).slice(0,3);return ch(`Tiếng “${x[1]}” bắt đầu bằng âm nào?`,x[2],o,'tu','Đọc to tiếng đó, nghe âm đầu tiên.',[`${x[1]}: ${x[2]} đứng đầu`,x[2]],pic(x[0]))};
const van=(re)=>l=>{const x=P(HV.filter(x=>re.test(x[3]))),o=shuf([...new Set(HV.map(y=>y[3]))].filter(y=>y!=x[3]&&y.length>1)).slice(0,3);return ch(`Tiếng “${x[1]}” có vần nào?`,x[3],o,'tu','Bỏ âm đầu và dấu thanh, phần còn lại là vần.',[`${x[2]=='-'?'Không có âm đầu':'Bỏ âm đầu '+x[2]}, bỏ dấu thanh`,`Vần còn lại: ${x[3]}`],pic(x[0]))};
const thanh=l=>{const x=P(HV);return ch(`Tiếng “${x[1]}” có dấu thanh gì?`,cap(TH[x[4]]),shuf(Object.values(TH)).map(cap),'dau','Nhìn dấu ở trên hoặc dưới chữ.',[`${cap(x[1])}: ${TH[x[4]]}`,cap(TH[x[4]])],pic(x[0]))};
const hinh=l=>{const x=P(HV);return R(0,1)?ch('Đây là gì?',cap(x[1]),shuf(HV.filter(y=>y!=x&&(l<2||y[2][0]==x[2][0]||R(0,1)))).slice(0,3).map(y=>cap(y[1])),'tu','Nhìn hình rồi đánh vần từng từ.',[`Đánh vần: ${x[1]}`,cap(x[1])],pic(x[0])):match('Nối hình với tiếng đúng.',shuf(HV).slice(0,4).map(y=>[y[0],y[1]]),'tu',['Đánh vần từng tiếng rồi tìm hình'])};
const lv=(...t)=>chips(...t);
const A=[
H('1V1','Âm đầu','Nghe và nhận ra âm đứng đầu tiếng',am,[['Tiếng mèo bắt đầu bằng âm m.','<div class="emo">🐱</div>'+eq(mark('m')+'èo')],['Có âm ghi bằng hai chữ cái: ch, nh, th, tr.',lv('ch: chó','nh: nhà','th: thỏ','tr: trống')]]),
H('1V2','Dấu thanh','Huyền, sắc, hỏi, ngã, nặng',thanh,[['Tiếng Việt có năm dấu thanh.',lv('mà: huyền','má: sắc','mả: hỏi','mã: ngã','mạ: nặng')],['Không có dấu gì gọi là thanh ngang.',lv('ma','ba','hoa')]]),
H('1V3','c hay k, g hay gh, ng hay ngh','Luật chính tả đầu tiên',bank(`Điền c hay k: ...im chỉ|k|c|Trước i, e, ê viết k.
Điền c hay k: con ...á|c|k|Trước a, o, u viết c.
Điền c hay k: cái ...ẹo|k|c|Trước e viết k.
Điền c hay k: quả ...am|c|k|Trước a viết c.
Điền c hay k: ...ể chuyện|k|c|Trước ê viết k.
Điền c hay k: ...ô giáo|c|k|Trước ô viết c.
Điền g hay gh: cái ...ế|gh|g|Trước ê viết gh.
Điền g hay gh: con ...à|g|gh|Trước a viết g.
Điền g hay gh: ...i nhớ|gh|g|Trước i viết gh.
Điền g hay gh: nhà ...a|g|gh|Trước a viết g.
Điền g hay gh: ...é thăm bà|gh|g|Trước e viết gh.
Điền g hay gh: tủ ...ỗ|g|gh|Trước ô viết g.
Điền ng hay ngh: con ...é|ngh|ng|Trước e viết ngh.
Điền ng hay ngh: bắp ...ô|ng|ngh|Trước ô viết ng.
Điền ng hay ngh: củ ...ệ|ngh|ng|Trước ê viết ngh.
Điền ng hay ngh: ...ày mai|ng|ngh|Trước a viết ng.
Điền ng hay ngh: suy ...ĩ|ngh|ng|Trước i viết ngh.
Điền ng hay ngh: ...ủ trưa|ng|ngh|Trước u viết ng.`.replace(/\|([^|\n]+)$/gm,'|||$1'),'chinhta'),[['Trước i, e, ê thì viết k, gh, ngh.',lv('kim','ghế','nghé')],['Trước các chữ còn lại thì viết c, g, ng.',lv('cá','gà','ngô')],['Mẹo nhớ: i, e, ê thích bạn có chữ h hoặc chữ k đi cùng.',lv('kẹo','ghi','nghỉ')]]),
H('1V4','Vần có hai âm','ai, ao, an, am, at, ông...',van(/^.{2}$|^ông$|^ong$|^anh$|^ach$|^ưng$|^ăng$|^êch$/),[['Tiếng táo gồm t, vần ao và dấu sắc.','<div class="emo">🍎</div>'+eq('t + '+mark('ao')+' + dấu sắc','= táo')],['Đánh vần: tờ, ao, tao, sắc, táo.',lv('tờ','ao','tao','sắc','táo')]]),
H('1V5','Vần khó','iên, uôi, ươm, uyên, oa, oai...',van(/^(eo|ua|ưa|oa|oai|uôi|ươm|uyên|iên|uông|ương|ưu|âu|ây|êch|oi|ui)$/),[['Vần uôi có âm đôi uô và i.','<div class="emo">🍌</div>'+eq('ch + '+mark('uôi')+' + dấu sắc','= chuối')],['Vần uyên có bốn chữ, đọc chậm nhé.','<div class="emo">⛵</div>'+eq('th + '+mark('uyên')+' + dấu huyền','= thuyền')]]),
H('1V6','Nhìn hình, chọn từ','Đọc trơn tiếng và từ',hinh,[['Nhìn hình, đọc từng từ rồi chọn.','<div class="emo">🐘</div>'+lv('voi','vịt','gấu')],['Đọc chậm cũng được, miễn là đúng.',lv('v','oi','voi')]]),
H('1V7','Xếp tiếng thành câu','Câu ngắn 3 đến 7 tiếng',xep(`Bé đi học.
Mẹ nấu cơm.
Bà kể chuyện.
Bố đọc báo.
Gà gáy ò ó.
Bé chào cô giáo.
Mèo nằm sưởi nắng.
Em yêu mẹ lắm.
Chim hót trên cành.
Hoa sen thơm ngát.
Bé giúp mẹ quét nhà.
Ông tưới cây trong vườn.
Cả nhà ngồi ăn cơm.
Đàn cá bơi dưới ao.
Bà cho em quả thị chín.
Chú bộ đội đứng gác đêm khuya.
Lan và Hà cùng nhau tập hát.`),[['Câu nói trọn một ý. Tiếng đầu câu viết hoa.',sen(['Bé','ai','a'],['đi học.','làm gì','b'])],['Cuối câu có dấu chấm.',lv('Bé','chào','cô giáo','.')]]),
docH('1R1','Đọc câu và đoạn ngắn','Đọc rồi trả lời',docs(`# Mèo con|Nhà bé Na có con mèo. Lông mèo màu vàng. Mèo thích nằm bên cửa sổ. Bé Na đặt tên mèo là Mướp.
Nhà bé Na nuôi con gì?|Con mèo|Con chó|Con gà|Con thỏ|Nhà bé Na có con mèo.
Lông mèo màu gì?|Màu vàng|Màu đen|Màu trắng|Màu xám|Lông mèo màu vàng.
Mèo tên là gì?|Mướp|Na|Vàng|Miu|Bé Na đặt tên mèo là Mướp.
Mèo thích nằm ở đâu?|Bên cửa sổ|Trên giường|Dưới bếp|Ngoài sân|Mèo thích nằm bên cửa sổ.
# Đi chợ|Sáng chủ nhật, mẹ cho Bi đi chợ. Mẹ mua cá, rau và cà chua. Bi xách giúp mẹ túi rau. Mẹ khen Bi ngoan.
Mẹ cho Bi đi đâu?|Đi chợ|Đi học|Đi bơi|Đi chơi công viên|Mẹ cho Bi đi chợ.
Bi giúp mẹ việc gì?|Xách túi rau|Nấu cơm|Rửa cá|Trả tiền|Bi xách giúp mẹ túi rau.
Mẹ không mua thứ gì?|Thịt|Cá|Rau|Cà chua|Mẹ mua cá, rau và cà chua.
Mẹ khen Bi thế nào?|Bi ngoan|Bi khoẻ|Bi cao|Bi hát hay|Mẹ khen Bi ngoan.
# Cây bàng|Trước lớp em có cây bàng. Mùa hè, tán bàng như cái ô xanh. Chúng em ngồi dưới gốc cây đọc truyện. Chim sẻ cũng thích đậu ở đó.
Cây bàng ở đâu?|Trước lớp|Sau nhà|Trên đồi|Bên ao|Trước lớp em có cây bàng.
Tán bàng giống cái gì?|Cái ô xanh|Cái quạt|Cái nón lá|Cái chăn|Tán bàng như cái ô xanh.
Các bạn làm gì dưới gốc cây?|Đọc truyện|Đá bóng|Ngủ trưa|Nhảy dây|Chúng em ngồi dưới gốc cây đọc truyện.
Con gì thích đậu trên cây?|Chim sẻ|Con bướm|Con ve|Con sóc|Chim sẻ cũng thích đậu ở đó.`))];
A.push(H('1V8','Ôn tập học kỳ 1','Âm, vần, dấu thanh, đọc',bk(A[0].g,A[1].g,A[2].g,A[3].g,A[4].g,A[7].g),[['Đọc lại các âm, vần đã học, chỗ nào quên thì mở bài giảng.',lv('âm đầu','vần','dấu thanh')],['Đọc to thành tiếng sẽ nhớ lâu hơn.',lv('đọc to','đọc chậm','đọc lại')]]));
lop('tv','11',[['Âm và dấu thanh',A.slice(0,3)],['Học vần',A.slice(3,6)],['Đọc câu, ôn tập',A.slice(6)]]);
const C=[
H('1W1','Chính tả dễ nhầm','ch/tr, s/x, r/d/gi, l/n',ct(`trường học|chường học
chăm chỉ|trăm chỉ
cây tre|cây che
con trâu|con châu
chong chóng|trong tróng
mùa xuân|mùa suân
ngôi sao|ngôi xao
quyển sách|quyển xách
xe đạp|se đạp
buổi sáng|buổi xáng
con dao|con rao
rổ rau|dổ rau
giúp đỡ|dúp đỡ
gia đình|da đình
cái làn|cái nàn
nón lá|lón lá
hoa lan|hoa nan
no nê|lo nê
làng quê|nàng quê
giọt nước|dọt nước`),[['Có tiếng nghe gần giống nhau nhưng viết khác.',lv('trường học','chăm chỉ','ngôi sao','mùa xuân')],['Cách nhớ tốt nhất là đọc nhiều và chép lại từ đúng.',lv('đọc','che đi','viết lại')]]),
H('1W2','Điền vần','iêu/ươu, oan/oang, ăt/ăc...',bank(`Điền vần: thả d...|iều|iêu|ươu|iu|Cánh diều có dấu huyền.
Điền vần: con h...|ươu|iêu|ưu|êu|Con hươu cao cổ.
Điền vần: ng... ngoãn|oan|oang|oăn|an|Ngoan ngoãn.
Điền vần: áo kh...|oác|oát|ác|uác|Áo khoác.
Điền vần: g... hái|ặt|ặc|ắt|ạt|Gặt hái.
Điền vần: màu s...|ắc|ắt|ác|ăn|Màu sắc.
Điền vần: b... tranh|ức|ứt|ất|ước|Bức tranh.
Điền vần: th... mỏ|ợ|ơ|ớ|ợp|Thợ mỏ.
Điền vần: ch... nồn chuồn|uồn|uôn|uồng|ồn|Chuồn chuồn có dấu huyền.
Điền vần: ánh tr...|ăng|ăn|ang|âng|Ánh trăng.
Điền vần: h... hồng|oa|ao|o|ua|Hoa hồng.
Điền vần: q... bưởi|uả|oả|ủa|ỏa|Quả bưởi.
Điền vần: đ... thuyền|oàn|oàng|àn|uần|Đoàn thuyền.
Điền vần: kh... mặt|uôn|uông|ôn|un|Khuôn mặt.
Điền vần: tr... học|ường|ườn|ương|ướng|Trường học.`.replace('ch... nồn chuồn','ch... ch...').replace(/^.*ch\.\.\. ch\.\.\..*\n/m,''),'chinhta'),[['Đọc cả từ, thử từng vần xem vần nào đúng.',eq('màu s... → màu s'+mark('ắc'))],['Để ý âm cuối: n hay ng, t hay c.',lv('khuôn mặt','cái chuông','bức tranh','vứt rác')]]),
H('1W3','Từ ngữ quanh em','Gia đình, trường, con vật, cây cối',loai('từ chỉ',`người trong nhà|ông, bà, bố, mẹ, anh trai, em gái
đồ dùng học tập|bút chì, thước kẻ, cục tẩy, vở, cặp sách
con vật|mèo, trâu, gà, vịt, thỏ, voi
cây và quả|cây tre, quả cam, cây bàng, quả ổi, hoa cúc
đồ trong bếp|nồi, chảo, bát, đũa, thìa`),[['Xếp từ vào đúng nhóm.',lv('ông','bà','bố','mẹ')],['Bút, thước, vở là đồ dùng học tập.',lv('bút','thước','vở','tẩy')]]),
H('1W4','Dấu chấm, dấu hỏi','Kết thúc câu cho đúng',bank(`Bạn tên là gì ...|?|.|,||Câu hỏi thì cuối câu có dấu chấm hỏi.
Em học lớp 1 ...|.|?|,||Câu kể thì cuối câu có dấu chấm.
Mấy giờ mẹ về ...|?|.|,||Đây là câu hỏi giờ.
Bà em trồng rau ...|.|?|,||Câu kể thì dùng dấu chấm.
Ai đang hát đấy ...|?|.|,||Có từ ai để hỏi.
Con cá bơi dưới ao ...|.|?|,||Câu kể.
Nhà bạn ở đâu ...|?|.|,||Có từ ở đâu để hỏi.
Vì sao em bé khóc ...|?|.|,||Có từ vì sao để hỏi.
Trời hôm nay rất đẹp ...|.|?|,||Câu kể.
Bạn có thích vẽ không ...|?|.|,||Có ... không là câu hỏi.
Chúng em xếp hàng vào lớp ...|.|?|,||Câu kể.
Quyển sách này của ai ...|?|.|,||Có từ ai để hỏi.`,'dau'),[['Kể một việc thì dùng dấu chấm.',eq('Em học lớp 1'+mark('.'))],['Hỏi thì dùng dấu chấm hỏi.',eq('Bạn tên là gì'+mark('?'))],['Đầu câu nhớ viết hoa.',eq(mark('M')+'ẹ đi chợ.')]]),
H('1W5','Viết hoa','Đầu câu, tên người',sua(rows(`mẹ đi chợ.|Mẹ đi chợ.|mẹ Đi chợ.|mẹ đi Chợ.|Chữ đầu câu phải viết hoa.
Bạn lan rất vui.|Bạn Lan rất vui.|bạn Lan rất vui.|Bạn lan rất Vui.|Tên người phải viết hoa.
Em ở hà nội.|Em ở Hà Nội.|em ở Hà Nội.|Em ở Hà nội.|Tên nơi chốn viết hoa cả các tiếng.
bé minh học bài.|Bé Minh học bài.|bé Minh học bài.|Bé minh học bài.|Viết hoa đầu câu và tên người.
Cô hoa dạy hát.|Cô Hoa dạy hát.|cô Hoa dạy hát.|Cô hoa dạy Hát.|Tên người viết hoa.
Trời đã sáng|Trời đã sáng.|trời đã sáng.|Trời đã sáng,|Cuối câu phải có dấu chấm.
Sông hồng rất rộng.|Sông Hồng rất rộng.|sông Hồng rất rộng.|Sông hồng rất Rộng.|Tên riêng của sông viết hoa.
hôm nay là thứ hai.|Hôm nay là thứ hai.|hôm nay là Thứ hai.|hôm Nay là thứ hai.|Đầu câu viết hoa.`)),[['Chữ đầu câu viết hoa.',eq(mark('E')+'m đi học.')],['Tên người, tên nơi chốn viết hoa tất cả các tiếng.',lv('Minh Thái','Hà Nội','Sông Hồng')]]),
H('1W6','Hoàn thành câu','Chọn từ cho câu có nghĩa',dienTu(rows(`Buổi sáng, mặt trời ... ở phía đông.|mọc|lặn|ngủ|chạy|Buổi sáng mặt trời mọc.
Em ... tay trước khi ăn.|rửa|giặt|quét|lau nhà|Rửa tay cho sạch.
Con ong đi tìm ... để làm mật.|hoa|lá khô|đá|cỏ|Ong hút mật từ hoa.
Khi đi học về, em ... ông bà.|chào|quên|gọi điện|đuổi|Đi học về phải chào ông bà.
Trời mưa, em nhớ mang ...|áo mưa|quạt|kính râm|diều|Áo mưa che cho khỏi ướt.
Bạn cho em kẹo, em nói lời ...|cảm ơn|xin lỗi|tạm biệt|chúc mừng|Được cho thì cảm ơn.
Em lỡ làm rơi bút của bạn, em nói lời ...|xin lỗi|cảm ơn|chào hỏi|chúc mừng|Làm sai thì xin lỗi.
Muốn sang đường, em phải nhìn ... giao thông.|đèn|sao|trăng|bóng|Đèn xanh dành cho người đi bộ mới được đi.
Mùa đông, trời rất ...|lạnh|nóng|xanh|ngọt|Mùa đông lạnh.
Trường học là ngôi nhà ... của em.|thứ hai|đầu tiên|rất cũ|bỏ không|Trường học như ngôi nhà thứ hai.
Cây cần nước và ... để lớn.|ánh sáng|kẹo|bóng tối|giấy|Cây cần ánh sáng mặt trời.
Bác sĩ ... cho người ốm.|khám bệnh|nấu cơm|lái xe|dạy học|Việc của bác sĩ là khám bệnh.`),'tu'),[['Đọc cả câu, thử từng từ vào chỗ trống.',eq('Em '+mark('rửa')+' tay trước khi ăn.')],['Từ đúng làm câu nghe xuôi và có nghĩa.',lv('đọc câu','thử từ','đọc lại')]]),
H('1W7','Xếp tiếng thành câu','Câu dài hơn học kỳ 1',xep(`Em rất thích đọc sách.
Cô giáo dạy em viết chữ.
Mùa hè, hoa phượng nở đỏ rực.
Đàn kiến tha mồi về tổ.
Bạn Nam nhường ghế cho cụ già.
Sáng nào ông cũng tập thể dục.
Em bé tập đi.
Chúng em trồng cây.
Con đường làng rất mát.
Trăng tròn như cái đĩa.
Bé vẽ ông mặt trời.
Buổi tối, cả nhà quây quần bên nhau.
Những chú gà con lon ton theo mẹ.`),[['Tìm tiếng viết hoa, đó là đầu câu.',sen(['Em','ai','a'],['rất thích đọc sách.','làm gì','b'])],['Xếp xong đọc lại cả câu xem có xuôi không.',lv('đầu câu','giữa câu','cuối câu')]]),
docH('1R2','Đọc hiểu: gia đình, bạn bè','Ba bài đọc',docs(`# Chiếc bánh chia ba|Mẹ cho Tí một chiếc bánh to. Tí bẻ bánh làm ba phần. Phần thứ nhất Tí đưa cho bà. Phần thứ hai Tí đưa cho em. Tí ăn phần còn lại và thấy bánh ngon hơn mọi ngày.
Ai cho Tí chiếc bánh?|Mẹ|Bà|Em|Bạn|Mẹ cho Tí một chiếc bánh to.
Tí bẻ bánh làm mấy phần?|Ba phần|Hai phần|Bốn phần|Năm phần|Tí bẻ bánh làm ba phần.
Tí chia bánh cho ai?|Bà và em|Bố và mẹ|Cô giáo|Bạn cùng lớp|Tí đưa cho bà và cho em.
Tí là người thế nào?|Biết chia sẻ|Hay khóc|Lười biếng|Nhút nhát|Tí chia bánh cho bà và em.
# Bạn mới|Lớp em có bạn mới tên là Vân. Vân từ miền núi chuyển về. Ngày đầu, Vân ngồi im, không nói gì. Giờ ra chơi, Hoa rủ Vân nhảy dây. Vân cười, thế là hai bạn thành đôi bạn thân.
Bạn mới tên là gì?|Vân|Hoa|Lan|Mai|Bạn mới tên là Vân.
Vân từ đâu chuyển về?|Miền núi|Miền biển|Thành phố|Nước ngoài|Vân từ miền núi chuyển về.
Hoa rủ Vân chơi trò gì?|Nhảy dây|Đá cầu|Trốn tìm|Bịt mắt bắt dê|Hoa rủ Vân nhảy dây.
Vì sao Vân vui?|Vì có bạn cùng chơi|Vì được điểm tốt|Vì được về sớm|Vì có quà|Hoa rủ Vân chơi, hai bạn thành đôi bạn thân.
# Ông trồng cam|Ông của Nam trồng một cây cam nhỏ. Nam hỏi bao giờ cây có quả. Ông bảo ba năm nữa. Ngày nào hai ông cháu cũng tưới nước. Năm nay, cây ra năm quả đầu tiên, quả nào cũng ngọt.
Ông trồng cây gì?|Cây cam|Cây ổi|Cây xoài|Cây na|Ông của Nam trồng một cây cam nhỏ.
Sau mấy năm thì cây có quả?|Ba năm|Một năm|Năm năm|Mười năm|Ông bảo ba năm nữa.
Hai ông cháu làm gì mỗi ngày?|Tưới nước|Hái quả|Bắt sâu|Quét lá|Ngày nào hai ông cháu cũng tưới nước.
Cây ra mấy quả đầu tiên?|Năm quả|Ba quả|Mười quả|Một quả|Cây ra năm quả đầu tiên.`)),
docH('1R3','Đọc hiểu: thiên nhiên, con vật','Ba bài đọc',docs(`# Chú ếch xanh|Bên bờ ao có chú ếch xanh. Trời nắng, chú trốn dưới lá sen. Trời mưa, chú nhảy ra và hát ộp ộp. Các bạn cá nghe tiếng hát thì bơi lại xem.
Ếch sống ở đâu?|Bên bờ ao|Trên cây|Trong nhà|Dưới biển|Bên bờ ao có chú ếch xanh.
Khi trời nắng, ếch làm gì?|Trốn dưới lá sen|Hát ộp ộp|Đi tìm bạn|Nhảy lên bờ|Trời nắng, chú trốn dưới lá sen.
Khi nào ếch hát?|Khi trời mưa|Khi trời nắng|Khi trời tối|Khi đói|Trời mưa, chú nhảy ra và hát.
Ai bơi lại xem ếch hát?|Các bạn cá|Đàn vịt|Con cua|Chú rùa|Các bạn cá nghe tiếng hát thì bơi lại xem.
# Hạt mầm|Có một hạt mầm ngủ dưới đất. Mưa rơi xuống gọi hạt mầm dậy. Hạt mầm vươn vai, nhú lên một chiếc lá nhỏ. Mặt trời chiếu ấm. Hạt mầm nay đã thành cây non.
Hạt mầm ngủ ở đâu?|Dưới đất|Trên cành|Trong chậu nước|Trên mái nhà|Hạt mầm ngủ dưới đất.
Ai gọi hạt mầm dậy?|Mưa|Gió|Chim|Bạn nhỏ|Mưa rơi xuống gọi hạt mầm dậy.
Hạt mầm nhú lên cái gì trước?|Một chiếc lá nhỏ|Một bông hoa|Một quả|Một cành to|Nhú lên một chiếc lá nhỏ.
Cuối cùng hạt mầm thành gì?|Cây non|Bông hoa|Quả chín|Hạt khác|Hạt mầm nay đã thành cây non.
# Biển buổi sáng|Buổi sáng, biển rất đẹp. Mặt trời đỏ như quả cà chua nhô lên khỏi mặt nước. Sóng vỗ rì rào. Những chiếc thuyền chở đầy cá trở về bến. Bé chạy trên cát tìm vỏ ốc.
Mặt trời được so sánh với gì?|Quả cà chua|Quả bóng|Cái đĩa|Quả cam|Mặt trời đỏ như quả cà chua.
Thuyền chở gì về bến?|Cá|Cát|Vỏ ốc|Muối|Thuyền chở đầy cá trở về bến.
Bé tìm gì trên cát?|Vỏ ốc|Con cua|Con cá|Viên đá|Bé chạy trên cát tìm vỏ ốc.
Bài kể về lúc nào trong ngày?|Buổi sáng|Buổi trưa|Buổi chiều|Buổi tối|Buổi sáng, biển rất đẹp.`))];
C.push(H('1W8','Ôn tập cuối năm','Chính tả, câu, đọc hiểu',bk(...C.map(t=>t.g)),[['Ôn chính tả, dấu câu và đọc hiểu cùng lúc.',lv('chính tả','dấu câu','đọc hiểu')],['Mỗi ngày đọc to một trang sách là cách học Tiếng Việt tốt nhất.',lv('đọc to','hiểu bài','kể lại')]]));
lop('tv','12',[['Chính tả, từ ngữ',C.slice(0,3)],['Dấu câu, viết câu',C.slice(3,7)],['Đọc hiểu, ôn tập',C.slice(7)]]);}
