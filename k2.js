/* Bài bổ sung sau khi đối chiếu mục lục sách, và bảng SÁCH: bài trong sách -> bến trong app */
const donvi=l=>{const A=l==1?[['Chiều dài quyển vở','25 cm',['25 m','25 mm','25 km']],['Con gà nặng khoảng','2 kg',['2 g','2 tấn','2 tạ']],['Chiều cao cửa ra vào','2 m',['2 cm','2 km','2 mm']],['Hộp sữa nhỏ chứa','180 ml',['180 l','18 l','1 ml']],['Quả táo nặng khoảng','150 g',['150 kg','15 kg','1 g']],['Quãng đường từ làng ra thị trấn','5 km',['5 m','5 cm','5 mm']]]:[['Con voi nặng khoảng','5 tấn',['5 kg','5 yến','5 g']],['Con trâu trưởng thành nặng khoảng','4 tạ',['4 kg','4 yến','4 g']],['Diện tích mặt bàn học khoảng','50 dm²',['50 m²','50 cm²','50 mm²']],['Diện tích phòng học khoảng','48 m²',['48 dm²','48 cm²','48 mm²']],['Đánh răng mất khoảng','3 phút',['3 giây','3 giờ','3 ngày']],['Chạy 60 mét mất khoảng','12 giây',['12 phút','12 giờ','12 ngày']],['Bao gạo to nặng khoảng','5 yến',['5 tấn','5 g','5 tạ']]],[a,b,c]=P(A);return ch(`${a} hợp lý nhất là bao nhiêu?`,b,c,'congthuc','Hình dung vật đó ngoài đời rồi so với đơn vị em biết.',['So với vật quen thuộc quanh em',`Chọn ${b}`])};
const hinhOn=g=>l=>{if(l==1&&R(0,1))return donvi(g>3?2:1);const a=R(6,20),b=R(3,a-1);if(l<3)return P([()=>num(`Hình chữ nhật dài ${a} cm, rộng ${b} cm. Tính chu vi.`,2*(a+b),[[a+b,'congthuc','Mới được một dài một rộng, còn nhân 2.'],[a*b,'congthuc','Đó là diện tích.']],['Chu vi = (dài + rộng) × 2',`(${a} + ${b}) × 2 = ${2*(a+b)} cm`],{u:'cm'}),()=>{const x=R(5,9),y=R(2,x-1);return num(`Hình chữ nhật dài ${x} cm, rộng ${y} cm. Tính diện tích.`,x*y,[[2*(x+y),'congthuc','Đó là chu vi.'],[x+y,'congthuc','Diện tích thì nhân dài với rộng.']],['Diện tích = dài × rộng',`${x} × ${y} = ${x*y} cm²`],{u:'cm²'})},()=>{const s=R(4,9);return num(`Hình vuông có chu vi ${4*s} cm. Tính cạnh hình vuông.`,s,[[16*s,'phep','Biết chu vi thì phải chia cho 4.'],[2*s,'congthuc','Hình vuông có 4 cạnh, chia cho 4.']],['Cạnh = chu vi : 4',`${4*s} : 4 = ${s} cm`],{u:'cm'})},()=>donvi(g>3?2:1)])();
 if(g==3){const s=R(4,9);return num(`Hình vuông có chu vi ${4*s} cm. Tính diện tích hình vuông.`,s*s,[[4*s,'de','Đó là chu vi.'],[s,'de','Đó là cạnh, còn tính diện tích.']],[`Cạnh: ${4*s} : 4 = ${s} cm`,`Diện tích: ${s} × ${s} = ${s*s} cm²`],{u:'cm²'})}
 const S=a+b,D=a-b;return num(`Hình chữ nhật có chu vi ${2*S} m, chiều dài hơn chiều rộng ${D} m. Tính diện tích.`,a*b,[[S,'de','Đó là nửa chu vi.'],[a+b*2,'congthuc','Diện tích thì nhân dài với rộng.'],[a,'de','Đó là chiều dài.']],[`Nửa chu vi: ${2*S} : 2 = ${S} m`,`Chiều rộng: (${S} − ${D}) : 2 = ${b} m, chiều dài: ${b} + ${D} = ${a} m`,`Diện tích: ${a} × ${b} = ${F(a*b)} m²`],{u:'m²'})};
SUBJ.toan.x.push(
T_('3N14','Ôn hình học, đo lường','Chu vi, diện tích, chọn đơn vị đo',hinhOn(3)),
T_('4A18','Ôn đo lường, hình học','Đơn vị đo, chu vi, diện tích, góc',l=>l==1?P([donvi,l=>all41().find(t=>t.id=='4i').g(1),()=>all41().find(t=>t.id=='4A12').g(1)])(2):P([hinhOn(4),l=>all41().find(t=>t.id=='4A11').g(l),l=>all41().find(t=>t.id=='4A16').g(l),l=>all41().find(t=>t.id=='4A12').g(l)])(l)),
T_('4P19','Ước lượng khi tính','Làm tròn rồi tính nhẩm để đoán kết quả',l=>{const r=(k,s)=>k*s+P([-1,1])*R(1,s/10*3|0);if(l==1){const a=R(2,9),b=R(1,a),x=r(a,1000),y=r(b,1000),p=R(0,1)||a==b;return num(`Làm tròn đến hàng nghìn rồi tính nhẩm: ${F(x)} ${p?'+':'−'} ${F(y)} khoảng bao nhiêu?`,(p?a+b:a-b)*1000,[[p?x+y:x-y,'de','Đề hỏi số ước lượng, làm tròn trước rồi mới tính.'],[(p?a+b+1:a-b+1)*1000,'hang','Nhìn chữ số hàng trăm để làm tròn.']],[`${F(x)} gần ${F(a*1000)}, ${F(y)} gần ${F(b*1000)}`,`${F(a*1000)} ${p?'+':'−'} ${F(b*1000)} = ${F((p?a+b:a-b)*1000)}`])}
 if(l==2){const a=R(2,9),b=R(2,9),x=a*10+P([-1,1]),y=b*10+P([-2,-1,1,2]);return num(`Làm tròn đến hàng chục rồi tính nhẩm: ${x} × ${y} khoảng bao nhiêu?`,a*b*100,[[a*b*10,'hang','Hai số tròn chục nhân nhau có hai chữ số 0 ở cuối.'],[x*y,'de','Đề hỏi số ước lượng.']],[`${x} gần ${a*10}, ${y} gần ${b*10}`,`${a*10} × ${b*10} = ${F(a*b*100)}`])}
 const q=R(3,9),d=R(2,8)*10,x=d*q*10;return num(`Mỗi xe chở ${d-1} bao gạo. Muốn chở ${F(x-R(1,3))} bao thì cần khoảng bao nhiêu xe? Làm tròn đến hàng chục rồi tính.`,q*10,[[q,'hang','Kiểm tra lại số chữ số 0.'],[x*10,'phep','Tìm số xe thì phải chia.'],[q*100,'hang','Thừa một chữ số 0.']],[`Số bao gần ${F(x)}, mỗi xe gần ${d} bao`,`${F(x)} : ${d} = ${q*10} xe`],{u:'xe'})}),
T_('4P20','Nhân với một tổng','Tính chất phân phối, tính nhanh',l=>{const a=R(3,9),b=R(11,40),c=R(2,9);if(l==1)return R(0,1)?num(`${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ?`,c,[[b,'de',`Số ${b} đã dùng rồi, còn số hạng kia.`],[a,'de','Phải là số hạng thứ hai trong ngoặc.']],['Nhân số đó với từng số hạng rồi cộng',`Số cần điền: ${c}`]):num(`Tính: ${a} × (${b} + ${c})`,a*(b+c),[[a*b+c,'congthuc',`Quên nhân ${a} với ${c}.`],[a*b,'de',`Còn ${a} × ${c} nữa.`]],[`${a} × ${b} + ${a} × ${c} = ${a*b} + ${a*c}`,`${a*b} + ${a*c} = ${a*(b+c)}`]);if(l==2){const x=R(11,89),n=R(12,48);return num(`Tính nhanh: ${n} × ${x} + ${n} × ${100-x}`,n*100,[[n*x,'de','Còn tích thứ hai nữa.'],[n*200,'congthuc',`Thừa số chung ${n} chỉ lấy một lần.`],[n*10,'hang','Nhân với 100 thì thêm hai chữ số 0.']],[`Đưa ${n} ra ngoài: ${n} × (${x} + ${100-x})`,`${n} × 100 = ${F(n*100)}`])}
 const k=R(3,8),m=R(12,35),n=R(5,m-2);return num(`Mỗi hộp có ${k} cái bánh. Cửa hàng bán buổi sáng ${m} hộp, buổi chiều ${n} hộp. Cả ngày bán bao nhiêu cái bánh?`,k*(m+n),[[m+n,'de','Đó là số hộp.'],[k*m,'de','Mới tính buổi sáng.'],[k*m+n,'congthuc',`Buổi chiều cũng phải nhân với ${k}.`]],[`Số hộp cả ngày: ${m} + ${n} = ${m+n}`,`${k} × ${m+n} = ${k*(m+n)} cái`],{u:'cái'})}),
T_('4P21','Ôn hình học, đo lường','Chu vi, diện tích, đơn vị cả năm',hinhOn(4)));
/* ===== Tiếng Việt ===== */
const DC=rows(`Bạn thích môn nào nhất|?|.|!|,|Câu hỏi thì kết thúc bằng dấu chấm hỏi.
Ôi, cánh đồng hoa đẹp quá|!|?|,|:|Câu bộc lộ cảm xúc thì dùng dấu chấm than.
Chiều nay lớp em lao động dọn vườn trường|.|?|!|:|Câu kể thì dùng dấu chấm.
Em hãy giữ trật tự nhé|!|?|,|:|Câu khiến thường kết thúc bằng dấu chấm than.
Vì sao lá cây có màu xanh|?|!|.|,|Có từ để hỏi vì sao thì dùng dấu chấm hỏi.
Mùa đông, những cây bàng trụi hết lá|.|?|:|–|Câu kể thì dùng dấu chấm.
Bà ơi, bà có mệt không ạ|?|.|!|,|Có từ không ở cuối để hỏi thì dùng dấu chấm hỏi.
Trời ơi, nóng quá|!|?|,|:|Câu kêu lên vì nóng là câu cảm.
Ai đã làm đổ lọ mực này|?|.|!|:|Từ ai dùng để hỏi.
Đàn trâu thong thả về làng|.|?|!|:|Câu kể thì dùng dấu chấm.
Các em đừng đùa nghịch gần bờ ao|!|?|,|:|Có từ đừng để ngăn cản là câu khiến.
Bao giờ lớp mình đi tham quan|?|.|!|,|Bao giờ dùng để hỏi thời gian.`);
const DS=rows(`Trong vườn, hoa hồng, hoa cúc nở rộ.|Ngăn trạng ngữ và các từ cùng loại|Kết thúc câu hỏi|Dẫn lời nói|Đánh dấu tên tác phẩm|Dấu phẩy thứ nhất ngăn trạng ngữ, dấu phẩy thứ hai ngăn hai từ cùng loại.
Sáng sớm, bà ra đồng.|Ngăn trạng ngữ với phần chính của câu|Ngăn các từ cùng loại|Dẫn lời nói|Kết thúc câu|Sáng sớm là trạng ngữ, dấu phẩy ngăn với phần chính.
Mẹ mua cam, xoài, ổi.|Ngăn các từ cùng loại|Ngăn trạng ngữ với phần chính|Dẫn lời nói|Kết thúc câu|Cam, xoài, ổi cùng là tên quả.
Bạn Tú, bạn Linh, bạn Nga trực nhật.|Ngăn các từ cùng loại|Ngăn trạng ngữ với phần chính|Đánh dấu tên tác phẩm|Kết thúc câu|Ba tên bạn cùng làm chủ ngữ.
Nhờ chăm chỉ, Nam tiến bộ rất nhanh.|Ngăn trạng ngữ với phần chính của câu|Ngăn các từ cùng loại|Dẫn lời nói|Kết thúc câu|Nhờ chăm chỉ là trạng ngữ chỉ nguyên nhân.
Trên sân, các bạn đá cầu.|Ngăn trạng ngữ với phần chính của câu|Ngăn các từ cùng loại|Dẫn lời nói|Kết thúc câu|Trên sân là trạng ngữ chỉ nơi chốn.
Chú chó khôn, khoẻ, rất nhanh.|Ngăn các từ cùng loại|Ngăn trạng ngữ với phần chính|Dẫn lời nói|Kết thúc câu|Khôn, khoẻ, nhanh cùng tả chú chó.
Để mẹ vui, em cố gắng học.|Ngăn trạng ngữ với phần chính của câu|Ngăn các từ cùng loại|Dẫn lời nói|Kết thúc câu|Để mẹ vui là trạng ngữ chỉ mục đích.
Em quét nhà, rửa bát, tưới cây.|Ngăn các từ cùng loại|Ngăn trạng ngữ với phần chính|Dẫn lời nói|Kết thúc câu|Ba việc cùng do em làm.
Bằng chiếc thước gỗ, Lan kẻ thẳng tắp.|Ngăn trạng ngữ với phần chính của câu|Ngăn các từ cùng loại|Dẫn lời nói|Kết thúc câu|Bằng chiếc thước gỗ là trạng ngữ chỉ phương tiện.`);
const DD=rows(`Bố hỏi: “Con đã ăn cơm chưa?”|Bố hỏi “Con đã ăn cơm chưa?”|Bố hỏi: Con đã ăn cơm chưa?|Bố hỏi, “Con đã ăn cơm chưa”.|Trước lời nói cần dấu hai chấm, lời nói đặt trong ngoặc kép.
Em rất thích truyện “Thánh Gióng”.|Em rất thích truyện Thánh, Gióng.|Em rất thích: truyện Thánh Gióng.|Em rất thích truyện (Thánh Gióng)!|Tên truyện đặt trong dấu ngoặc kép.
Bác Hai (hàng xóm nhà em) trồng rau rất giỏi.|Bác Hai: hàng xóm nhà em trồng rau rất giỏi.|Bác Hai “hàng xóm nhà em” trồng rau rất giỏi.|Bác Hai hàng xóm, nhà em trồng rau rất giỏi.|Phần chú thích đặt trong dấu ngoặc đơn.
Buổi tối, cả nhà cùng xem phim.|Buổi tối cả, nhà cùng xem phim.|Buổi tối: cả nhà cùng xem phim?|Buổi, tối cả nhà cùng xem phim.|Dấu phẩy đặt ngay sau trạng ngữ.
Tuyến xe Huế – Đà Nẵng chạy mỗi giờ.|Tuyến xe Huế, – Đà Nẵng chạy mỗi giờ.|Tuyến xe Huế: Đà Nẵng chạy mỗi giờ.|Tuyến xe “Huế Đà Nẵng” chạy mỗi giờ.|Nối hai địa danh trong một tuyến dùng dấu gạch ngang.
Cặp của em có sách, vở và bút.|Cặp của em có, sách vở và bút.|Cặp của em có sách vở, và, bút.|Cặp, của em có sách vở và bút.|Dấu phẩy ngăn các đồ vật cùng loại, trước từ và không cần.
Lan reo lên: “A, mưa rồi!”|Lan reo lên “A, mưa rồi!”.|Lan reo lên: A mưa rồi.|Lan, reo lên “A mưa rồi”?|Trước lời nói cần dấu hai chấm, lời nói đặt trong ngoặc kép.
Trên cành cây, chim hót líu lo.|Trên cành, cây chim hót líu lo.|Trên cành cây chim, hót líu lo.|Trên, cành cây chim hót líu lo.|Dấu phẩy đặt ngay sau trạng ngữ.
Hồ Gươm (hồ Hoàn Kiếm) nằm giữa Hà Nội.|Hồ Gươm, (hồ Hoàn Kiếm nằm) giữa Hà Nội.|Hồ Gươm “hồ Hoàn Kiếm” nằm giữa Hà Nội.|Hồ Gươm: hồ Hoàn Kiếm nằm giữa Hà Nội.|Tên gọi khác đặt trong ngoặc đơn để chú thích.
Vì mưa to, trận đấu bị hoãn.|Vì mưa, to trận đấu bị hoãn.|Vì mưa to trận đấu, bị hoãn.|Vì, mưa to trận đấu bị hoãn.|Dấu phẩy đặt ngay sau trạng ngữ chỉ nguyên nhân.`);
SUBJ.tv.x.push(
T_('4W9','Luyện tập về dấu câu','Chấm, phẩy, hai chấm, ngoặc, gạch ngang',l=>{if(l==1){const x=P(DC);return ch(`Dấu nào hợp ở cuối câu?<br><q>${x[0]}...</q>`,x[1],x.slice(2,5),'dau','Xem câu dùng để kể, hỏi hay bộc lộ cảm xúc.',[x[5],`Dấu cần dùng: ${x[1]}`])}if(l==2){const x=P(DS);return ch(`<q>${x[0]}</q><br>Dấu phẩy trong câu dùng để làm gì?`,x[1],x.slice(2,5),'dau','Xem phần đứng trước dấu phẩy là gì.',[x[5],`Dùng để: ${low(x[1])}`])}const x=P(DD);return ch('Câu nào dùng dấu câu đúng?',x[0],x.slice(1,4),'dau',x[4],[x[4],x[0]])}),
T_('4X12','Viết đơn, viết thư, báo cáo','Thể thức và lời lẽ phù hợp',bank(`Dòng đầu tiên của lá đơn thường là gì?|Quốc hiệu, tiêu ngữ|Lời hứa|Chữ kí|Lí do viết đơn|Đơn bắt đầu bằng quốc hiệu, tiêu ngữ, rồi mới đến tên đơn.
Trong đơn xin nghỉ học, phần nào không thể thiếu?|Lí do và thời gian nghỉ|Kể chuyện vui|Tả lớp học|Danh sách bạn thân|Người đọc cần biết em nghỉ vì sao, nghỉ khi nào.
Câu nào phù hợp trong đơn xin tham gia câu lạc bộ?|Em làm đơn này xin được tham gia câu lạc bộ cờ vua.|Cho em vào câu lạc bộ đi!|Câu lạc bộ cờ vua vui lắm nhỉ?|Em chơi cờ từ chiều đến tối.|Đơn cần nói rõ nguyện vọng, lời lẽ lễ phép.
Cuối đơn cần có gì?|Lời cảm ơn, chữ kí và họ tên người viết|Tên đơn|Quốc hiệu|Địa chỉ người nhận|Kết đơn bằng lời cảm ơn rồi kí tên.
Bức thư gửi ông bà nên mở đầu bằng gì?|Địa điểm, thời gian và lời thưa gửi|Chữ kí|Lời chào tạm biệt|Lí do dừng bút|Đầu thư ghi nơi viết, ngày viết rồi thưa gửi.
Lời thưa gửi nào hợp khi viết thư cho bà?|Bà kính yêu của cháu!|Này bà!|Chào bạn!|Kính gửi ban giám hiệu!|Thư cho bà cần thân mật và lễ phép.
Phần chính của bức thư thường có gì?|Hỏi thăm và kể tình hình của mình|Quốc hiệu, tiêu ngữ|Bảng số liệu|Danh sách cả lớp|Viết thư để hỏi thăm và chia sẻ tin tức.
Báo cáo thảo luận nhóm cần nêu gì?|Chủ đề, người tham gia, ý kiến và kết luận|Lời bài hát|Tranh minh hoạ|Chuyện vui của nhóm|Người đọc báo cáo cần biết bàn gì, ai bàn, kết luận ra sao.
Câu nào phù hợp trong báo cáo?|Nhóm có 5 bạn, cả 5 bạn đều phát biểu.|Ôi, nhóm mình vui quá trời!|Bạn Tí ngủ gật, buồn cười ghê!|Các bạn đoán xem ai nói nhiều nhất?|Báo cáo cần rõ ràng, có số liệu.
Đơn khác thư ở điểm nào?|Đơn có tên đơn và trình bày theo mẫu|Đơn không cần chữ kí|Đơn dài hơn thư|Đơn không ghi người nhận|Đơn viết theo mẫu, có tên đơn và nơi gửi.
Viết đoạn văn tưởng tượng dựa vào câu chuyện đã đọc, em có thể làm gì?|Thêm chi tiết hoặc thay đổi kết thúc|Chép lại nguyên truyện|Chỉ ghi tên tác giả|Chỉ vẽ tranh|Đoạn tưởng tượng thêm điều mới nhưng vẫn hợp với truyện.
Kết thúc tưởng tượng nào hợp với truyện Rùa và Thỏ?|Thỏ xin lỗi Rùa và rủ Rùa cùng tập chạy.|Chiếc tàu vũ trụ hạ cánh, hết truyện.|Mẹ em đi chợ về.|Trường em có ba toà nhà.|Kết thúc mới vẫn phải nói về nhân vật trong truyện.
Khi viết hướng dẫn làm một việc, em trình bày thế nào?|Nêu chuẩn bị trước, rồi các bước theo thứ tự|Nêu kết quả rồi thôi|Kể cảm xúc|Viết các bước lộn xộn|Người đọc làm theo từng bước.
Viết thư xong, trước khi gửi em nên làm gì?|Đọc lại và sửa lỗi|Xé bỏ|Viết thêm cho kín giấy|Tẩy tên mình|Đọc lại để thư sạch lỗi, đúng ý.`,'cau')));
TN2.push(...rows('Đói cho sạch, rách cho thơm|Dù nghèo vẫn giữ phẩm chất trong sạch\nUống nước nhớ nguồn|Biết ơn người đi trước\nHọc thầy không tày học bạn|Học hỏi bạn bè cũng rất quan trọng\nMột con ngựa đau, cả tàu bỏ cỏ|Yêu thương, đau xót khi bạn gặp nạn\nTrên kính dưới nhường|Kính trọng người lớn, nhường nhịn em nhỏ\nChớ thấy sóng cả mà ngã tay chèo|Đừng nản lòng trước khó khăn'));
/* ===== Tiếng Anh: ôn tập theo Review trong sách ===== */
const RV=(id,g,key,a,b)=>{const ids=UN.filter(u=>u.g==g&&u.i>=a&&u.i<=b).flatMap(u=>[g+'E'+u.i,g+'S'+u.i,g+'S'+u.i]),L=key=='41'?SUBJ.ta['41']:SUBJ.ta[g];return T_(id,`Review: Unit ${a} đến ${b}`,'Trộn từ vựng và mẫu câu của năm bài',l=>{const id=P(ids);return L.find(t=>t.id==id).g(l)})};
const RVS=[RV('3SR3',3,3,11,15),RV('3SR4',3,3,16,20),RV('4SR1',4,'41',1,5),RV('4SR2',4,'41',6,10),RV('4SR3',4,4,11,15),RV('4SR4',4,4,16,20)];SUBJ.ta.x.push(...RVS);
{const e=(g,n)=>`${g}E${n} ${g}S${n} ${g}T${n}`,r=(g,...a)=>a.map(n=>e(g,n)).join(' ');
for(const[g,k]of[[3,3],[4,4]])chap('ta',k,[['Unit 11, 12, 13',r(g,11,12,13)],['Unit 14, 15, ôn tập',r(g,14,15)+` ${g}SR3`],['Unit 16, 17, 18',r(g,16,17,18)],['Unit 19, 20, ôn tập',r(g,19,20)+` ${g}SR4`]]);
chap('ta','41',[['Unit 1, 2, 3',r(4,1,2,3)],['Unit 4, 5, ôn tập',r(4,4,5)+' 4SR1'],['Unit 6, 7, 8',r(4,6,7,8)],['Unit 9, 10, ôn tập',r(4,9,10)+' 4SR2']])}
chap('toan',3,[['Số đến 10 000, hình phẳng','3N1 3N2 3M1 3N3 3N4 3N5 3e'],['Tính trong phạm vi 10 000','3N6 3N7 3N8 3N9 3N10 3f'],['Số đến 100 000','3g 3M2 3M3 3M4 3N11'],['Đo lường, thống kê, ôn tập','3i 3N12 3M5 3M6 3N14 3N13']]);
chap('toan','41',[['Ôn tập và bổ sung','4A1 4A2 4A3 4A4 4A5'],['Góc, số có nhiều chữ số','4h 4A6 4A7 4A8 4g 4A9 4A10'],['Đơn vị đo','4i 4A11 4A12'],['Cộng trừ, hình học, ôn tập','4A13 4A14 4d 4A15 4A16 4A18 4A17']]);
chap('toan',4,[['Phép nhân, phép chia','4P1 4P4 4P3 4P2 4P20 4a 4k 4b 4P19 4c 4M1'],['Biểu đồ, khái niệm phân số','4M2 4e 4P6 4P7 4P8 4P9 4P10'],['Cộng, trừ phân số','4P11 4P12 4P13 4P14 4f'],['Nhân, chia phân số, ôn tập','4P15 4P16 4M3 4M4 4P21 4P18']]);
chap('tv',4,[['Câu và thành phần chính','4V1 4V2 4V3 4R1'],['Trạng ngữ','4V4 4V5 4V6 4R2'],['Dấu câu, chính tả','4V7 4V8 4W9 4W4 4R3'],['Từ ngữ, viết và đọc hiểu','4V9 4W8 4W5 4W6 4W7 4V10']]);
chap('tv','41',[['Danh từ','4X1 4X2 4X3 4Y1'],['Động từ, từ điển','4X4 4X5 4X6 4Y2'],['Nhân hoá, tính từ','4W2 4X8 4X9 4Y3'],['Dấu câu, viết, đọc hiểu','4W3 4W1 4X10 4X11 4X12 4Y4']]);
/* ===== SÁCH: số bài|tên bài|bến; dấu * = phần thực hành phải làm trên giấy ===== */
const SACH={toan:{
3:rows(`45|Các số có bốn chữ số|3N1
46|So sánh các số đến 10 000|3N2
47|Chữ số La Mã|3M1
48|Làm tròn đến hàng chục, hàng trăm|3N3
50|Chu vi tam giác, tứ giác, chữ nhật, vuông|3N4 3e
51|Diện tích một hình, cm²|3N5
52|Diện tích hình chữ nhật, hình vuông|3e
54-55|Cộng, trừ đến 10 000|3N6
56|Nhân số có bốn chữ số|3N7
57|Chia số có bốn chữ số|3N8
58|Luyện tập chung|3N9 3N10 3f
59-60|Số có năm chữ số, so sánh|3g
61|Làm tròn đến hàng nghìn, chục nghìn|3g
63-64|Cộng, trừ đến 100 000|3M2
66-67|Xem đồng hồ, tháng, năm, xem lịch|3i 3N12
68|Tiền Việt Nam|3M5
70|Nhân số có năm chữ số|3M3
71|Chia số có năm chữ số|3M4 3N11
73, 75|Số liệu, bảng số liệu|3M6|*
74|Khả năng xảy ra của một sự kiện|3M6
79|Ôn tập hình học và đo lường|3N14
76-81|Ôn tập cuối năm|3N13`),
41:rows(`1|Ôn các số đến 100 000|4A1
2|Ôn các phép tính đến 100 000|4A2
3|Số chẵn, số lẻ|4A3
4|Biểu thức chứa chữ|4A4
5|Bài toán có ba bước tính|4A5
7|Đo góc, đơn vị đo góc|4A6|*
8|Góc nhọn, góc tù, góc bẹt|4h
10|Số có sáu chữ số, số 1 000 000|4A7
11|Hàng và lớp|4A8
12-13|Lớp triệu, làm tròn trăm nghìn|4g
14|So sánh số có nhiều chữ số|4A9
15|Làm quen dãy số tự nhiên|4A10
17|Yến, tạ, tấn|4i
18|dm², m², mm²|4A11
19|Giây, thế kỉ|4A12
20|Thực hành với đơn vị đo|4A18|*
22-23|Cộng, trừ số có nhiều chữ số|4A13
24|Giao hoán, kết hợp của phép cộng|4A14
25|Tìm hai số khi biết tổng và hiệu|4d
27, 29|Đường thẳng vuông góc, song song|4A15
28, 30|Vẽ đường vuông góc, song song|4A15|*
31|Hình bình hành, hình thoi|4A16
35-36|Ôn hình học, đo lường|4A18
33-37|Ôn tập học kỳ 1|4A17`),
4:rows(`38|Nhân với số có một chữ số|4P1
39|Chia cho số có một chữ số|4P4
40|Giao hoán, kết hợp của phép nhân|4P3
41|Nhân, chia với 10, 100, 1 000|4P2
42|Tính chất phân phối|4P20 4k
43|Nhân với số có hai chữ số|4a
44|Chia cho số có hai chữ số|4b
45|Ước lượng trong tính toán|4P19
46|Tìm số trung bình cộng|4c
47|Bài toán rút về đơn vị|4M1
49-51|Số liệu, biểu đồ cột, số lần xuất hiện|4M2|*
53|Khái niệm phân số|4e
54|Phân số và phép chia|4P6
55|Tính chất cơ bản của phân số|4P7
56|Rút gọn phân số|4P8
57|Quy đồng mẫu số|4P9
58|So sánh phân số|4P10
60|Phép cộng phân số|4P11 4P12
61|Phép trừ phân số|4P13
62|Luyện tập chung|4f 4P14
63|Phép nhân phân số|4P15
64|Phép chia phân số|4P16 4M3
65|Tìm phân số của một số|4M4
71|Ôn hình học và đo lường|4P21
67-73|Ôn tập cuối năm|4P18`)},
tv:{41:rows(`|Danh từ|4X1
|Danh từ chung, danh từ riêng|4X2
|Viết tên cơ quan, tổ chức|4X3
|Động từ, luyện tập về động từ|4X4 4X5
|Cách dùng từ điển|4X6
|Biện pháp nhân hoá|4W2
|Tính từ, luyện tập về tính từ|4X8 4X9
|Dấu gạch ngang|4W3
|Luyện tập danh từ, động từ, tính từ|4W1
|Viết: kể chuyện, thuật việc, tả con vật|4X11|*
|Viết: đơn, thư, báo cáo, tưởng tượng|4X12|*
|Ôn chính tả|4X10
|Đọc hiểu theo bốn chủ điểm|4Y1 4Y2 4Y3 4Y4`),
4:rows(`|Câu, hai thành phần chính của câu|4V1
|Luyện tập về chủ ngữ|4V2
|Luyện tập về vị ngữ|4V3
|Trạng ngữ|4V4
|Trạng ngữ chỉ thời gian, nơi chốn|4V5
|Trạng ngữ nguyên nhân, mục đích, phương tiện|4V6
|Dấu ngoặc kép, dấu ngoặc đơn|4V7
|Luyện viết tên cơ quan, tổ chức|4V8
|Lựa chọn từ ngữ|4V9
|Luyện tập về dấu câu|4W9
|Viết: tả cây cối|4W5 4W6|*
|Viết: giấy mời, thư điện tử, nêu tình cảm|4W7|*
|Đọc hiểu|4R1 4R2 4R3 4V10
|Ôn chính tả|4W4
|Thành ngữ, tục ngữ|4W8`)},ta:{}};
for(const k of['3','41','4']){SACH.ta[k]=UN.filter(u=>u.g==+k[0]&&(k=='41')==(u.g==4&&u.i<=10)).flatMap(u=>{const r=u.i%5?[]:[['','Review: Unit '+(u.i-4)+' đến '+u.i,u.g+'SR'+u.i/5]];return[['Unit '+u.i,u.n,`${u.g}E${u.i} ${u.g}S${u.i} ${u.g}T${u.i}`],...r]})}
