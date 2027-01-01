/* Tiếng Việt lớp 3 kỳ 1 và lớp 5 */
{const lv=(...t)=>chips(...t);
const A=[
H('3V21','Từ chỉ sự vật, hoạt động, đặc điểm','Phân biệt ba nhóm từ',loai('từ chỉ',`sự vật|dòng sông, thư viện, cơn mưa, lớp trưởng, chiếc lá
hoạt động|chạy nhảy, lắng nghe, tưới cây, đọc sách, bơi lội
đặc điểm|dịu dàng, rực rỡ, cao vút, trong veo, lễ phép
thời gian|sáng sớm, hoàng hôn, mùa thu, đêm khuya, ngày mai`),[['Hỏi “cái gì”, “làm gì”, “thế nào” để xếp nhóm.',sen(['Dòng sông','sự vật','a'],['chảy','hoạt động','b'],['êm đềm.','đặc điểm','x'])],['Sáng sớm, mùa thu là từ chỉ thời gian.',lv('sáng sớm','mùa thu','ngày mai')]]),
H('3V22','Từ cùng nghĩa, trái nghĩa','Thay từ, tìm từ ngược nghĩa',bank(`Từ nào gần nghĩa với “chăm chỉ”?|siêng năng|lười nhác|thông minh|khoẻ mạnh|Siêng năng là chăm làm.
Từ nào gần nghĩa với “đẹp”?|xinh xắn|xấu xí|to lớn|sạch sẽ|Xinh xắn là đẹp, dễ thương.
Từ nào gần nghĩa với “to”?|lớn|bé|dài|cao|To và lớn cùng nghĩa.
Từ nào gần nghĩa với “nhìn”?|ngắm|nghe|nói|sờ|Ngắm là nhìn kỹ vì thích.
Từ nào gần nghĩa với “quê hương”?|quê nhà|thành phố|trường học|nước ngoài|Quê nhà là nơi sinh ra, lớn lên.
Từ nào gần nghĩa với “hiền”?|lành|dữ|nhanh|vui|Hiền lành.
Từ nào trái nghĩa với “ồn ào”?|yên tĩnh|náo nhiệt|vui vẻ|đông đúc|Yên tĩnh là không có tiếng động.
Từ nào trái nghĩa với “rậm rạp”?|thưa thớt|um tùm|xanh tốt|cao lớn|Thưa thớt là ít và cách xa nhau.
Từ nào trái nghĩa với “khiêm tốn”?|kiêu căng|giản dị|hiền hậu|nhút nhát|Kiêu căng là tự cho mình hơn người.
Từ nào trái nghĩa với “bình minh”?|hoàng hôn|buổi sáng|ban trưa|mặt trời|Bình minh là lúc mặt trời mọc, hoàng hôn là lúc lặn.
Từ nào trái nghĩa với “gọn gàng”?|bừa bộn|ngăn nắp|sạch sẽ|đẹp đẽ|Ngăn nắp cùng nghĩa với gọn gàng.
Từ nào thay được cho “tặng” trong “Bà tặng em cuốn sách”?|cho|mượn|bán|mất|Tặng là cho với tình cảm quý mến.
Từ nào thay được cho “khóc nức nở”?|khóc nghẹn ngào|cười khúc khích|nói thầm|im lặng|Cùng tả tiếng khóc.
Cặp từ nào trái nghĩa?|siêng năng - lười biếng|hiền lành - hiền hậu|to lớn - khổng lồ|chăm chỉ - cần cù|Siêng năng ngược với lười biếng.`,'tu'),[['Từ có nghĩa giống nhau: thay cho nhau được.',eq('chăm chỉ = '+mark('siêng năng'))],['Từ có nghĩa ngược nhau.',eq('ồn ào ↔ '+mark('yên tĩnh'))]]),
H('3V23','So sánh','Tìm sự vật và từ so sánh',bank(`“Trăng tròn như quả bóng.” Trăng được so sánh với gì?|quả bóng|bầu trời|ngôi sao|cái đĩa|Sau từ như là quả bóng.
“Tiếng mưa rì rào như tiếng thì thầm.” Tiếng mưa được so sánh với gì?|tiếng thì thầm|dòng nước|tiếng chim|tiếng đàn|Sau từ như là tiếng thì thầm.
Từ so sánh trong câu “Cánh diều như cánh bướm khổng lồ.” là từ nào?|như|cánh|khổng lồ|bướm|Như là từ so sánh.
Từ so sánh trong câu “Bà là bóng mát của em.” là từ nào?|là|Bà|của|bóng mát|Là cũng có thể dùng để so sánh.
“Hai má em bé như hai quả đào.” Hai sự vật nào được so sánh?|má và quả đào|em bé và quả đào|má và em bé|mắt và quả đào|Má ví với quả đào.
Câu nào có hình ảnh so sánh?|Lá bàng đỏ như ngọn lửa.|Lá bàng rụng đầy sân.|Lá bàng to và dày.|Bé nhặt lá bàng.|Có từ như.
Câu nào có hình ảnh so sánh?|Đôi mắt bé tròn xoe tựa hòn bi ve.|Bé mở to đôi mắt.|Mắt bé rất đẹp.|Bé có đôi mắt đen.|Tựa là từ so sánh.
Câu nào không có hình ảnh so sánh?|Sương đọng trên lá sen.|Sương như hạt ngọc.|Sương mỏng tựa khói.|Sương long lanh như mắt bé.|Câu này chỉ kể, không so sánh.
Chọn hình ảnh hợp lý: “Dòng sông uốn lượn như ...”|dải lụa|cái bàn|quả bóng|ngọn núi|Dải lụa dài và mềm.
Chọn hình ảnh hợp lý: “Tiếng ve kêu râm ran như ...”|một dàn nhạc|dòng sông|cái ô|giọt sương|Tiếng ve nhiều âm như dàn nhạc.
Chọn hình ảnh hợp lý: “Mặt trăng khuyết như ...”|con thuyền|cái chậu|hòn bi|quả cam|Trăng khuyết cong giống con thuyền.
So sánh giúp câu văn thế nào?|Sinh động, dễ hình dung|Ngắn hơn|Khó hiểu hơn|Không thay đổi gì|So sánh gợi hình ảnh.
“Cây bàng cao hơn mái nhà.” là so sánh kiểu gì?|hơn kém|ngang bằng|không phải so sánh||Có từ hơn.
“Bé chạy nhanh như sóc.” là so sánh kiểu gì?|ngang bằng|hơn kém|không phải so sánh||Có từ như.`,'tu'),[['So sánh là đặt hai sự vật có nét giống nhau cạnh nhau.',sen(['Trăng','sự vật 1','a'],['tròn','điểm giống','b'],['như','từ so sánh','x'],['quả bóng','sự vật 2','a'])],['Các từ so sánh thường gặp.',lv('như','tựa','giống như','là','hơn')]]),
H('3V24','Bốn kiểu câu','Câu kể, câu hỏi, câu cảm, câu khiến',bank(`“Hôm nay, trời trong xanh.” là câu gì?|Câu kể|Câu hỏi|Câu cảm|Câu khiến|Kể, tả và kết thúc bằng dấu chấm.
“Bạn mượn sách ở đâu thế?” là câu gì?|Câu hỏi|Câu kể|Câu cảm|Câu khiến|Hỏi và kết thúc bằng dấu chấm hỏi.
“Ôi, cảnh biển đẹp quá!” là câu gì?|Câu cảm|Câu kể|Câu hỏi|Câu khiến|Có từ ôi, quá tỏ cảm xúc.
“Em hãy đóng cửa sổ lại!” là câu gì?|Câu khiến|Câu kể|Câu hỏi|Câu cảm|Có từ hãy để yêu cầu.
“Đừng hái hoa trong công viên!” là câu gì?|Câu khiến|Câu cảm|Câu kể|Câu hỏi|Đừng là yêu cầu không làm.
“Bức tranh này tuyệt thật!” là câu gì?|Câu cảm|Câu khiến|Câu hỏi|Câu kể|Tỏ ý khen ngợi.
“Bà ngoại em năm nay bảy mươi tuổi.” là câu gì?|Câu kể|Câu cảm|Câu khiến|Câu hỏi|Giới thiệu về bà.
“Vì sao lá cây có màu xanh?” là câu gì?|Câu hỏi|Câu khiến|Câu kể|Câu cảm|Có từ vì sao.
Từ nào thường có trong câu khiến?|hãy, đừng, chớ|ôi, quá, lắm|ai, gì, nào|là, và, của|Hãy, đừng, chớ dùng để yêu cầu.
Từ nào thường có trong câu cảm?|ôi, quá, thật|hãy, đừng, chớ|ở đâu, khi nào|và, rồi, còn|Dùng để tỏ cảm xúc.
Muốn nhờ bạn giúp, câu nào lịch sự nhất?|Bạn giúp tớ lau bảng với nhé!|Lau bảng đi!|Bảng bẩn.|Ai lau bảng?|Có tiếng nhé, nhờ nhẹ nhàng.
Chuyển thành câu cảm: “Bông hoa thơm.”|Bông hoa thơm quá!|Bông hoa có thơm không?|Hãy ngửi bông hoa!|Bông hoa này thơm.|Thêm từ quá và dấu chấm than.
Chuyển thành câu khiến: “Em học bài.”|Em hãy học bài đi!|Em học bài chưa?|Em học bài giỏi quá!|Em đang học bài.|Thêm từ hãy, đi.
Chuyển thành câu hỏi: “Lan thích múa.”|Lan có thích múa không?|Lan thích múa lắm!|Lan hãy múa đi!|Lan rất thích múa.|Thêm có ... không.`,'cau'),[['Câu kể: kể, tả, giới thiệu. Câu hỏi: hỏi điều chưa biết.',eq('Trời trong xanh'+mark('.'),'Bạn đi đâu'+mark('?'))],['Câu cảm: tỏ cảm xúc. Câu khiến: nhờ, yêu cầu.',eq('Ôi, đẹp quá'+mark('!'),mark('Hãy')+' đóng cửa lại!')]]),
H('3V25','Dấu hai chấm, dấu phẩy','Báo hiệu liệt kê, lời nói',bank(`“Em có ba món đồ chơi ... búp bê, ô tô và bóng.” Điền dấu gì?|Dấu hai chấm|Dấu chấm|Dấu phẩy|Dấu chấm hỏi|Sau đó là phần liệt kê.
“Cô giáo hỏi ... Ai xung phong nào?” Điền dấu gì?|Dấu hai chấm|Dấu chấm|Dấu phẩy|Dấu chấm than|Sau đó là lời nói của cô.
“Mùa thu ... lá vàng rơi đầy sân.” Điền dấu gì?|Dấu phẩy|Dấu hai chấm|Dấu chấm|Dấu chấm hỏi|Sau từ chỉ thời gian ở đầu câu.
Dấu hai chấm trong câu “Vườn có nhiều hoa: hồng, cúc, lan.” để làm gì?|Báo hiệu phần liệt kê|Báo hiệu lời nói|Kết thúc câu|Hỏi|Sau dấu là tên các loài hoa.
Dấu hai chấm trong câu “Mẹ bảo: Con ngủ đi!” để làm gì?|Báo hiệu lời nói|Báo hiệu phần liệt kê|Kết thúc câu|Ngăn cách từ|Sau dấu là lời mẹ nói.
Câu nào dùng dấu hai chấm đúng?|Lớp em có ba bạn tên Minh: Minh Anh, Minh Thái, Minh Khôi.|Lớp em: có ba bạn tên Minh.|Lớp: em có ba bạn tên Minh.|Lớp em có: ba bạn tên Minh.|Đặt trước phần liệt kê.
Câu nào dùng dấu phẩy đúng?|Trên cành cây, chim hót líu lo.|Trên, cành cây chim hót líu lo.|Trên cành cây chim, hót líu lo.|Trên cành cây chim hót, líu lo.|Sau từ ngữ chỉ nơi chốn ở đầu câu.
Câu nào dùng dấu phẩy đúng?|Bà nấu xôi, kho cá, luộc rau.|Bà, nấu xôi kho cá luộc rau.|Bà nấu, xôi kho cá, luộc rau.|Bà nấu xôi kho, cá luộc, rau.|Tách ba việc làm.
Lời nói của người khác thường đặt sau dấu gì?|Dấu hai chấm|Dấu phẩy|Dấu chấm hỏi|Dấu chấm than|Hai chấm rồi tới lời nói.
“Bố dặn ... Con nhớ khoá cửa nhé!” Điền dấu gì?|Dấu hai chấm|Dấu phẩy|Dấu chấm|Dấu chấm hỏi|Sau đó là lời dặn của bố.`,'dau'),[['Dấu hai chấm báo hiệu phần liệt kê.',eq('Em có ba quyển vở'+mark(':')+' Toán, Văn, Anh.')],['Dấu hai chấm còn báo hiệu lời nói của nhân vật.',eq('Mẹ hỏi'+mark(':')+' Con ăn cơm chưa?')]]),
H('3V26','Mở rộng vốn từ','Nhà trường, cộng đồng, bạn bè',nghia(rows(`thư viện|nơi giữ sách báo cho mọi người đọc|nơi bán sách|nơi tập thể thao|nơi khám bệnh|Thư viện cho mượn và đọc sách.
đoàn kết|cùng nhau gắn bó, một lòng|chỉ nghĩ cho mình|chơi một mình|cãi nhau|Đoàn kết thì thành công.
hàng xóm|người sống ở gần nhà mình|người thân trong nhà|người bán hàng|bạn cùng lớp|Tối lửa tắt đèn có nhau.
nhường nhịn|chịu phần kém để người khác được hơn|giành phần hơn|cười to|chạy nhanh|Anh em biết nhường nhịn.
hoà thuận|sống yên vui, không cãi nhau|sống một mình|sống ở xa|sống vội vàng|Gia đình hoà thuận.
sáng kiến|ý tưởng mới và có ích|việc làm cũ|lời nói đùa|bài tập khó|Bạn An có sáng kiến hay.
quyên góp|cùng góp tiền, đồ để giúp người khác|mua đồ cho mình|bán đồ cũ|cất đồ đi|Quyên góp sách vở cho bạn nghèo.
thám hiểm|đi vào nơi ít người biết để tìm hiểu|đi học|đi chợ|ngồi nhà đọc báo|Đoàn thám hiểm vào hang.
kiên trì|làm đến cùng, không bỏ dở|làm một lần rồi thôi|làm cho nhanh|không làm|Kiên trì luyện chữ.
bao dung|rộng lòng tha thứ|giận rất lâu|quên ơn|chê bai|Cô giáo bao dung.`)),[['Nhà trường: thư viện, thời khoá biểu, bạn cùng lớp.',lv('thư viện','sáng kiến','kiên trì')],['Cộng đồng: hàng xóm, đoàn kết, quyên góp.',lv('hàng xóm','đoàn kết','quyên góp')]]),
H('3V27','Chính tả','Âm, vần, dấu thanh dễ nhầm',ct(`chăn trâu|trăn châu
truyền thống|chuyền thống
câu chuyện|câu truyện
trong trẻo|chong chẻo
sừng sững|xừng xững
xôn xao|sôn sao
sản xuất|xản suất
rung rinh|dung dinh
giục giã|dục dã
dữ dội|giữ dội
giữ gìn|dữ dìn
lạnh lẽo|nạnh nẽo
nườm nượp|lườm lượp
nghịch ngợm|ngịch ngợm
khúc khuỷu|khúc khỷu
quanh co|quoanh co
hoàn thành|hoàng thành
cuống quýt|cuống quít
mải mê|mãi mê
mãi mãi|mải mải
vững chãi|vững trãi
ngỡ ngàng|ngở ngàng`.replace('hoàn thành|hoàng thành','hoàn thành|hoàn thàn')),[['Kể câu chuyện, đọc quyển truyện.',lv('câu '+mark('ch')+'uyện','quyển '+mark('tr')+'uyện')],['Từ láy giúp nhớ âm đầu: sừng sững, xôn xao.',lv('sừng sững','xôn xao','rung rinh')]]),
H('3V28','Viết đoạn văn','Xếp câu, chọn câu hay',bk(xepD(`Trong gia đình, em yêu quý nhất là ông nội.|Ông em năm nay đã ngoài bảy mươi tuổi.|Mỗi chiều, ông dạy em đánh cờ.|Em mong ông luôn khoẻ mạnh.
Chủ nhật vừa rồi, em tập đi xe đạp.|Lúc đầu, em ngã liên tục.|Bố giữ yên xe và chạy theo sau.|Đến chiều, em đã tự đi được một vòng sân.
Lớp học của em nằm ở tầng hai.|Trên tường, chúng em treo nhiều tranh tự vẽ.|Góc lớp có tủ sách nhỏ.|Em xem lớp học như ngôi nhà thứ hai.
Muốn gấp một chiếc thuyền, em cần một tờ giấy.|Trước tiên, em gấp đôi tờ giấy.|Sau đó, em gấp hai góc vào giữa.|Cuối cùng, em kéo nhẹ hai bên cho thuyền mở ra.`),sua(rows(`Vì trời mưa to.|Vì trời mưa to nên em ở nhà.|Vì trời mưa to thì.|Vì trời, mưa to.|Câu đầu mới nêu lý do, thiếu kết quả.
Bạn Hoa hát hay và quả bóng.|Bạn Hoa hát hay và múa đẹp.|Bạn Hoa và hát hay quả bóng.|Bạn Hoa hát, quả bóng.|Hai phần nối bằng và phải cùng loại.
Khi em đi học về.|Khi em đi học về, bà đang nấu cơm.|Khi em, đi học về.|Khi em đi học về và.|Câu đầu mới có thời gian, chưa nêu việc.
Con mèo sủa gâu gâu.|Con chó sủa gâu gâu.|Con mèo gâu gâu sủa.|Con mèo sủa meo meo.|Chó mới sủa gâu gâu.
Mặt trời mọc ở phía tây.|Mặt trời mọc ở phía đông.|Mặt trời lặn ở phía đông.|Phía tây mọc mặt trời.|Mặt trời mọc ở phía đông.
Em cảm ơn vì đã làm bạn ngã.|Em xin lỗi vì đã làm bạn ngã.|Em cảm ơn bạn ngã.|Em xin lỗi vì bạn giúp em.|Có lỗi thì xin lỗi.`))),[['Đoạn văn: câu mở đầu giới thiệu, các câu sau kể, câu cuối nêu cảm nghĩ.',lv('giới thiệu','kể, tả','cảm nghĩ')],['Đọc lại câu: đủ ai và làm gì chưa?',sen(['Khi em về,','khi nào','x'],['bà','ai','a'],['nấu cơm.','làm gì','b'])]]),
docH('3R21','Đọc hiểu: trải nghiệm thú vị, cổng trường rộng mở','Ba bài đọc',docs(`# Đêm cắm trại|Hè này, Phúc lần đầu ngủ lều ở ngoài đồi. Trời tối, tiếng côn trùng rền rĩ khiến Phúc sợ, cứ hỏi bố đó là tiếng gì. Bố chỉ cho Phúc nghe từng tiếng: tiếng dế thì đều, tiếng ếch thì trầm, tiếng gió qua lá thì xào xạc. Biết tên rồi, Phúc không sợ nữa. Cậu nằm nghe như nghe một bài hát và ngủ lúc nào không hay.
Phúc ngủ ở đâu?|Trong lều ngoài đồi|Ở nhà bà|Trên tàu|Trong khách sạn|Phúc lần đầu ngủ lều ở ngoài đồi.
Lúc đầu, vì sao Phúc sợ?|Vì nghe tiếng côn trùng lạ|Vì trời mưa|Vì ở một mình|Vì lều bị đổ|Tiếng côn trùng rền rĩ khiến Phúc sợ.
Tiếng dế được tả thế nào?|Đều|Trầm|Xào xạc|Chói tai|Tiếng dế thì đều.
Điều gì giúp Phúc hết sợ?|Hiểu rõ đó là tiếng gì|Bố bật đèn|Phúc bịt tai lại|Đi về nhà|Biết tên rồi, Phúc không sợ nữa.
# Ngày đầu làm lớp trưởng|Hà được bầu làm lớp trưởng. Ngày đầu, em quát to để lớp im lặng, nhưng lớp càng ồn. Giờ ra chơi, Hà ngồi buồn thiu. Cô giáo bảo: “Em thử hỏi các bạn muốn gì.” Hôm sau, Hà hỏi từng tổ rồi cả lớp cùng đặt ra năm điều hứa. Từ đó, Hà không cần quát nữa.
Hà được bầu làm gì?|Lớp trưởng|Tổ trưởng|Thủ thư|Quản ca|Hà được bầu làm lớp trưởng.
Khi Hà quát, lớp thế nào?|Càng ồn|Im lặng|Ra khỏi lớp|Cười to|Em quát to nhưng lớp càng ồn.
Cả lớp cùng đặt ra điều gì?|Năm điều hứa|Năm trò chơi|Một bài hát|Mười điều phạt|Cả lớp cùng đặt ra năm điều hứa.
Bài đọc cho thấy điều gì?|Lắng nghe tốt hơn quát mắng|Làm lớp trưởng rất nhàn|Lớp trưởng phải nói to|Không nên làm lớp trưởng|Hỏi ý kiến các bạn rồi lớp mới trật tự.
# Tấm bản đồ kho báu|Dọn gác xép, hai anh em Quân tìm thấy tấm bản đồ vẽ tay cũ kỹ. Theo dấu mũi tên, hai anh em ra gốc khế, đào lên được một hộp sắt. Trong hộp không có vàng, chỉ có mấy viên bi, con quay gỗ và mẩu giấy ghi: “Kho báu của bố, năm lên tám.” Tối đó, bố đỏ hoe mắt khi cầm con quay trên tay.
Hai anh em tìm thấy bản đồ ở đâu?|Trên gác xép|Dưới gốc khế|Trong tủ sách|Ngoài chợ|Dọn gác xép thì tìm thấy.
Hộp sắt chôn ở đâu?|Gốc khế|Gốc xoài|Cạnh giếng|Sau bếp|Hai anh em ra gốc khế, đào lên.
Trong hộp có gì?|Bi, con quay và mẩu giấy|Vàng bạc|Sách cũ|Tiền|Mấy viên bi, con quay gỗ và mẩu giấy.
Vì sao bố đỏ hoe mắt?|Vì nhớ tuổi thơ|Vì bị bụi|Vì giận hai con|Vì mất kho báu|Đó là đồ chơi của bố hồi lên tám.`)),
docH('3R22','Đọc hiểu: mái nhà yêu thương, cộng đồng gắn bó','Ba bài đọc',docs(`# Đôi dép của ba|Ba của Ngân làm thợ hồ. Đôi dép của ba mòn vẹt gót, dính đầy vôi vữa. Ngân để dành tiền ăn sáng ba tuần, mua cho ba đôi dép mới. Ba cầm đôi dép, xoay đi xoay lại rồi cất lên tủ. Ngân hỏi sao ba không đi. Ba cười: “Để Tết đi cho đẹp.” Sáng hôm sau, ba ra công trường, Ngân nhìn xuống, thấy chân ba đi đôi dép mới.
Ba của Ngân làm nghề gì?|Thợ hồ|Thợ may|Nông dân|Lái xe|Ba của Ngân làm thợ hồ.
Ngân lấy tiền ở đâu mua dép?|Để dành tiền ăn sáng|Xin mẹ|Tiền lì xì|Bán đồ cũ|Ngân để dành tiền ăn sáng ba tuần.
Lúc đầu ba nói để dép đến khi nào?|Tết|Hè|Sinh nhật|Ngày mai|Ba nói để Tết đi cho đẹp.
Vì sao hôm sau ba đi đôi dép mới?|Vì muốn con gái vui|Vì dép cũ mất|Vì là ngày Tết|Vì mẹ bảo|Ba hiểu tấm lòng của Ngân.
# Con ngõ nhỏ|Con ngõ nhà Vy chỉ rộng vừa hai chiếc xe đạp. Nhà nào nấu món gì, cả ngõ đều biết. Bác Tám đầu ngõ có cái thang dài, ai cần thì ra lấy. Cô Hạnh giữa ngõ dạy kèm miễn phí cho lũ trẻ vào tối thứ tư. Hôm nhà Vy mất điện, năm cây nến từ năm nhà mang sang. Vy đếm đi đếm lại, thấy ngõ nhỏ mà sáng quá chừng.
Ngõ nhà Vy rộng thế nào?|Vừa hai chiếc xe đạp|Vừa một ô tô|Rất rộng|Vừa một người|Chỉ rộng vừa hai chiếc xe đạp.
Cô Hạnh dạy kèm vào tối nào?|Tối thứ tư|Tối thứ hai|Tối chủ nhật|Tối thứ sáu|Dạy kèm miễn phí vào tối thứ tư.
Khi nhà Vy mất điện, chuyện gì xảy ra?|Năm nhà mang nến sang|Vy sang nhà bà|Bác Tám sửa điện|Cả ngõ đi ngủ|Năm cây nến từ năm nhà mang sang.
“Ngõ nhỏ mà sáng quá chừng” muốn nói điều gì?|Mọi người trong ngõ rất ấm áp|Ngõ có nhiều đèn đường|Trăng sáng|Nến rất to|Sáng ở đây là tình cảm của hàng xóm.
# Người nối đường ray|Đêm bão, bác Lâm gác đường tàu đi tuần thì thấy một đoạn ray bị đất lở lấp kín. Còn hai mươi phút nữa tàu tới. Điện thoại mất sóng, bác cởi áo đỏ, buộc vào cây gậy rồi chạy ngược hướng tàu, vừa chạy vừa vẫy đèn. Tàu dừng lại, cách chỗ lở chưa đầy trăm mét. Hành khách không ai biết người đàn ông ướt sũng đứng bên đường là ai.
Bác Lâm làm công việc gì?|Gác đường tàu|Lái tàu|Soát vé|Bán hàng trên tàu|Bác Lâm gác đường tàu.
Chuyện gì xảy ra với đường ray?|Bị đất lở lấp|Bị gãy đôi|Bị ngập nước|Có xe chắn ngang|Một đoạn ray bị đất lở lấp kín.
Bác báo cho tàu bằng cách nào?|Vẫy áo đỏ và đèn|Gọi điện thoại|Thổi còi|Đốt lửa|Buộc áo đỏ vào gậy, vừa chạy vừa vẫy đèn.
Bác Lâm là người thế nào?|Dũng cảm, có trách nhiệm|Nóng vội|Thích nổi tiếng|Nhút nhát|Bác cứu cả đoàn tàu mà không cần ai biết.`))];
A.push(H('3V29','Ôn tập học kỳ 1','Trộn các dạng của cả kỳ',bk(...A.map(t=>t.g)),[['Bốn kiểu câu và dấu kết thúc của chúng.',lv('kể .','hỏi ?','cảm !','khiến !')],['Phép so sánh có từ như, tựa, giống như.',lv('như','tựa','giống như')]]));
lop('tv','31',[['Từ ngữ',[A[0],A[1],A[5]]],['So sánh và câu',A.slice(2,5)],['Chính tả, viết đoạn',A.slice(6,8)],['Đọc hiểu, ôn tập',A.slice(8)]]);
const C=[
H('5V1','Đại từ','Từ dùng để xưng hô, thay thế',bank(`Từ nào là đại từ xưng hô?|chúng tôi|học sinh|đọc sách|vui vẻ|Chúng tôi dùng để xưng hô.
“Lan học giỏi. Nó còn hát hay.” Từ “nó” thay cho từ nào?|Lan|học giỏi|hát|còn|Nó thay cho Lan, tránh lặp từ.
“Mai thích đọc truyện. Em tôi cũng vậy.” Từ “vậy” thay cho gì?|thích đọc truyện|Mai|em tôi|cũng|Vậy thay cho cả cụm thích đọc truyện.
Từ nào là đại từ nghi vấn?|bao nhiêu|năm mươi|quyển sách|rất|Bao nhiêu dùng để hỏi.
Trong câu “Ai trồng cây này?”, đại từ là từ nào?|Ai|trồng|cây|Không có|Ai dùng để hỏi về người.
Để tránh lặp: “Con mèo nằm sưởi nắng. ... lim dim mắt.” Điền từ nào?|Nó|Con chó|Chúng ta|Ai|Nó thay cho con mèo.
Đại từ dùng để làm gì?|Xưng hô, hỏi hoặc thay thế|Gọi tên sự vật|Chỉ hoạt động|Nối các vế câu|Đó là ba tác dụng của đại từ.
Khi nói với ông bà, nên xưng hô thế nào?|ông - cháu|tôi - bạn|mày - tao|chúng ta - các bạn|Xưng hô lễ phép với người lớn.
“Tôi đi học. Bạn tôi cũng thế.” Từ “thế” là gì?|đại từ thay thế|danh từ|động từ|tính từ|Thế thay cho đi học.
Dòng nào gồm toàn đại từ?|tôi, nó, chúng ta|nhà, cửa, sân|chạy, nhảy, hát|xanh, đỏ, vàng|Tôi, nó, chúng ta đều để xưng hô.
Trong câu “Đâu là quê hương của bạn?”, từ nào là đại từ nghi vấn?|Đâu|quê hương|của|là|Đâu dùng để hỏi nơi chốn.
Từ “ấy” trong “ngày ấy” dùng để làm gì?|Chỉ ra thời điểm đã nhắc tới|Chỉ hoạt động|Chỉ màu sắc|Nối hai câu|Ấy trỏ vào thời gian đã nói.`,'loai'),[['Đại từ dùng để xưng hô, để hỏi hoặc thay cho từ khác.',lv('tôi, chúng ta','ai, bao nhiêu','thế, vậy')],['Dùng đại từ để câu đỡ lặp.',eq('Lan học giỏi. '+mark('Nó')+' còn hát hay.')]]),
H('5V2','Từ đồng nghĩa','Giống nhau hoàn toàn hoặc gần giống',bank(`Từ nào đồng nghĩa với “tổ quốc”?|đất nước|làng xóm|gia đình|thế giới|Đất nước, giang sơn đồng nghĩa với tổ quốc.
Từ nào đồng nghĩa với “bao la”?|mênh mông|chật hẹp|cao vút|sâu thẳm|Mênh mông là rộng không thấy bờ.
Từ nào đồng nghĩa với “cần cù”?|chịu khó|lười nhác|khéo léo|thông thái|Chịu khó, siêng năng.
Từ nào đồng nghĩa với “trẻ em”?|thiếu nhi|thanh niên|người già|học trò cũ|Thiếu nhi là trẻ em.
Từ nào không đồng nghĩa với các từ còn lại?|chật chội|thênh thang|mênh mông|bát ngát|Chật chội trái nghĩa với các từ kia.
Từ nào không đồng nghĩa với các từ còn lại?|nóng nực|hạnh phúc|sung sướng|vui sướng|Nóng nực nói về thời tiết.
Chọn từ hợp nhất: “Cụ già ấy đã ... tối qua.” (cần trang trọng)|từ trần|ngủ quên|mất tích|biến mất|Từ trần là cách nói kính trọng.
Chọn từ hợp nhất: “Mặt hồ ... trong gió nhẹ.”|lăn tăn gợn sóng|cuồn cuộn sóng|dữ dội|ầm ầm|Gió nhẹ nên sóng nhỏ.
Từ nào đồng nghĩa với “dũng cảm”?|gan dạ|nhút nhát|hiền hậu|nóng nảy|Gan dạ là không sợ nguy hiểm.
Từ nào đồng nghĩa với “giúp đỡ”?|hỗ trợ|cản trở|khen ngợi|nghỉ ngơi|Hỗ trợ là giúp thêm vào.
“ăn, xơi, dùng” khác nhau chủ yếu ở điểm nào?|Thái độ khi nói|Việc làm khác hẳn nhau|Thời gian|Nơi chốn|Cùng một việc nhưng xơi, dùng lịch sự hơn.
Từ nào đồng nghĩa với “hoà bình”?|thái bình|chiến tranh|bình minh|bình tĩnh|Thái bình là yên ổn, không có chiến tranh.
Từ nào đồng nghĩa với “kiến thiết”?|xây dựng|phá bỏ|quan sát|nghiên cứu|Kiến thiết đất nước là xây dựng đất nước.
Có từ đồng nghĩa nào thay cho “mang” trong “mang ba lô”?|đeo|vác|bê|xách|Ba lô thì đeo trên vai.`,'tu'),[['Từ đồng nghĩa có nghĩa giống nhau hoặc gần giống nhau.',lv('tổ quốc','đất nước','giang sơn')],['Gần giống thì phải chọn cho hợp hoàn cảnh.',eq('Cháu mời ông '+mark('xơi')+' cơm.')]]),
H('5V3','Từ đa nghĩa','Nghĩa gốc và nghĩa chuyển',bank(`Từ “mắt” trong câu nào mang nghĩa gốc?|Đôi mắt bé đen láy.|Quả na mở mắt.|Mắt bão ở ngoài khơi.|Mắt lưới rất nhỏ.|Nghĩa gốc: bộ phận để nhìn của người.
Từ “chân” trong câu nào mang nghĩa gốc?|Em bị đau chân.|Chân bàn bị gãy.|Nhà ở dưới chân núi.|Chân trời ửng hồng.|Nghĩa gốc: bộ phận để đi.
Từ “ăn” trong câu nào mang nghĩa chuyển?|Tàu vào cảng ăn than.|Em ăn cơm.|Bé ăn chuối.|Gà ăn thóc.|Tàu ăn than là nhận thêm than.
Từ “đầu” trong câu nào mang nghĩa chuyển?|Em đứng đầu hàng.|Bà xoa đầu em.|Em gội đầu.|Bạn bị đau đầu.|Đầu hàng là vị trí trước nhất.
Từ “chạy” trong câu nào mang nghĩa gốc?|Bé chạy ra đón mẹ.|Đồng hồ chạy đúng giờ.|Tàu chạy trên đường ray.|Con đường chạy qua làng.|Nghĩa gốc: di chuyển nhanh bằng chân.
Từ “mũi” trong câu nào mang nghĩa gốc?|Trời lạnh, mũi em đỏ ửng.|Mũi thuyền rẽ sóng.|Mũi Cà Mau xa tít.|Mũi kim rất nhọn.|Nghĩa gốc: bộ phận để thở, ngửi.
Từ “lưng” trong câu nào mang nghĩa chuyển?|Nhà em ở lưng đồi.|Bà bị đau lưng.|Bé ngồi trên lưng bố.|Lưng áo ướt đẫm.|Lưng đồi là khoảng giữa đồi.
Từ “ngọt” trong câu nào mang nghĩa gốc?|Quả cam này rất ngọt.|Giọng hát ngọt ngào.|Dao cắt rất ngọt.|Lời nói ngọt.|Nghĩa gốc: vị của đường, mật.
Từ đa nghĩa là từ thế nào?|Có một nghĩa gốc và một hay nhiều nghĩa chuyển|Có hai tiếng trở lên|Có nghĩa trái ngược nhau|Viết giống nhau, nghĩa không liên quan|Các nghĩa có liên hệ với nhau.
Từ “cổ” nào mang nghĩa chuyển?|cổ chai|cổ em bé|cổ hươu|đau cổ|Cổ chai là phần thắt lại của chai.
Từ “tay” nào mang nghĩa chuyển?|tay ghế|bàn tay|cầm tay|rửa tay|Tay ghế là chỗ để tay trên ghế.
Từ “xuân” trong câu nào mang nghĩa chuyển?|Bác đã ngoài bảy mươi xuân.|Mùa xuân đã về.|Hoa nở đón xuân.|Gió xuân ấm áp.|Ở đây xuân là tuổi, là năm.`,'tu'),[['Nghĩa gốc là nghĩa đầu tiên. Nghĩa chuyển suy ra từ nghĩa gốc.',sen(['đau chân','nghĩa gốc','a'],['chân núi','nghĩa chuyển','x'])],['Các nghĩa có nét giống nhau: chân là phần dưới cùng.',lv('chân người','chân bàn','chân núi')]]),
H('5V4','Kết từ','và, nhưng, vì... nên, tuy... nhưng',dienTu(rows(`Trời mưa to ... trận đấu vẫn diễn ra.|nhưng|vì|của|nên|Hai ý trái ngược nhau.
... trời mưa to nên đường ngập.|Vì|Tuy|Nhưng|Nếu|Nêu nguyên nhân, đi với nên.
... nhà xa nhưng Hùng luôn đến lớp đúng giờ.|Tuy|Vì|Nếu|Để|Tuy đi với nhưng.
... em chăm học thì em sẽ tiến bộ.|Nếu|Tuy|Nhưng|Và|Nếu đi với thì.
Quyển sách này là ... bạn Lan.|của|và|nhưng|thì|Của chỉ sở hữu.
Em thích học Toán ... Tiếng Anh.|và|nhưng|vì|nên|Và nối hai thứ cùng loại.
Bạn chọn bánh ngọt ... trái cây?|hay|vì|của|nên|Hay dùng khi lựa chọn.
Không những bạn hát hay ... bạn còn múa đẹp.|mà|nên|thì|vì|Không những đi với mà.
Lá cờ tung bay ... đỉnh cột.|trên|của|nhưng|nếu|Trên chỉ vị trí.
Mẹ dậy sớm ... nấu bữa sáng.|để|nhưng|của|tuy|Để nêu mục đích.
Em bị ốm ... em không đi chơi được.|nên|nhưng|hay|của|Nên nêu kết quả.
Món quà này em làm ... tất cả tấm lòng.|bằng|nhưng|vì|hay|Bằng nêu cách thức.`),'cau'),[['Kết từ nối từ ngữ hoặc nối câu với nhau.',lv('và','nhưng','hay','của','vì','để')],['Nhớ các cặp đi với nhau.',lv('vì ... nên','tuy ... nhưng','nếu ... thì','không những ... mà')]]),
H('5V5','Dấu gạch ngang, dấu câu','Bốn công dụng của dấu gạch ngang',bank(`Dấu gạch ngang ở đầu dòng “- Chào bác ạ!” để làm gì?|Đánh dấu lời nói của nhân vật|Nối tên riêng|Đánh dấu phần chú thích|Kết thúc câu|Trước lời nói trực tiếp trong đối thoại.
“Hà Nội - Huế” dùng dấu gạch ngang để làm gì?|Nối các từ ngữ trong một liên danh|Đánh dấu lời nói|Đánh dấu phần chú thích|Liệt kê|Nối hai địa danh của một tuyến đường.
“Nam - lớp trưởng lớp tôi - rất vui tính.” Dấu gạch ngang để làm gì?|Đánh dấu phần chú thích|Đánh dấu lời nói|Nối liên danh|Liệt kê|Phần giữa hai dấu giải thích về Nam.
Dấu gạch ngang đặt đầu mỗi việc cần làm trong bản kế hoạch để làm gì?|Đánh dấu các ý liệt kê|Đánh dấu lời nói|Nối tên riêng|Đánh dấu phần chú thích|Mỗi dòng là một ý.
Câu nào dùng dấu gạch ngang đúng?|Tuyến xe Hải Phòng - Hà Nội rất đông.|Em - đi học.|Trời - xanh ngắt.|Mẹ nấu - cơm.|Nối hai địa danh.
Câu nào dùng dấu ngoặc kép để trích lời nói?|Bà bảo: “Cháu ngủ đi.”|Em đọc “Dế Mèn phiêu lưu ký”.|Đó là một “kho báu” giấy vụn.||Lời của bà được trích nguyên.
Dấu gạch ngang có tác dụng nào sau đây?|Đánh dấu phần chú thích trong câu|Kết thúc câu hỏi|Tỏ cảm xúc|Viết tắt từ|Đây là một trong bốn công dụng đã học.
“Chuyến bay Hà Nội - Đà Nẵng cất cánh lúc 8 giờ.” Dấu gạch ngang nối gì?|Nơi đi và nơi đến|Lời nói và lời kể|Hai việc làm|Hai người bạn|Nối hai tên địa điểm.
“Bà tôi - người làng Mai - kể chuyện rất hay.” Phần chú thích là gì?|người làng Mai|Bà tôi|kể chuyện|rất hay|Phần nằm giữa hai dấu gạch ngang.
Lời nhân vật trong đoạn đối thoại xuống dòng thì bắt đầu bằng dấu gì?|Dấu gạch ngang|Dấu phẩy|Dấu chấm|Dấu chấm phẩy|Đầu dòng dùng dấu gạch ngang.`,'dau'),[['Đầu dòng: lời nói của nhân vật, hoặc các ý liệt kê.',eq(mark('-')+' Chào bác ạ!')],['Giữa câu: phần chú thích. Giữa hai tên: liên danh.',eq('Nam '+mark('-')+' bạn tôi '+mark('-')+' rất vui.','tàu Hà Nội '+mark('-')+' Huế')]]),
H('5V6','Biện pháp điệp từ, điệp ngữ','Lặp lại để nhấn mạnh',bank(`“Nhớ ông, nhớ bà, nhớ cả con ngõ nhỏ.” Từ nào được lặp lại?|nhớ|ông|bà|ngõ|Nhớ xuất hiện ba lần.
Lặp từ “nhớ” trong câu trên có tác dụng gì?|Nhấn mạnh nỗi nhớ|Làm câu ngắn lại|Để hỏi|Để ra lệnh|Lặp có chủ ý để nhấn mạnh.
Câu nào dùng điệp từ có chủ ý?|Trời xanh, núi xanh, dòng sông cũng xanh.|Bạn Lan bạn Lan đi học.|Em ăn ăn cơm.|Mẹ em là mẹ em.|Lặp từ xanh để nhấn mạnh màu xanh khắp nơi.
Câu nào bị lỗi lặp từ?|Quyển sách này là quyển sách hay nên em thích quyển sách này.|Học, học nữa, học mãi.|Một dân tộc gan góc, một dân tộc anh hùng.|Đi thật xa, đi thật lâu.|Lặp mà không nhấn mạnh gì là lỗi.
“Mùa xuân đến. Mùa xuân gõ cửa. Mùa xuân ùa vào nhà.” Tác dụng của phép lặp là gì?|Diễn tả mùa xuân tới rộn ràng|Đếm số mùa xuân|Cho biết ngày tháng|Hỏi về mùa xuân|Lặp cụm mùa xuân tạo nhịp vui.
Điệp từ, điệp ngữ là gì?|Lặp lại từ ngữ có chủ ý để nhấn mạnh|So sánh hai sự vật|Gán cho vật hành động của người|Dùng từ trái nghĩa|Đó là định nghĩa.
“Ông mặt trời thức dậy, vươn vai.” dùng biện pháp gì?|nhân hoá|điệp từ|so sánh|không có biện pháp nào|Gọi mặt trời là ông và cho hành động như người.
“Tay mẹ là chiếc nôi êm.” dùng biện pháp gì?|so sánh|điệp từ|nhân hoá|không có biện pháp nào|Ví tay mẹ với chiếc nôi.
Chọn câu có điệp ngữ: |Còn nghe tiếng ve, còn nghe tiếng sáo, còn nghe lời ru.|Tiếng ve kêu suốt mùa hè.|Mẹ hát ru em ngủ.|Tiếng sáo vi vu như gió.|Còn nghe lặp ba lần.
Sửa lỗi lặp: “Em yêu mẹ vì mẹ hiền, mẹ em nấu ăn ngon.” Cách nào gọn nhất?|Em yêu mẹ vì mẹ hiền và nấu ăn ngon.|Mẹ em mẹ hiền, mẹ em nấu ăn ngon.|Em yêu mẹ em, mẹ em hiền.|Mẹ hiền mẹ ngon.|Bỏ từ lặp không cần thiết.`,'tu'),[['Lặp lại từ ngữ có chủ ý để nhấn mạnh, gợi cảm xúc.',eq(mark('Nhớ')+' ông, '+mark('nhớ')+' bà, '+mark('nhớ')+' con ngõ nhỏ.')],['Lặp vì hết từ thì là lỗi, nên thay bằng đại từ hoặc bỏ bớt.',eq('Lan học giỏi. '+mark('Bạn ấy')+' hát hay.')]]),
H('5V7','Mở rộng vốn từ','Thiên nhiên, học tập, nghệ thuật',nghia(rows(`hùng vĩ|to lớn, mạnh mẽ và rất đẹp|nhỏ bé, xinh xắn|yên lặng|cũ kỹ|Núi non hùng vĩ.
trù phú|đông người ở và giàu có|nghèo khó|vắng vẻ|lạnh lẽo|Làng quê trù phú.
bảo tồn|giữ gìn, không để mất đi|phá bỏ|buôn bán|thay đổi hoàn toàn|Bảo tồn động vật quý hiếm.
nguồn cội|nơi mình bắt đầu, tổ tiên, quê hương|tương lai|nơi đi du lịch|cuối con sông|Nhớ về nguồn cội.
sáng tạo|nghĩ ra cái mới|làm theo y hệt|quên việc|nói lại|Bạn có ý tưởng sáng tạo.
kiệt tác|tác phẩm nghệ thuật đặc biệt xuất sắc|bài tập về nhà|bức tranh hỏng|đồ chơi cũ|Bức tranh là một kiệt tác.
hiếu học|ham học hỏi|hay ngủ|thích chơi|giỏi thể thao|Truyền thống hiếu học.
tinh thông|hiểu rất rõ và làm rất giỏi|mới bắt đầu học|biết một chút|không biết gì|Tinh thông võ nghệ.
thanh bình|yên vui, không có chiến tranh, xáo động|ồn ào|vội vã|đông đúc|Làng quê thanh bình.
ngưỡng mộ|khâm phục và quý trọng|coi thường|giận dỗi|sợ hãi|Ngưỡng mộ các nhà khoa học.
bền bỉ|kéo dài, không nản|nhanh chóng|yếu ớt|thất thường|Tập luyện bền bỉ.
kỳ quan|công trình hay cảnh đẹp lạ hiếm có|ngôi nhà nhỏ|con đường làng|khu chợ|Vịnh Hạ Long là kỳ quan.`)),[['Gặp từ mới: đoán nghĩa theo câu, rồi tra từ điển.',lv('hùng vĩ','trù phú','bảo tồn')],['Ghi từ mới kèm một câu ví dụ.',eq('Núi non '+mark('hùng vĩ')+'.')]]),
H('5V8','Viết văn tả cảnh, kể chuyện','Bố cục, câu hay, xếp đoạn',bk(xepD(`Quê em đẹp nhất lúc bình minh.|Khi trời còn mờ tối, sương phủ trắng cánh đồng.|Rồi mặt trời nhô lên, sương tan dần, lúa ánh lên màu vàng.|Đứng trước cảnh ấy, em thấy lòng mình trong lại.
Dòng sông quê tôi thay áo theo giờ.|Buổi sáng, sông khoác chiếc áo hồng của bình minh.|Buổi trưa, nắng gắt, mặt sông loá lên màu bạc.|Đến tối, sông lặng lẽ mặc áo đen gắn đầy sao.
Ngày xưa, có hai anh em mồ côi sống bên bìa rừng.|Một hôm, người em cứu được con chim bị thương.|Chim khỏi, bay đi rồi quay về thả xuống một hạt giống lạ.|Từ đó, hai anh em có vườn cây trĩu quả để chia cho cả làng.`),bank(`Bài văn tả phong cảnh gồm mấy phần?|3 phần|2 phần|4 phần|5 phần|Mở bài, thân bài, kết bài.
Phần nào giới thiệu cảnh sẽ tả?|Mở bài|Thân bài|Kết bài||Mở bài giới thiệu.
Phần nào nêu cảm nghĩ sau khi tả?|Kết bài|Mở bài|Thân bài||Kết bài nêu cảm nghĩ.
Tả cảnh theo thời gian nghĩa là gì?|Tả sáng, trưa, chiều, tối|Tả từ trên xuống dưới|Tả từ xa tới gần|Tả từ trái sang phải|Theo thời gian là theo các buổi, các mùa.
Tả cảnh theo không gian nghĩa là gì?|Tả từ xa tới gần, từ cao xuống thấp|Tả sáng rồi tới chiều|Tả mùa xuân rồi mùa hè|Tả ngày rồi tới đêm|Theo không gian là theo vị trí.
Khi quan sát để tả, nên dùng gì?|Mắt, tai, mũi và cảm nhận|Chỉ dùng mắt|Chỉ hỏi bạn|Chỉ nhìn ảnh|Dùng nhiều giác quan bài sẽ sinh động.
Mở bài nào là mở bài gián tiếp cho bài tả biển?|Từ nhỏ em đã mê bài hát về biển, và hè này em được gặp biển thật.|Em sẽ tả biển Sầm Sơn.|Biển Sầm Sơn rất đẹp.|Đây là bài văn tả biển.|Mở bài gián tiếp nói chuyện khác rồi dẫn vào.
Kết bài mở rộng khác kết bài không mở rộng ở điểm nào?|Có thêm suy nghĩ, liên hệ|Dài gấp đôi|Không nêu cảm nghĩ|Lặp lại mở bài|Mở rộng là liên hệ tới điều khác.
Kể sáng tạo một câu chuyện là gì?|Thêm chi tiết hoặc đổi cách kết thúc|Chép lại y nguyên|Chỉ kể tên nhân vật|Dịch sang tiếng Anh|Sáng tạo nhưng vẫn giữ nội dung chính.
Báo cáo công việc cần có gì?|Thời gian, người báo cáo, việc đã làm, kết quả|Một câu chuyện cổ tích|Một bài thơ|Tranh minh hoạ|Báo cáo cần rõ ràng, đủ thông tin.`,'cau')),[['Bài tả cảnh có ba phần.',lv('mở bài','thân bài','kết bài')],['Tả theo thời gian hoặc theo không gian, đừng nhảy lung tung.',lv('sáng → trưa → tối','xa → gần')],['Dùng cả mắt, tai, mũi để quan sát.',lv('nhìn','nghe','ngửi','cảm nhận')]]),
docH('5R1','Đọc hiểu: tuổi thơ, thiên nhiên','Ba bài đọc',docs(`# Khu vườn trên mái|Khu tập thể nơi Lam ở không có lấy một ngọn cỏ. Một hôm, Lam đem ba thùng xốp lên sân thượng, gieo mấy hạt cải. Người lớn lắc đầu: “Nắng thế thì cháy hết.” Lứa đầu cháy thật. Lam không bỏ cuộc, em xin tấm lưới cũ làm mái che, hứng nước rửa rau để tưới. Tháng thứ ba, cải lên xanh mướt. Tháng thứ sáu, sân thượng đã có hai mươi thùng xốp của mười hộ gia đình. Chiều chiều, những người trước đây chỉ gật đầu chào nhau nay đứng cả giờ để bàn chuyện bắt sâu.
Lam gieo hạt gì đầu tiên?|Hạt cải|Hạt hoa|Hạt ngô|Hạt đậu|Lam gieo mấy hạt cải.
Lứa rau đầu tiên thế nào?|Bị cháy nắng|Xanh tốt|Bị sâu ăn|Bị trộm|Lứa đầu cháy thật.
Lam làm gì để che nắng cho rau?|Dùng tấm lưới cũ|Mang rau xuống nhà|Trồng cây to|Dùng ô|Em xin tấm lưới cũ làm mái che.
Ngoài rau xanh, khu vườn còn mang lại điều gì?|Hàng xóm gần gũi nhau hơn|Nhiều tiền|Nhiều chim|Sự yên tĩnh|Người chỉ gật đầu chào nay đứng cả giờ trò chuyện.
Từ nào nói đúng nhất về Lam?|kiên trì|nóng vội|nhút nhát|ồn ào|Thất bại lứa đầu mà vẫn làm tiếp.
# Rừng ngập mặn|Nhìn từ trên cao, rừng đước như một tấm thảm xanh trải ra mép biển. Rễ đước cắm xuống bùn, đan vào nhau như những chiếc nơm khổng lồ, giữ cho đất khỏi trôi. Khi thuỷ triều lên, cá con vào đây trốn sóng. Khi thuỷ triều xuống, cua còng bò ra kiếm ăn. Nhiều năm trước, người ta chặt rừng làm đầm tôm, bão tràn vào tận sân nhà. Giờ thì trẻ con trong xã đều biết hát bài hát trồng rừng, và mỗi em có một cây đước mang tên mình.
Rễ đước được so sánh với gì?|Những chiếc nơm khổng lồ|Tấm thảm xanh|Cái lưới cá|Cột nhà|Rễ đan vào nhau như những chiếc nơm khổng lồ.
Rễ đước có ích gì cho đất?|Giữ đất khỏi trôi|Làm đất khô|Làm đất mặn|Đuổi cua còng|Giữ cho đất khỏi trôi.
Chuyện gì xảy ra khi rừng bị chặt?|Bão tràn vào tận sân nhà|Tôm nhiều hơn mãi|Cá đông hơn|Biển lùi ra xa|Chặt rừng làm đầm tôm, bão tràn vào.
Cây đước mang tên trẻ em để làm gì?|Để các em thấy mình có trách nhiệm với rừng|Để đếm số trẻ|Để bán cây|Để trang trí|Mỗi em có một cây của mình thì sẽ chăm.
Khi nào cua còng bò ra?|Thuỷ triều xuống|Thuỷ triều lên|Trời mưa|Nửa đêm|Khi thuỷ triều xuống, cua còng bò ra kiếm ăn.
# Chuyến tàu đêm|Mỗi tối lúc chín giờ, một đoàn tàu chạy qua sau nhà Duy. Duy không ngủ, chờ đếm toa. Mười hai toa, tối nào cũng thế. Em tưởng tượng trong mỗi ô cửa sáng đèn có một câu chuyện: một người về thăm mẹ, một cô giáo lên miền núi nhận lớp. Rồi một tối, Duy cầm đèn pin nháy ba cái. Tàu đã qua gần hết, bỗng từ toa cuối có ánh đèn nháy lại ba cái. Duy nằm xuống, tim đập thình thịch, thấy đêm bớt rộng đi.
Tàu chạy qua lúc mấy giờ?|Chín giờ tối|Tám giờ tối|Mười giờ tối|Nửa đêm|Mỗi tối lúc chín giờ.
Đoàn tàu có mấy toa?|Mười hai|Mười|Hai mươi|Chín|Mười hai toa, tối nào cũng thế.
Ánh đèn nháy lại từ đâu?|Toa cuối|Toa đầu|Nhà bên|Sân ga|Từ toa cuối có ánh đèn nháy lại.
“Thấy đêm bớt rộng đi” nghĩa là gì?|Duy thấy bớt cô đơn|Trời sắp sáng|Phòng Duy nhỏ lại|Duy buồn ngủ|Có người lạ đáp lại nên em thấy gần gũi.
Vì sao Duy nháy đèn pin?|Vì muốn chào người trên tàu|Vì sợ bóng tối|Vì đèn hỏng|Vì bố bảo|Em muốn kết nối với những người trong toa tàu.`)),
docH('5R2','Đọc hiểu: học tập, nghệ thuật','Ba bài đọc',docs(`# Cây đàn không dây|Nhà nghèo, Tấn mê đàn mà không có đàn. Em xin ông thợ mộc một tấm gỗ, vẽ lên đó mười ngón phím, rồi tập bấm theo tiếng đàn trên đài. Tấm gỗ không kêu, nhưng Tấn nghe thấy tiếng trong đầu. Hai năm sau, một thầy giáo dạy nhạc về trường. Thầy đưa Tấn cây đàn thật. Lần đầu tiên chạm vào dây, Tấn đánh trọn một bài. Thầy hỏi học ở đâu, em chìa tấm gỗ đã mòn vẹt mười chỗ ngón tay.
Tấn dùng cái gì để tập đàn?|Một tấm gỗ vẽ phím|Cây đàn cũ|Chiếc hộp giấy|Điện thoại|Em xin tấm gỗ và vẽ phím lên.
Tấn tập theo tiếng đàn ở đâu?|Trên đài|Ở lớp nhạc|Nhà hàng xóm|Ngoài chợ|Tập bấm theo tiếng đàn trên đài.
Tấm gỗ mòn vẹt cho thấy điều gì?|Tấn đã luyện tập rất nhiều|Gỗ kém chất lượng|Tấm gỗ rất cũ|Tấn làm rơi gỗ|Mòn đúng mười chỗ ngón tay.
Câu chuyện khuyên ta điều gì?|Có đam mê và bền bỉ sẽ vượt khó|Phải có đàn tốt mới học được|Không nên học nhạc|Chỉ cần nghe đài|Thiếu đàn mà Tấn vẫn học được.
Tấn tập như thế trong bao lâu?|Hai năm|Hai tháng|Một năm|Năm năm|Hai năm sau, thầy giáo về trường.
# Sai số của Thảo|Nhóm Thảo làm thí nghiệm đo nhiệt độ sôi của nước. Sách ghi 100 độ C, nhóm đo được 98 độ. Các bạn bảo cứ ghi 100 cho đúng sách. Thảo không chịu. Em đo lại ba lần, vẫn 98. Em ghi số thật và viết thêm một câu hỏi. Cô giáo dành cả tiết sau để trả lời câu hỏi ấy: trường ở trên núi cao, nơi nước sôi sớm hơn dưới đồng bằng. Cô bảo: “Hôm nay cả lớp học được bài này là nhờ bạn Thảo không sửa số.”
Nhóm Thảo đo được bao nhiêu độ?|98 độ|100 độ|90 độ|89 độ|Nhóm đo được 98 độ.
Các bạn muốn làm gì với kết quả?|Ghi 100 cho giống sách|Đo lại|Hỏi cô|Bỏ thí nghiệm|Các bạn bảo cứ ghi 100 cho đúng sách.
Vì sao nước ở trường Thảo sôi sớm hơn?|Vì trường ở trên núi cao|Vì nhiệt kế hỏng|Vì nước bẩn|Vì bếp yếu|Trên núi cao nước sôi sớm hơn dưới đồng bằng.
Bài đọc đề cao đức tính nào?|Trung thực|Tiết kiệm|Khiêm tốn|Hài hước|Thảo ghi số thật dù khác sách.
Thảo đo lại mấy lần?|Ba lần|Hai lần|Năm lần|Một lần|Em đo lại ba lần.
# Bức tượng còn thiếu|Người thợ già nhận tạc tượng một em bé cho công viên. Tượng xong, ai cũng khen, chỉ mình ông bảo còn thiếu. Ông ngồi trước tượng ba ngày, rồi đục trên má bức tượng một vết lõm rất nhỏ. Đó là lúm đồng tiền. Lạ thay, cả bức tượng như bật cười. Có người hỏi sao ông biết phải thêm vào chỗ ấy. Ông nói: “Tôi không thêm. Tôi chỉ bỏ đi chỗ đá đang che nụ cười.”
Người thợ tạc tượng ai?|Một em bé|Một vị vua|Một con vật|Chính ông|Ông nhận tạc tượng một em bé.
Ông còn làm gì sau khi tượng xong?|Đục một lúm đồng tiền|Sơn màu|Đánh bóng|Tạc thêm mũ|Ông đục trên má một vết lõm rất nhỏ.
Ông ngồi trước tượng bao lâu?|Ba ngày|Một ngày|Một tuần|Ba tháng|Ông ngồi trước tượng ba ngày.
Chi tiết ấy làm bức tượng thế nào?|Như bật cười|Bị hỏng|Buồn hơn|Già đi|Cả bức tượng như bật cười.
Người thợ là người thế nào?|Tỉ mỉ, có con mắt tinh tế|Cẩu thả|Nóng vội|Hay khoe khoang|Ông nhận ra điều nhỏ mà người khác không thấy.`))];
C.push(H('5V9','Ôn tập học kỳ 1','Trộn các dạng của cả kỳ',bk(...C.map(t=>t.g)),[['Phân biệt từ đồng nghĩa và từ đa nghĩa.',lv('đồng nghĩa: nhiều từ, một nghĩa','đa nghĩa: một từ, nhiều nghĩa')],['Nhớ công dụng của dấu gạch ngang và kết từ.',lv('lời nói','chú thích','liên danh','liệt kê')]]));
lop('tv','51',[['Đại từ, nghĩa của từ',C.slice(0,3)],['Câu, dấu câu, biện pháp',C.slice(3,6)],['Vốn từ, viết văn',C.slice(6,8)],['Đọc hiểu, ôn tập',C.slice(8)]]);
const E5=[
H('5W1','Câu đơn, câu ghép','Đếm vế câu, nhận biết',bank(`Câu nào là câu ghép?|Trời mưa, đường trơn.|Bầu trời hôm nay rất đẹp.|Sáng nay, em dậy sớm.|Hoa hồng và hoa cúc đều nở.|Có hai cụm chủ ngữ, vị ngữ.
Câu nào là câu ghép?|Gió thổi mạnh, lá rụng nhiều.|Gió thổi mạnh và rất lạnh.|Ngoài vườn, gió thổi mạnh.|Cơn gió mạnh đã ngừng.|Gió thổi / lá rụng là hai vế.
Câu nào là câu đơn?|Trên sân trường, các bạn đang nhảy dây.|Mẹ nấu cơm, em nhặt rau.|Trời nắng to nhưng gió vẫn mát.|Vì mưa nên em ở nhà.|Chỉ có một cụm chủ ngữ, vị ngữ.
“Mặt trời lên, sương tan dần.” có mấy vế câu?|2 vế|1 vế|3 vế|4 vế|Mặt trời lên / sương tan dần.
“Chim hót, hoa nở, bướm bay.” có mấy vế câu?|3 vế|2 vế|1 vế|4 vế|Ba cụm chủ ngữ, vị ngữ.
“Bạn Nam và bạn Hà cùng làm bài.” là câu gì?|Câu đơn|Câu ghép|Không phải câu||Có hai người nhưng chỉ một vị ngữ chung.
Câu ghép là câu thế nào?|Do nhiều vế câu ghép lại|Có nhiều từ|Có dấu phẩy|Có trạng ngữ|Mỗi vế có đủ chủ ngữ, vị ngữ.
Vế thứ nhất của “Tiếng trống vang lên, học sinh ùa ra sân.” là gì?|Tiếng trống vang lên|học sinh ùa ra sân|Tiếng trống|vang lên, học sinh|Trước dấu phẩy.
Thêm vế nào để thành câu ghép: “Em học bài, ...”|chị đọc sách.|rất chăm chỉ.|trong phòng.|và làm bài.|Vế mới cần có chủ ngữ, vị ngữ riêng.
Thêm vế nào để thành câu ghép: “Trời tối dần, ...”|đèn đường bật sáng.|và lạnh.|trên phố.|rất nhanh.|Đèn đường bật sáng đủ chủ ngữ, vị ngữ.
“Đêm rằm, trăng sáng vằng vặc.” là câu gì?|Câu đơn|Câu ghép|Không phải câu||Đêm rằm là trạng ngữ, chỉ có một cụm chủ vị.
Câu nào có trạng ngữ nhưng vẫn là câu đơn?|Mùa hè, chúng em đi biển.|Hè đến, ve kêu ran.|Em bơi, bố chụp ảnh.|Sóng to nên thuyền không ra khơi.|Mùa hè chỉ thời gian.`,'cau'),[['Câu đơn có một cụm chủ ngữ, vị ngữ.',sen(['Trên sân,','trạng ngữ','x'],['các bạn','chủ ngữ','a'],['nhảy dây.','vị ngữ','b'])],['Câu ghép có từ hai cụm trở lên, mỗi cụm là một vế.',sen(['Trời','chủ ngữ','a'],['mưa,','vị ngữ','b'],['đường','chủ ngữ','a'],['trơn.','vị ngữ','b'])]]),
H('5W2','Nối các vế câu ghép','Kết từ, cặp từ hô ứng, dấu câu',bank(`“... Nam chăm tập luyện nên bạn ấy tiến bộ nhanh.” Điền từ nào?|Vì|Tuy|Nếu|Dù|Vì ... nên: nguyên nhân, kết quả.
“Tuy trời rét ... các bác nông dân vẫn ra đồng.” Điền từ nào?|nhưng|nên|thì|mà còn|Tuy ... nhưng: tương phản.
“Nếu ngày mai nắng ... lớp em đi dã ngoại.” Điền từ nào?|thì|nhưng|nên|mà|Nếu ... thì: điều kiện, kết quả.
“Không chỉ Lan học giỏi ... Lan còn hát hay.” Điền từ nào?|mà|nên|thì|vì|Không chỉ ... mà còn: tăng tiến.
“Trời càng mưa, đường ... trơn.” Điền từ nào?|càng|vừa|đã|mới|Càng ... càng là cặp từ hô ứng.
“Em ... về tới nhà, trời đã đổ mưa.” Điền từ nào?|vừa|càng|bao nhiêu|đâu|Vừa ... đã là cặp từ hô ứng.
“Bố đi ... , em theo đến đó.” Điền từ nào?|đâu|nào|vừa|càng|Đâu ... đó là cặp từ hô ứng.
“Mẹ dạy sao, con làm ...” Điền từ nào?|vậy|sao|đâu|càng|Sao ... vậy là cặp từ hô ứng.
Các vế của “Trăng lên, sao mờ.” nối với nhau bằng gì?|Dấu phẩy|Kết từ|Cặp từ hô ứng|Dấu chấm|Nối trực tiếp bằng dấu phẩy.
Các vế của “Trời tối nhưng em không sợ.” nối bằng gì?|Kết từ|Dấu phẩy|Cặp từ hô ứng|Dấu hai chấm|Kết từ nhưng.
“Vì ... nên” chỉ quan hệ gì?|nguyên nhân - kết quả|tương phản|điều kiện - kết quả|tăng tiến|Vì nêu nguyên nhân, nên nêu kết quả.
“Tuy ... nhưng” chỉ quan hệ gì?|tương phản|nguyên nhân - kết quả|điều kiện - kết quả|tăng tiến|Hai vế có ý trái ngược.
“Nếu ... thì” chỉ quan hệ gì?|điều kiện - kết quả|tương phản|tăng tiến|nguyên nhân - kết quả|Có điều kiện thì mới có kết quả.
“Không những ... mà còn” chỉ quan hệ gì?|tăng tiến|tương phản|nguyên nhân - kết quả|điều kiện - kết quả|Vế sau thêm mức độ cao hơn.`,'cau'),[['Có ba cách nối các vế.',lv('dấu phẩy','kết từ','cặp từ hô ứng')],['Cặp kết từ và ý nghĩa.',lv('vì ... nên: nguyên nhân','tuy ... nhưng: tương phản','nếu ... thì: điều kiện','không những ... mà còn: tăng tiến')],['Cặp từ hô ứng luôn đi đôi.',lv('vừa ... đã','càng ... càng','đâu ... đó','bao nhiêu ... bấy nhiêu')]]),
H('5W3','Liên kết câu','Lặp từ, thay thế, từ ngữ nối',bank(`“Bé thích con mèo. Con mèo có bộ lông trắng.” Hai câu liên kết bằng cách nào?|Lặp từ ngữ|Thay thế từ ngữ|Từ ngữ nối|Không liên kết|Con mèo được lặp lại.
“Bác Hồ sống giản dị. Người thường mặc bộ quần áo nâu.” Hai câu liên kết bằng cách nào?|Thay thế từ ngữ|Lặp từ ngữ|Từ ngữ nối|Không liên kết|Người thay cho Bác Hồ.
“Trời mưa to. Tuy nhiên, trận đấu vẫn tiếp tục.” Hai câu liên kết bằng cách nào?|Từ ngữ nối|Lặp từ ngữ|Thay thế từ ngữ|Không liên kết|Tuy nhiên là từ ngữ nối.
Điền từ nối: “Em ôn bài kỹ. ..., em làm bài rất tốt.”|Vì vậy|Tuy nhiên|Trái lại|Ngoài ra|Câu sau là kết quả.
Điền từ nối: “Bạn Hải học giỏi Toán. ..., bạn còn vẽ đẹp.”|Ngoài ra|Vì vậy|Trái lại|Cuối cùng|Câu sau bổ sung thêm.
Điền từ nối: “Nam rất muốn đi chơi. ..., bài tập chưa xong nên bạn ở nhà.”|Nhưng|Ngoài ra|Hơn nữa|Chẳng hạn|Hai câu trái ý nhau.
Từ nào thay cho “Võ Thị Sáu” ở câu sau?|chị|nó|tôi|chúng ta|Dùng chị để thay và tỏ lòng kính trọng.
“Hà Nội có Hồ Gươm. ... nằm ở trung tâm thành phố.” Điền gì để thay thế?|Hồ nước xinh đẹp ấy|Chị ấy|Họ|Tôi|Cụm từ này thay cho Hồ Gươm.
Liên kết câu để làm gì?|Các câu gắn với nhau, đoạn văn mạch lạc|Câu ngắn hơn|Ít dấu câu hơn|Khỏi viết hoa|Các câu cùng nói về một chủ đề.
Nhóm nào gồm toàn từ ngữ nối?|tuy nhiên, vì vậy, ngoài ra|bàn, ghế, tủ|tôi, nó, họ|xanh, đỏ, vàng|Đó là các từ nối câu.
“Đầu tiên ... Tiếp theo ... Cuối cùng ...” dùng để nối theo gì?|Trình tự|Nguyên nhân|Tương phản|So sánh|Kể theo thứ tự việc làm.`,'cau'),[['Lặp từ ngữ và thay thế từ ngữ.',eq('Bé có con mèo. '+mark('Nó')+' rất ngoan.')],['Dùng từ ngữ nối ở đầu câu sau.',lv('vì vậy','tuy nhiên','ngoài ra','cuối cùng')]]),
H('5W4','Dấu câu và viết hoa','Tên người, tên nước ngoài, danh hiệu',sua(rows(`Thủ đô của nhật bản là Tô-ki-ô.|Thủ đô của Nhật Bản là Tô-ki-ô.|Thủ đô của Nhật bản là Tô-ki-ô.|Thủ Đô của Nhật Bản là Tô-ki-ô.|Nhật Bản là tên riêng, viết hoa cả hai tiếng.
Lu-i pa-xtơ là nhà bác học.|Lu-i Pa-xtơ là nhà bác học.|Lu-I Pa-xtơ là nhà bác học.|lu-i Pa-xtơ là nhà bác học.|Viết hoa chữ đầu mỗi bộ phận của tên.
Bà được tặng danh hiệu Anh hùng lao động.|Bà được tặng danh hiệu Anh hùng Lao động.|Bà được tặng danh hiệu anh hùng lao động.|Bà được tặng danh hiệu Anh Hùng Lao Động.|Viết hoa chữ đầu mỗi bộ phận của danh hiệu.
Trường tiểu học lê lợi ở gần nhà em.|Trường Tiểu học Lê Lợi ở gần nhà em.|Trường tiểu học Lê lợi ở gần nhà em.|trường Tiểu Học Lê Lợi ở gần nhà em.|Tên cơ quan viết hoa chữ đầu mỗi bộ phận.
Mẹ hỏi “Con làm bài chưa.”|Mẹ hỏi: “Con làm bài chưa?”|Mẹ hỏi. “Con làm bài chưa?”|Mẹ hỏi, Con làm bài chưa.|Trước lời dẫn có dấu hai chấm, câu hỏi có dấu hỏi.
Sông mê công chảy qua nhiều nước.|Sông Mê Công chảy qua nhiều nước.|Sông Mê công chảy qua nhiều nước.|sông mê Công chảy qua nhiều nước.|Mê Công là tên riêng.
Hôm nay trời đẹp chúng em đi dã ngoại.|Hôm nay trời đẹp, chúng em đi dã ngoại.|Hôm nay, trời đẹp chúng em, đi dã ngoại.|Hôm nay trời đẹp chúng em, đi dã ngoại.|Dấu phẩy ngăn hai vế câu ghép.
Nhà thơ tố hữu quê ở Huế.|Nhà thơ Tố Hữu quê ở Huế.|Nhà Thơ Tố Hữu quê ở Huế.|Nhà thơ Tố hữu quê ở Huế.|Tên người viết hoa tất cả các tiếng.`)),[['Tên Việt Nam: viết hoa tất cả các tiếng.',lv('Tố Hữu','Mê Công','Nhật Bản')],['Tên nước ngoài phiên âm: viết hoa chữ đầu mỗi bộ phận.',lv('Lu-i Pa-xtơ','Tô-ki-ô')],['Tên trường, danh hiệu: viết hoa chữ đầu mỗi bộ phận.',lv('Trường Tiểu học Lê Lợi','Anh hùng Lao động')]]),
H('5W5','Thành ngữ, tục ngữ','Hiểu nghĩa và dùng đúng',bank(`“Uống nước nhớ nguồn” khuyên ta điều gì?|Biết ơn người đi trước|Uống nhiều nước|Tiết kiệm nước|Đi tìm nguồn suối|Được hưởng thì nhớ người đã làm ra.
“Có công mài sắt, có ngày nên kim” khuyên ta điều gì?|Kiên trì sẽ thành công|Học nghề rèn|Tiết kiệm sắt|Làm việc nhanh|Bền bỉ thì việc khó cũng xong.
“Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao” nói về điều gì?|Đoàn kết|Trồng rừng|Leo núi|Chăm chỉ|Nhiều người chung sức sẽ mạnh.
“Lá lành đùm lá rách” khuyên ta điều gì?|Giúp đỡ người khó khăn|Gói bánh cẩn thận|Chăm sóc cây|Giữ quần áo|Người đủ đầy giúp người thiếu thốn.
“Đói cho sạch, rách cho thơm” khuyên ta điều gì?|Giữ phẩm chất tốt dù nghèo khó|Ăn ít thôi|Giặt quần áo|Dùng nước hoa|Khó khăn vẫn phải sống tử tế.
“Đi một ngày đàng, học một sàng khôn” nói về điều gì?|Đi nhiều, học hỏi được nhiều|Đi bộ tốt cho sức khoẻ|Đi chợ mua sàng|Không nên đi xa|Ra ngoài sẽ mở mang hiểu biết.
“Gần mực thì đen, gần đèn thì sáng” nói về điều gì?|Ảnh hưởng của người xung quanh|Cách viết bút mực|Cách thắp đèn|Màu sắc|Chọn bạn tốt mà chơi.
Thành ngữ nào nói về lòng biết ơn?|Ăn quả nhớ kẻ trồng cây|Chậm như rùa|Nhanh như sóc|Nước đổ lá khoai|Nhớ người đã trồng cây.
Thành ngữ nào nói về việc học hỏi thầy, bạn?|Học thầy không tày học bạn|Há miệng chờ sung|Đứng núi này trông núi nọ|Đẽo cày giữa đường|Học bạn cũng rất quan trọng.
Điền từ: “Chị ngã, em ...”|nâng|khóc|chạy|cười|Anh chị em đỡ đần nhau.
Điền từ: “Thương người như thể thương ...”|thân|cha|nhà|con|Yêu người khác như yêu chính mình.
“Chung lưng đấu cật” nghĩa là gì?|Cùng góp sức vượt khó|Đánh nhau|Ngồi quay lưng lại|Đau lưng|Mọi người hợp sức.`,'tu'),[['Tục ngữ ngắn mà chứa lời khuyên. Hiểu nghĩa bóng, đừng hiểu theo mặt chữ.',lv('mài sắt → kiên trì','lá lành → giúp đỡ')],['Dùng tục ngữ đúng chỗ, câu văn sẽ gọn và hay.',eq(mark('Uống nước nhớ nguồn')+': biết ơn')]]),
H('5W6','Viết văn tả người, nghị luận','Bố cục và lý lẽ',bank(`Bài văn tả người thường tả những gì?|Ngoại hình, hoạt động, tính cách|Chỉ quần áo|Chỉ chiều cao|Nhà ở và đường đi|Kết hợp cả ba bài mới sinh động.
Chi tiết nào tả ngoại hình?|Mái tóc bà bạc trắng.|Bà hay giúp hàng xóm.|Bà kể chuyện mỗi tối.|Bà rất thương cháu.|Ngoại hình là vẻ ngoài.
Chi tiết nào tả hoạt động?|Mẹ thoăn thoắt nhặt rau, nhóm bếp.|Mẹ có nước da ngăm.|Mẹ hiền hậu.|Mẹ cao một mét sáu.|Hoạt động là việc làm.
Đoạn văn nêu ý kiến tán thành cần có gì?|Ý kiến và lý do|Chỉ cần ý kiến|Một câu chuyện dài|Tranh vẽ|Nêu ý kiến rồi đưa lý do thuyết phục.
Lý do nào hợp với ý kiến “Nên trồng thêm cây ở trường”?|Cây cho bóng mát và không khí trong lành.|Trường em có ba tầng.|Em thích màu xanh.|Hôm nay trời nắng.|Lý do phải gắn với ích lợi của việc trồng cây.
Lý do nào hợp với ý kiến “Nên đọc sách mỗi ngày”?|Sách mở mang hiểu biết và vốn từ.|Sách có bìa đẹp.|Nhà em có tủ sách.|Bạn em hay mượn sách.|Lý do phải nêu ích lợi của việc đọc.
Câu nào mở đầu tốt cho đoạn nêu ý kiến?|Theo em, học sinh nên tự dọn lớp học.|Lớp em có bàn ghế.|Hôm qua em quét lớp.|Bạn Nam trực nhật.|Nêu ngay ý kiến của mình.
Từ nào thường dùng để dẫn lý do?|bởi vì|tuy nhiên|cuối cùng|ngày xưa|Bởi vì nêu nguyên nhân.
Chương trình hoạt động gồm những phần nào?|Mục đích, chuẩn bị, kế hoạch cụ thể|Mở bài, thân bài, kết bài|Tên truyện, nhân vật|Chủ ngữ, vị ngữ|Cần cho biết làm gì, ai làm, khi nào.
Kết đoạn nêu ý kiến nên viết gì?|Khẳng định lại ý kiến|Chuyển sang chuyện khác|Kể một chuyện cười|Bỏ trống|Kết đoạn chốt lại ý kiến.`,'cau'),[['Tả người: ngoại hình, hoạt động, tính cách.',lv('ngoại hình','hoạt động','tính cách')],['Nêu ý kiến: ý kiến, lý do, ví dụ, khẳng định lại.',lv('ý kiến','lý do','ví dụ','chốt lại')]]),
docH('5R3','Đọc hiểu: cuộc sống muôn màu','Ba bài đọc',docs(`# Người gác thời tiết|Trên đỉnh núi có một trạm khí tượng, và ở đó có anh Vượng. Cứ ba giờ một lần, kể cả lúc nửa đêm, anh ra vườn máy đo gió, đo mưa rồi báo về trung tâm. Có đêm sương dày đến mức anh phải buộc dây vào người để khỏi lạc trong mảnh vườn của chính mình. Người dưới xuôi mở bản tin, nghe “ngày mai có mưa” thì mang áo mưa đi làm. Không ai biết câu nói ngắn ấy bắt đầu từ một người đi trong sương lúc một giờ sáng.
Anh Vượng làm việc ở đâu?|Trạm khí tượng trên núi|Đài truyền hình|Sân bay|Trường học|Trên đỉnh núi có trạm khí tượng, ở đó có anh Vượng.
Mấy giờ một lần anh đi đo?|Ba giờ|Một giờ|Sáu giờ|Mười hai giờ|Cứ ba giờ một lần.
Vì sao có đêm anh phải buộc dây vào người?|Vì sương dày dễ lạc|Vì gió cuốn|Vì sợ thú dữ|Vì quy định|Sương dày đến mức có thể lạc trong vườn.
Tác giả muốn nói điều gì ở câu cuối?|Trân trọng những công việc thầm lặng|Bản tin thời tiết hay sai|Nên mang áo mưa|Không nên thức khuya|Ít ai biết công sức đằng sau bản tin.
Từ nào nói đúng nhất về công việc của anh Vượng?|thầm lặng|náo nhiệt|nhàn hạ|nổi tiếng|Làm giữa đêm, không ai biết tới.
# Chợ nổi|Mặt trời chưa lên, khúc sông đã rộn tiếng máy. Ghe lớn ghe nhỏ đậu san sát. Người ta không rao hàng bằng miệng mà bằng cây sào: ghe bán gì thì treo thứ ấy lên ngọn sào cho người mua nhìn từ xa. Sào treo dưa thì bán dưa, sào treo khóm thì bán khóm. Riêng chiếc ghe treo tàu lá dừa thì bán chính chiếc ghe. Ăn một tô bún trên ghe lắc lư, vừa giữ tô vừa cười, đó là món ngon mà quán trên bờ không có.
Chợ họp lúc nào?|Trước khi mặt trời lên|Buổi trưa|Buổi chiều|Nửa đêm|Mặt trời chưa lên, khúc sông đã rộn.
Người bán báo cho khách biết mình bán gì bằng cách nào?|Treo hàng lên cây sào|Rao to|Viết bảng|Bật loa|Ghe bán gì thì treo thứ ấy lên ngọn sào.
Treo tàu lá dừa nghĩa là bán gì?|Bán chiếc ghe|Bán dừa|Bán lá dừa|Bán bún|Ghe treo tàu lá dừa thì bán chính chiếc ghe.
Vì sao tô bún trên ghe đặc biệt?|Vì ăn trên ghe lắc lư rất vui|Vì nhiều thịt|Vì rẻ nhất|Vì nấu bằng nước dừa|Vừa giữ tô vừa cười là điều quán trên bờ không có.
Bài đọc tả cảnh gì?|Chợ trên sông|Chợ trong phố|Siêu thị|Bến cảng|Ghe thuyền mua bán trên sông.
# Lớp học của bà Tư|Bà Tư bán vé số, không biết chữ. Đứa cháu dạy bà mỗi tối một chữ cái. Bà viết bằng phấn lên nền xi măng, sáng ra lau đi. Ba tháng sau, bà đọc được tên mình trên tờ giấy khám bệnh. Bà gọi mấy bà bạn cùng xóm sang học. Bây giờ, tối thứ hai và thứ năm, nền nhà bà kín chữ phấn, sáu mái đầu bạc chụm lại dưới ngọn đèn. Người dạy mới chín tuổi, nghiêm lắm.
Ai dạy chữ cho bà Tư?|Đứa cháu|Cô giáo|Bà bạn|Con trai|Đứa cháu dạy bà mỗi tối một chữ cái.
Bà Tư viết chữ vào đâu?|Nền xi măng|Vở|Bảng đen|Tờ vé số|Bà viết bằng phấn lên nền xi măng.
Lớp học có bao nhiêu bà?|Sáu|Ba|Chín|Hai|Sáu mái đầu bạc chụm lại.
Người dạy bao nhiêu tuổi?|Chín tuổi|Mười hai tuổi|Sáu tuổi|Hai mươi tuổi|Người dạy mới chín tuổi.
Câu chuyện muốn nói điều gì?|Học không bao giờ là muộn|Người già không cần học|Trẻ em không nên dạy người lớn|Bán vé số rất vất vả|Bà Tư già vẫn học và rủ bạn cùng học.`)),
docH('5R4','Đọc hiểu: đất nước, tương lai','Ba bài đọc',docs(`# Cột mốc số không|Đoàn thuyền ra tới đảo lúc chiều muộn. Việc đầu tiên các chú bộ đội làm là dẫn chúng tôi đến bên cột mốc chủ quyền. Cột mốc không cao, nắng gió đã làm sờn góc đá, nhưng dòng chữ Việt Nam thì đỏ tươi vì tháng nào cũng được tô lại. Bạn Khánh đặt bàn tay lên đá rồi nói nhỏ: “Ấm như có người.” Đêm đó, nghe sóng vỗ quanh đảo, tôi hiểu đất nước không chỉ nằm trên bản đồ treo ở lớp.
Đoàn ra tới đảo lúc nào?|Chiều muộn|Sáng sớm|Giữa trưa|Nửa đêm|Đoàn thuyền ra tới đảo lúc chiều muộn.
Việc đầu tiên là gì?|Đến bên cột mốc chủ quyền|Ăn cơm|Tắm biển|Trồng cây|Các chú dẫn chúng tôi đến bên cột mốc.
Vì sao dòng chữ Việt Nam vẫn đỏ tươi?|Vì tháng nào cũng được tô lại|Vì sơn mới có|Vì ở trong nhà|Vì ít nắng|Tháng nào cũng được tô lại.
Câu cuối bài muốn nói điều gì?|Đất nước là nơi có thật, đang được gìn giữ|Bản đồ ở lớp bị sai|Đảo rất nhỏ|Bạn nhỏ muốn về nhà|Ra tận đảo, bạn nhỏ cảm nhận được đất nước.
Khánh cảm nhận cột mốc thế nào?|Ấm như có người|Lạnh buốt|Rất cao|Trơn nhẵn|Khánh nói ấm như có người.
# Con ong máy|Năm ấy, vườn cây của xã thưa ong, hoa nở mà không đậu quả. Nhóm của chị Diễm ở trường nghề chế ra những chiếc máy bay nhỏ bằng ngón tay, mang phấn hoa từ cây này sang cây khác. Báo chí gọi đó là ong máy. Nhưng khi được khen, chị Diễm lại bảo: “Máy chỉ để chờ ong về.” Song song với máy, nhóm vận động bà con bớt phun thuốc, trồng thêm hoa dại quanh vườn. Hai năm sau, máy được cất vào tủ kính. Ngoài vườn, ong bay rì rầm.
Vì sao hoa nở mà không đậu quả?|Vì vắng ong|Vì trời lạnh|Vì thiếu nước|Vì đất xấu|Vườn cây của xã thưa ong.
Ong máy làm việc gì?|Mang phấn hoa|Phun thuốc|Tưới cây|Bắt sâu|Mang phấn hoa từ cây này sang cây khác.
Nhóm chị Diễm còn vận động bà con làm gì?|Bớt phun thuốc, trồng hoa dại|Mua thêm máy|Chặt bớt cây|Bán vườn|Nhóm vận động bớt phun thuốc, trồng thêm hoa dại.
“Máy chỉ để chờ ong về” nghĩa là gì?|Máy chỉ giúp tạm, thiên nhiên mới là lâu dài|Máy sẽ thay ong mãi mãi|Ong thích máy|Máy bị hỏng|Mục đích cuối cùng là để ong thật quay lại.
Hai năm sau, ong máy ở đâu?|Trong tủ kính|Ngoài vườn|Bị bán đi|Bay sang xã khác|Máy được cất vào tủ kính.
# Bức thư gửi tuổi hai mươi|Trước khi ra trường, lớp 5A mỗi bạn viết một bức thư cho chính mình năm hai mươi tuổi, bỏ vào chiếc hộp thiếc và chôn dưới gốc phượng. Bạn thì hỏi mình có còn sợ chó không, bạn thì dặn nhớ gọi điện cho bà. Thư của Thái ngắn nhất: “Cậu có còn thích đọc sách không? Nếu không thì đọc lại một quyển đi nhé.” Cô giáo cũng viết một bức. Cô không đọc cho ai nghe, chỉ bảo: “Cô chờ các em ở gốc cây này.”
Các bạn viết thư cho ai?|Chính mình năm hai mươi tuổi|Cô giáo|Bố mẹ|Bạn ở xa|Mỗi bạn viết cho chính mình năm hai mươi tuổi.
Hộp thư được chôn ở đâu?|Gốc phượng|Gốc bàng|Sau lớp học|Cổng trường|Chôn dưới gốc phượng.
Thư của Thái dặn điều gì?|Đọc sách|Gọi điện cho bà|Đừng sợ chó|Học bơi|Thái dặn đọc lại một quyển.
Cô giáo bảo sẽ chờ các bạn ở đâu?|Ở gốc cây|Ở nhà cô|Ở lớp 5A|Ở bưu điện|Cô chờ các em ở gốc cây này.
Bài đọc gợi cảm xúc gì?|Lưu luyến và hy vọng|Sợ hãi|Tức giận|Buồn chán|Sắp xa trường nhưng hẹn ngày gặp lại.`))];
E5.push(H('5W7','Ôn tập cuối năm','Trộn câu ghép, liên kết, đọc hiểu',bk(...E5.map(t=>t.g)),[['Câu ghép có từ hai vế trở lên.',lv('dấu phẩy','kết từ','cặp hô ứng')],['Ba cách liên kết câu.',lv('lặp','thay thế','từ nối')]]));
lop('tv','52',[['Câu ghép',E5.slice(0,2)],['Liên kết câu, viết hoa',E5.slice(2,4)],['Tục ngữ, viết văn',E5.slice(4,6)],['Đọc hiểu, ôn tập',E5.slice(6)]]);}
