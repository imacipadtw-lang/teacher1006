/* 《Unit 1 · What Day Is Today? 互動簡報》的清單：單字、句型、課文、題目都在這裡。
   要加或改內容，只改這個檔，網頁不用動。照上面一筆的格式複製一行來改。
   這個網頁有配好的錄音：新加的英文要另外配音。 */
const SCENES = [
{title:"Park Güell",zh:"奎爾公園 · 訂票",bg:"ground",els:[["rainbow",160,"12%","8%"],["national_park",150,"60%","22%"],["mobile_phone",90,"38%","48%"],["calendar",80,"8%","52%"]],
 lines:[["nerd_face","Let's go here!","我們去這裡吧！"],["grinning_face_with_big_eyes","OK. Let's book the tickets.","好，我們來訂票。",1],["polar_bear","What day is today?","今天星期幾？"],["smiling_face_with_hearts","It's Friday.","星期五。",1],["grinning_face_with_big_eyes","Friday. Done! Let's go!","星期五，搞定！走吧！"]],
 keys:[["Let's go here!","我們去這裡吧"],["Let's book the tickets.","來訂票"],["Done!","搞定"]]},
{title:"Sagrada Família",zh:"聖家堂",bg:"ground",els:[["church",190,"55%","6%"],["sparkles",80,"80%","4%"],["sun",90,"6%","6%"],["airplane",80,"28%","12%"]],
 lines:[["nerd_face","It's awesome!","好壯觀！"],["polar_bear","Hola.","嗨（西班牙文）",1],["grinning_face_with_big_eyes","Hola.","嗨"],["smiling_face_with_hearts","Let's go watch football.","我們去看足球吧！",1],["nerd_face","Good idea!","好主意！"]],
 keys:[["It's awesome!","好讚、好壯觀"],["Hola.","嗨（西班牙文）"],["Good idea!","好主意"]]},
{title:"Stadium Entrance",zh:"球場入口",bg:"grass",els:[["stadium",200,"50%","6%"],["admission_tickets",100,"10%","40%"],["waving_hand",80,"78%","45%"],["triangular_flag",70,"28%","10%"]],
 lines:[["star-struck","Is it Wednesday today?","今天是星期三嗎？"],["nerd_face","No, it isn't. It's Friday.","不是，今天星期五。",1],["grinning_face_with_big_eyes","TGIF! There's a football game today.","感謝老天是星期五！今天有球賽！"],["smiling_face_with_sunglasses","Have a good time.","玩得開心！",1],["polar_bear","Thank you.","謝謝"]],
 keys:[["TGIF!","Thank goodness it's Friday"],["Have a good time.","玩得開心"],["Thank you.","謝謝"]]},
{title:"GOAL!",zh:"球賽進球",bg:"night",els:[["goal_net",170,"58%","10%"],["soccer_ball",90,"34%","30%"],["fire",80,"22%","14%"],["megaphone",80,"6%","44%"],["popcorn",70,"84%","50%"]],
 lines:[["megaphone","Big G, little o. Go! Go! Go!","大寫 G、小寫 o，衝衝衝！"],["partying_face","GOAL!","進球啦！",1],["polar_bear","Good job!","做得好！"],["star-struck","It's awesome!","太棒了！",1]],
 keys:[["Big G, little o. Go! Go! Go!","加油口號"],["Good job!","做得好"]]}
];

const DLG = [["What day is today?","It's Friday.","Let's go watch football.","Good idea!"],["Is it Wednesday today?","No, it isn't. It's Friday.","TGIF! There's a football game today."],["Let's go here!","OK. Let's book the tickets.","Done! Let's go!"],["Have a good time.","Thank you.","Big G, little o. Go! Go! Go!","Good job!"]];

const ROLES = [["nerd_face","Kate","戴眼鏡女孩 · ①⑥⑩⑫","興奮、聰明","Let's go here! / It's awesome! / No, it isn't. It's Friday."],["grinning_face_with_big_eyes","Teddy","黑髮男孩 · ②⑤⑦⑬","開心、有活力","OK. Let's book the tickets. / TGIF! There's a football game today."],["smiling_face_with_hearts","Amy","金髮女孩 · ④⑨","溫柔、有禮貌","It's Friday. / Let's go watch football."],["star-struck","Ben","紅髮男孩 · ③⑪⑰","好奇、大聲","What day is today? / Is it Wednesday today? / Good job!"],["polar_bear","Snowy","白熊 · ⑧⑮","呆萌、可愛","Hola. / Thank you."],["smiling_face_with_sunglasses","Staff","驗票員＋加油隊 · ⑭⑯","有禮貌 → 超大聲","Have a good time. / Big G, little o. Go! Go! Go!"]];

const ETS = [["ticket","At the stadium gate 🎟","Have a good time. / Thank you."],["church","At a beautiful place ⛪","It's awesome!"],["soccer_ball","Your team scores! ⚽","Good job! / Go! Go! Go!"],["mobile_phone","Booking tickets 📱","Let's book the tickets. / Done!"],["calendar","Friday at last 📅","TGIF!"],["national_park","Choosing where to go 🗺","Let's go here! / Good idea!"]];

const TIPS = {
t1:{h:"開場",time:"1 分鐘",body:`<h4>做法</h4><ul><li>先不要講解，請學生看四個圖示猜「這一課會去哪裡？」</li><li>按右上角選好今天的難度：<span class="lv">基礎</span>只要說出單字、<span class="lv">標準</span>要說完整句、<span class="lv">挑戰</span>還要加一句情境短語。</li></ul><h4>快捷鍵</h4><ul><li>← → 翻頁、<b>T</b> 開關老師提示、<b>F</b> 全螢幕、<b>M</b> 靜音</li></ul>`},
t2:{h:"暖身①　Where are the kids?",time:"2 分鐘",body:`<h4>分組／道具</h4><ul><li>全班搶答，不用道具。</li></ul><h4>做法</h4><ul><li>先唸提示，請學生舉手猜，再請一位學生上台點選。</li><li>點錯會抖動、點對會放彩帶 → 帶全班說 <b>"Spain!"</b> 然後教 <b>"Hola."</b></li></ul><h4>常見錯誤與回饋</h4><ul><li>學生唸成 /spain/ 兩個音節 → 示範 /speɪn/ 一個音節，手掌往前推一次。</li></ul>`},
t3:{h:"暖身②　Days of the Week Chant（TPR）",time:"3 分鐘",body:`<h4>分組／道具</h4><ul><li>全班起立，不用道具，需要音量。</li></ul><h4>做法</h4><ul><li>先點每一天的卡片，示範動作（卡片下方有中文）。</li><li>按 Play Chant：卡片會跟著拍子亮起來，學生邊唸邊做動作。</li><li>唸順了按 Faster! 加速，五年級最愛這個。</li></ul><h4>難度調整</h4><ul><li><span class="lv">基礎</span>只唸單字　<span class="lv">標準</span>唸 "Monday, Mon." 含縮寫　<span class="lv">挑戰</span>唸 "What day is today? It's Monday!"</li></ul><h4>常見錯誤</h4><ul><li>Wednesday 唸出 d → 示範 /ˈwenz.deɪ/，用手遮住 d 字母。</li><li>Tuesday / Thursday 混淆 → 拍手節奏：Tues-day 兩拍、Thurs-day 兩拍，但 Th 要吐舌頭。</li></ul>`},
s1:{h:"輸入①　Park Güell 訂票",time:"2 分鐘",body:`<h4>做法</h4><ul><li>先只看圖（沒有文字），問：「他們在做什麼？」讓學生用中文或英文猜。</li><li>每按一次 Next line 出現一句，全班跟讀一次，注意語調。</li></ul><h4>關鍵短語</h4><ul><li><b>Let's go here!</b>（提議）　<b>Let's book the tickets.</b>（訂票）</li><li><b>What day is today? / It's Friday.</b> 本課核心句型第一次出現，請多讀兩次。</li></ul><h4>常見錯誤</h4><ul><li>"It's Friday today." 不算錯，但先統一用課本句 "It's Friday."</li><li>漏掉 It's 直接說 "Friday" → 回饋語："Good! Full sentence? It's…?"</li></ul>`},
s2:{h:"輸入②　聖家堂",time:"2 分鐘",body:`<h4>做法</h4><ul><li>看圖猜：「女孩看到什麼？她的表情？」引出 <b>It's awesome!</b></li><li>Hola 是西班牙文的 Hi，請學生互相說 Hola 並揮手。</li></ul><h4>關鍵短語</h4><ul><li><b>It's awesome!</b>（讚嘆）　<b>Good idea!</b>（同意提議）</li></ul><h4>常見錯誤</h4><ul><li>awesome 唸成 /ɔːsəm/ 三個音節 → 示範 /ˈɔː.səm/ 兩拍。</li></ul>`},
s3:{h:"輸入③　球場入口",time:"2 分鐘",body:`<h4>做法</h4><ul><li>看圖猜：「紅髮男孩在想什麼？」→ 引出 <b>Is it Wednesday today?</b></li><li>重點是 Yes/No 問句的回答格式：<b>No, it isn't. It's Friday.</b></li><li>TGIF 讓學生猜四個字母各代表什麼，再揭曉。</li></ul><h4>關鍵短語</h4><ul><li><b>Have a good time.</b>（驗票員祝福）→ 回 <b>Thank you.</b></li></ul><h4>常見錯誤</h4><ul><li>回答 "No, it's Friday." 漏掉 it isn't → 可接受，但示範完整版並請學生再說一次。</li></ul>`},
s4:{h:"輸入④　球賽進球",time:"2 分鐘",body:`<h4>做法</h4><ul><li>先放圖，請學生用動作演「進球」；再揭曉 <b>Big G, little o. Go! Go! Go!</b> 全班一起喊。</li><li><b>Good job!</b> 是本課最常用的稱讚語，之後每次活動結束都用它。</li></ul><h4>常見錯誤</h4><ul><li>Go 唸成 "gou" 太重 → 示範 /ɡoʊ/ 嘴型由圓漸小。</li></ul>`},
t8:{h:"引導練習①　Calendar Detective",time:"3 分鐘",body:`<h4>分組／道具</h4><ul><li>全班搶答或分組輪流，不用道具。</li></ul><h4>做法</h4><ul><li>月曆上紅圈的日子就是「今天」。老師問 What day is today?，學生搶答，再按 Show 揭曉。</li><li>按 Next day 換日期，可以無限玩；至少玩 5 輪。</li></ul><h4>難度版本（右上角切換）</h4><ul><li><span class="lv">基礎</span>只要說 "Friday"　<span class="lv">標準</span>要說 "It's Friday."　<span class="lv">挑戰</span>揭曉頁會多一句短語（如 TGIF!），學生要跟著說。</li></ul><h4>常見錯誤</h4><ul><li>看成星期幾的「欄位」數錯 → 請學生用手指從 MON 往右數。</li><li>Saturday / Sunday 混淆 → 提示 Sun 像太陽 ☀。</li></ul>`},
t9:{h:"引導練習②　Yes or No?",time:"3 分鐘",body:`<h4>分組／道具</h4><ul><li>每人一張 Yes/No 舉牌（或 👍👎 手勢）。</li></ul><h4>做法</h4><ul><li>老師唸問句，數 3-2-1，全班同時舉牌，再點 Yes 或 No 揭曉。</li><li>共 6 題，Yes 3 題、No 3 題。No 的題目一定要讓全班說完整的 <b>No, it isn't. It's ___.</b></li></ul><h4>常見錯誤</h4><ul><li>"Yes, it's." → 示範 "Yes, it <b>is</b>." 結尾不能縮寫。</li><li>"No, it isn't Friday." → 引導成兩句："No, it isn't. It's Friday."</li></ul>`},
t10:{h:"引導練習③　Put It in Order",time:"3 分鐘",body:`<h4>分組／道具</h4><ul><li>先全班一起做一題，再分組：每組用平板或輪流上台。</li></ul><h4>做法</h4><ul><li>句子被打亂了，依正確順序一句一句點。點對變綠、點錯會抖動。</li><li>完成後全班分 A/B 兩邊，用角色唸一次。</li><li>New dialogue 換一組對話（共 4 組）。</li></ul><h4>重點</h4><ul><li>問句一定在答句前面；Good idea! 一定接在 Let's… 之後。</li></ul>`},
t11:{h:"引導練習④　Match!",time:"2 分鐘",body:`<h4>做法</h4><ul><li>左邊全名、右邊縮寫，配對成功變綠色。可請 7 位學生輪流上台各配一組。</li><li>提醒：縮寫後面有 <b>一個點</b>，而且都是前三個字母（Tue. / Thu. 特別注意）。</li></ul>`},
t12:{h:"產出①　Game Schedule（資訊差）",time:"4 分鐘",body:`<h4>分組／道具</h4><ul><li>兩人一組。印 A/B 學習單（本頁兩個分頁就是 A/B 版）。</li></ul><h4>做法</h4><ul><li>A 拿有資料的表，B 拿空白表。B 必須問 <b>"What day is the Red vs. Blue game?"</b>，A 回答 <b>"It's Wednesday."</b>，B 填上。</li><li>填完互換角色。</li></ul><h4>難度版本</h4><ul><li><span class="lv">基礎</span>B 只問 "Red vs. Blue?" A 答單字　<span class="lv">標準</span>完整問答　<span class="lv">挑戰</span>B 用 "Is it Monday?" 猜，A 用 Yes/No 回答，猜到為止。</li></ul><h4>常見錯誤</h4><ul><li>B 直接用中文問 → 老師巡視時只回應英文問句。</li></ul>`},
t13:{h:"產出②　Reader's Theater",time:"3 分鐘",body:`<h4>分組／道具</h4><ul><li>六人一組，一人一角，角色牌。</li></ul><h4>做法</h4><ul><li>點角色卡會顯示該角色的台詞和語氣。</li><li>要求「用對的語氣」：Good idea! 要興奮、TGIF! 要歡呼、Have a good time. 要有禮貌。</li><li>每組練 2 分鐘，抽一組上台演，其他組當觀眾用 Good job! 稱讚。</li></ul>`},
t14:{h:"產出③　Make a Cheer!",time:"3 分鐘",body:`<h4>做法</h4><ul><li>先全班喊一次範本：Big G, little o. Go! Go! Go!</li><li>點 WIN / YES / GOAL，或打上組名，系統會自動生成同格式的口號。</li><li>各組編一句，30 秒後輪流表演，聲音最大的組得獎。</li></ul><h4>學習點</h4><ul><li>這是把「字母拼讀」偽裝成遊戲：Big = 大寫、little = 小寫。</li></ul>`},
t15:{h:"產出④　Think and Say 投票",time:"3 分鐘",body:`<h4>做法</h4><ul><li>每人上台點一下自己最喜歡的運動（或老師代點）。</li><li>長條圖會即時長高，下方句子自動變成 <b>"___ is popular in our class."</b></li><li>帶全班唸出來，再問："Football is popular in Spain. What about Taiwan?"</li></ul><h4>延伸</h4><ul><li>可問：Is baseball popular in Taiwan? → Yes, it is.（把本課句型套到新情境）</li></ul>`},
t16:{h:"檢核　Exit Ticket",time:"3 分鐘",body:`<h4>分組／道具</h4><ul><li>每人一張便利貼。</li></ul><h4>做法</h4><ul><li>按 Shuffle 隨機出現一個星期＋一個情境。按 Start 倒數 60 秒。</li><li>學生寫：① 一組問答（What day is today? → It's ___.）② 一句符合情境的短語。</li><li>收回便利貼即可下課；Sample answer 可給學生自我核對。</li></ul><h4>難度版本</h4><ul><li><span class="lv">基礎</span>只寫星期單字　<span class="lv">標準</span>寫完整問答　<span class="lv">挑戰</span>問答＋短語。</li></ul>`},
tL:{h:"引導練習⑤　Listen and Point（聽力辨識）",time:"3 分鐘",body:`<h4>素養對應</h4><ul><li>聽力理解：在不同說話者、不同句型中抓出關鍵字（星期）。這是真實溝通最需要的能力。</li></ul><h4>做法</h4><ul><li>按 Play 會播一句真人語音（角色隨機），學生點對應的那一天。答對自動出下一題。</li><li>Again 可重播。建議全班先玩 3 題，再分組用平板各自玩，比誰先到 10 分。</li></ul><h4>難度版本</h4><ul><li><span class="lv">基礎</span>只唸單字　<span class="lv">標準</span>"It's Friday." / "It's Friday. Let's go!"　<span class="lv">挑戰</span>整段問答或否定句 "No, it isn't. It's Friday."（要從句尾抓答案）</li></ul><h4>常見錯誤</h4><ul><li>Tuesday / Thursday 聽混 → 回放兩次，請學生注意開頭 /t/ 與 /θ/。</li></ul>`},
tP:{h:"產出⑤　Plan a Day in Taiwan（真實任務）",time:"4 分鐘",body:`<h4>素養對應</h4><ul><li>把課文句型遷移到學生自己的生活：用英文規劃「在台灣的一天」，連結文化與自我表達。</li></ul><h4>分組／道具</h4><ul><li>五人一組，不用道具；若有平板每組一台。</li></ul><h4>做法</h4><ul><li>先示範：點 Saturday ＋ night market，按 Say it! 全班跟著唸 "It's Saturday. Let's go to the night market!"</li><li>每組選一天、一件事，上台用英文說出來，並補一句 Daily Talk（Good idea! / It's awesome!）。</li><li>挑戰：組員用 "Is it Sunday?" 猜別組選的日子。</li></ul><h4>回饋語</h4><ul><li>學生只說單字 "Saturday, night market" → "Good! Full sentence? It's…?"</li></ul>`},
tI:{h:"檢核　I can…（自我評量）",time:"2 分鐘",body:`<h4>素養對應</h4><ul><li>學習者自我監控：讓學生判斷自己「會了什麼」，而不是老師單方面評分。</li></ul><h4>做法</h4><ul><li>老師唸一句（點句子會播語音），學生舉手選 😊 完全會 / 🙂 大概會 / 🤔 還要練。</li><li>點臉記錄人數，看哪一項 🤔 最多，下次上課先複習那一項。</li></ul>`},
t17:{h:"總結",time:"2 分鐘",body:`<ul><li>請學生用手指比出今天學到的三件事。</li><li>按 Celebrate! 放彩帶，全班一起說 Good job!</li><li>預告下一課，留一個懸念。</li></ul>`},
t18:{h:"老師備課清單",time:"課前",body:`<ul><li>勾選會存在這台電腦的瀏覽器，下次開啟還在。</li><li>建議課前自己先跑一遍每個互動頁，確認觸控正常。</li></ul>`}
};

const EXTRA = {0:"Oh no, Monday!",1:"Let's go!",2:"Hump day!",3:"Almost Friday!",4:"TGIF!",5:"Have a good time!",6:"Sunday fun day!"};

const YN = [[5,"Monday"],[14,"Thursday"],[9,"Friday"],[2,"Friday"],[24,"Saturday"],[17,"Sunday"]];

const GAMES = [[0,1,"Wednesday"],[2,0,"Friday"],[3,4,"Saturday"],[1,2,"Monday"],[4,0,"Sunday"]];

const PACTS = [["sparkles","go to the night market","夜市"],["baseball","play baseball","打棒球"],["popcorn","watch a movie","看電影"],["national_park","go to the park","公園"],["goggles","go swimming","游泳"],["open_book","read a book","看書"]];

const SPORTS = [["baseball","Baseball","#FF8A3D"],["basketball","Basketball","#FF5C7A"],["badminton","Badminton","#2ECC8A"],["ping_pong","Table tennis","#3DA5FF"]];
