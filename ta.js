/* Tiếng Anh kỳ 2, theo Unit 11 đến 20 sách Global Success lớp 3 và 4
   w: từ=nghĩa=hình; s: hỏi|đáp|nghĩa câu hỏi; f: câu có ___|đúng|sai|sai|sai|giải thích */
const U=(g,i,n,vi,w,s,f)=>({g,i,n,vi,w:w.split(';').map(x=>x.trim().split('=')),s:rows(s),f:rows(f)});
const unOf=key=>{const g=+String(key)[0],k1=String(key)[1]=='1',h=g<3?8:g>5?6:10;return UN.filter(u=>u.g==g&&(u.i<=h)==k1)};
const UN=[
U(3,11,'My family','Gia đình của em','father=bố=👨;mother=mẹ=👩;brother=anh, em trai=👦;sister=chị, em gái=👧;grandfather=ông=👴;grandmother=bà=👵;family=gia đình=👪;photo=bức ảnh=🖼️',`Who's this?|It's my mother.|Đây là ai?
Who's that?|It's my brother.|Kia là ai?
How old is he?|He's nineteen.|Anh ấy bao nhiêu tuổi?
How old is your sister?|She's thirteen.|Chị của bạn mấy tuổi?`,`Who's this? - It's ___ father.|my|I|me|he|my nghĩa là của tôi, đứng trước danh từ.
How ___ is she? - She's ten.|old|many|much|what|How old dùng để hỏi tuổi.
This is my brother. ___'s eleven.|He|She|It|They|brother là con trai nên dùng He.
This is my grandmother. ___'s sixty.|She|He|It|You|grandmother là bà nên dùng She.`),
U(3,12,'Jobs','Nghề nghiệp','teacher=giáo viên=👩‍🏫;doctor=bác sĩ=👨‍⚕️;farmer=nông dân=👨‍🌾;driver=tài xế;cook=đầu bếp=👨‍🍳;singer=ca sĩ=👩‍🎤;nurse=y tá;worker=công nhân=👷',`What's his job?|He's a farmer.|Anh ấy làm nghề gì?
What's her job?|She's a nurse.|Cô ấy làm nghề gì?
Is he a driver?|Yes, he is.|Anh ấy là tài xế à?
Is she a cook?|No, she isn't.|Cô ấy là đầu bếp à?`,`What's ___ job? - He's a doctor.|his|her|he|she|Hỏi về he thì dùng his.
She's ___ teacher.|a|an|two|some|Trước tên nghề số ít dùng a.
Is she a singer? - Yes, she ___.|is|isn't|are|am|Trả lời Yes với she thì dùng is.
What's ___ job? - She's a cook.|her|his|she|he|Hỏi về she thì dùng her.`),
U(3,13,'My house','Ngôi nhà của em','house=ngôi nhà=🏠;living room=phòng khách;kitchen=nhà bếp;bathroom=phòng tắm=🛁;bedroom=phòng ngủ;table=cái bàn;chair=cái ghế=🪑;lamp=cái đèn',`Where's the table?|It's in the living room.|Cái bàn ở đâu?
Where are the chairs?|They're in the kitchen.|Những cái ghế ở đâu?
Where's the lamp?|It's on the table.|Cái đèn ở đâu?
Where's the kitchen?|It's here.|Nhà bếp ở đâu?`,`Where ___ the lamp? - It's here.|is|are|am|do|lamp là một vật nên dùng is.
Where are the chairs? - ___ there.|They're|It's|He's|I'm|chairs có nhiều cái nên dùng They're.
The table is ___ the living room.|in|on|to|under|Ở trong phòng thì dùng in.
___ are the lamps? - They're in the bedroom.|Where|Who|How old|What job|Where hỏi ở đâu.`),
U(3,14,'My bedroom','Phòng ngủ của em','bed=cái giường=🛏️;door=cái cửa ra vào=🚪;desk=bàn học;window=cửa sổ=🪟;big=to;small=nhỏ;new=mới;old=cũ',`What's in your bedroom?|There's a bed in the room.|Trong phòng ngủ của bạn có gì?
How many windows are there?|There are two windows.|Có mấy cửa sổ?
Is the desk new?|No, it isn't. It's old.|Cái bàn học mới à?
Is the bed big?|Yes, it is.|Cái giường to không?`,`There ___ a desk in the room.|is|are|am|have|Một cái bàn thì dùng There is.
There ___ two doors in the room.|are|is|am|has|Hai cái cửa thì dùng There are.
The door is not small. It's ___.|big|old|new|two|big là to, trái nghĩa với small.
The lamp is not old. It's ___.|new|big|small|bed|new là mới, trái nghĩa với old.`),
U(3,15,'At the dining table','Bên bàn ăn','rice=cơm=🍚;bread=bánh mì=🍞;meat=thịt=🥩;fish=cá=🐟;egg=quả trứng=🥚;milk=sữa=🥛;juice=nước ép=🧃;water=nước=💧',`Would you like some milk?|Yes, please.|Bạn có muốn uống sữa không?
Would you like some meat?|No, thanks.|Bạn có muốn ăn thịt không?
What would you like to eat?|I'd like some rice.|Bạn muốn ăn gì?
What would you like to drink?|I'd like some juice.|Bạn muốn uống gì?`,`Would you like ___ bread?|some|one|two|an|Mời ai đó thì dùng some.
What would you like to ___? - I'd like some water.|drink|eat|read|sing|water là để uống.
What would you like to ___? - I'd like some fish.|eat|drink|write|draw|fish là để ăn.
Would you like some juice? - Yes, ___.|please|sorry|like|you|Đồng ý thì nói Yes, please.`),
U(3,16,'My pets','Thú cưng','dog=con chó=🐶;cat=con mèo=🐱;bird=con chim=🐦;goldfish=cá vàng=🐠;parrot=con vẹt=🦜;rabbit=con thỏ=🐰;many=nhiều;some=một vài',`Do you have any pets?|Yes, I do. I have a dog.|Bạn có nuôi thú cưng không?
Do you have any cats?|No, I don't.|Bạn có nuôi mèo không?
How many rabbits do you have?|I have two.|Bạn có mấy con thỏ?
How many birds do you have?|I have some.|Bạn có mấy con chim?`,`How ___ parrots do you have? - Three.|many|old|much|big|How many hỏi số lượng đếm được.
Do you have any goldfish? - Yes, I ___.|do|am|have|is|Hỏi Do thì trả lời do.
I have two ___.|dogs|dog|a dog|dog's|Từ hai con trở lên thì thêm s.
I ___ a cat.|have|has|having|am|I đi với have.`),
U(3,17,'Our toys','Đồ chơi','kite=cái diều=🪁;train=tàu hoả=🚆;truck=xe tải=🚚;plane=máy bay=✈️;ship=tàu thuỷ=🚢;car=ô tô=🚗;bus=xe buýt=🚌;toy=đồ chơi=🧸',`What toys do you have?|I have a kite and a car.|Bạn có đồ chơi gì?
What does he have?|He has a train.|Bạn ấy có gì?
Does she have a plane?|Yes, she does.|Bạn ấy có máy bay không?
Do they have any ships?|No, they don't.|Các bạn ấy có tàu thuỷ không?`,`He ___ a truck.|has|have|having|haves|He, She đi với has.
They ___ two buses.|have|has|having|is|They đi với have.
She has a ___. She flies it in the sky.|kite|bus|ship|truck|Kite là diều, thả trên trời.
We ___ some toys.|have|has|am|is|We đi với have.`),
U(3,18,'Playing and doing','Em đang làm gì','read=đọc=📖;write=viết=✍️;sing=hát=🎤;dance=nhảy múa=💃;draw=vẽ (bút chì);paint=tô màu, vẽ=🎨;listen=nghe=🎧;watch TV=xem ti vi=📺',`What are you doing?|I'm reading.|Bạn đang làm gì?
Are you singing?|Yes, I am.|Bạn đang hát à?
Are you watching TV?|No, I'm not.|Bạn đang xem ti vi à?
What are you drawing?|I'm drawing a cat.|Bạn đang vẽ gì?`,`I'm ___ a picture.|drawing|draw|draws|drew|Đang làm thì thêm ing sau động từ.
What ___ you doing?|are|is|am|do|you đi với are.
I ___ listening to music.|am|is|are|do|I đi với am.
I'm ___ TV.|watching|reading|singing|writing|Xem ti vi là watch TV.`),
U(3,19,'Outdoor activities','Hoạt động ngoài trời','run=chạy=🏃;walk=đi bộ=🚶;cycle=đạp xe=🚴;skate=trượt patin=🛼;skip=nhảy dây;fly a kite=thả diều=🪁;play badminton=chơi cầu lông=🏸;park=công viên=🏞️',`What's he doing?|He's running.|Bạn ấy đang làm gì?
What's she doing?|She's skipping.|Cô bé đang làm gì?
What are they doing?|They're flying kites.|Các bạn ấy đang làm gì?
Where are you?|I'm in the park.|Bạn đang ở đâu?`,`She's ___ badminton.|playing|play|plays|skipping|Đang chơi cầu lông là playing badminton.
He ___ cycling in the park.|is|are|am|do|He đi với is.
They ___ walking.|are|is|am|does|They đi với are.
What's she doing? - ___ skating.|She's|He's|They're|It|Hỏi she thì trả lời She's.`),
U(3,20,'At the zoo','Ở sở thú','tiger=con hổ=🐯;monkey=con khỉ=🐵;elephant=con voi=🐘;peacock=con công=🦚;horse=con ngựa=🐴;climb=leo trèo;swing=đu đưa;zoo=sở thú',`What can you see?|I can see a tiger.|Bạn nhìn thấy gì?
What's the monkey doing?|It's swinging.|Con khỉ đang làm gì?
What's the peacock doing?|It's dancing.|Con công đang làm gì?
Can you see the elephant?|Yes, I can.|Bạn có thấy con voi không?`,`What can you ___? - I can see a horse.|see|sees|seeing|saw|Sau can dùng động từ nguyên mẫu.
I ___ see an elephant.|can|am|is|does|can nghĩa là có thể.
The monkey is ___ a tree.|climbing|climb|climbs|dance|Đang làm thì thêm ing.
I can see ___ elephant.|an|a|two|some|elephant bắt đầu bằng nguyên âm nên dùng an.`),
U(4,11,'My home','Nơi em ở','road=con đường=🛣️;street=phố;village=ngôi làng;tower=toà tháp;big=to;quiet=yên tĩnh=🤫;noisy=ồn ào;busy=đông đúc, tấp nập',`Where do you live?|I live in Hoa Binh Village.|Bạn sống ở đâu?
Do you live in this street?|Yes, I do.|Bạn sống ở phố này à?
What's the street like?|It's a noisy street.|Con phố đó thế nào?
What's the village like?|It's quiet.|Ngôi làng đó thế nào?`,`Where ___ you live?|do|does|are|is|you đi với do.
What's the road ___? - It's busy.|like|live|look|do|What's ... like? hỏi đặc điểm.
I live ___ 15 Tran Hung Dao Street.|at|to|of|with|Có số nhà thì dùng at.
It isn't noisy. It's ___.|quiet|busy|big|loud|quiet là yên tĩnh, trái nghĩa với noisy.`),
U(4,12,'Jobs','Nghề nghiệp','actor=diễn viên=🎭;farmer=nông dân=👨‍🌾;policeman=cảnh sát nam=👮;nurse=y tá;office worker=nhân viên văn phòng=🧑‍💼;factory=nhà máy=🏭;hospital=bệnh viện=🏥;farm=trang trại',`What does he do?|He's an actor.|Anh ấy làm nghề gì?
What does she do?|She's an office worker.|Cô ấy làm nghề gì?
Where does he work?|He works at a factory.|Anh ấy làm việc ở đâu?
Where does your mother work?|She works at a hospital.|Mẹ bạn làm việc ở đâu?`,`What ___ she do? - She's a nurse.|does|do|is|are|she đi với does.
He's ___ actor.|an|a|two|some|actor bắt đầu bằng nguyên âm nên dùng an.
My father ___ on a farm.|works|work|working|worker|He, she, it thì động từ thêm s.
A nurse works at a ___.|hospital|farm|bakery|cinema|Y tá làm việc ở bệnh viện.`),
U(4,13,'Appearance','Ngoại hình','tall=cao;short=thấp, ngắn;slim=mảnh mai;long hair=tóc dài;round face=mặt tròn;eyes=đôi mắt=👀;big=to;hair=tóc',`What does he look like?|He's tall and slim.|Anh ấy trông thế nào?
What does she look like?|She has long hair.|Cô ấy trông thế nào?
What does your brother look like?|He has a round face.|Anh trai bạn trông thế nào?
Is she tall?|No, she's short.|Cô ấy cao không?`,`What does he ___ like?|look|looks|see|do|Sau does dùng động từ nguyên mẫu.
She ___ big eyes.|has|have|is|does|She đi với has.
He ___ tall.|is|has|does|have|Tính từ tall đi với is.
My sister isn't short. She's ___.|tall|slim|long|round|tall là cao, trái nghĩa với short.`),
U(4,14,'Daily activities','Việc làm hằng ngày','watch TV=xem ti vi=📺;clean the floor=lau sàn nhà=🧹;wash the clothes=giặt quần áo=🧺;help with the cooking=giúp nấu ăn=🍳;wash the dishes=rửa bát=🍽️;in the morning=vào buổi sáng;in the afternoon=vào buổi chiều;in the evening=vào buổi tối',`When do you watch TV?|I watch TV in the evening.|Bạn xem ti vi khi nào?
When do you clean the floor?|In the morning.|Bạn lau sàn khi nào?
What do you do in the afternoon?|I wash the clothes.|Buổi chiều bạn làm gì?
What does your father do in the morning?|He cleans the floor.|Buổi sáng bố bạn làm gì?`,`I wash the dishes ___ the evening.|in|on|at|to|Buổi trong ngày dùng in.
She ___ TV in the evening.|watches|watch|watching|watchs|watch kết thúc bằng ch nên thêm es.
___ do you wash the clothes? - In the morning.|When|Where|Who|What colour|When hỏi thời gian.
I ___ with the cooking.|help|helps|helping|helper|I đi với động từ nguyên mẫu.`),
U(4,15,"My family's weekends",'Cuối tuần của gia đình','cinema=rạp chiếu phim=🎬;shopping centre=trung tâm mua sắm=🛍️;swimming pool=bể bơi=🏊;sports centre=trung tâm thể thao;cook meals=nấu ăn=🍳;play tennis=chơi quần vợt=🎾;do yoga=tập yoga=🧘;watch films=xem phim=🎞️',`Where does he go on Saturdays?|He goes to the cinema.|Thứ bảy anh ấy đi đâu?
Where does she go on Sundays?|She goes to the swimming pool.|Chủ nhật cô ấy đi đâu?
What does your mother do on Sundays?|She cooks meals.|Chủ nhật mẹ bạn làm gì?
What does your brother do at the sports centre?|He plays tennis.|Anh bạn làm gì ở trung tâm thể thao?`,`He ___ to the cinema on Saturdays.|goes|go|going|gos|He đi với goes.
She does yoga ___ Sundays.|on|in|of|to|Ngày trong tuần dùng on.
We watch films at the ___.|cinema|swimming pool|farm|hospital|Xem phim ở rạp chiếu phim.
What ___ your sister do on Saturdays?|does|do|is|are|your sister là she nên dùng does.`),
U(4,16,'Weather','Thời tiết','sunny=nắng=☀️;rainy=mưa=🌧️;cloudy=nhiều mây=☁️;windy=nhiều gió=🌬️;bakery=tiệm bánh=🥐;bookshop=hiệu sách=📚;water park=công viên nước;food stall=quầy đồ ăn',`What was the weather like last weekend?|It was sunny.|Cuối tuần trước thời tiết thế nào?
What was the weather like yesterday?|It was rainy.|Hôm qua thời tiết thế nào?
Do you want to go to the water park?|Great! Let's go.|Bạn muốn đi công viên nước không?
Do you want to go to the bakery?|Sorry, I can't.|Bạn muốn đi tiệm bánh không?`,`What ___ the weather like yesterday?|was|is|were|are|yesterday là quá khứ nên dùng was.
It ___ cloudy last weekend.|was|is|were|be|last weekend là quá khứ nên dùng was.
I want ___ go to the bookshop.|to|for|at|in|want to nghĩa là muốn làm gì.
You can buy bread at the ___.|bakery|bookshop|water park|cinema|bakery là tiệm bánh.`),
U(4,17,'In the city','Trong thành phố','stop=dừng lại=🛑;go straight=đi thẳng=⬆️;turn left=rẽ trái=⬅️;turn right=rẽ phải=➡️;turn round=quay lại=↩️;get lost=bị lạc;sign=biển báo;museum=bảo tàng=🏛️',`What does it say?|It says "Stop".|Biển báo nói gì?
How can I get to the museum?|Go straight and turn left.|Tôi đến bảo tàng bằng cách nào?
How can I get to the cinema?|Turn right at the bookshop.|Tôi đến rạp phim bằng cách nào?
Are you lost?|Yes, I am.|Bạn bị lạc à?`,`How can I ___ to the bakery?|get|gets|getting|got|Sau can dùng động từ nguyên mẫu.
Turn ___ at the cinema.|left|straight|stop|lost|turn left là rẽ trái.
What ___ the sign say?|does|do|is|are|the sign là it nên dùng does.
Go ___ and turn right.|straight|stop|see|lost|go straight là đi thẳng.`),
U(4,18,'At the shopping centre','Ở trung tâm mua sắm','behind=ở phía sau;between=ở giữa;near=ở gần;opposite=đối diện;skirt=chân váy;T-shirt=áo phông=👕;shoes=đôi giày=👟;gift shop=cửa hàng quà tặng=🎁',`Where's the bookshop?|It's near the bakery.|Hiệu sách ở đâu?
Where's the gift shop?|It's opposite the cinema.|Cửa hàng quà tặng ở đâu?
How much is the T-shirt?|It's fifty thousand dong.|Cái áo phông bao nhiêu tiền?
How much is the skirt?|It's ninety thousand dong.|Cái chân váy bao nhiêu tiền?`,`How ___ is the skirt?|much|many|old|big|How much hỏi giá tiền.
The bakery is ___ the bookshop and the cinema. (ở giữa)|between|opposite|behind|near|between ... and ... là ở giữa hai nơi.
Where ___ the gift shop?|is|are|do|does|Một cửa hàng thì dùng is.
How much ___ the shoes?|are|is|do|does|shoes là số nhiều nên dùng are.`),
U(4,19,'The animal world','Thế giới động vật','lion=sư tử=🦁;giraffe=hươu cao cổ=🦒;hippo=hà mã=🦛;crocodile=cá sấu=🐊;roar loudly=gầm to;run quickly=chạy nhanh;sing merrily=hót vui vẻ;dance beautifully=múa đẹp',`What are these animals?|They're giraffes.|Đây là những con vật gì?
Why do you like lions?|Because they roar loudly.|Vì sao bạn thích sư tử?
Why do you like birds?|Because they sing merrily.|Vì sao bạn thích chim?
Why do you like peacocks?|Because they dance beautifully.|Vì sao bạn thích công?`,`Tigers run ___.|quickly|quick|quicker|quickest|Bổ nghĩa cho động từ run thì dùng quickly.
___ do you like hippos? - Because they're big.|Why|Where|When|How many|Why hỏi lý do, trả lời Because.
What ___ these animals?|are|is|do|does|these animals là số nhiều nên dùng are.
I like birds ___ they sing merrily.|because|but|so|or|because nghĩa là bởi vì.`),
U(4,20,'At summer camp','Ở trại hè','campfire=lửa trại=🔥;tent=cái lều=⛺;tell a story=kể chuyện;sing songs=hát=🎤;play card games=chơi bài=🃏;put up a tent=dựng lều;take a photo=chụp ảnh=📸;play tug of war=chơi kéo co',`What are they doing?|They're building a campfire.|Các bạn ấy đang làm gì?
What's he doing?|He's telling a story.|Bạn ấy đang làm gì?
What's she doing?|She's taking a photo.|Cô bé đang làm gì?
Are they singing songs?|Yes, they are.|Các bạn ấy đang hát à?`,`They're ___ up a tent.|putting|put|puts|puting|put gấp đôi t rồi thêm ing.
She ___ telling a story.|is|are|am|does|She đi với is.
They ___ playing card games.|are|is|am|do|They đi với are.
What are they doing? - They're ___ songs.|singing|sing|sings|sang|Đang làm thì thêm ing.`)];
const EN={ok:false};/* máy có giọng tiếng Anh thì mới ra câu nghe */
const enPic=w=>w[2]?`<div class="emo" role="img" aria-label="Hình minh hoạ">${w[2]}</div>`:'';
const tile=(ask,ps,sep,ans,o)=>{let t;do t=shuf(ps);while(t.join(sep)==ans);return{kind:'tiles',txt:1,ask,tiles:t,sep,ans,traps:{},...o}};
const enq=u=>l=>{const w=P(u.w),ow=shuf(u.w.filter(x=>x!==w)),pi=w[2]&&u.w.filter(x=>x[2]==w[2]).length==1,done=`${cap(w[0])} nghĩa là ${w[1]}`;
 if(l==1){const k=R(0,EN.ok?4:3);if(k==0)return match('Nối từ với nghĩa.',shuf(u.w).slice(0,4).map(x=>[x[0],x[1]]),'tu',u.w.slice(0,4).map(x=>`${x[0]}: ${x[1]}`));
  if(k==1&&pi)return ch('Hình này là từ nào?',w[0],ow.map(x=>x[0]),'tu',x=>`“${x}” nghĩa là ${u.w.find(y=>y[0]==x)[1]}.`,[done,`Từ đúng: ${w[0]}`],{pic:enPic(w)});
  if(k==4)return ch('Nghe rồi chọn từ em nghe được.',w[0],ow.map(x=>x[0]),'tu','Bấm loa nghe lại, để ý âm đầu và âm cuối.',[`Em vừa nghe: ${w[0]}`,done],{say:w[0]});
  return k==2?ch(`“${w[0]}” nghĩa là gì?`,w[1],ow.map(x=>x[1]),'tu',x=>`“${x}” là ${u.w.find(y=>y[1]==x)[0]}.`,[`Nhớ lại Unit ${u.i}: ${u.n}`,done],{say2:w[0]}):ch(`“${cap(w[1])}” tiếng Anh là gì?`,w[0],ow.map(x=>x[0]),'tu',x=>`“${x}” nghĩa là ${u.w.find(y=>y[0]==x)[1]}.`,[`Nhớ lại Unit ${u.i}: ${u.n}`,done])}
 if(l==2){const k=R(0,2),sp=u.w.filter(x=>/^[a-z]{3,9}$/.test(x[0])),s=P(u.s);if(k==0&&sp.length){const x=P(sp);return tile(`Xếp chữ cái thành từ có nghĩa là “${x[1]}”.`,[...x[0]],'',x[0],{pic:enPic(x),ek:'chinhta',fb:'Đọc thầm từ đó, nhớ chữ cái đầu tiên trước.',steps:[`Bắt đầu bằng chữ ${x[0][0]}`,`${x[1]}: ${x[0]}`]})}
  if(k==1){const f=P(u.f);return fill(f)}
  const yn=/^(Do|Does|Is|Are|Would|Can) /.test(s[0]),o=shuf(UN.filter(x=>x!==u&&x.g==u.g).map(x=>P(x.s.filter(y=>!yn||!/^(Yes|No|Sorry|Great)/.test(y[1])))).filter(Boolean)).slice(0,3).map(x=>x[1]);return ch(`${s[0]}<br><small>${s[2]}</small>`,s[1],o,'cau','Đọc kỹ từ để hỏi: Who, What, Where, How... rồi tìm câu trả lời khớp.',[`${s[0]} nghĩa là: ${s[2]}`,`Trả lời: ${s[1]}`],{say2:s[0]})}
 if(R(0,3)){const s=P(u.s),j=R(0,2),c=P(u.f.filter(f=>!f[0].includes(' - ')&&!f[0].includes('('))||[]),x=j<2||!c?s[j%2]:c[0].replace(/^.*\. /,'').replace('___',c[1]),m=x.match(/^(.*?)([.?!]?)$/),ps=m[1].split(' ');if(ps.length>3&&!/[.,"]/.test(m[1]))return tile(`Xếp các từ thành câu${x==s[0]?` có nghĩa “${s[2]}”`:x==s[1]?` trả lời cho: ${s[0]}`:' đúng.'}`,ps,' ',m[1],{ek:'cau',end:m[2],fb:'Từ viết hoa đứng đầu câu. Câu hỏi thì từ để hỏi đứng trước.',steps:[`Bắt đầu bằng: ${ps[0]}`,x]})}
 return fill(P(u.f))};
const fill=f=>ch(`Chọn từ điền vào chỗ trống:<br>${f[0].replace('___','<b class="hl">&nbsp;...&nbsp;</b>')}`,f[1],f.slice(2,5),'cau',f[5],[f[5],f[0].replace('___',f[1])]);
SUBJ.ta={n:'Tiếng Anh',w:4,3:[],4:[]};
UN.forEach(u=>SUBJ.ta[u.g].push({id:u.g+'E'+u.i,n:u.n,d:`Unit ${u.i}: ${u.vi}`,g:enq(u),u}));
/* câu nhanh cho đường đua, mọi môn trả về {q, o:[...], a: đáp án} */
const fastQ=(key,s)=>{const g=+String(key)[0];if(s=='toan'){const f=fast(g);return{q:f.q,o:f.o.map(F),a:F(f.v)}}
 if(s=='ta'){const ws=unOf(key).flatMap(u=>u.w),w=P(ws),r=R(0,1),o=shuf(ws.filter(x=>x[0]!=w[0]&&x[1]!=w[1])),x=[...new Set(o.map(y=>y[r]))].slice(0,3);return{q:w[1-r],o:shuf([w[r],...x]),a:w[r]}}
 if(R(0,1)){const o=shuf(SP);return{q:'Từ viết đúng?',o:shuf([o[0][0],...o.slice(1,4).map(x=>x[1])]),a:o[0][0]}}const x=P(ANT),r=R(0,1);return{q:`Trái nghĩa: ${x[r]}`,o:shuf([x[1-r],...shuf(ANT.filter(y=>y!==x&&!SYN.some(s=>s.includes(x[1-r])&&(s.includes(y[0]))))).slice(0,3).map(y=>y[0])]),a:x[1-r]}};
