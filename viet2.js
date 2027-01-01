/* Tiếng Việt lớp 2 */
{const lv=(...t)=>chips(...t);
const A=[
H('2V1','Từ chỉ sự vật','Người, đồ vật, con vật, cây cối',loai('từ chỉ',`người|cô giáo, học sinh, bác sĩ, em bé, công nhân, nông dân
đồ vật|cái bàn, quyển vở, chiếc xe, cái quạt, bảng đen, đồng hồ
con vật|con trâu, chim sẻ, con ong, cá vàng, con thỏ
cây cối|cây phượng, hoa hồng, cây tre, bụi chuối, rau cải`),[['Từ gọi tên người, đồ vật, con vật, cây cối là từ chỉ sự vật.',lv('cô giáo','cái bàn','con trâu','cây tre')],['Hỏi “Đây là ai? Đây là gì?” để tìm.',sen(['Cô giáo','từ chỉ sự vật','a'],['giảng bài.','','b'])]]),
H('2V2','Từ chỉ hoạt động','Trả lời câu hỏi làm gì',bank(`Từ nào chỉ hoạt động?|chạy|quyển sách|xanh|cô giáo|Chạy là việc làm.
Từ nào chỉ hoạt động?|quét|cái chổi|sạch sẽ|sân trường|Quét là việc làm.
Từ nào chỉ hoạt động?|hát|bài hát|hay|ca sĩ|Hát là việc làm.
Trong câu “Mẹ nấu cơm.”, từ nào chỉ hoạt động?|nấu|Mẹ|cơm||Mẹ làm gì? Mẹ nấu.
Trong câu “Đàn chim bay về tổ.”, từ nào chỉ hoạt động?|bay|Đàn chim|tổ||Đàn chim làm gì? Bay.
Trong câu “Bố sửa xe đạp.”, từ nào chỉ hoạt động?|sửa|Bố|xe đạp||Bố làm gì? Sửa.
Trong câu “Bà kể chuyện cho em nghe.”, từ nào là việc làm của bà?|kể|nghe|chuyện|em|Bà kể, còn em nghe.
Từ nào hợp với chỗ trống: “Em ... bài ở nhà.”|làm|bàn|vở|chăm|Cần một từ chỉ hoạt động.
Từ nào hợp với chỗ trống: “Các bạn ... dây ngoài sân.”|nhảy|dài|sợi|vui|Nhảy dây.
Từ nào hợp với chỗ trống: “Ông ... cây trong vườn.”|tưới|xanh|chậu|mát|Tưới cây.
Nhóm nào gồm toàn từ chỉ hoạt động?|đọc, viết, vẽ|đọc, vở, bút|xanh, đỏ, vàng|bàn, ghế, tủ|Đọc, viết, vẽ đều là việc làm.
Nhóm nào gồm toàn từ chỉ hoạt động?|bơi, lặn, nhảy|bơi, cá, ao|cao, thấp, to|sông, hồ, biển|Bơi, lặn, nhảy đều là việc làm.
Từ nào không chỉ hoạt động?|bút chì|viết|đọc|nghe|Bút chì là đồ vật.
Từ nào không chỉ hoạt động?|mát mẻ|gội đầu|rửa mặt|chải tóc|Mát mẻ là đặc điểm.`,'loai'),[['Hỏi “làm gì?” để tìm từ chỉ hoạt động.',sen(['Mẹ','ai','a'],['nấu cơm.','làm gì','b'])],['Đi, đứng, ăn, nói, học đều là hoạt động.',lv('đi','ăn','nói','học','chơi')]]),
H('2V3','Từ chỉ đặc điểm','Màu sắc, hình dáng, tính nết',loai('từ chỉ',`màu sắc|đỏ tươi, xanh biếc, trắng tinh, vàng óng, tím ngắt
hình dáng|cao, tròn, gầy, mập mạp, thon dài
tính nết|hiền lành, chăm chỉ, thật thà, dịu dàng, ngoan ngoãn
mùi vị|ngọt, cay, thơm phức, chua, mặn`),[['Hỏi “như thế nào?” để tìm từ chỉ đặc điểm.',sen(['Mái tóc bà','','a'],['bạc trắng.','thế nào','b'])],['Màu sắc, hình dáng, tính nết, mùi vị đều là đặc điểm.',lv('đỏ tươi','cao','chăm chỉ','ngọt')]]),
H('2V4','Ba kiểu câu','Giới thiệu, hoạt động, đặc điểm',bank(`Câu nào là câu giới thiệu?|Bạn Hà là học sinh lớp 2.|Bạn Hà đang đọc sách.|Bạn Hà rất chăm chỉ.||Câu giới thiệu thường có từ là.
Câu nào là câu nêu hoạt động?|Các bạn đang đá bóng.|Quả bóng rất tròn.|Đây là quả bóng của em.||Đá bóng là hoạt động.
Câu nào là câu nêu đặc điểm?|Bầu trời xanh ngắt.|Chim bay trên trời.|Đây là bầu trời quê em.||Xanh ngắt là đặc điểm.
“Bố em là thợ xây.” thuộc kiểu câu nào?|Câu giới thiệu|Câu nêu hoạt động|Câu nêu đặc điểm||Có từ là để giới thiệu nghề.
“Mẹ phơi quần áo.” thuộc kiểu câu nào?|Câu nêu hoạt động|Câu giới thiệu|Câu nêu đặc điểm||Phơi là hoạt động.
“Mái tóc của bà bạc trắng.” thuộc kiểu câu nào?|Câu nêu đặc điểm|Câu giới thiệu|Câu nêu hoạt động||Bạc trắng là đặc điểm.
“Hà Nội là thủ đô của nước ta.” thuộc kiểu câu nào?|Câu giới thiệu|Câu nêu hoạt động|Câu nêu đặc điểm||Có từ là.
“Chú mèo rình chuột.” thuộc kiểu câu nào?|Câu nêu hoạt động|Câu giới thiệu|Câu nêu đặc điểm||Rình là hoạt động.
“Con đường này rất rộng.” thuộc kiểu câu nào?|Câu nêu đặc điểm|Câu giới thiệu|Câu nêu hoạt động||Rất rộng là đặc điểm.
Chọn phần còn lại để có câu giới thiệu: “Em ...”|là học sinh giỏi.|đang làm bài.|rất vui.||Câu giới thiệu có từ là.
Chọn phần còn lại để có câu nêu hoạt động: “Đàn bướm ...”|bay quanh khóm hoa.|rất đẹp.|là bạn của hoa.||Bay là hoạt động.
Chọn phần còn lại để có câu nêu đặc điểm: “Quả gấc chín ...”|đỏ rực.|rụng xuống đất.|là quà bà cho.||Đỏ rực là màu sắc.`,'cau'),[['Câu giới thiệu: Ai là gì?',sen(['Bạn Hà','ai','a'],['là học sinh lớp 2.','là gì','x'])],['Câu nêu hoạt động: Ai làm gì?',sen(['Mẹ','ai','a'],['phơi quần áo.','làm gì','b'])],['Câu nêu đặc điểm: Ai thế nào?',sen(['Bầu trời','cái gì','a'],['xanh ngắt.','thế nào','x'])]]),
H('2V5','Dấu chấm, chấm hỏi, chấm than','Chọn dấu kết thúc câu',bank(`Trời ơi, bông hoa đẹp quá ...|!|?|,||Câu tỏ cảm xúc dùng dấu chấm than.
Bạn đã làm bài tập chưa ...|?|.|!||Đây là câu hỏi.
Em thường dậy lúc 6 giờ sáng ...|.|?|,||Câu kể dùng dấu chấm.
Sao hôm nay bạn đến muộn thế ...|?|.|,||Có từ sao để hỏi.
Ôi, con cá này to thật ...|!|?|,||Từ ôi tỏ ý ngạc nhiên.
Chủ nhật, cả nhà về quê thăm bà ...|.|?|,||Câu kể.
Ai là người viết bức thư này ...|?|.|,||Có từ ai để hỏi.
A, mẹ đã về ...|!|?|,||Tỏ ý vui mừng.
Lớp em có ba mươi bạn ...|.|?|,||Câu kể.
Bạn thích môn học nào nhất ...|?|.|,||Có từ nào để hỏi.
Chiếc áo này bao nhiêu tiền ...|?|.|,||Hỏi giá tiền.
Vườn nhà bà có nhiều cây ăn quả ...|.|?|,||Câu kể.
Dấu câu nào thường đặt cuối câu tỏ cảm xúc?|Dấu chấm than|Dấu phẩy|Dấu chấm hỏi|Dấu hai chấm|Dấu chấm than tỏ vui, buồn, ngạc nhiên.`,'dau'),[['Kể thì dấu chấm, hỏi thì dấu chấm hỏi.',eq('Em học lớp 2'+mark('.'),'Bạn học lớp mấy'+mark('?'))],['Vui mừng, ngạc nhiên thì dấu chấm than.',eq('Ôi, đẹp quá'+mark('!'))]]),
H('2V6','Dấu phẩy','Tách các từ cùng loại',bank(`Câu nào đặt dấu phẩy đúng?|Em mua bút, thước và vở.|Em mua, bút thước và vở.|Em, mua bút thước và vở.|Em mua bút thước, và vở.|Dấu phẩy tách các đồ vật cạnh nhau.
Câu nào đặt dấu phẩy đúng?|Bạn Lan chăm chỉ, thật thà.|Bạn, Lan chăm chỉ thật thà.|Bạn Lan, chăm chỉ thật thà.|Bạn Lan chăm, chỉ thật thà.|Tách hai từ chỉ tính nết.
Câu nào đặt dấu phẩy đúng?|Mẹ quét nhà, nấu cơm.|Mẹ quét, nhà nấu cơm.|Mẹ, quét nhà nấu cơm.|Mẹ quét nhà nấu, cơm.|Tách hai việc làm.
Câu nào đặt dấu phẩy đúng?|Trong vườn, hoa nở rộ.|Trong, vườn hoa nở rộ.|Trong vườn hoa, nở rộ.|Trong vườn hoa nở, rộ.|Sau từ chỉ nơi chốn ở đầu câu có dấu phẩy.
Câu nào đặt dấu phẩy đúng?|Buổi sáng, em tập thể dục.|Buổi, sáng em tập thể dục.|Buổi sáng em, tập thể dục.|Buổi sáng em tập, thể dục.|Sau từ chỉ thời gian ở đầu câu có dấu phẩy.
Câu nào đặt dấu phẩy đúng?|Cam, quýt, bưởi đều nhiều nước.|Cam quýt bưởi, đều nhiều nước.|Cam, quýt bưởi đều, nhiều nước.|Cam quýt, bưởi đều nhiều, nước.|Tách tên các loại quả.
Câu “Ông bà bố mẹ đều vui.” cần thêm dấu phẩy ở đâu?|Sau “ông bà”|Sau “đều”|Sau “bố”|Trước “vui”|Ông bà, bố mẹ đều vui.
Câu “Bàn ghế tủ sách được lau sạch.” cần thêm dấu phẩy ở đâu?|Sau “bàn ghế”|Sau “được”|Sau “lau”|Sau “tủ”|Bàn ghế, tủ sách được lau sạch.
Dấu phẩy thường dùng để làm gì?|Tách các từ ngữ cùng loại trong câu|Kết thúc câu|Hỏi một điều|Tỏ cảm xúc|Dấu phẩy nằm trong câu, không nằm cuối câu.`,'dau'),[['Nhiều từ cùng loại đứng cạnh nhau thì tách bằng dấu phẩy.',eq('bút'+mark(',')+' thước'+mark(',')+' vở')],['Trước từ “và” thì không cần dấu phẩy.',eq('bút, thước '+mark('và')+' vở')]]),
H('2V7','Chính tả','c/k, g/gh, ch/tr, s/x, l/n',ct(`cây tre|cây che
chăm sóc|trăm sóc
trăng tròn|chăng tròn
trò chơi|chò chơi
con ốc sên|con ốc xên
sạch sẽ|xạch xẽ
xinh đẹp|sinh đẹp
dòng sông|dòng xông
xanh biếc|sanh biếc
nghỉ hè|ngỉ hè
nghe giảng|nge giảng
ghi bài|gi bài
kiên nhẫn|ciên nhẫn
long lanh|nong nanh
nắng nóng|lắng lóng
lung linh|nung ninh
dạy dỗ|rạy rỗ
giảng bài|dảng bài
rực rỡ|dực dỡ
ngoan ngoãn|ngoan ngoản
nghĩ ngợi|nghỉ ngợi
vẽ tranh|vẻ tranh
vui vẻ|vui vẽ`),[['Nhớ luật: trước i, e, ê viết k, gh, ngh.',lv('kể','ghi','nghe')],['Dấu hỏi và dấu ngã nghe gần giống nhau.',lv('vui v'+mark('ẻ'),'v'+mark('ẽ')+' tranh')]]),
H('2V8','Xếp câu, xếp đoạn','Câu đủ ý, đoạn đúng thứ tự',bk(xep(`Em giúp mẹ rửa bát.
Cô giáo khen em viết đẹp.
Chú chó nhỏ vẫy đuôi mừng em.
Hoa cúc nở vàng cả khu vườn.
Bạn bè phải biết giúp đỡ nhau.
Mỗi sáng, em đi bộ đến trường.
Giờ ra chơi, sân trường rất vui.`),xepD(`Sáng sớm, em thức dậy.|Em đánh răng, rửa mặt.|Sau đó, em ăn sáng.|Cuối cùng, em đeo cặp đi học.
Bà cho em một hạt bưởi.|Em vùi hạt vào chậu đất.|Mấy tuần sau, mầm xanh nhú lên.|Giờ cây đã cao bằng em.
Hôm qua, lớp em đi tham quan sở thú.|Đầu tiên, chúng em xem voi ăn mía.|Tiếp theo, chúng em sang chuồng khỉ.|Cuối buổi, ai cũng tiếc vì phải về.
Trước hết, em vo gạo cho sạch.|Rồi em đổ nước vừa đủ.|Sau đó, em đặt nồi vào và bật nút nấu.|Chờ một lúc, cơm chín thơm.`)),[['Tiếng viết hoa đứng đầu câu.',lv('Em','giúp mẹ','rửa bát.')],['Xếp đoạn: tìm câu mở đầu, rồi theo thứ tự việc làm.',lv('đầu tiên','sau đó','cuối cùng')]]),
docH('2R1','Đọc hiểu: em lớn lên từng ngày','Ba bài đọc',docs(`# Ngày khai trường|Hôm nay Khôi vào lớp 2. Khôi mặc áo trắng mẹ là phẳng phiu. Ở cổng trường, một em lớp 1 đang khóc vì nhớ mẹ. Khôi nhớ năm ngoái mình cũng thế. Cậu nắm tay em, dẫn em vào tận lớp.
Hôm nay Khôi vào lớp mấy?|Lớp 2|Lớp 1|Lớp 3|Lớp 4|Hôm nay Khôi vào lớp 2.
Vì sao em nhỏ khóc?|Vì nhớ mẹ|Vì bị ngã|Vì mất cặp|Vì đói|Một em lớp 1 đang khóc vì nhớ mẹ.
Khôi đã làm gì?|Dẫn em vào lớp|Đi tìm cô giáo|Cho em kẹo|Đi chỗ khác|Cậu nắm tay em, dẫn em vào tận lớp.
Vì sao Khôi hiểu em nhỏ?|Vì năm ngoái Khôi cũng khóc như thế|Vì đó là em ruột|Vì cô giáo dặn|Vì mẹ kể|Khôi nhớ năm ngoái mình cũng thế.
# Cái đồng hồ của Bin|Bin hay dậy muộn. Mẹ mua cho Bin một cái đồng hồ báo thức hình con gà. Sáng đầu tiên, gà gáy, Bin tắt đi ngủ tiếp và lại muộn học. Tối đó, Bin đặt đồng hồ ở tận góc phòng. Sáng hôm sau, muốn tắt chuông, Bin phải ra khỏi giường. Từ đó Bin không đi muộn nữa.
Đồng hồ có hình con gì?|Con gà|Con mèo|Con gấu|Con thỏ|Đồng hồ báo thức hình con gà.
Sáng đầu tiên chuyện gì xảy ra?|Bin tắt chuông và ngủ tiếp|Bin dậy ngay|Đồng hồ hỏng|Mẹ gọi Bin dậy|Bin tắt đi ngủ tiếp và lại muộn học.
Bin đặt đồng hồ ở đâu để dậy được?|Góc phòng|Đầu giường|Dưới gối|Phòng mẹ|Bin đặt đồng hồ ở tận góc phòng.
Vì sao cách đó có ích?|Vì muốn tắt chuông phải ra khỏi giường|Vì chuông kêu to hơn|Vì đồng hồ chạy nhanh hơn|Vì mẹ nghe thấy|Muốn tắt chuông, Bin phải ra khỏi giường.
# Lời khen|Giờ vẽ, Mai vẽ con mèo nhưng ai nhìn cũng bảo giống con thỏ. Mai định xé tranh. Cô giáo dừng lại nói: “Đôi mắt con vật này rất có hồn.” Mai nhìn lại, thấy đôi mắt đẹp thật. Em vẽ thêm bộ ria, và bức tranh thành một chú mèo thật sự.
Mai định vẽ con gì?|Con mèo|Con thỏ|Con chó|Con chuột|Mai vẽ con mèo.
Cô giáo khen điều gì?|Đôi mắt|Bộ ria|Cái đuôi|Màu lông|Đôi mắt con vật này rất có hồn.
Sau lời khen, Mai làm gì?|Vẽ thêm bộ ria|Xé tranh|Vẽ con khác|Khóc|Em vẽ thêm bộ ria.
Câu chuyện muốn nói điều gì?|Lời khen đúng lúc giúp ta cố gắng|Vẽ mèo rất khó|Không nên vẽ con vật|Bạn bè luôn đúng|Nhờ lời khen, Mai vẽ tiếp và thành công.`)),
docH('2R2','Đọc hiểu: thầy cô, bạn bè, mái ấm','Ba bài đọc',docs(`# Chiếc ô chung|Tan học, trời đổ mưa. Sơn có ô, còn Tùng thì không. Nhà hai bạn cùng đường nhưng ô rất nhỏ. Sơn nghiêng ô về phía Tùng. Về đến nhà, vai áo Sơn ướt đẫm mà bạn cười rất tươi.
Lúc tan học, trời thế nào?|Mưa|Nắng|Có gió to|Có sương|Tan học, trời đổ mưa.
Ai có ô?|Sơn|Tùng|Cả hai bạn|Không ai có|Sơn có ô, còn Tùng thì không.
Vì sao vai áo Sơn ướt?|Vì Sơn nghiêng ô che cho bạn|Vì ô bị rách|Vì Sơn chạy ra mưa|Vì Sơn quên ô|Sơn nghiêng ô về phía Tùng.
Sơn là người bạn thế nào?|Biết nghĩ cho bạn|Hay quên|Thích nghịch mưa|Ít nói|Sơn chịu ướt để che cho Tùng.
# Bữa cơm tối thứ bảy|Tối thứ bảy là tối vui nhất nhà An. Bố nấu canh, mẹ rán cá, chị nhặt rau, An lau bàn và xếp bát. Bà ngồi kể chuyện ngày xưa. Mùi cơm mới thơm khắp nhà. Ai cũng ăn hai bát.
Tối nào vui nhất nhà An?|Tối thứ bảy|Tối chủ nhật|Tối thứ hai|Tối thứ sáu|Tối thứ bảy là tối vui nhất nhà An.
Ai nấu canh?|Bố|Mẹ|Chị|Bà|Bố nấu canh.
An làm việc gì?|Lau bàn, xếp bát|Nhặt rau|Rán cá|Kể chuyện|An lau bàn và xếp bát.
Vì sao bữa cơm vui?|Vì cả nhà cùng làm, cùng ăn|Vì có khách|Vì đi ăn ở ngoài|Vì có bánh sinh nhật|Mỗi người một việc rồi cùng ăn cơm.
# Quyển vở của Hùng|Hùng viết chữ xấu nên không thích giờ tập viết. Thầy Minh không chê. Mỗi ngày thầy viết mẫu một dòng vào vở và dặn Hùng viết theo đúng một dòng thôi. Ba tháng sau, thầy mở trang đầu và trang cuối cho Hùng xem. Hùng không tin đó là chữ của cùng một người.
Vì sao Hùng không thích giờ tập viết?|Vì chữ xấu|Vì hết mực|Vì mỏi tay|Vì buồn ngủ|Hùng viết chữ xấu nên không thích giờ tập viết.
Mỗi ngày Hùng viết theo mấy dòng?|Một dòng|Một trang|Năm dòng|Ba dòng|Thầy dặn viết theo đúng một dòng.
Sau bao lâu chữ Hùng đẹp lên?|Ba tháng|Ba ngày|Một năm|Một tuần|Ba tháng sau, thầy cho Hùng xem.
Bài đọc khuyên em điều gì?|Mỗi ngày một ít, kiên trì sẽ tiến bộ|Viết thật nhanh|Chỉ viết khi thích|Nhờ thầy viết hộ|Mỗi ngày một dòng mà ba tháng sau khác hẳn.`))];
A.push(H('2V9','Ôn tập học kỳ 1','Từ, câu, dấu câu, đọc hiểu',bk(...A.map(t=>t.g)),[['Ba nhóm từ: sự vật, hoạt động, đặc điểm.',lv('sự vật','hoạt động','đặc điểm')],['Ba kiểu câu: giới thiệu, nêu hoạt động, nêu đặc điểm.',lv('là gì','làm gì','thế nào')]]));
lop('tv','21',[['Từ loại',A.slice(0,3)],['Câu và dấu câu',A.slice(3,6)],['Chính tả, viết đoạn',A.slice(6,8)],['Đọc hiểu, ôn tập',A.slice(8)]]);
const C=[
H('2X1','Từ ngữ theo chủ đề','Bốn mùa, sông biển, quê hương',loai('từ chỉ',`mùa và thời tiết|mùa xuân, nắng gắt, se lạnh, mưa phùn, gió mùa
sông nước, biển|con sóng, bến cảng, tàu thuyền, hải âu, san hô
làng quê|cánh đồng, luỹ tre, giếng nước, đường làng, cổng làng
thành phố|toà nhà cao tầng, đường phố, ngã tư, siêu thị, xe buýt`),[['Mùa xuân ấm, mùa hè nóng, mùa thu mát, mùa đông lạnh.',lv('xuân','hạ','thu','đông')],['Làng quê có luỹ tre, cánh đồng. Thành phố có nhà cao tầng.',lv('luỹ tre','cánh đồng','ngã tư','siêu thị')]]),
H('2X2','Từ ngữ nghề nghiệp','Người và việc làm',bank(`Ai chữa bệnh cho mọi người?|Bác sĩ|Thợ xây|Nông dân|Ca sĩ|Bác sĩ khám và chữa bệnh.
Ai trồng lúa, trồng rau?|Nông dân|Phi công|Bác sĩ|Thợ may|Nông dân làm ruộng.
Ai lái máy bay?|Phi công|Thợ mộc|Ngư dân|Đầu bếp|Phi công lái máy bay.
Ai đánh cá trên biển?|Ngư dân|Công nhân|Giáo viên|Thợ điện|Ngư dân ra khơi đánh cá.
Ai chữa cháy và cứu người?|Lính cứu hoả|Hoạ sĩ|Thủ thư|Thợ may|Lính cứu hoả dập lửa.
Thợ mộc làm ra thứ gì?|Bàn ghế|Quần áo|Bánh mì|Chai lọ|Thợ mộc làm đồ gỗ.
Thợ may làm ra thứ gì?|Quần áo|Bàn ghế|Nhà cửa|Xe đạp|Thợ may cắt vải, may áo.
Người trông coi sách ở thư viện gọi là gì?|Thủ thư|Nhà văn|Giáo viên|Phóng viên|Thủ thư cho mượn và sắp xếp sách.
Người nấu ăn trong nhà hàng gọi là gì?|Đầu bếp|Thợ hồ|Nông dân|Bảo vệ|Đầu bếp nấu ăn.
Người vẽ tranh gọi là gì?|Hoạ sĩ|Ca sĩ|Nhạc sĩ|Bác sĩ|Hoạ sĩ vẽ tranh.
Người sáng tác bài hát gọi là gì?|Nhạc sĩ|Hoạ sĩ|Diễn viên|Kĩ sư|Nhạc sĩ viết nhạc.
Bộ đội biên phòng làm nhiệm vụ gì?|Canh giữ biên giới|Dạy học|Chữa bệnh|Trồng hoa|Biên phòng canh giữ biên giới.`,'tu'),[['Mỗi nghề có một việc, việc nào cũng quý.',lv('bác sĩ: chữa bệnh','nông dân: trồng lúa','thợ may: may áo')],['Nhiều từ chỉ người làm nghề có tiếng “sĩ”.',lv('bác sĩ','ca sĩ','hoạ sĩ','nhạc sĩ')]]),
H('2X3','Hỏi: ở đâu, khi nào','Bộ phận chỉ nơi chốn, thời gian',bank(`“Đàn trâu gặm cỏ ngoài bãi.” Bộ phận nào trả lời câu hỏi Ở đâu?|ngoài bãi|Đàn trâu|gặm cỏ||Ngoài bãi là nơi chốn.
“Mùa hè, hoa phượng nở đỏ.” Bộ phận nào trả lời câu hỏi Khi nào?|Mùa hè|hoa phượng|nở đỏ||Mùa hè là thời gian.
“Tối qua, cả nhà xem phim.” Bộ phận nào trả lời câu hỏi Khi nào?|Tối qua|cả nhà|xem phim||Tối qua là thời gian.
“Bà ngồi bên cửa sổ khâu áo.” Bộ phận nào trả lời câu hỏi Ở đâu?|bên cửa sổ|Bà|khâu áo||Bên cửa sổ là nơi chốn.
Hỏi về nơi chốn thì dùng từ nào?|ở đâu|khi nào|vì sao|để làm gì|Ở đâu hỏi nơi chốn.
Hỏi về thời gian thì dùng từ nào?|khi nào|ở đâu|ai|vì sao|Khi nào hỏi thời gian.
Đặt câu hỏi cho phần cuối: “Chim làm tổ trên cây.”|Chim làm tổ ở đâu?|Chim làm tổ khi nào?|Ai làm tổ trên cây?|Vì sao chim làm tổ?|Trên cây là nơi chốn.
Đặt câu hỏi cho phần đầu: “Tháng ba, hoa gạo nở.”|Khi nào hoa gạo nở?|Hoa gạo nở ở đâu?|Hoa gì nở tháng ba?|Vì sao hoa gạo nở?|Tháng ba là thời gian.
Bạn thường đọc sách ở đâu?|Tớ đọc sách ở thư viện.|Tớ đọc sách buổi tối.|Tớ đọc sách để biết nhiều điều.|Tớ rất thích đọc sách.|Hỏi ở đâu thì trả lời nơi chốn.
Khi nào bạn về quê?|Hè này tớ về quê.|Tớ về quê bằng xe khách.|Quê tớ ở Nam Định.|Tớ rất nhớ quê.|Hỏi khi nào thì trả lời thời gian.`,'cau'),[['Ở đâu hỏi về nơi chốn.',sen(['Bà','ai','a'],['khâu áo','làm gì','b'],['bên cửa sổ.','ở đâu','x'])],['Khi nào hỏi về thời gian.',sen(['Tối qua,','khi nào','x'],['cả nhà','ai','a'],['xem phim.','làm gì','b'])]]),
H('2X4','Hỏi: vì sao, để làm gì','Bộ phận chỉ lý do, mục đích',bank(`“Vì mưa to, đường bị ngập.” Bộ phận nào trả lời câu hỏi Vì sao?|Vì mưa to|đường|bị ngập||Vì mưa to là lý do.
“Em tập thể dục để khoẻ mạnh.” Bộ phận nào trả lời câu hỏi Để làm gì?|để khoẻ mạnh|Em|tập thể dục||Để khoẻ mạnh là mục đích.
“Cây héo vì thiếu nước.” Bộ phận nào trả lời câu hỏi Vì sao?|vì thiếu nước|Cây|héo||Thiếu nước là lý do.
“Mẹ mua len để đan áo.” Bộ phận nào trả lời câu hỏi Để làm gì?|để đan áo|Mẹ|mua len||Đan áo là mục đích.
Vì sao bạn nghỉ học hôm qua?|Vì tớ bị ốm.|Để tớ bị ốm.|Hôm qua tớ nghỉ.|Tớ học lớp 2A.|Hỏi vì sao thì nêu lý do.
Chúng ta trồng cây để làm gì?|Để có bóng mát.|Vì trời nắng.|Ở sân trường.|Vào mùa xuân.|Hỏi để làm gì thì nêu mục đích.
Chọn từ điền vào: “Em rửa tay ... khỏi đau bụng.”|để|vì|ở|khi|Để nêu mục đích.
Chọn từ điền vào: “Nam được khen ... biết giúp bạn.”|vì|để|ở|khi|Vì nêu lý do.
Chọn từ điền vào: “... trời rét, em mặc áo ấm.”|Vì|Để|Ở|Dưới|Vì nêu lý do.
Chọn từ điền vào: “Bố dậy sớm ... kịp chuyến tàu.”|để|vì|tại|ở|Để nêu mục đích.
Đặt câu hỏi cho phần cuối: “Ong bay đi để tìm mật.”|Ong bay đi để làm gì?|Ong bay đi khi nào?|Ong bay đi đâu?|Vì sao có ong?|Để tìm mật là mục đích.`,'cau'),[['Vì sao hỏi về lý do. Trả lời bằng từ vì.',eq('Cây héo '+mark('vì thiếu nước')+'.')],['Để làm gì hỏi về mục đích. Trả lời bằng từ để.',eq('Mẹ mua len '+mark('để đan áo')+'.')]]),
H('2X5','Từ trái nghĩa','Tìm từ có nghĩa ngược lại',bank(`Trái nghĩa với “cao” là gì?|thấp|to|dài|lớn|Cao và thấp.
Trái nghĩa với “nóng” là gì?|lạnh|ấm|khô|sáng|Nóng và lạnh.
Trái nghĩa với “chăm chỉ” là gì?|lười biếng|siêng năng|ngoan ngoãn|cần cù|Siêng năng, cần cù cùng nghĩa với chăm chỉ.
Trái nghĩa với “vui” là gì?|buồn|cười|mừng|đẹp|Vui và buồn.
Trái nghĩa với “nhanh” là gì?|chậm|vội|khoẻ|mạnh|Nhanh và chậm.
Trái nghĩa với “đầu” trong “đầu làng” là gì?|cuối|giữa|trong|trên|Đầu làng và cuối làng.
Trái nghĩa với “sạch” là gì?|bẩn|đẹp|mới|gọn|Sạch và bẩn.
Trái nghĩa với “dũng cảm” là gì?|nhút nhát|gan dạ|khoẻ mạnh|thông minh|Gan dạ cùng nghĩa với dũng cảm.
Trái nghĩa với “rộng” là gì?|hẹp|dài|lớn|sâu|Rộng và hẹp.
Trái nghĩa với “đoàn kết” là gì?|chia rẽ|gắn bó|giúp đỡ|yêu thương|Gắn bó gần nghĩa với đoàn kết.
Cặp từ nào trái nghĩa?|sáng - tối|to - lớn|xinh - đẹp|hiền - lành|Hai từ có nghĩa ngược nhau.
Cặp từ nào trái nghĩa?|mở - đóng|nhìn - ngắm|ăn - uống|đi - chạy|Hai từ có nghĩa ngược nhau.
Điền từ: “Lên ... xuống dốc.”|thác|núi|cây|xe|Thành ngữ lên thác xuống ghềnh nói vất vả, còn ở đây hỏi từ hợp nhất.`.split('\n').slice(0,-1).join('\n'),'tu'),[['Hai từ có nghĩa ngược nhau là từ trái nghĩa.',lv('cao - thấp','nóng - lạnh','vui - buồn')],['Coi chừng: siêng năng cùng nghĩa với chăm chỉ, không phải trái nghĩa.',eq('chăm chỉ ↔ '+mark('lười biếng'))]]),
H('2X6','Dấu chấm và dấu phẩy','Ngắt câu trong đoạn văn',bank(`“Trời đã sang thu ... Lá bàng bắt đầu đỏ.” Điền dấu gì?|Dấu chấm|Dấu phẩy|Dấu chấm hỏi||Chữ Lá viết hoa nên câu trước đã hết.
“Sóc ... thỏ và nhím là bạn thân.” Điền dấu gì?|Dấu phẩy|Dấu chấm|Dấu chấm hỏi||Tách tên các con vật.
“Hè đến ... chúng em được nghỉ.” Điền dấu gì?|Dấu phẩy|Dấu chấm|Dấu chấm than||Chữ chúng không viết hoa, câu chưa hết.
“Em thích vẽ ... Bạn Lan thích hát.” Điền dấu gì?|Dấu chấm|Dấu phẩy|Dấu chấm hỏi||Chữ Bạn viết hoa nên câu trước đã hết.
“Con sông rộng ... dài và xanh trong.” Điền dấu gì?|Dấu phẩy|Dấu chấm|Dấu chấm hỏi||Tách các từ chỉ đặc điểm.
“Bác nông dân cày ruộng ... Đàn cò bay theo sau.” Điền dấu gì?|Dấu chấm|Dấu phẩy|Dấu chấm hỏi||Chữ Đàn viết hoa.
“Ngoài sân ... các bạn đang nhảy dây.” Điền dấu gì?|Dấu phẩy|Dấu chấm|Dấu chấm hỏi||Sau từ chỉ nơi chốn đầu câu.
“Bé ăn cơm ... uống sữa rồi đi ngủ.” Điền dấu gì?|Dấu phẩy|Dấu chấm|Dấu chấm hỏi||Tách các việc làm.
Đoạn “Mưa tạnh. Trời lại sáng. Chim hót.” có mấy câu?|3 câu|2 câu|1 câu|4 câu|Đếm số dấu chấm.
Đoạn “Bà ra vườn, hái rau, hái cà. Em chạy theo bà.” có mấy câu?|2 câu|4 câu|3 câu|1 câu|Có hai dấu chấm.`,'dau'),[['Sau dấu chấm, chữ tiếp theo viết hoa.',eq('Trời sang thu'+mark('. L')+'á bàng đỏ.')],['Sau dấu phẩy thì không viết hoa.',eq('Hè đến'+mark(', c')+'húng em được nghỉ.')]]),
H('2X7','Chính tả nâng cao','Vần và dấu thanh dễ nhầm',ct(`bức tranh|bứt tranh
thắt lưng|thắc lưng
màu sắc|màu sắt
con mực|con mựt
trượt ngã|trược ngã
uống nước|uốn nước
bay lượn|bay lượng
sương mù|xương mù
xương cá|sương cá
khuya khoắt|khua khoắt
gỗ quý|gổ quý
gặp gỡ|gặp gở
mở cửa|mỡ cửa
thịt mỡ|thịt mở
suy nghĩ|suy nghỉ
nghỉ ngơi|nghĩ ngơi
nước chảy|nước chãy
sửa xe|sữa xe
uống sữa|uống sửa`),[['Âm cuối c hay t: màu sắc, sắt thép.',lv('màu sắ'+mark('c'),'sắ'+mark('t')+' thép')],['Dấu hỏi hay ngã: mở cửa, thịt mỡ.',lv('m'+mark('ở')+' cửa','thịt m'+mark('ỡ'))]]),
H('2X8','Viết đoạn văn','Xếp câu, chọn câu hay',bk(xepD(`Nhà em có một chú chó tên là Vện.|Vện có bộ lông vàng óng.|Mỗi khi em đi học về, Vện vẫy đuôi chạy ra đón.|Em coi Vện như một người bạn.
Mùa xuân đã về trên quê em.|Trong vườn, hoa đào nở hồng.|Trên cành, chim hót ríu rít.|Em yêu mùa xuân nhất.
Em có một chiếc hộp bút hình con cá.|Hộp bút màu xanh, có khoá kéo.|Bên trong có bút chì, thước và tẩy.|Em luôn giữ hộp bút sạch sẽ.
Sáng nay, lớp em trồng cây trong vườn trường.|Các bạn nam đào hố.|Các bạn nữ đặt cây và lấp đất.|Cuối cùng, cả lớp cùng tưới nước.`),cauHay(rows(`Tả đôi mắt em bé|Đôi mắt em bé đen láy như hai hạt nhãn.|Mắt em bé có màu đen.|Em bé có hai mắt.|Em bé mở mắt.|Có so sánh nên dễ hình dung.
Tả mặt trời lúc mọc|Mặt trời đỏ rực như quả cầu lửa nhô lên sau dãy núi.|Mặt trời mọc rồi.|Mặt trời ở trên núi.|Trời đã sáng.|Có màu sắc và so sánh.
Tả tiếng mưa|Mưa rơi lộp độp trên tàu lá chuối.|Trời đang mưa.|Mưa có nước.|Có mưa ngoài kia.|Có từ gợi âm thanh.
Tả con mèo|Chú mèo tam thể rón rén như một chàng thám tử.|Con mèo đi.|Nhà em có mèo.|Mèo có bốn chân.|Chú mèo hiện lên như người.
Tả dòng sông|Dòng sông uốn quanh làng như một dải lụa mềm.|Sông có nhiều nước.|Làng em có sông.|Sông thì dài.|Có hình ảnh so sánh.
Tả cánh đồng lúa chín|Cánh đồng vàng óng, thơm mùi lúa mới.|Cánh đồng có lúa.|Lúa đã chín.|Cánh đồng to.|Có màu sắc và mùi hương.
Tả bà em|Mái tóc bà bạc trắng như cước, nụ cười hiền hậu.|Bà em già rồi.|Bà có tóc.|Em có một bà.|Có so sánh và chi tiết.
Tả cơn gió mùa hè|Gió mát lùa qua kẽ lá, đùa nghịch với tóc em.|Có gió thổi.|Gió làm mát.|Mùa hè có gió.|Gió như một người bạn.`))),[['Đoạn văn có câu mở đầu, các câu kể tả, rồi câu nói cảm nghĩ.',lv('giới thiệu','kể, tả','cảm nghĩ')],['Câu hay có màu sắc, âm thanh hoặc so sánh.',eq('Mắt bé đen láy '+mark('như hai hạt nhãn')+'.')]]),
docH('2R3','Đọc hiểu: vẻ đẹp quanh em','Ba bài đọc',docs(`# Bốn chiếc áo của cây|Cây bàng ở sân có bốn chiếc áo. Mùa xuân, cây mặc áo xanh non. Mùa hè, áo cây xanh đậm và dày. Mùa thu, cây thay áo đỏ. Mùa đông, cây cởi áo cho đất đắp. Đất ấm, nên mùa xuân sau đất lại tặng cây chiếc áo mới.
Mùa hè, áo cây màu gì?|Xanh đậm|Xanh non|Đỏ|Vàng|Mùa hè, áo cây xanh đậm và dày.
Mùa nào cây mặc áo đỏ?|Mùa thu|Mùa xuân|Mùa hè|Mùa đông|Mùa thu, cây thay áo đỏ.
“Cây cởi áo” nghĩa là gì?|Cây rụng lá|Cây ra hoa|Cây bị chặt|Cây có quả|Lá là áo của cây, cởi áo là rụng lá.
Cây cởi áo cho ai đắp?|Đất|Chim|Gió|Bạn nhỏ|Cây cởi áo cho đất đắp.
# Đàn sếu qua làng|Cuối thu, đàn sếu bay qua làng Lộc. Chúng xếp thành hình chữ V. Con bay đầu mệt nhất vì phải rẽ gió. Khi nó mỏi, con khác bay lên thay. Bọn trẻ đứng trên đê vẫy tay chào đến khi đàn sếu chỉ còn là một nét bút mờ.
Đàn sếu bay qua làng khi nào?|Cuối thu|Đầu xuân|Giữa hè|Mùa đông|Cuối thu, đàn sếu bay qua làng Lộc.
Đàn sếu xếp hình gì?|Hình chữ V|Hình tròn|Hình vuông|Hình chữ O|Chúng xếp thành hình chữ V.
Vì sao con bay đầu mệt nhất?|Vì phải rẽ gió|Vì to nhất|Vì già nhất|Vì chở con khác|Con bay đầu phải rẽ gió.
Đàn sếu dạy ta điều gì?|Biết thay nhau gánh việc khó|Bay càng cao càng tốt|Chỉ đi một mình|Không nên đi xa|Khi con đầu mỏi, con khác bay lên thay.
# Cái giếng đầu làng|Đầu làng tôi có cái giếng đá rất cổ. Nước giếng trong vắt, mùa hè mát lạnh, mùa đông lại ấm. Chiều chiều, mọi người ra gánh nước, chuyện trò rôm rả. Bây giờ nhà nào cũng có nước máy, nhưng ai đi xa về cũng ghé giếng soi mình một chút.
Cái giếng nằm ở đâu?|Đầu làng|Cuối làng|Giữa chợ|Trong trường|Đầu làng tôi có cái giếng đá.
Mùa đông, nước giếng thế nào?|Ấm|Lạnh buốt|Đục|Cạn hết|Mùa đông lại ấm.
Ngày trước, mọi người ra giếng làm gì?|Gánh nước và trò chuyện|Câu cá|Tập bơi|Trồng rau|Mọi người ra gánh nước, chuyện trò rôm rả.
Vì sao người đi xa về vẫn ghé giếng?|Vì nhớ và yêu quê|Vì khát nước|Vì nhà mất nước|Vì có chợ ở đó|Nhà có nước máy rồi mà vẫn ghé, là vì nhớ quê.`)),
docH('2R4','Đọc hiểu: con người Việt Nam','Ba bài đọc',docs(`# Cô lái đò|Bến sông quê tôi có cô Thắm lái đò. Mùa nước cạn hay nước lớn, sáng nào cô cũng đưa học sinh sang sông. Có hôm mưa rét, cô nhường áo mưa cho em nhỏ nhất. Khi cây cầu mới xây xong, chúng tôi mừng lắm mà mắt ai cũng cay cay khi chào con đò.
Cô Thắm làm nghề gì?|Lái đò|Dạy học|Bán hàng|Xây cầu|Có cô Thắm lái đò.
Sáng nào cô cũng làm gì?|Đưa học sinh sang sông|Đánh cá|Bán áo mưa|Sửa thuyền|Sáng nào cô cũng đưa học sinh sang sông.
Hôm mưa rét, cô làm gì?|Nhường áo mưa cho em nhỏ nhất|Nghỉ ở nhà|Tăng tiền đò|Bắt học sinh chờ|Cô nhường áo mưa cho em nhỏ nhất.
Vì sao các bạn cay cay mắt?|Vì sắp xa con đò và cô Thắm|Vì khói bếp|Vì mưa to|Vì cầu chưa xong|Có cầu mới nên phải chào con đò.
# Bác bảo vệ trường em|Bác Hoà là bảo vệ. Bác thuộc tên gần hết học sinh trong trường. Trong phòng bác có một cái giỏ to, đựng mũ, bình nước, áo khoác các bạn bỏ quên. Tan trường, bác giơ từng món lên hỏi. Món nào không ai nhận, bác giặt sạch rồi cất tiếp.
Bác Hoà làm việc gì?|Bảo vệ|Lái xe|Nấu ăn|Dạy học|Bác Hoà là bảo vệ.
Cái giỏ to đựng gì?|Đồ các bạn bỏ quên|Sách của bác|Rau quả|Đồ chơi để bán|Đựng mũ, bình nước, áo khoác các bạn bỏ quên.
Món đồ không ai nhận thì bác làm gì?|Giặt sạch rồi cất|Vứt đi|Mang về nhà|Bán lấy tiền|Bác giặt sạch rồi cất tiếp.
Bác Hoà là người thế nào?|Chu đáo, yêu học sinh|Nóng tính|Hay quên|Lười biếng|Bác nhớ tên và giữ đồ cho học sinh.
# Người làm đèn ông sao|Gần Trung thu, nhà ông Tư sáng đèn đến khuya. Ông vót tre, uốn thành ngôi sao năm cánh rồi dán giấy đỏ. Có người bảo ông làm đèn nhựa cho nhanh. Ông cười: “Đèn giấy thắp nến lên mới lung linh.” Đêm rằm, cả xóm rực rỡ những ngôi sao của ông.
Ông Tư làm đèn hình gì?|Ngôi sao năm cánh|Con cá|Con thỏ|Mặt trăng|Uốn thành ngôi sao năm cánh.
Khung đèn làm bằng gì?|Tre|Nhựa|Sắt|Gỗ|Ông vót tre.
Vì sao ông không làm đèn nhựa?|Vì đèn giấy thắp nến mới lung linh|Vì nhựa đắt|Vì ông không có nhựa|Vì bọn trẻ không thích nhựa|Đèn giấy thắp nến lên mới lung linh.
Đèn được thắp vào đêm nào?|Đêm rằm Trung thu|Đêm giao thừa|Đêm mồng một|Đêm mưa|Đêm rằm, cả xóm rực rỡ.`))];
C.push(H('2X9','Ôn tập cuối năm','Trộn từ, câu, chính tả, đọc hiểu',bk(...C.map(t=>t.g)),[['Nhớ các câu hỏi: ai, làm gì, ở đâu, khi nào, vì sao, để làm gì.',lv('ở đâu','khi nào','vì sao','để làm gì')],['Đọc hiểu: tìm câu trong bài có từ giống câu hỏi.',lv('đọc câu hỏi','tìm trong bài','trả lời')]]));
lop('tv','22',[['Mở rộng vốn từ',[C[0],C[1],C[4]]],['Hỏi và trả lời',C.slice(2,4)],['Dấu câu, chính tả, viết',C.slice(5,8)],['Đọc hiểu, ôn tập',C.slice(8)]]);}
