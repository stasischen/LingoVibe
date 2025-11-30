/*
 * ----------------------------------------------------------------------
 * CORE DATA STRUCTURE LingoVibe (FINAL SPEC)
 * ----------------------------------------------------------------------
 *
 * This data file utilizes the Append Mode (courseData.push()) and is designed
 * for Target Language (Korean) vs. Source Language (Traditional Chinese).
 *
 * --- SENTENCE OBJECT FIELDS ---
 * 1. id (Number): Unique ID (e.g. Vocab: 1-999; Grammar: 1001-1097).
 * 2. targetText (String): Target Language Sentence (Korean).
 * 3. sourceText (String): Source Language Sentence (Traditional Chinese).
 * 4. roman (String): Romanization (RETAINED).
 * 5. learningTarget (Object): Core subject for filtering/card display.
 * - ko (String): Target keyword/pattern (e.g., '집' or 'N-입니다').
 * - zh (String): Source translation of the pattern. (CURRENTLY: Chinese)
 * 6. imageUrl (String): Visualization URL. (CURRENTLY: Use "" only).
 * 7. grammarNote (Object): Detailed linguistic explanation (title/content).
 * 8. segments (Array): Word-level breakdown (Punctuation must be in 'word' field).
 */

const courseData = [];

/* Append Mode: Grammar Section */
// #region Grammar

courseData.push({
    category: "文法",
    units: [
        {
            title: "1. 時態",
            sentences: [
                {
                    id: 1001,
                    targetText: "저는 한국 사람입니다. 저는 학생입니다. 여기는 서울입니다.",
                    sourceText: "我是韓國人。我是學生。這裡是首爾。",
                    roman: "Jeo-neun Han-guk saram-imnida. Jeo-neun haksaeng-imnida. Yeogi-neun Seoul-imnida.",
                    learningTarget: {
                        ko: "입니다",
                        zh: "是 (格式體)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N-입니다 (是...)",
                        content: "1. <b>文法重點：</b><span class='hl'>N-입니다</span> (是...)。<br>2. <b>說明：</b>這是最正式的介紹語氣。無論名詞是否有尾音，都接 <span class='hl'>입니다</span>。<br>3. <b>發音：</b>입니다 讀作 [임니다]。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "한국 사람입니다.", reading: "han-guk saram-imnida", meaning: "是韓國人", pos: "名詞+語尾" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "학생입니다.", reading: "haksaeng-imnida", meaning: "是學生", pos: "名詞+語尾" },
                        { word: "여기는", reading: "yeogi-neun", meaning: "這裡是", pos: "代名詞+助詞" },
                        { word: "서울입니다.", reading: "seour-imnida", meaning: "是首爾", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 1002,
                    targetText: "지금 학교에 가요. 거기서 친구를 만나요. 기분이 좋아요.",
                    sourceText: "現在去學校。在那裡見朋友。心情很好。",
                    roman: "Jigeum hakgyo-e gayo. Geogiseo chingu-reul mannayo. Gibun-i joayo.",
                    learningTarget: {
                        ko: "아/어요",
                        zh: "現在式語尾"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-아/어요 (現在式)",
                        content: "1. <b>文法重點：</b><span class='hl'>A/V-아/어요</span> (現在式)。<br>2. <b>變化規則：</b><br>• 母音是 ㅏ, ㅗ ➝ <span class='hl'>아요</span> (가다➝가요, 좋다➝좋아요)。<br>• 其他母音 ➝ <span class='hl'>어요</span>。<br>• 하다 ➝ <span class='hl'>해요</span>。"
                    },
                    segments: [
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "地點" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "거기서", reading: "geogiseo", meaning: "在那裡", pos: "代名詞" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만나요.", reading: "mannayo", meaning: "見面", pos: "動詞" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 1003,
                    targetText: "어제 친구를 만났어요. 우리는 밥을 먹었어요. 정말 재미있었어요.",
                    sourceText: "昨天見了朋友。我們吃了飯。真的很有趣。",
                    roman: "Eoje chingu-reul mannasseoyo. Uri-neun bab-eul meogeosseoyo. Jeongmal jaemiisseosseoyo.",
                    learningTarget: {
                        ko: "았/었어요",
                        zh: "過去式語尾"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-았/었어요 (過去式)",
                        content: "1. <b>文法重點：</b><span class='hl'>A/V-았/었어요</span> (過去式)。<br>2. <b>變化規則：</b><br>• 母音是 ㅏ, ㅗ ➝ <span class='hl'>았어요</span> (만나다➝만났어요)。<br>• 其他母音 ➝ <span class='hl'>었어요</span> (먹다➝먹었어요)。"
                    },
                    segments: [
                        { word: "어제", reading: "eoje", meaning: "昨天", pos: "時間詞" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만났어요.", reading: "mannasseoyo", meaning: "見了", pos: "動詞(過去)" },
                        { word: "우리는", reading: "uri-neun", meaning: "我們", pos: "代名詞+助詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹었어요.", reading: "meogeosseoyo", meaning: "吃了", pos: "動詞(過去)" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "재미있었어요.", reading: "jaemiisseosseoyo", meaning: "有趣", pos: "形容詞(過去)" }
                    ]
                },
                {
                    id: 1004,
                    targetText: "주말에 여행을 갈 거예요. 부산에 갈 거예요. 거기서 사진을 찍을 거예요.",
                    sourceText: "週末打算去旅行。會去釜山。會在那裡拍照。",
                    roman: "Jumal-e yeohaeng-eul gal geoyeyo. Busan-e gal geoyeyo. Geogiseo sajin-eul jjigeul geoyeyo.",
                    learningTarget: {
                        ko: "(으)ㄹ 거예요",
                        zh: "未來計畫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ 거예요 (未來計畫)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ 거예요</span> (未來計畫)。<br>2. <b>接續：</b><br>• 無尾音 (가다) ➝ <span class='hl'>ㄹ 거예요</span>。<br>• 有尾音 (찍다) ➝ <span class='hl'>을 거예요</span>。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "갈 거예요.", reading: "gal geoyeyo", meaning: "打算去", pos: "未來式" },
                        { word: "부산에", reading: "busan-e", meaning: "去釜山", pos: "地點" },
                        { word: "갈 거예요.", reading: "gal geoyeyo", meaning: "會去", pos: "未來式" },
                        { word: "거기서", reading: "geogiseo", meaning: "在那裡", pos: "代名詞" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "찍을 거예요.", reading: "jjigeul geoyeyo", meaning: "會拍", pos: "未來式" }
                    ]
                },
                {
                    id: 1005,
                    targetText: "지금 음악을 듣고 있어요. 밖에 비가 오고 있어요. 친구를 기다리고 있어요.",
                    sourceText: "現在正在聽音樂。外面正在下雨。正在等朋友。",
                    roman: "Jigeum eumag-eul deutgo isseoyo. Bakke bi-ga ogo isseoyo. Chingu-reul gidarigo isseoyo.",
                    learningTarget: {
                        ko: "고 있다",
                        zh: "正在做 (進行式)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-고 있다 (正在做...)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-고 있다</span> (正在做...)。<br>2. <b>注意：</b>不論動詞有沒有尾音，直接加 -고 있다。<br>3. <b>特例：</b>듣다 (聽) 遇到 -고 不用變音，維持 <span class='hl'>듣고</span>。"
                    },
                    segments: [
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "음악을", reading: "eumag-eul", meaning: "音樂", pos: "名詞+助詞" },
                        { word: "듣고 있어요.", reading: "deutgo isseoyo", meaning: "正在聽", pos: "進行式" },
                        { word: "밖에", reading: "bakke", meaning: "外面", pos: "地點" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "오고 있어요.", reading: "ogo isseoyo", meaning: "正在下", pos: "進行式" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "기다리고 있어요.", reading: "gidarigo isseoyo", meaning: "正在等", pos: "進行式" }
                    ]
                }
            ]
        },
        {
            title: "2. 否定形態",
            sentences: [
                {
                    id: 1006,
                    targetText: "저는 학생이 아닙니다. 회사원입니다. 이것은 제 책이 아닙니다.",
                    sourceText: "我不是學生，是職員。這不是我的書。",
                    roman: "Jeo-neun haksaeng-i animnida, hoesawon-imnida. Igeos-eun je chaeg-i animnida.",
                    learningTarget: {
                        ko: "이/가 아니다",
                        zh: "不是 (名詞否定)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N이/가 아니다 (名詞否定)",
                        content: "1. <b>文法重點：</b><span class='hl'>N이/가 아니다</span> (名詞否定：不是...)。<br>2. <b>接續：</b><br>• 有尾音 (학생) ➝ <span class='hl'>이</span> 아니다。<br>• 無尾音 (우유) ➝ <span class='hl'>가</span> 아니다。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "학생이", reading: "haksaeng-i", meaning: "學生", pos: "名詞+助詞" },
                        { word: "아닙니다.", reading: "animnida", meaning: "不是", pos: "形容詞" },
                        { word: "회사원입니다.", reading: "hoesawon-imnida", meaning: "是公司職員", pos: "名詞+語尾" },
                        { word: "이것은", reading: "igeos-eun", meaning: "這個", pos: "代名詞+助詞" },
                        { word: "제 책이", reading: "je chaeg-i", meaning: "我的書", pos: "複合名詞+助詞" },
                        { word: "아닙니다.", reading: "animnida", meaning: "不是", pos: "形容詞" }
                    ]
                },
                {
                    id: 1007,
                    targetText: "저는 커피를 안 마셔요. 오늘 학교에 안 가요. 기분이 안 좋아요.",
                    sourceText: "我不喝咖啡。今天不去學校。心情不好。",
                    roman: "Jeo-neun keopi-reul an masyeoyo. Oneul hakgyo-e an gayo. Gibun-i an joayo.",
                    learningTarget: {
                        ko: "안",
                        zh: "不 (短否定)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "안 V/A (短否定)",
                        content: "1. <b>文法重點：</b><span class='hl'>안 V/A</span> (短否定)。<br>2. <b>位置：</b>放在動詞或形容詞「前面」。<br>3. <b>語義：</b>表達主觀意願「不想做」或單純事實。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "마셔요.", reading: "masyeoyo", meaning: "喝", pos: "動詞" },
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "地點" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 1008,
                    targetText: "오늘은 덥지 않아요. 이 옷은 비싸지 않아요. 저는 김치를 먹지 않아요.",
                    sourceText: "今天不熱。這衣服不貴。我不吃泡菜。",
                    roman: "Oneur-eun deopji anayo. I os-eun bissaji anayo. Jeo-neun gimchi-reul meokji anayo.",
                    learningTarget: {
                        ko: "지 않다",
                        zh: "不 (長否定)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V/A-지 않다 (長否定)",
                        content: "1. <b>文法重點：</b><span class='hl'>V/A-지 않다</span> (長否定)。<br>2. <b>接續：</b>直接接在語幹後面，不論有無尾音。<br>3. <b>比較：</b>比「안」稍微正式一點。"
                    },
                    segments: [
                        { word: "오늘은", reading: "oneur-eun", meaning: "今天", pos: "時間詞" },
                        { word: "덥지 않아요.", reading: "deopji anayo", meaning: "不熱", pos: "形容詞+否定" },
                        { word: "이 옷은", reading: "i os-eun", meaning: "這衣服", pos: "名詞+助詞" },
                        { word: "비싸지 않아요.", reading: "bissaji anayo", meaning: "不貴", pos: "形容詞+否定" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "김치를", reading: "gimchi-reul", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "먹지 않아요.", reading: "meokji anayo", meaning: "不吃", pos: "動詞+否定" }
                    ]
                },
                {
                    id: 1009,
                    targetText: "저는 요리를 잘 못해요. 팔이 아파서 요리를 못 해요. 바빠서 못 갔어요.",
                    sourceText: "我不太會做料理(不擅長)。因為手受傷，無法做料理。太忙了沒能去。",
                    roman: "Jeo-neun yori-reul jal mothaeyo. Par-i apaseo yori-reul mot haeyo. Bappaseo mot gasseoyo.",
                    learningTarget: {
                        ko: "못",
                        zh: "無法/不擅長 (能力否定)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "못 V (能力否定)",
                        content: "1. <b>文法重點：</b><span class='hl'>못 V</span> (能力否定)。<br>2. <b>書寫區別：</b><span class='hl'>못하다</span> (黏在一起=不擅長) vs <span class='hl'>못 하다</span> (分開=無法做)。<br>3. <b>口語區別：</b>表示「不擅長」時，習慣前面加 <span class='hl'>잘</span> (比如：잘 못해요)，聽起來比較自然。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "잘 못해요.", reading: "jal mothaeyo", meaning: "不太會/不擅長", pos: "副詞+形容詞" },
                        { word: "팔이", reading: "par-i", meaning: "手臂", pos: "名詞+助詞" },
                        { word: "아파서", reading: "apaseo", meaning: "因為痛", pos: "形容詞+連接" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "못", reading: "mot", meaning: "無法", pos: "否定副詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" },
                        { word: "바빠서", reading: "bappaseo", meaning: "因為忙", pos: "形容詞+連接" },
                        { word: "못", reading: "mot", meaning: "無法", pos: "否定副詞" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去(過去式)", pos: "動詞" }
                    ]
                }
            ]
        },
        {
            title: "3. 助詞",
            sentences: [
                {
                    id: 1010,
                    targetText: "비가 와요. 날씨가 좋아요. 동생이 있어요.",
                    sourceText: "正在下雨。天氣很好。我有弟弟。",
                    roman: "Bi-ga wayo. Nalssi-ga joayo. Dongsaeng-i isseoyo.",
                    learningTarget: {
                        ko: "이/가",
                        zh: "主格助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N이/가 (主格助詞)",
                        content: "1. <b>文法重點：</b><span class='hl'>N이/가</span> (主格助詞)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>가</span> (비가)，有尾音接 <span class='hl'>이</span> (동생이)。<br>3. <b>功能：</b>標示句子的主詞，通常用於描述新訊息。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "와요.", reading: "wayo", meaning: "下/來", pos: "動詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" },
                        { word: "동생이", reading: "dongsaeng-i", meaning: "弟妹", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 1011,
                    targetText: "저는 학생입니다. 이것은 사과예요. 내일은 제 생일이에요.",
                    sourceText: "我是學生。這是蘋果。明天是我的生日。",
                    roman: "Jeo-neun haksaeng-imnida. Igeos-eun sagwa-yeyo. Naeir-eun je saengir-ieyo.",
                    learningTarget: {
                        ko: "은/는",
                        zh: "主題助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N은/는 (主題助詞)",
                        content: "1. <b>文法重點：</b><span class='hl'>N은/는</span> (主題助詞)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>는</span> (저는)，有尾音接 <span class='hl'>은</span> (이것은)。<br>3. <b>功能：</b>標示句子的主題，或用於兩者之間的對比。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "학생입니다.", reading: "haksaeng-imnida", meaning: "是學生", pos: "名詞+語尾" },
                        { word: "이것은", reading: "igeos-eun", meaning: "這個", pos: "代名詞+助詞" },
                        { word: "사과예요.", reading: "sagwa-yeyo", meaning: "是蘋果", pos: "名詞+語尾" },
                        { word: "내일은", reading: "naeir-eun", meaning: "明天", pos: "時間詞+助詞" },
                        { word: "제 생일이에요.", reading: "je saengir-ieyo", meaning: "是我的生日", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 1012,
                    targetText: "밥을 먹어요. 커피를 마셔요. 영화를 좋아해요.",
                    sourceText: "我吃飯。喝咖啡。喜歡電影。",
                    roman: "Bab-eul meogeoyo. Keopi-reul masyeoyo. Yeonghwa-reul joahaeyo.",
                    learningTarget: {
                        ko: "을/를",
                        zh: "受格助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N을/를 (受格助詞)",
                        content: "1. <b>文法重點：</b><span class='hl'>N을/를</span> (受格助詞)。<br>2. <b>接續：</b>有尾音接 <span class='hl'>을</span> (밥을)，無尾音接 <span class='hl'>를</span> (커피를)。<br>3. <b>功能：</b>標示動作的接受者（受詞）。"
                    },
                    segments: [
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "마셔요.", reading: "masyeoyo", meaning: "喝", pos: "動詞" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 1013,
                    targetText: "빵과 우유를 샀어요. 친구랑 같이 갔어요. 딸기하고 바나나를 좋아해요.",
                    sourceText: "買了麵包和牛奶。跟朋友一起去。喜歡草莓和香蕉。",
                    roman: "Ppang-gwa uyu-reul sasseoyo. Chingu-rang gachi gasseoyo. Ttalgi-hago banana-reul joahaeyo.",
                    learningTarget: {
                        ko: "와/과/하고/(이)랑",
                        zh: "和/跟"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N와/과, 하고, (이)랑 (和/跟)",
                        content: "1. <b>文法重點：</b><span class='hl'>N와/과, 하고, (이)랑</span> (和/跟)。<br>2. <b>用法：</b><span class='hl'>와/과</span> 較正式 (無尾音와/有尾音과)；<span class='hl'>하고</span> 口語通用；<span class='hl'>(이)랑</span> 也是口語 (有尾音이랑/無尾音랑)。"
                    },
                    segments: [
                        { word: "빵과", reading: "ppang-gwa", meaning: "麵包和", pos: "名詞+助詞" },
                        { word: "우유를", reading: "uyu-reul", meaning: "牛奶", pos: "名詞+助詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" },
                        { word: "친구랑", reading: "chingu-rang", meaning: "跟朋友", pos: "名詞+助詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "딸기하고", reading: "ttalgi-hago", meaning: "草莓和", pos: "名詞+助詞" },
                        { word: "바나나를", reading: "banana-reul", meaning: "香蕉", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 1014,
                    targetText: "이것은 저의 가방이에요. 저것은 선생님의 책이에요. 마리 씨의 사진을 봤어요?",
                    sourceText: "這是我的包包。那是老師的書。看過瑪麗的照片嗎？",
                    roman: "Igeos-eun jeo-ui gabang-ieyo. Jeogeos-eun seonsaengnim-ui chaeg-ieyo. Mari ssi-ui sajin-eul bwasseoyo.",
                    learningTarget: {
                        ko: "의",
                        zh: "的 (所有格)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N의 (所有格)",
                        content: "1. <b>文法重點：</b><span class='hl'>N의</span> (所有格：...的)。<br>2. <b>發音：</b>의 作為助詞時，發音為 <span class='hl'>[에]</span>。<br>3. <b>縮寫：</b>저의 縮寫為 <span class='hl'>제</span>，나의 縮寫為 <span class='hl'>내</span>。"
                    },
                    segments: [
                        { word: "이것은", reading: "igeos-eun", meaning: "這個", pos: "代名詞+助詞" },
                        { word: "저의", reading: "jeo-ui", meaning: "我的", pos: "代名詞+助詞" },
                        { word: "가방이에요.", reading: "gabang-ieyo", meaning: "是包包", pos: "名詞+語尾" },
                        { word: "저것은", reading: "jeogeos-eun", meaning: "那個", pos: "代名詞+助詞" },
                        { word: "선생님의", reading: "seonsaengnim-ui", meaning: "老師的", pos: "名詞+助詞" },
                        { word: "책이에요.", reading: "chaeg-ieyo", meaning: "是書", pos: "名詞+語尾" },
                        { word: "마리 씨의", reading: "mari ssi-ui", meaning: "瑪麗的", pos: "名詞+助詞" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "봤어요?", reading: "bwasseoyo", meaning: "看過嗎", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 1015,
                    targetText: "책상 위에 책이 있어요. 9시에 학교에 가요. 주말에 등산을 가요.",
                    sourceText: "書桌上有書。9點去學校。週末去登山。",
                    roman: "Chaeksang wi-e chaeg-i isseoyo. Ahop-si-e hakgyo-e gayo. Jumal-e deungsan-eul gayo.",
                    learningTarget: {
                        ko: "에",
                        zh: "時間/地點/方向助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N에 (時間/地點/方向)",
                        content: "1. <b>文法重點：</b><span class='hl'>N에</span> (時間/地點/方向)。<br>2. <b>用法：</b>表示存在的地點 (接있다)、移動的目的地 (接가다)、或發生的時間點。<br>3. <b>注意：</b>昨天、今天、明天等時間詞不加 에。"
                    },
                    segments: [
                        { word: "책상", reading: "chaeksang", meaning: "書桌", pos: "名詞" },
                        { word: "위에", reading: "wi-e", meaning: "上面", pos: "方位詞" },
                        { word: "책이", reading: "chaeg-i", meaning: "書", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有/在", pos: "形容詞" },
                        { word: "9시에", reading: "ahop-si-e", meaning: "在9點", pos: "時間詞" },
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "目的地" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "등산을", reading: "deungsan-eul", meaning: "登山", pos: "名詞+助詞" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 1016,
                    targetText: "도서관에서 공부해요. 카페에서 친구를 만났어요. 집에서 일해요.",
                    sourceText: "在圖書館唸書。在咖啡廳見了朋友。在家工作。",
                    roman: "Doseogwan-eseo gongbuhaeyo. Kape-eseo chingu-reul mannasseoyo. Jib-eseo ilhaeyo.",
                    learningTarget: {
                        ko: "에서",
                        zh: "動作場所助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N에서 (動作場所)",
                        content: "1. <b>文法重點：</b><span class='hl'>N에서</span> (動作場所)。<br>2. <b>區別：</b><span class='hl'>에</span> 是靜態存在 (在家)，<span class='hl'>에서</span> 是動態行為 (在家做某事)。"
                    },
                    segments: [
                        { word: "도서관에서", reading: "doseogwan-eseo", meaning: "在圖書館", pos: "場所" },
                        { word: "공부해요.", reading: "gongbuhaeyo", meaning: "唸書", pos: "動詞" },
                        { word: "카페에서", reading: "kape-eseo", meaning: "在咖啡廳", pos: "場所" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만났어요.", reading: "mannasseoyo", meaning: "見了", pos: "動詞(過去)" },
                        { word: "집에서", reading: "jib-eseo", meaning: "在家", pos: "場所" },
                        { word: "일해요.", reading: "ilhaeyo", meaning: "工作", pos: "動詞" }
                    ]
                },
                {
                    id: 1017,
                    targetText: "집에서 학교까지 걸었어요. 점심시간은 1시부터 2시까지예요. 여기서 저기까지 읽으세요.",
                    sourceText: "從家走到學校。午餐時間是從1點到2點。請從這裡讀到那裡。",
                    roman: "Jib-eseo hakgyo-kkaji georeosseoyo. Jeomsimsigan-eun hansi-buteo dusi-kkaji-yeyo. Yeogiseo jeogi-kkaji ilgeuseyo.",
                    learningTarget: {
                        ko: "에서/부터 ~까지",
                        zh: "從...到..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "~에서/부터 ~까지 (從...到...)",
                        content: "1. <b>文法重點：</b><span class='hl'>~에서/부터 ~까지</span> (從...到...)。<br>2. <b>用法：</b>地點起點用 <span class='hl'>에서</span>，時間起點用 <span class='hl'>부터</span>。終點都用 <span class='hl'>까지</span>。"
                    },
                    segments: [
                        { word: "집에서", reading: "jib-eseo", meaning: "從家", pos: "起點" },
                        { word: "학교까지", reading: "hakgyo-kkaji", meaning: "到學校", pos: "終點" },
                        { word: "걸었어요.", reading: "georeosseoyo", meaning: "走路", pos: "動詞(過去)" },
                        { word: "점심시간은", reading: "jeomsimsigan-eun", meaning: "午餐時間", pos: "名詞+助詞" },
                        { word: "1시부터", reading: "hansi-buteo", meaning: "從1點", pos: "時間起點" },
                        { word: "2시까지예요.", reading: "dusi-kkaji-yeyo", meaning: "到2點", pos: "時間終點" },
                        { word: "여기서", reading: "yeogiseo", meaning: "從這裡", pos: "起點" },
                        { word: "저기까지", reading: "jeogi-kkaji", meaning: "到那裡", pos: "終點" },
                        { word: "읽으세요.", reading: "ilgeuseyo", meaning: "請讀", pos: "請求句型" }
                    ]
                },
                {
                    id: 1018,
                    targetText: "친구에게 선물을 주었어요. 선생님께 전화를 했어요. 동생한테 편지를 보냈어요.",
                    sourceText: "給朋友禮物。打電話給老師。寄信給弟弟。",
                    roman: "Chingu-ege seonmur-eul jueosseoyo. Seonsaengnim-kke jeonhwa-reul haesseoyo. Dongsaeng-hante pyeonji-reul bonaesseoyo.",
                    learningTarget: {
                        ko: "에게/한테/께",
                        zh: "給/向 (對象助詞)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N에게/한테/께 (給/向...)",
                        content: "1. <b>文法重點：</b><span class='hl'>N에게/한테/께</span> (給/向...)。<br>2. <b>區別：</b><span class='hl'>에게</span> 是書面或一般用法；<span class='hl'>한테</span> 是口語用法；<span class='hl'>께</span> 是敬語用法。"
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "주었어요.", reading: "jueosseoyo", meaning: "給了", pos: "動詞(過去)" },
                        { word: "선생님께", reading: "seonsaengnim-kke", meaning: "給老師(敬語)", pos: "對象助詞" },
                        { word: "전화를", reading: "jeonhwa-reul", meaning: "電話", pos: "名詞+助詞" },
                        { word: "했어요.", reading: "haesseoyo", meaning: "打了/做了", pos: "動詞(過去)" },
                        { word: "동생한테", reading: "dongsaeng-hante", meaning: "給弟弟", pos: "對象助詞" },
                        { word: "편지를", reading: "pyeonji-reul", meaning: "信", pos: "名詞+助詞" },
                        { word: "보냈어요.", reading: "bonaesseoyo", meaning: "寄了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 1019,
                    targetText: "저는 한국 사람이에요. 제 친구도 한국 사람이에요. 사과를 좋아해요. 수박도 좋아해요.",
                    sourceText: "我是韓國人，朋友也是韓國人。喜歡蘋果，也喜歡西瓜。",
                    roman: "Jeo-neun Han-guk saram-ieyo. Je chingu-do Han-guk saram-ieyo. Sagwa-reul joahaeyo. Subak-do joahaeyo.",
                    learningTarget: {
                        ko: "도",
                        zh: "也"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N도 (也)",
                        content: "1. <b>文法重點：</b><span class='hl'>N도</span> (也)。<br>2. <b>用法：</b>直接取代主格 (이/가) 或受格 (을/를) 助詞。<br>3. <b>例句：</b>친구가 (X) ➝ 친구도 (O)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "한국 사람이에요.", reading: "han-guk saram-ieyo", meaning: "是韓國人", pos: "名詞+語尾" },
                        { word: "제 친구도", reading: "je chingu-do", meaning: "我朋友也", pos: "名詞+助詞" },
                        { word: "한국 사람이에요.", reading: "han-guk saram-ieyo", meaning: "是韓國人", pos: "名詞+語尾" },
                        { word: "사과를", reading: "sagwa-reul", meaning: "蘋果", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" },
                        { word: "수박도", reading: "subak-do", meaning: "西瓜也", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 1020,
                    targetText: "5분만 기다리세요. 물만 마셨어요. 교실에 저만 있어요.",
                    sourceText: "只要5分鐘。只喝了水。教室裡只有我。",
                    roman: "Obun-man gidariseyo. Mul-man masyeosseoyo. Gyosil-e jeo-man isseoyo.",
                    learningTarget: {
                        ko: "만",
                        zh: "只 (Only)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N만 (只/Only)",
                        content: "1. <b>文法重點：</b><span class='hl'>N만</span> (只/Only)。<br>2. <b>接續：</b>直接接在名詞後，不論有無尾音。<br>3. <b>功能：</b>強調「沒有別的，只有這個」。"
                    },
                    segments: [
                        { word: "5분만", reading: "obun-man", meaning: "只有5分鐘", pos: "數量+助詞" },
                        { word: "기다리세요.", reading: "gidariseyo", meaning: "請等", pos: "請求句" },
                        { word: "물만", reading: "mul-man", meaning: "只(有)水", pos: "名詞+助詞" },
                        { word: "마셨어요.", reading: "masyeosseoyo", meaning: "喝了", pos: "動詞(過去)" },
                        { word: "교실에", reading: "gyosil-e", meaning: "在教室", pos: "地點" },
                        { word: "저만", reading: "jeo-man", meaning: "只有我", pos: "代名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有/在", pos: "形容詞" }
                    ]
                },
                {
                    id: 1021,
                    targetText: "천 원밖에 없어요. 한 명밖에 안 왔어요. 한국어밖에 몰라요.",
                    sourceText: "只剩1000韓元。只來了一個人。除了韓語什麼都不會。",
                    roman: "Cheon won-bakke eopseoyo. Han myeong-bakke an wasseoyo. Hangugeo-bakke mollayo.",
                    learningTarget: {
                        ko: "밖에",
                        zh: "只/除了...之外 (否定)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N밖에 (只... + 否定)",
                        content: "1. <b>文法重點：</b><span class='hl'>N밖에</span> (只/Only + 否定)。<br>2. <b>限制：</b>句尾一定要接<b>否定詞</b> (없다, 안, 모르다)。<br>3. <b>語氣：</b>比 N만 更強調「太少、不夠」的遺憾。"
                    },
                    segments: [
                        { word: "천 원밖에", reading: "cheon won-bakke", meaning: "除了1千元之外", pos: "名詞+助詞" },
                        { word: "없어요.", reading: "eopseoyo", meaning: "沒有", pos: "形容詞" },
                        { word: "한 명밖에", reading: "han myeong-bakke", meaning: "除了一名之外", pos: "數量+助詞" },
                        { word: "안", reading: "an", meaning: "沒", pos: "否定副詞" },
                        { word: "왔어요.", reading: "wasseoyo", meaning: "來", pos: "動詞(過去)" },
                        { word: "한국어밖에", reading: "hangugeo-bakke", meaning: "除了韓語之外", pos: "名詞+助詞" },
                        { word: "몰라요.", reading: "mollayo", meaning: "不知道/不會", pos: "動詞" }
                    ]
                },
                {
                    id: 1022,
                    targetText: "오른쪽으로 가세요. 지하철로 가요. 가위로 자르세요.",
                    sourceText: "請往右邊走。搭地鐵去。用剪刀剪。",
                    roman: "Oreunjjog-euro gaseyo. Jihacheollo gayo. Gawi-ro jareuseyo.",
                    learningTarget: {
                        ko: "(으)로",
                        zh: "方向/手段/工具"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N(으)로 (方向/手段/工具)",
                        content: "1. <b>文法重點：</b><span class='hl'>N(으)로</span> (方向/手段/工具)。<br>2. <b>接續：</b>除ㄹ以外的有尾音接 <span class='hl'>으로</span>；無尾音或ㄹ尾音接 <span class='hl'>로</span>。<br>3. <b>功能：</b>表示往哪裡去，或用什麼工具做。"
                    },
                    segments: [
                        { word: "오른쪽으로", reading: "oreunjjog-euro", meaning: "往右邊", pos: "方向助詞" },
                        { word: "가세요.", reading: "gaseyo", meaning: "請走", pos: "請求句" },
                        { word: "지하철로", reading: "jihacheollo", meaning: "搭地鐵", pos: "手段助詞" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "가위로", reading: "gawi-ro", meaning: "用剪刀", pos: "工具助詞" },
                        { word: "자르세요.", reading: "jareuseyo", meaning: "請剪", pos: "請求句" }
                    ]
                },
                {
                    id: 1023,
                    targetText: "커피나 차를 마셔요. 주말에 등산이나 수영을 해요. 버스나 지하철을 타요.",
                    sourceText: "喝咖啡或茶。週末去登山或游泳。搭巴士或地鐵。",
                    roman: "Keopi-na cha-reul masyeoyo. Jumal-e deungsan-ina suyeong-eul haeyo. Beoseu-na jihacheor-eul tayo.",
                    learningTarget: {
                        ko: "(이)나",
                        zh: "或者/列舉"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N(이)나 (或者/列舉)",
                        content: "1. <b>文法重點：</b><span class='hl'>N(이)나</span> (或者/列舉)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>나</span> (커피나)，有尾音接 <span class='hl'>이나</span> (등산이나)。<br>3. <b>功能：</b>表示二選一，或<b>列舉</b>多個可行的選項。"
                    },
                    segments: [
                        { word: "커피나", reading: "keopi-na", meaning: "咖啡或", pos: "名詞+助詞" },
                        { word: "차를", reading: "cha-reul", meaning: "茶", pos: "名詞+助詞" },
                        { word: "마셔요.", reading: "masyeoyo", meaning: "喝", pos: "動詞" },
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "등산이나", reading: "deungsan-ina", meaning: "登山或", pos: "名詞+助詞" },
                        { word: "수영을", reading: "suyeong-eul", meaning: "游泳", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" },
                        { word: "버스나", reading: "beoseu-na", meaning: "公車或", pos: "名詞+助詞" },
                        { word: "지하철을", reading: "jihacheor-eul", meaning: "地鐵", pos: "名詞+助詞" },
                        { word: "타요.", reading: "tayo", meaning: "搭乘", pos: "動詞" }
                    ]
                },
                {
                    id: 1024,
                    targetText: "맥주를 5병이나 마셨어요. 1시간이나 기다렸어요. 10개나 있어요?",
                    sourceText: "喝了5瓶啤酒。等了1個小時。有10個嗎？",
                    roman: "Maejju-reul daseot-byeong-ina masyeosseoyo. Han-sigan-ina gidaryeosseoyo. Yeol-gae-na isseoyo?",
                    learningTarget: {
                        ko: "(이)나",
                        zh: "竟然有...之多 (數量驚訝)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N(이)나 (數量/驚訝)",
                        content: "1. <b>文法重點：</b><span class='hl'>N(이)나</span> (數量/驚訝)。<br>2. <b>語義：</b>表示數量「多於預期」，帶有驚訝語氣（竟然有...之多）。<br>3. <b>比較：</b>N밖에 是嫌太少，N(이)나 是嫌太多。"
                    },
                    segments: [
                        { word: "맥주를", reading: "maekju-reul", meaning: "啤酒", pos: "名詞+助詞" },
                        { word: "5병이나", reading: "daseot-byeong-ina", meaning: "5瓶之多", pos: "量詞+助詞" },
                        { word: "마셨어요.", reading: "masyeosseoyo", meaning: "喝了", pos: "動詞(過去)" },
                        { word: "1시간이나", reading: "han-sigan-ina", meaning: "長達1小時", pos: "時間+助詞" },
                        { word: "기다렸어요.", reading: "gidaryeosseoyo", meaning: "等了", pos: "動詞(過去)" },
                        { word: "10개나", reading: "yeol-gae-na", meaning: "有10個這麼多", pos: "量詞+助詞" },
                        { word: "있어요?", reading: "isseoyo", meaning: "有嗎", pos: "形容詞" }
                    ]
                },
                {
                    id: 1025,
                    targetText: "1시쯤 만나요. 30분쯤 걸려요. 5000원쯤 해요.",
                    sourceText: "大約1點見面。大約30分鐘。大概5000韓元。",
                    roman: "Hansi-jjeum mannayo. Samsip-bun-jjeum geollyeoyo. Ocheon-won-jjeum haeyo.",
                    learningTarget: {
                        ko: "쯤",
                        zh: "大約"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N쯤 (大約)",
                        content: "1. <b>文法重點：</b><span class='hl'>N쯤</span> (大約)。<br>2. <b>接續：</b>直接接在名詞後。<br>3. <b>發音：</b>쯤 發緊音 [쯩]。"
                    },
                    segments: [
                        { word: "1시쯤", reading: "hansi-jjeum", meaning: "1點左右", pos: "時間+助詞" },
                        { word: "만나요.", reading: "mannayo", meaning: "見面", pos: "動詞" },
                        { word: "30분쯤", reading: "samsip-bun-jjeum", meaning: "大約30分", pos: "時間+助詞" },
                        { word: "걸려요.", reading: "geollyeoyo", meaning: "花費(時間)", pos: "動詞" },
                        { word: "5000원쯤", reading: "ocheon-won-jjeum", meaning: "大約5千元", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "是/做", pos: "動詞" }
                    ]
                },
                {
                    id: 1026,
                    targetText: "천사처럼 착해요. 영화배우같이 멋있어요. 가수처럼 노래해요.",
                    sourceText: "像天使一樣善良。像電影演員一樣帥。像歌手一樣唱歌。",
                    roman: "Cheonsa-cheoreom chakaeyo. Yeonghwabaeu-gachi meosisseoyo. Gasu-cheoreom noraehaeyo.",
                    learningTarget: {
                        ko: "처럼/같이",
                        zh: "像...一樣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N처럼 / N같이 (像...一樣)",
                        content: "1. <b>文法重點：</b><span class='hl'>N처럼 / N같이</span> (像...一樣)。<br>2. <b>用法：</b><span class='hl'>처럼</span> 和 <span class='hl'>같이</span> 意思完全相同，可互換。<br>3. <b>發音：</b>같이 讀作 [가치]。"
                    },
                    segments: [
                        { word: "천사처럼", reading: "cheonsa-cheoreom", meaning: "像天使一樣", pos: "名詞+助詞" },
                        { word: "착해요.", reading: "chakaeyo", meaning: "善良", pos: "形容詞" },
                        { word: "영화배우같이", reading: "yeonghwabaeu-gachi", meaning: "像電影演員一樣", pos: "名詞+助詞" },
                        { word: "멋있어요.", reading: "meosisseoyo", meaning: "帥氣", pos: "形容詞" },
                        { word: "가수처럼", reading: "gasu-cheoreom", meaning: "像歌手一樣", pos: "名詞+助詞" },
                        { word: "노래해요.", reading: "noraehaeyo", meaning: "唱歌", pos: "動詞" }
                    ]
                },
                {
                    id: 1027,
                    targetText: "비행기가 기차보다 빨라요. 여름이 봄보다 더워요. 제가 동생보다 커요.",
                    sourceText: "飛機比火車快。夏天比春天熱。我比弟弟高。",
                    roman: "Bihaenggi-ga gicha-bodappallayo. Yeoreum-i bom-boda deowoyo. Je-ga dongsaeng-boda keoyo.",
                    learningTarget: {
                        ko: "보다",
                        zh: "比...更"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N보다 (比...更)",
                        content: "1. <b>文法重點：</b><span class='hl'>N보다</span> (比...更)。<br>2. <b>位置：</b>接在「被比較」的對象後面（比A ➝ A보다）。<br>3. <b>搭配：</b>常與 더 (更) 一起使用。"
                    },
                    segments: [
                        { word: "비행기가", reading: "bihaenggi-ga", meaning: "飛機", pos: "名詞+助詞" },
                        { word: "기차보다", reading: "gicha-boda", meaning: "比火車", pos: "比較助詞" },
                        { word: "빨라요.", reading: "ppallayo", meaning: "快", pos: "形容詞" },
                        { word: "여름이", reading: "yeoreum-i", meaning: "夏天", pos: "名詞+助詞" },
                        { word: "봄보다", reading: "bom-boda", meaning: "比春天", pos: "比較助詞" },
                        { word: "더워요.", reading: "deowoyo", meaning: "熱", pos: "形容詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "동생보다", reading: "dongsaeng-boda", meaning: "比弟弟", pos: "比較助詞" },
                        { word: "커요.", reading: "keoyo", meaning: "大/高", pos: "形容詞" }
                    ]
                },
                {
                    id: 1028,
                    targetText: "일요일마다 교회에 가요. 나라마다 달라요. 이틀마다 약을 먹어요.",
                    sourceText: "每個星期日去教會。每個國家都不一樣。每兩天吃一次藥。",
                    roman: "Iryoil-mada gyohoe-e gayo. Nara-mada dallayo. Iteul-mada yag-eul meogeoyo.",
                    learningTarget: {
                        ko: "마다",
                        zh: "每..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N마다 (每...)",
                        content: "1. <b>文法重點：</b><span class='hl'>N마다</span> (每...)。<br>2. <b>接續：</b>直接接在名詞後。<br>3. <b>同義：</b>N마다 = 매 N (例如：일요일마다 = 매주 일요일)。"
                    },
                    segments: [
                        { word: "일요일마다", reading: "iryoil-mada", meaning: "每星期日", pos: "時間+助詞" },
                        { word: "교회에", reading: "gyohoe-e", meaning: "去教會", pos: "目的地" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "나라마다", reading: "nara-mada", meaning: "每個國家", pos: "名詞+助詞" },
                        { word: "달라요.", reading: "dallayo", meaning: "不同", pos: "形容詞" },
                        { word: "이틀마다", reading: "iteul-mada", meaning: "每兩天", pos: "時間+助詞" },
                        { word: "약을", reading: "yag-eul", meaning: "藥", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法",
    units: [
        {
            title: "4. 列舉與對比",
            sentences: [
                {
                    id: 1029,
                    targetText: "이 책은 싸고 재미있어요. 밥을 먹고 커피를 마셨어요. 언니는 키가 크고 동생은 작아요.",
                    sourceText: "這本書便宜又有趣。我吃了飯並喝了咖啡。姊姊很高，但妹妹很矮。",
                    roman: "I chaeg-eun ssago jaemiisseoyo. Bab-eul meokgo keopi-reul masyeosseoyo. Eonni-neun ki-ga keugo dongsaeng-eun jagayo.",
                    learningTarget: {
                        ko: "고",
                        zh: "並列 (和/然後)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-고 (並列)",
                        content: "1. <b>文法重點：</b><span class='hl'>A/V-고</span> (並列：...和... / ...然後...)。<br>2. <b>用法：</b>連接兩個動作或狀態。有時候也表示動作的先後順序。<br>3. <b>接續：</b>直接接在語幹後 (如：싸다 ➝ 싸고)。"
                    },
                    segments: [
                        { word: "이 책은", reading: "i chaeg-eun", meaning: "這本書", pos: "名詞+助詞" },
                        { word: "싸고", reading: "ssago", meaning: "便宜且", pos: "形容詞+連接" },
                        { word: "재미있어요.", reading: "jaemiisseoyo", meaning: "有趣", pos: "形容詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹고", reading: "meokgo", meaning: "吃完後", pos: "動詞+連接" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "마셨어요.", reading: "masyeosseoyo", meaning: "喝了", pos: "動詞(過去)" },
                        { word: "언니는", reading: "eonni-neun", meaning: "姊姊", pos: "名詞+助詞" },
                        { word: "키가 크고", reading: "ki-ga keugo", meaning: "個子高且", pos: "形容詞片語" },
                        { word: "동생은", reading: "dongsaeng-eun", meaning: "弟妹", pos: "名詞+助詞" },
                        { word: "작아요.", reading: "jagayo", meaning: "矮/小", pos: "形容詞" }
                    ]
                },
                {
                    id: 1030,
                    targetText: "주말에 영화를 보거나 책을 읽어요. 아프면 병원에 가거나 약을 먹어요. 음악을 듣거나 노래를 하고 싶어요.",
                    sourceText: "週末看電影或看書。如果生病就去醫院或吃藥。想聽音樂或唱歌。",
                    roman: "Jumal-e yeonghwa-reul bogeona chaeg-eul ilgeoyo. Apeumyeon byeongwon-e gageona yag-eul meogeoyo. Eumag-eul deutgeona norae-reul hago sipeoyo.",
                    learningTarget: {
                        ko: "거나",
                        zh: "或者 (選擇)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-거나 (選擇)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-거나</span> (選擇：...或者...)。<br>2. <b>用法：</b>表示兩者選一的動作。<br>3. <b>比較：</b>名詞用 (이)나，動詞用 거나。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "보거나", reading: "bogeona", meaning: "看或者", pos: "動詞+連接" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "읽어요.", reading: "ilgeoyo", meaning: "讀", pos: "動詞" },
                        { word: "아프면", reading: "apeumyeon", meaning: "如果不舒服", pos: "條件假設" },
                        { word: "병원에", reading: "byeongwon-e", meaning: "去醫院", pos: "目的地" },
                        { word: "가거나", reading: "gageona", meaning: "去或者", pos: "動詞+連接" },
                        { word: "약을", reading: "yag-eul", meaning: "藥", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" },
                        { word: "음악을", reading: "eumag-eul", meaning: "音樂", pos: "名詞+助詞" },
                        { word: "듣거나", reading: "deutgeona", meaning: "聽或者", pos: "動詞+連接" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "하고 싶어요.", reading: "hago sipeoyo", meaning: "想做", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 1031,
                    targetText: "한국어는 어렵지만 재미있어요. 옷은 예쁘지만 비싸요. 많이 먹었지만 배가 고파요.",
                    sourceText: "韓語很難但是很有趣。衣服漂亮但是很貴。雖然吃了很多但肚子還是餓。",
                    roman: "Hangugeo-neun eoryeopjiman jaemiisseoyo. Os-eun yeppeujiman bissayo. Mani meogeotjiman bae-ga gopayo.",
                    learningTarget: {
                        ko: "지만",
                        zh: "雖然...但是 (轉折)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-지만 (轉折)",
                        content: "1. <b>文法重點：</b><span class='hl'>A/V-지만</span> (轉折：雖然...但是...)。<br>2. <b>接續：</b>直接接在語幹後 (어렵다 ➝ 어렵지만)。<br>3. <b>時態：</b>過去式可以直接加 (먹었다 ➝ 먹었지만)。"
                    },
                    segments: [
                        { word: "한국어는", reading: "hangugeo-neun", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "어렵지만", reading: "eoryeopjiman", meaning: "雖然難", pos: "形容詞+連接" },
                        { word: "재미있어요.", reading: "jaemiisseoyo", meaning: "有趣", pos: "形容詞" },
                        { word: "옷은", reading: "os-eun", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "예쁘지만", reading: "yeppeujiman", meaning: "雖然漂亮", pos: "形容詞+連接" },
                        { word: "비싸요.", reading: "bissayo", meaning: "貴", pos: "形容詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "먹었지만", reading: "meogeotjiman", meaning: "雖然吃了", pos: "動詞(過去)+連接" },
                        { word: "배가", reading: "bae-ga", meaning: "肚子", pos: "名詞+助詞" },
                        { word: "고파요.", reading: "gopayo", meaning: "餓", pos: "形容詞" }
                    ]
                },
                {
                    id: 1032,
                    targetText: "노래는 좋아하는데 잘 못해요. 형은 키가 큰데 저는 작아요. 이 가방을 샀는데 마음에 안 들어요.",
                    sourceText: "喜歡唱歌，但不太會唱。哥哥很高，但我很矮。買了這個包包，但不喜歡。",
                    roman: "Norae-neun joahaneunde jal mothaeyo. Hyeong-eun ki-ga keunde jeo-neun jagayo. I gabang-eul sanneunde maeum-e an deureoyo.",
                    learningTarget: {
                        ko: "(으)ㄴ/는데",
                        zh: "但是/背景說明"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄴ/는데 (轉折/背景)",
                        content: "1. <b>文法重點：</b><span class='hl'>A/V-(으)ㄴ/는데</span> (轉折/背景)。<br>2. <b>接續規則：</b><br>• 動詞 ➝ 接 <span class='hl'>는데</span> (하다 ➝ 하는데)。<br>• 形容詞(無尾音) ➝ 接 <span class='hl'>ㄴ데</span> (크다 ➝ 큰데)。<br>• 形容詞(有尾音) ➝ 接 <span class='hl'>은데</span> (작다 ➝ 작은데)。<br>3. <b>比較：</b>比 지만 語氣較委婉，常用於口語說明背景。"
                    },
                    segments: [
                        { word: "노래는", reading: "norae-neun", meaning: "歌", pos: "名詞+助詞" },
                        { word: "좋아하는데", reading: "joahaneunde", meaning: "喜歡但是", pos: "動詞+連接" },
                        { word: "잘 못해요.", reading: "jal mothaeyo", meaning: "不太會", pos: "副詞+形容詞" },
                        { word: "형은", reading: "hyeong-eun", meaning: "哥哥", pos: "名詞+助詞" },
                        { word: "키가 큰데", reading: "ki-ga keunde", meaning: "個子高但是", pos: "形容詞片語" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "작아요.", reading: "jagayo", meaning: "矮/小", pos: "形容詞" },
                        { word: "이 가방을", reading: "i gabang-eul", meaning: "這個包包", pos: "複合名詞+助詞" },
                        { word: "샀는데", reading: "sanneunde", meaning: "買了但是", pos: "動詞(過去)+連接" },
                        { word: "마음에 안 들어요.", reading: "maeum-e an deureoyo", meaning: "不喜歡(不合意)", pos: "慣用句" }
                    ]
                }
            ]
        },
        {
            title: "5. 時間表達",
            sentences: [
                {
                    id: 1033,
                    targetText: "1시간 전에 밥을 먹었어요. 자기 전에 이를 닦아요. 수영하기 전에 준비운동을 해요.",
                    sourceText: "1小時前吃過飯了。睡覺前刷牙。游泳前做準備運動。",
                    roman: "Hansigan jeon-e bab-eul meogeosseoyo. Jagi jeon-e i-reul dakkayo. Suyeonghagi jeon-e junbiundong-eul haeyo.",
                    learningTarget: {
                        ko: "기 전에",
                        zh: "在...之前"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N 전에 / V-기 전에 (在...之前)",
                        content: "1. <b>文法重點：</b><span class='hl'>N 전에 / V-기 전에</span> (在...之前)。<br>2. <b>接續：</b><br>• 名詞 ➝ 接 <span class='hl'>전에</span>。<br>• 動詞 ➝ 去掉다 接 <span class='hl'>-기 전에</span>。"
                    },
                    segments: [
                        { word: "1시간", reading: "hansigan", meaning: "1小時", pos: "時間詞" },
                        { word: "전에", reading: "jeon-e", meaning: "之前", pos: "文法助詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹었어요.", reading: "meogeosseoyo", meaning: "吃了", pos: "動詞(過去)" },
                        { word: "자기 전에", reading: "jagi jeon-e", meaning: "睡覺前", pos: "動詞片語" },
                        { word: "이를", reading: "i-reul", meaning: "牙齒", pos: "名詞+助詞" },
                        { word: "닦아요.", reading: "dakkayo", meaning: "刷", pos: "動詞" },
                        { word: "수영하기 전에", reading: "suyeonghagi jeon-e", meaning: "游泳前", pos: "動詞片語" },
                        { word: "준비운동을", reading: "junbiundong-eul", meaning: "準備運動", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" }
                    ]
                },
                {
                    id: 1034,
                    targetText: "한 달 후에 만나요. 밥을 먹은 후에 커피를 마셔요. 졸업한 후에 취직하고 싶어요.",
                    sourceText: "一個月後再見吧。飯後喝咖啡。畢業後想找工作。",
                    roman: "Han dal hu-e mannayo. Bab-eul meogeun hu-e keopi-reul masyeoyo. Joleophan hu-e chwijikhago sipeoyo.",
                    learningTarget: {
                        ko: "(으)ㄴ 후에",
                        zh: "在...之後"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N 후에 / V-(으)ㄴ 후에 (在...之後)",
                        content: "1. <b>文法重點：</b><span class='hl'>N 후에 / V-(으)ㄴ 후에</span> (在...之後)。<br>2. <b>接續：</b><br>• 名詞 ➝ 接 <span class='hl'>후에</span>。<br>• 動詞(無尾音) ➝ 接 <span class='hl'>ㄴ 후에</span>。<br>• 動詞(有尾音) ➝ 接 <span class='hl'>은 후에</span>。"
                    },
                    segments: [
                        { word: "한 달", reading: "han dal", meaning: "一個月", pos: "時間詞" },
                        { word: "후에", reading: "hu-e", meaning: "之後", pos: "文法助詞" },
                        { word: "만나요.", reading: "mannayo", meaning: "見面吧", pos: "動詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹은 후에", reading: "meogeun hu-e", meaning: "吃完後", pos: "動詞片語" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "마셔요.", reading: "masyeoyo", meaning: "喝", pos: "動詞" },
                        { word: "졸업한 후에", reading: "joleophan hu-e", meaning: "畢業後", pos: "動詞片語" },
                        { word: "취직하고 싶어요.", reading: "chwijikhago sipeoyo", meaning: "想就業", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 1035,
                    targetText: "청소를 하고 나서 손을 씻어요. 숙제를 하고 나서 친구를 만나요. 밥을 먹고 나서 나가요.",
                    sourceText: "打掃完後洗手。做完作業後見朋友。吃完飯後出去。",
                    roman: "Cheongso-reul hago naseo son-eul ssiseoyo. Sukje-reul hago naseo chingu-reul mannayo. Bab-eul meokgo naseo nagayo.",
                    learningTarget: {
                        ko: "고 나서",
                        zh: "做完...之後"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-고 나서 (做完...之後)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-고 나서</span> (做完...之後)。<br>2. <b>語義：</b>強調前一個動作「完全結束」後，才進行下一個動作。<br>3. <b>接續：</b>直接接在動詞語幹後。"
                    },
                    segments: [
                        { word: "청소를", reading: "cheongso-reul", meaning: "打掃", pos: "名詞+助詞" },
                        { word: "하고 나서", reading: "hago naseo", meaning: "做完後", pos: "動詞片語" },
                        { word: "손을", reading: "son-eul", meaning: "手", pos: "名詞+助詞" },
                        { word: "씻어요.", reading: "ssiseoyo", meaning: "洗", pos: "動詞" },
                        { word: "숙제를", reading: "sukje-reul", meaning: "作業", pos: "名詞+助詞" },
                        { word: "하고 나서", reading: "hago naseo", meaning: "做完後", pos: "動詞片語" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만나요.", reading: "mannayo", meaning: "見面", pos: "動詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹고 나서", reading: "meokgo naseo", meaning: "吃完後", pos: "動詞片語" },
                        { word: "나가요.", reading: "nagayo", meaning: "出去", pos: "動詞" }
                    ]
                },
                {
                    id: 1036,
                    targetText: "학교에 가서 공부해요. 친구를 만나서 영화를 봐요. 사과를 사서 먹어요.",
                    sourceText: "去學校唸書。見朋友看電影。買蘋果吃。",
                    roman: "Hakgyo-e gaseo gongbuhaeyo. Chingu-reul mannaseo yeonghwa-reul bwayo. Sagwa-reul saseo meogeoyo.",
                    learningTarget: {
                        ko: "아/어서",
                        zh: "然後 (順序)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-아/어서 (順序)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-아/어서</span> (順序：...然後...)。<br>2. <b>區別：</b>與 <span class='hl'>-고</span> 不同，<span class='hl'>-아/어서</span> 前後的動作關係緊密（去學校，並「在那裡」唸書）。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아서 / 其他接어서)。"
                    },
                    segments: [
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "目的地" },
                        { word: "가서", reading: "gaseo", meaning: "去然後...", pos: "動詞+連接" },
                        { word: "공부해요.", reading: "gongbuhaeyo", meaning: "唸書", pos: "動詞" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만나서", reading: "mannaseo", meaning: "見面然後...", pos: "動詞+連接" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "봐요.", reading: "bwayo", meaning: "看", pos: "動詞" },
                        { word: "사과를", reading: "sagwa-reul", meaning: "蘋果", pos: "名詞+助詞" },
                        { word: "사서", reading: "saseo", meaning: "買然後...", pos: "動詞+連接" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" }
                    ]
                },
                {
                    id: 1037,
                    targetText: "방학 때 여행을 가요. 아플 때 약을 먹어요. 날씨가 좋을 때 산책해요.",
                    sourceText: "假期時去旅行。痛的時候吃藥。天氣好的時候散步。",
                    roman: "Banghak ttae yeohaeng-eul gayo. Apeul ttae yag-eul meogeoyo. Nalssi-ga joeul ttae sanchaekaeyo.",
                    learningTarget: {
                        ko: "때",
                        zh: "...的時候"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N 때 / A/V-(으)ㄹ 때 (...的時候)",
                        content: "1. <b>文法重點：</b><span class='hl'>N 때 / A/V-(으)ㄹ 때</span> (...的時候)。<br>2. <b>接續：</b><br>• 名詞 ➝ 接 <span class='hl'>때</span>。<br>• 動詞/形容詞(無尾音) ➝ 接 <span class='hl'>ㄹ 때</span>。<br>• 動詞/形容詞(有尾音) ➝ 接 <span class='hl'>을 때</span>。"
                    },
                    segments: [
                        { word: "방학", reading: "banghak", meaning: "放假/假期", pos: "名詞" },
                        { word: "때", reading: "ttae", meaning: "的時候", pos: "文法助詞" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "아플 때", reading: "apeul ttae", meaning: "痛的時候", pos: "形容詞片語" },
                        { word: "약을", reading: "yag-eul", meaning: "藥", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "좋을 때", reading: "joeul ttae", meaning: "好的時候", pos: "形容詞片語" },
                        { word: "산책해요.", reading: "sanchaekaeyo", meaning: "散步", pos: "動詞" }
                    ]
                }
            ]
        },
        {
            title: "6. 能力與可能性",
            sentences: [
                {
                    id: 1038,
                    targetText: "저는 수영을 할 수 있어요. 내일 만날 수 있어요? 매운 음식을 먹을 수 없어요.",
                    sourceText: "我會游泳。明天能見面嗎？不能吃辣的食物。",
                    roman: "Jeo-neun suyeong-eul hal su isseoyo. Naeil mannal su isseoyo? Maeun eumsig-eul meogeul su eopseoyo.",
                    learningTarget: {
                        ko: "(으)ㄹ 수 있다/없다",
                        zh: "能/不能"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ 수 있다/없다 (能/不能)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ 수 있다/없다</span> (能/不能)。<br>2. <b>用法：</b>表示擁有的「能力」或情境上的「可能性」。<br>3. <b>接續：</b><br>• 無尾音 (하다) ➝ 接 <span class='hl'>ㄹ 수 있다</span>。<br>• 有尾音 (먹다) ➝ 接 <span class='hl'>을 수 있다</span>。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "수영을", reading: "suyeong-eul", meaning: "游泳", pos: "名詞+助詞" },
                        { word: "할 수 있어요.", reading: "hal su isseoyo", meaning: "能做/會", pos: "文法慣用型" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "만날 수 있어요?", reading: "mannal su isseoyo", meaning: "能見面嗎", pos: "文法慣用型" },
                        { word: "매운", reading: "maeun", meaning: "辣的", pos: "形容詞修飾" },
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "먹을 수 없어요.", reading: "meogeul su eopseoyo", meaning: "不能吃", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 1039,
                    targetText: "운전할 줄 알아요? 자전거를 탈 줄 몰라요. 한글을 읽을 줄 알아요.",
                    sourceText: "你會開車嗎？我不會騎腳踏車。我會讀韓文。",
                    roman: "Unjeonhal jul arayo? Jajeongeo-reul tal jul mollayo. Hangeur-eul ilgeul jul arayo.",
                    learningTarget: {
                        ko: "(으)ㄹ 줄 알다",
                        zh: "會 (技能/方法)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ 줄 알다/모르다 (會/不會)",
                        content: "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ 줄 알다/모르다</span> (會/不會)。<br>2. <b>用法：</b>專指是否知道做某事的「方法」或具備該「技能」。<br>3. <b>比較：</b>比 `(으)ㄹ 수 있다` 更強調「技巧性」。"
                    },
                    segments: [
                        { word: "운전할 줄 알아요?", reading: "unjeonhal jul arayo", meaning: "會開車嗎", pos: "文法慣用型" },
                        { word: "자전거를", reading: "jajeongeo-reul", meaning: "腳踏車", pos: "名詞+助詞" },
                        { word: "탈 줄 몰라요.", reading: "tal jul mollayo", meaning: "不會騎", pos: "文法慣用型" },
                        { word: "한글을", reading: "hangeur-eul", meaning: "韓文", pos: "名詞+助詞" },
                        { word: "읽을 줄 알아요.", reading: "ilgeul jul arayo", meaning: "會讀", pos: "文法慣用型" }
                    ]
                }
            ]
        },
        {
            title: "7. 要求與義務/允許與禁止",
            sentences: [
                {
                    id: 1040,
                    targetText: "여기에 앉으세요. 이 책을 읽으세요. 조용히 하세요.",
                    sourceText: "請坐在這裡。請讀這本書。請安靜一點。",
                    roman: "Yeogi-e anjeuseyo. I chaeg-eul ilgeuseyo. Joyonghi haseyo.",
                    learningTarget: {
                        ko: "(으)세요",
                        zh: "請做 (委婉命令)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)세요 (請做...)",
                        content: "1. <b>文法重點：</b>表示委婉的命令或請求。<br>2. <b>接續：</b><br>• 無尾音 (하다) ➝ 接 <span class='hl'>세요</span> (하세요)。<br>• 有尾音 (앉다) ➝ 接 <span class='hl'>으세요</span> (앉으세요)。<br>• ㄹ尾音 (살다) ➝ 脫落加 <span class='hl'>세요</span> (사세요)。"
                    },
                    segments: [
                        { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                        { word: "앉으세요.", reading: "anjeuseyo", meaning: "請坐", pos: "請求句" },
                        { word: "이 책을", reading: "i chaeg-eul", meaning: "這本書", pos: "名詞+助詞" },
                        { word: "읽으세요.", reading: "ilgeuseyo", meaning: "請讀", pos: "請求句" },
                        { word: "조용히", reading: "joyonghi", meaning: "安靜地", pos: "副詞" },
                        { word: "하세요.", reading: "haseyo", meaning: "請做", pos: "請求句" }
                    ]
                },
                {
                    id: 1041,
                    targetText: "사진을 찍지 마세요. 들어가지 마세요. 걱정하지 마세요.",
                    sourceText: "請不要拍照。請不要進入。請不要擔心。",
                    roman: "Sajin-eul jjikji maseyo. Deureogaji maseyo. Geokjeonghaji maseyo.",
                    learningTarget: {
                        ko: "지 마세요",
                        zh: "請不要 (禁止)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-지 마세요 (請不要...)",
                        content: "1. <b>文法重點：</b>表示禁止或勸阻。<br>2. <b>接續：</b>直接接在動詞語幹後，不論有無尾音。<br>3. <b>來源：</b>原形是 말다 (停止)，加上 (으)세요 變成 마세요。"
                    },
                    segments: [
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "찍지 마세요.", reading: "jjikji maseyo", meaning: "請不要拍", pos: "禁止句" },
                        { word: "들어가지 마세요.", reading: "deureogaji maseyo", meaning: "請不要進去", pos: "禁止句" },
                        { word: "걱정하지 마세요.", reading: "geokjeonghaji maseyo", meaning: "請不要擔心", pos: "禁止句" }
                    ]
                },
                {
                    id: 1042,
                    targetText: "지금 집에 가야 해요. 내일 일찍 일어나야 해요. 표를 사야 해요.",
                    sourceText: "現在必須回家。明天必須早起。必須買票。",
                    roman: "Jigeum jib-e gaya haeyo. Naeil iljjik ireonaya haeyo. Pyo-reul saya haeyo.",
                    learningTarget: {
                        ko: "아/어야 하다",
                        zh: "必須"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-아/어야 되다/하다 (必須...)",
                        content: "1. <b>文法重點：</b>表示義務或必要性。<br>2. <b>用法：</b><span class='hl'>하다</span> 和 <span class='hl'>되다</span> 通用 (가야 해요 = 가야 돼요)。<br>3. <b>接續：</b>依照母音規則 (ㅏ,ㅗ接아야 / 其他接어야)。"
                    },
                    segments: [
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "집에", reading: "jib-e", meaning: "回家", pos: "目的地" },
                        { word: "가야 해요.", reading: "gaya haeyo", meaning: "必須去", pos: "義務句" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "일찍", reading: "iljjik", meaning: "早", pos: "副詞" },
                        { word: "일어나야 해요.", reading: "ireonaya haeyo", meaning: "必須起床", pos: "義務句" },
                        { word: "표를", reading: "pyo-reul", meaning: "票", pos: "名詞+助詞" },
                        { word: "사야 해요.", reading: "saya haeyo", meaning: "必須買", pos: "義務句" }
                    ]
                },
                {
                    id: 1043,
                    targetText: "여기서 사진을 찍어도 돼요? 여기에 앉아도 돼요. 집에 가도 돼요.",
                    sourceText: "可以在這裡拍照嗎？可以坐這。可以回家了。",
                    roman: "Yeogiseo sajin-eul jjigeodo doeyo? Yeogi-e anjado doeyo. Jib-e gado doeyo.",
                    learningTarget: {
                        ko: "아/어도 되다",
                        zh: "可以/允許"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-아/어도 되다 (可以/允許...)",
                        content: "1. <b>文法重點：</b>表示許可。用在疑問句是請求許可，陳述句是給予許可。<br>2. <b>接續：</b>依照母音規則 (ㅏ,ㅗ接아도 / 其他接어도)。<br>3. <b>發音：</b>돼요 發音為 [돼요]。"
                    },
                    segments: [
                        { word: "여기서", reading: "yeogiseo", meaning: "在這裡", pos: "地點" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "찍어도 돼요?", reading: "jjigeodo doeyo", meaning: "可以拍嗎", pos: "許可疑問句" },
                        { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                        { word: "앉아도 돼요.", reading: "anjado doeyo", meaning: "可以坐", pos: "許可句" },
                        { word: "집에", reading: "jib-e", meaning: "回家", pos: "目的地" },
                        { word: "가도 돼요.", reading: "gado doeyo", meaning: "可以去", pos: "許可句" }
                    ]
                },
                {
                    id: 1044,
                    targetText: "여기서 담배를 피우면 안 돼요. 주차하면 안 돼요. 지각하면 안 돼요.",
                    sourceText: "這裡不能吸菸。不能停車。不能遲到。",
                    roman: "Yeogiseo dambae-reul piumyeon an doeyo. Juchahamyeon an doeyo. Jigakhamyeon an doeyo.",
                    learningTarget: {
                        ko: "(으)면 안 되다",
                        zh: "不可以/禁止"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)면 안 되다 (不可以/禁止...)",
                        content: "1. <b>文法重點：</b>表示違反規則或社會規範的禁止。<br>2. <b>比較：</b>比 <span class='hl'>지 마세요</span> (請勿) 更強調「規定上不行」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>면 안 되다</span>，有尾音接 <span class='hl'>으면 안 되다</span>。"
                    },
                    segments: [
                        { word: "여기서", reading: "yeogiseo", meaning: "在這裡", pos: "地點" },
                        { word: "담배를", reading: "dambae-reul", meaning: "菸", pos: "名詞+助詞" },
                        { word: "피우면 안 돼요.", reading: "piumyeon an doeyo", meaning: "不可以抽", pos: "禁止句" },
                        { word: "주차하면", reading: "juchahamyeon", meaning: "如果停車", pos: "條件" },
                        { word: "안 돼요.", reading: "an doeyo", meaning: "不行", pos: "禁止" },
                        { word: "지각하면", reading: "jigakhamyeon", meaning: "如果遲到", pos: "條件" },
                        { word: "안 돼요.", reading: "an doeyo", meaning: "不行", pos: "禁止" }
                    ]
                },
                {
                    id: 1045,
                    targetText: "내일 안 와도 돼요. 다 먹지 않아도 돼요. 걱정하지 않아도 돼요.",
                    sourceText: "明天不來也可以。不用全部吃完。不用擔心。",
                    roman: "Naeil an wado doeyo. Da meokji anado doeyo. Geokjeonghaji anado doeyo.",
                    learningTarget: {
                        ko: "지 않아도 되다",
                        zh: "不用/不...也可以"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-지 않아도 되다 (不用/不...也可以)",
                        content: "1. <b>文法重點：</b>表示沒有義務，做不做都可以。<br>2. <b>同義：</b>也可以用 <span class='hl'>안 A/V-아/어도 되다</span> (例如：안 와도 돼요)。<br>3. <b>接續：</b>直接接在語幹後。"
                    },
                    segments: [
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "안 와도 돼요.", reading: "an wado doeyo", meaning: "不來也可以", pos: "非義務句" },
                        { word: "다", reading: "da", meaning: "全部", pos: "副詞" },
                        { word: "먹지 않아도 돼요.", reading: "meokji anado doeyo", meaning: "不用吃(完)", pos: "非義務句" },
                        { word: "걱정하지 않아도 돼요.", reading: "geokjeonghaji anado doeyo", meaning: "不用擔心", pos: "非義務句" }
                    ]
                }
            ]
        },
        {
            title: "8. 希望的表達",
            sentences: [
                {
                    id: 1046,
                    targetText: "한국으로 여행을 가고 싶어요. 점심에 피자를 먹고 싶어요. 새 휴대폰을 사고 싶어요.",
                    sourceText: "我想去韓國旅遊。午餐想吃披薩。想買新手機。",
                    roman: "Hangug-euro yeohaeng-eul gago sipeoyo. Jeomsim-e pija-reul meokgo sipeoyo. Sae hyudaepon-eul sago sipeoyo.",
                    learningTarget: {
                        ko: "고 싶다",
                        zh: "想做 (第一人稱)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-고 싶다 (想做...)",
                        content: "1. <b>文法重點：</b>表達說話者（第一人稱）的願望。<br>2. <b>接續：</b>直接接在動詞語幹後，不論有無尾音。<br>3. <b>注意：</b>主詞通常是「我」，如果是疑問句則詢問聽話者「你」。"
                    },
                    segments: [
                        { word: "한국으로", reading: "hangug-euro", meaning: "去韓國", pos: "地點" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "가고 싶어요.", reading: "gago sipeoyo", meaning: "想去", pos: "文法慣用型" },
                        { word: "점심에", reading: "jeomsim-e", meaning: "午餐時", pos: "時間詞" },
                        { word: "피자를", reading: "pija-reul", meaning: "披薩", pos: "名詞+助詞" },
                        { word: "먹고 싶어요.", reading: "meokgo sipeoyo", meaning: "想吃", pos: "文法慣用型" },
                        { word: "새", reading: "sae", meaning: "新", pos: "冠形詞" },
                        { word: "휴대폰을", reading: "hyudaepon-eul", meaning: "手機", pos: "名詞+助詞" },
                        { word: "사고 싶어요.", reading: "sago sipeoyo", meaning: "想買", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 1047,
                    targetText: "동생은 아이스크림을 먹고 싶어 해요. 제 친구는 집에 가고 싶어 해요. 아이가 엄마를 보고 싶어 해요.",
                    sourceText: "弟弟想吃冰淇淋。朋友想回家。孩子想見媽媽。",
                    roman: "Dongsaeng-eun aiseukeurim-eul meokgo sipeo haeyo. Je chingu-neun jib-e gago sipeo haeyo. Ai-ga eomma-reul bogo sipeo haeyo.",
                    learningTarget: {
                        ko: "고 싶어 하다",
                        zh: "想做 (第三人稱)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-고 싶어 하다 (他/她想做...)",
                        content: "1. <b>文法重點：</b>表達「第三人稱」（他、她、弟弟、朋友等）的願望。<br>2. <b>變化：</b>將形容詞 <span class='hl'>싶다</span> 變為動詞 <span class='hl'>싶어 하다</span>。<br>3. <b>助詞：</b>因為變成動詞，前面的受詞助詞用 <span class='hl'>을/를</span>。"
                    },
                    segments: [
                        { word: "동생은", reading: "dongsaeng-eun", meaning: "弟弟/妹妹", pos: "名詞+助詞" },
                        { word: "아이스크림을", reading: "aiseukeurim-eul", meaning: "冰淇淋", pos: "名詞+助詞" },
                        { word: "먹고 싶어 해요.", reading: "meokgo sipeo haeyo", meaning: "想要吃", pos: "文法慣用型" },
                        { word: "제 친구는", reading: "je chingu-neun", meaning: "我朋友", pos: "名詞+助詞" },
                        { word: "집에", reading: "jib-e", meaning: "回家", pos: "目的地" },
                        { word: "가고 싶어 해요.", reading: "gago sipeo haeyo", meaning: "想要去", pos: "文法慣用型" },
                        { word: "아이가", reading: "ai-ga", meaning: "孩子", pos: "名詞+助詞" },
                        { word: "엄마를", reading: "eomma-reul", meaning: "媽媽", pos: "名詞+助詞" },
                        { word: "보고 싶어 해요.", reading: "bogo sipeo haeyo", meaning: "想見/想念", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 1048,
                    targetText: "비가 왔으면 좋겠어요. 돈이 많았으면 좋겠어요. 시험이 빨리 끝났으면 좋겠어요.",
                    sourceText: "如果下雨就好了。希望能有很多錢。希望考試快點結束。",
                    roman: "Bi-ga wasseumyeon jokesseoyo. Don-i manasseumyeon jokesseoyo. Siheom-i ppalli kkeunnasseumyeon jokesseoyo.",
                    learningTarget: {
                        ko: "았/었으면 좋겠다",
                        zh: "希望能/如果...就好了"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-았/었으면 좋겠다 (希望能...)",
                        content: "1. <b>文法重點：</b>表達強烈的願望或與現實相反的期待。<br>2. <b>結構：</b>雖然是現在的願望，但習慣用過去式詞幹 <span class='hl'>았/었</span> 來強調假設語氣。<br>3. <b>直譯：</b>如果（發生某事）的話，那就太好了。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "왔으면 좋겠어요.", reading: "wasseumyeon jokesseoyo", meaning: "希望能下/如果下就好了", pos: "文法慣用型" },
                        { word: "돈이", reading: "don-i", meaning: "錢", pos: "名詞+助詞" },
                        { word: "많았으면 좋겠어요.", reading: "manasseumyeon jokesseoyo", meaning: "希望能有很多", pos: "文法慣用型" },
                        { word: "시험이", reading: "siheom-i", meaning: "考試", pos: "名詞+助詞" },
                        { word: "빨리", reading: "ppalli", meaning: "快點", pos: "副詞" },
                        { word: "끝났으면 좋겠어요.", reading: "kkeunnasseumyeon jokesseoyo", meaning: "希望能結束", pos: "文法慣用型" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法",
    units: [
        {
            title: "9. 理由與原因",
            sentences: [
                {
                    id: 1049,
                    targetText: "배가 아파서 병원에 갔어요. 비가 와서 등산을 안 갔어요. 길이 막혀서 늦었어요.",
                    sourceText: "因為肚子痛去了醫院。因為下雨沒去登山。因為塞車所以遲到了。",
                    roman: "Bae-ga apaseo byeongwon-e gasseoyo. Bi-ga waseo deungsan-eul an gasseoyo. Gir-i makyeoseo neujeosseoyo.",
                    learningTarget: {
                        ko: "아/어서",
                        zh: "因為...所以..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-아/어서 (因為...所以...)",
                        content: "1. <b>文法重點：</b>表示一般性的理由或因果關係。<br>2. <b>限制：</b><br>• 前面不能加過去式 (例：아팠어서 X ➝ 아파서 O)。<br>• 後面<b>不能</b>接命令句或共動句 (請做.../我們吧...)。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아서 / 其他接어서)。"
                    },
                    segments: [
                        { word: "배가", reading: "bae-ga", meaning: "肚子", pos: "名詞+助詞" },
                        { word: "아파서", reading: "apaseo", meaning: "因為痛", pos: "形容詞+連接" },
                        { word: "병원에", reading: "byeongwon-e", meaning: "去醫院", pos: "目的地" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "와서", reading: "waseo", meaning: "因為下(雨)", pos: "動詞+連接" },
                        { word: "등산을", reading: "deungsan-eul", meaning: "登山", pos: "名詞+助詞" },
                        { word: "안 갔어요.", reading: "an gasseoyo", meaning: "沒去", pos: "否定+動詞" },
                        { word: "길이", reading: "gir-i", meaning: "路", pos: "名詞+助詞" },
                        { word: "막혀서", reading: "makyeoseo", meaning: "因為堵塞", pos: "動詞+連接" },
                        { word: "늦었어요.", reading: "neujeosseoyo", meaning: "遲到了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 1050,
                    targetText: "날씨가 좋으니까 산책해요. 추우니까 창문을 닫으세요. 지금 바쁘니까 나중에 전화할게요.",
                    sourceText: "因為天氣好，去散步吧。因為很冷，請關窗戶。因為現在很忙，晚點再打電話。",
                    roman: "Nalssi-ga joeunikka sanchaekaeyo. Chuunikka changmun-eul dadeuseyo. Jigeum bappeunikka najung-e jeonhwahalgeyo.",
                    learningTarget: {
                        ko: "(으)니까",
                        zh: "因為...所以..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)니까 (因為...所以...)",
                        content: "1. <b>文法重點：</b>表示主觀的理由，常用於建議、命令或個人想法。<br>2. <b>優點：</b>後面<b>可以</b>接命令句 (請...) 或共動句 (吧...)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>니까</span>，有尾音接 <span class='hl'>으니까</span>。"
                    },
                    segments: [
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "좋으니까", reading: "joeunikka", meaning: "因為好", pos: "形容詞+連接" },
                        { word: "산책해요.", reading: "sanchaekaeyo", meaning: "散步吧", pos: "動詞" },
                        { word: "추우니까", reading: "chuunikka", meaning: "因為冷", pos: "形容詞+連接" },
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "닫으세요.", reading: "dadeuseyo", meaning: "請關", pos: "請求句" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "바쁘니까", reading: "bappeunikka", meaning: "因為忙", pos: "形容詞+連接" },
                        { word: "나중에", reading: "najung-e", meaning: "之後", pos: "時間詞" },
                        { word: "전화할게요.", reading: "jeonhwahalgeyo", meaning: "會打電話", pos: "動詞" }
                    ]
                },
                {
                    id: 1051,
                    targetText: "감기 때문에 학교에 못 갔어요. 비 때문에 길이 미끄러워요. 외국인이기 때문에 한국어를 잘 못해요.",
                    sourceText: "因為感冒沒能去學校。因為下雨路很滑。因為是外國人，韓語說得不好。",
                    roman: "Gamgi ttaemune hakgyo-e mot gasseoyo. Bi ttaemune gir-i mikkeureowoyo. Oegugin-igi ttaemune hangugeo-reul jal mothaeyo.",
                    learningTarget: {
                        ko: "기 때문에",
                        zh: "因為..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N 때문에 / A/V-기 때문에 (因為...)",
                        content: "1. <b>文法重點：</b>表示明確、強烈的原因。<br>2. <b>接續：</b><br>• 名詞 ➝ 直接接 <span class='hl'>때문에</span>。<br>• 動詞/形容詞 ➝ 接 <span class='hl'>기 때문에</span>。<br>3. <b>語氣：</b>比 `아/어서` 更正式或強調理由的必然性。"
                    },
                    segments: [
                        { word: "감기", reading: "gamgi", meaning: "感冒", pos: "名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "目的地" },
                        { word: "못 갔어요.", reading: "mot gasseoyo", meaning: "沒能去", pos: "否定+動詞" },
                        { word: "비", reading: "bi", meaning: "雨", pos: "名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "길이", reading: "gir-i", meaning: "路", pos: "名詞+助詞" },
                        { word: "미끄러워요.", reading: "mikkeureowoyo", meaning: "滑", pos: "形容詞" },
                        { word: "외국인이기", reading: "oegugin-igi", meaning: "是外國人", pos: "名詞+詞尾" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "잘 못해요.", reading: "jal mothaeyo", meaning: "不太會", pos: "副詞+動詞" }
                    ]
                }
            ]
        },
        {
            title: "10. 請求與協助",
            sentences: [
                {
                    id: 1052,
                    targetText: "창문을 열어 주세요. 저를 좀 도와주세요. 사진을 좀 찍어 주시겠어요?",
                    sourceText: "請幫我開窗戶。請幫幫我。能幫我拍張照嗎？",
                    roman: "Changmun-eul yeoreo juseyo. Jeo-reul jom dowajuseyo. Sajin-eul jom jjigeo jusigesseoyo?",
                    learningTarget: {
                        ko: "아/어 주세요",
                        zh: "請幫我做"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-아/어 주세요 (請幫我做...)",
                        content: "1. <b>文法重點：</b>請求對方為自己做某事。<br>2. <b>更委婉：</b><span class='hl'>V-아/어 주시겠어요?</span> (能幫我...嗎？) 比 `주세요` 更客氣、更有禮貌。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아 / 其他接어 / 하다接해)。"
                    },
                    segments: [
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "열어 주세요.", reading: "yeoreo juseyo", meaning: "請幫我開", pos: "請求句" },
                        { word: "저를", reading: "jeo-reul", meaning: "我", pos: "代名詞+助詞" },
                        { word: "좀", reading: "jom", meaning: "稍微(語氣軟化)", pos: "副詞" },
                        { word: "도와주세요.", reading: "dowajuseyo", meaning: "請幫忙", pos: "請求句" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "찍어 주시겠어요?", reading: "jjigeo jusigesseoyo", meaning: "能幫我拍嗎", pos: "委婉請求" }
                    ]
                },
                {
                    id: 1053,
                    targetText: "제가 도와줄게요. 커피를 사 줄게요. 문을 열어 줄까요?",
                    sourceText: "我來幫你吧。我買咖啡請你喝。要幫你開門嗎？",
                    roman: "Je-ga dowajulgeyo. Keopi-reul sa julgeyo. Mun-eul yeoreo julkkayo?",
                    learningTarget: {
                        ko: "아/어 줄게요",
                        zh: "我幫你做"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-아/어 줄게요 (我幫你做...)",
                        content: "1. <b>文法重點：</b>主動表達願意為對方做某事。<br>2. <b>疑問句：</b><span class='hl'>V-아/어 줄까요?</span> (要我幫你...嗎？) 用於詢問對方的意願。<br>3. <b>注意：</b>對長輩要用敬語 <span class='hl'>드리다</span> (例如：도와 드릴게요)。"
                    },
                    segments: [
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "도와줄게요.", reading: "dowajulgeyo", meaning: "我來幫你", pos: "意志句" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "사 줄게요.", reading: "sa julgeyo", meaning: "買給你", pos: "意志句" },
                        { word: "문을", reading: "mun-eul", meaning: "門", pos: "名詞+助詞" },
                        { word: "열어 줄까요?", reading: "yeoreo julkkayo", meaning: "要幫你開嗎", pos: "提議疑問句" }
                    ]
                }
            ]
        },
        {
            title: "11. 嘗試新事物與經驗",
            sentences: [
                {
                    id: 1054,
                    targetText: "제주도에 가 봤어요? 불고기를 먹어 봤어요. 한복은 안 입어 봤어요.",
                    sourceText: "你去過濟州島嗎？我吃過韓式烤肉。我沒穿過韓服。",
                    roman: "Jejudo-e ga bwasseoyo? Bulgogi-reul meogeo bwasseoyo. Hanbog-eun an ibeobwasseoyo.",
                    learningTarget: {
                        ko: "아/어 보다",
                        zh: "嘗試/經驗"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-아/어 보다 (經驗：...過)",
                        content: "1. <b>文法重點：</b>使用過去式 <span class='hl'>-아/어 봤어요</span> 表示曾經有過的經驗。<br>2. <b>否定：</b><span class='hl'>안 -아/어 봤어요</span> (沒做過) 或 <span class='hl'>-아/어 보지 못했어요</span> (沒能做過)。<br>3. <b>接續：</b>依母音規則 (가다 ➝ 가 봤어요)。"
                    },
                    segments: [
                        { word: "제주도에", reading: "jejudo-e", meaning: "去濟州島", pos: "目的地" },
                        { word: "가", reading: "ga", meaning: "去", pos: "動詞" },
                        { word: "봤어요?", reading: "bwasseoyo", meaning: "試過嗎/有過嗎", pos: "輔助動詞(過去)" },
                        { word: "불고기를", reading: "bulgogi-reul", meaning: "韓式烤肉", pos: "名詞+助詞" },
                        { word: "먹어", reading: "meogeo", meaning: "吃", pos: "動詞" },
                        { word: "봤어요.", reading: "bwasseoyo", meaning: "試過了/有過", pos: "輔助動詞(過去)" },
                        { word: "한복은", reading: "hanbog-eun", meaning: "韓服", pos: "名詞+助詞" },
                        { word: "안", reading: "an", meaning: "沒", pos: "否定副詞" },
                        { word: "입어", reading: "ibeo", meaning: "穿", pos: "動詞" },
                        { word: "봤어요.", reading: "bwasseoyo", meaning: "試過", pos: "輔助動詞(過去)" }
                    ]
                },
                {
                    id: 1055,
                    targetText: "이 옷을 입어 보세요. 이 김치를 먹어 보세요. 저기에 가 보세요.",
                    sourceText: "請試穿這件衣服。請嚐嚐看這個泡菜。去那裡看看吧。",
                    roman: "I os-eul ibeo boseyo. I gimchi-reul meogeo boseyo. Jeogi-e ga boseyo.",
                    learningTarget: {
                        ko: "아/어 보세요",
                        zh: "請試試看"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-아/어 보다 (嘗試：試試看)",
                        content: "1. <b>文法重點：</b>表示嘗試做某事，或建議別人做做看。<br>2. <b>常用搭配：</b><span class='hl'>-아/어 보세요</span> (請試著...)，語氣比單純的「請做」更柔和、帶有推薦意味。<br>3. <b>接續：</b>依母音規則 (입다 ➝ 입어 보세요)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷을", reading: "os-eul", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "입어", reading: "ibeo", meaning: "穿", pos: "動詞" },
                        { word: "보세요.", reading: "boseyo", meaning: "請試試", pos: "輔助動詞(請求)" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "김치를", reading: "gimchi-reul", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "먹어", reading: "meogeo", meaning: "吃", pos: "動詞" },
                        { word: "보세요.", reading: "boseyo", meaning: "請試試", pos: "輔助動詞(請求)" },
                        { word: "저기에", reading: "jeogi-e", meaning: "去那裡", pos: "地點" },
                        { word: "가", reading: "ga", meaning: "去", pos: "動詞" },
                        { word: "보세요.", reading: "boseyo", meaning: "請試試", pos: "輔助動詞(請求)" }
                    ]
                }
            ]
        },
        {
            title: "12. 詢問意見與給予建議",
            sentences: [
                {
                    id: 1056,
                    targetText: "내일 같이 영화를 볼까요? 점심에 무엇을 먹을까요? 제가 도와 드릴까요?",
                    sourceText: "我們明天一起去看電影好嗎？午餐要吃什麼呢？我有什麼可以幫您的嗎？",
                    roman: "Naeil gachi yeonghwa-reul bolkkayo? Jeomsim-e mueos-eul meogeulkkayo? Je-ga dowa deurilkkayo?",
                    learningTarget: {
                        ko: "(으)ㄹ까요",
                        zh: "要...嗎?"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ까요? (要...嗎？)",
                        content: "1. <b>文法重點：</b>詢問對方的意見或提議一起做某事 (Shall we/I?)。<br>2. <b>用法：</b><br>• 主詞是「我們」時：提議一起做 (一起看電影好嗎？)。<br>• 主詞是「我」時：詢問對方意見 (要我幫你嗎？)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。"
                    },
                    segments: [
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "볼까요?", reading: "bolkkayo", meaning: "要看嗎", pos: "提議疑問句" },
                        { word: "점심에", reading: "jeomsim-e", meaning: "午餐", pos: "時間詞" },
                        { word: "무엇을", reading: "mueos-eul", meaning: "什麼", pos: "疑問詞" },
                        { word: "먹을까요?", reading: "meogeulkkayo", meaning: "要吃嗎", pos: "提議疑問句" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "도와 드릴까요?", reading: "dowa deurilkkayo", meaning: "要幫您嗎(敬語)", pos: "提議疑問句" }
                    ]
                },
                {
                    id: 1057,
                    targetText: "좀 쉽시다. 우리 같이 갑시다. 여기서 만납시다.",
                    sourceText: "稍微休息一下吧。我們一起去吧。在這裡見面吧。",
                    roman: "Jom swipsida. Uri gachi gapsida. Yeogiseo mannapsida.",
                    learningTarget: {
                        ko: "(으)ㅂ시다",
                        zh: "一起...吧"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㅂ시다 (一起...吧)",
                        content: "1. <b>文法重點：</b>正式的勸誘句 (Let's...)。<br>2. <b>使用情境：</b>通常是男性長輩或正式場合使用。對長輩不能用（這是不禮貌的），對長輩要用 `같이 가요` (一起走吧)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㅂ시다</span>，有尾音接 <span class='hl'>읍시다</span>。"
                    },
                    segments: [
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "쉽시다.", reading: "swipsida", meaning: "休息吧", pos: "勸誘句" },
                        { word: "우리", reading: "uri", meaning: "我們", pos: "代名詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "갑시다.", reading: "gapsida", meaning: "去吧", pos: "勸誘句" },
                        { word: "여기서", reading: "yeogiseo", meaning: "在這裡", pos: "地點" },
                        { word: "만납시다.", reading: "mannapsida", meaning: "見面吧", pos: "勸誘句" }
                    ]
                },
                {
                    id: 1058,
                    targetText: "커피 한잔할래요? 주말에 같이 등산 갈래요? 저는 집에서 쉴래요.",
                    sourceText: "要喝杯咖啡嗎？週末要一起去登山嗎？我想在家休息。",
                    roman: "Keopi hanjan hallae-yo? Jumal-e gachi deungsan gallae-yo? Jeo-neun jib-eseo swillae-yo.",
                    learningTarget: {
                        ko: "(으)ㄹ래요",
                        zh: "要...嗎/我想"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ래요? (要...嗎？/我想...)",
                        content: "1. <b>文法重點：</b>詢問對方意願或表達自己意願。<br>2. <b>語氣：</b>比 `(으)ㅂ시다` 柔和且親切，朋友或熟人之間常用。<br>3. <b>答句：</b>如果是回答，表示「我想要做...」的意志。"
                    },
                    segments: [
                        { word: "커피", reading: "keopi", meaning: "咖啡", pos: "名詞" },
                        { word: "한잔할래요?", reading: "hanjan hallae-yo", meaning: "要喝一杯嗎", pos: "意願疑問句" },
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "등산", reading: "deungsan", meaning: "登山", pos: "名詞" },
                        { word: "갈래요?", reading: "gallae-yo", meaning: "要去嗎", pos: "意願疑問句" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "집에서", reading: "jib-eseo", meaning: "在家", pos: "地點" },
                        { word: "쉴래요.", reading: "swillae-yo", meaning: "想要休息", pos: "意志句" }
                    ]
                },
                {
                    id: 1059,
                    targetText: "주문하시겠어요? 커피를 더 드시겠어요? 같이 가시겠어요?",
                    sourceText: "要點餐嗎？要再來點咖啡嗎？要一起去嗎？",
                    roman: "Jumun hasigesseoyo? Keopi-reul deo deusigesseoyo? Gachi gasigesseoyo?",
                    learningTarget: {
                        ko: "(으)시겠어요",
                        zh: "您要...嗎?"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)시겠어요? (您要...嗎？)",
                        content: "1. <b>文法重點：</b>極度禮貌地詢問對方意願。<br>2. <b>結構：</b><span class='hl'>시</span> (敬語) + <span class='hl'>겠</span> (意志) + <span class='hl'>어요</span>。<br>3. <b>情境：</b>服務業對客人，或對長輩使用。"
                    },
                    segments: [
                        { word: "주문", reading: "jumun", meaning: "點餐", pos: "名詞" },
                        { word: "하시겠어요?", reading: "hasigesseoyo", meaning: "您要...嗎", pos: "敬語疑問句" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "더", reading: "deo", meaning: "再/更", pos: "副詞" },
                        { word: "드시겠어요?", reading: "deusigesseoyo", meaning: "您要喝嗎", pos: "敬語疑問句" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "가시겠어요?", reading: "gasigesseoyo", meaning: "您要去嗎", pos: "敬語疑問句" }
                    ]
                }
            ]
        },
        {
            title: "13. 意圖與計畫",
            sentences: [
                {
                    id: 1060,
                    targetText: "열심히 공부하겠어요. 제가 먼저 가겠습니다. 잘 먹겠습니다.",
                    sourceText: "我會努力唸書的。我要先走了。我要開動了(會好好吃的)。",
                    roman: "Yeolsimhi gongbuhagesseoyo. Je-ga meonjeo gagesseumnida. Jal meokgesseumnida.",
                    learningTarget: {
                        ko: "겠어요",
                        zh: "我要/會"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-겠어요 (我要/會...)",
                        content: "1. <b>文法重點：</b>表達說話者強烈的意志或決心。<br>2. <b>語氣：</b>比 `(으)ㄹ게요` 更正式、堅定。<br>3. <b>慣用：</b><span class='hl'>잘 먹겠습니다</span> (我要開動了) 也是源自於此文法（表達我會好好吃的決心）。"
                    },
                    segments: [
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "공부하겠어요.", reading: "gongbuhagesseoyo", meaning: "會唸書", pos: "意志句" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "먼저", reading: "meonjeo", meaning: "先", pos: "副詞" },
                        { word: "가겠습니다.", reading: "gagesseumnida", meaning: "要走了", pos: "意志句(格式體)" },
                        { word: "잘", reading: "jal", meaning: "好好的", pos: "副詞" },
                        { word: "먹겠습니다.", reading: "meokgesseumnida", meaning: "會吃(開動了)", pos: "意志句(格式體)" }
                    ]
                },
                {
                    id: 1061,
                    targetText: "나중에 전화할게요. 제가 도와줄게요. 기다릴게요.",
                    sourceText: "晚點再打電話給你。我來幫你。我會等你的。",
                    roman: "Najung-e jeonhwahalgeyo. Je-ga dowajulgeyo. Gidarilgeyo.",
                    learningTarget: {
                        ko: "(으)ㄹ게요",
                        zh: "我會 (承諾)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ게요 (我會...)",
                        content: "1. <b>文法重點：</b>表達對聽話者的承諾，或當下的決定。<br>2. <b>限制：</b>主詞必須是「我」。<br>3. <b>區別：</b>這不是單純的未來式，而是強調「約定」或「這件事與你有關」。"
                    },
                    segments: [
                        { word: "나중에", reading: "najung-e", meaning: "之後/晚點", pos: "時間詞" },
                        { word: "전화할게요.", reading: "jeonhwahalgeyo", meaning: "會打電話", pos: "承諾句" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "도와줄게요.", reading: "dowajulgeyo", meaning: "會幫你", pos: "承諾句" },
                        { word: "기다릴게요.", reading: "gidarilgeyo", meaning: "會等你", pos: "承諾句" }
                    ]
                },
                {
                    id: 1062,
                    targetText: "저는 커피를 마실래요. 오늘 안 나갈래요. 여기에 앉을래요.",
                    sourceText: "我要喝咖啡。我今天不出門。我要坐這。",
                    roman: "Jeo-neun keopi-reul masillae-yo. Oneul an nagallae-yo. Yeogi-e anjeullae-yo.",
                    learningTarget: {
                        ko: "(으)ㄹ래요",
                        zh: "我要 (選擇)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)ㄹ래요 (我要...)",
                        content: "1. <b>文法重點：</b>表達個人的選擇或意願。<br>2. <b>語氣：</b>比較隨意、親切，常用於口語中表達「我想選這個」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ래요</span>，有尾音接 <span class='hl'>을래요</span>。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "마실래요.", reading: "masillae-yo", meaning: "要喝", pos: "意志句" },
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "나갈래요.", reading: "nagallae-yo", meaning: "要出去", pos: "意志句" },
                        { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                        { word: "앉을래요.", reading: "anjeullae-yo", meaning: "要坐", pos: "意志句" }
                    ]
                }
            ]
        },
        {
            title: "14. 背景知識與說明",
            sentences: [
                {
                    id: 1063,
                    targetText: "시장에 가는데 뭐 필요한 거 있어요? 날씨가 좋은데 산책할까요? 질문이 있는데 물어봐도 돼요?",
                    sourceText: "我要去市場，有需要什麼嗎？天氣很好，要不要去散步？我有問題，可以問嗎？",
                    roman: "Sijang-e ganeunde mwo piryohan geo isseoyo? Nalssi-ga joeunde sanchaekalkkayo? Jilmun-i inneunde mureobwado doeyo.",
                    learningTarget: {
                        ko: "(으)ㄴ/는데",
                        zh: "背景說明"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄴ/는데 (背景說明)",
                        content: "1. <b>文法重點：</b>先說明背景情況，再提出建議、請求或問題。<br>2. <b>語氣：</b>這是一種委婉的開場白（例如：我有個問題...可以問嗎？）。<br>3. <b>接續：</b>動詞接 <span class='hl'>는데</span> (가다 ➝ 가는데)，形容詞接 <span class='hl'>(으)ㄴ데</span> (좋다 ➝ 좋은데)。"
                    },
                    segments: [
                        { word: "시장에", reading: "sijang-e", meaning: "去市場", pos: "目的地" },
                        { word: "가는데", reading: "ganeunde", meaning: "要去...(背景)", pos: "動詞+連接" },
                        { word: "뭐", reading: "mwo", meaning: "什麼", pos: "疑問詞" },
                        { word: "필요한 거", reading: "piryohan geo", meaning: "需要的東西", pos: "名詞片語" },
                        { word: "있어요?", reading: "isseoyo", meaning: "有嗎", pos: "形容詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "좋은데", reading: "joeunde", meaning: "很好...(背景)", pos: "形容詞+連接" },
                        { word: "산책할까요?", reading: "sanchaekalkkayo", meaning: "要散步嗎", pos: "提議疑問句" },
                        { word: "질문이", reading: "jilmun-i", meaning: "問題", pos: "名詞+助詞" },
                        { word: "있는데", reading: "inneunde", meaning: "有...(背景)", pos: "形容詞+連接" },
                        { word: "물어봐도 돼요?", reading: "mureobwado doeyo", meaning: "可以問嗎", pos: "許可疑問句" }
                    ]
                },
                {
                    id: 1064,
                    targetText: "집에 가니까 아무도 없었어요. 일어나니까 9시였어요. 학교에 가니까 문이 닫혀 있었어요.",
                    sourceText: "回到家一看，一個人都沒有。起床一看，已經9點了。去學校一看，門關著。",
                    roman: "Jib-e ganikka amudo eopseosseoyo. Ireonanikka ahopsiyeosseoyo. Hakgyo-e ganikka mun-i dachyeo isseosseoyo.",
                    learningTarget: {
                        ko: "(으)니까",
                        zh: "發現/結果"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)니까 (發現/結果)",
                        content: "1. <b>文法重點：</b>表示做完前一個動作後，<b>發現</b>了後面的事實。<br>2. <b>語義：</b>「我做了A，結果發現B」。這不是表示因果，而是表示「發現的契機」。<br>3. <b>時態：</b>前面的動詞通常用現在式，後面的發現通常用過去式。"
                    },
                    segments: [
                        { word: "집에", reading: "jib-e", meaning: "回家", pos: "目的地" },
                        { word: "가니까", reading: "ganikka", meaning: "去了一看(發現)", pos: "動詞+連接" },
                        { word: "아무도", reading: "amudo", meaning: "誰都/任何人", pos: "代名詞" },
                        { word: "없었어요.", reading: "eopseosseoyo", meaning: "沒有/不在", pos: "形容詞(過去)" },
                        { word: "일어나니까", reading: "ireonanikka", meaning: "起床一看(發現)", pos: "動詞+連接" },
                        { word: "9시였어요.", reading: "ahopsiyeosseoyo", meaning: "是9點了", pos: "名詞+過去語尾" },
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "目的地" },
                        { word: "가니까", reading: "ganikka", meaning: "去了一看(發現)", pos: "動詞+連接" },
                        { word: "문이", reading: "mun-i", meaning: "門", pos: "名詞+助詞" },
                        { word: "닫혀 있었어요.", reading: "dachyeo isseosseoyo", meaning: "關著", pos: "被動狀態" }
                    ]
                }
            ]
        },
        {
            title: "15. 目的與意圖",
            sentences: [
                {
                    id: 1065,
                    targetText: "공부하러 도서관에 가요. 친구를 만나러 왔어요. 운동하러 나가요.",
                    sourceText: "我去圖書館唸書。我來見朋友。出去運動。",
                    roman: "Gongbuhareo doseogwan-e gayo. Chingu-reul mannareo wasseoyo. Undonghareo nagayo.",
                    learningTarget: {
                        ko: "(으)러 가다",
                        zh: "為了...去"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)러 가다/오다 (為了...去/來)",
                        content: "1. <b>文法重點：</b>表示移動的目的。<br>2. <b>限制：</b>後面只能接移動動詞 (去/來/出去/進來...)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>러</span>，有尾音接 <span class='hl'>으러</span>。"
                    },
                    segments: [
                        { word: "공부하러", reading: "gongbuhareo", meaning: "為了唸書", pos: "動詞+連接" },
                        { word: "도서관에", reading: "doseogwan-e", meaning: "去圖書館", pos: "目的地" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만나러", reading: "mannareo", meaning: "為了見", pos: "動詞+連接" },
                        { word: "왔어요.", reading: "wasseoyo", meaning: "來了", pos: "動詞(過去)" },
                        { word: "운동하러", reading: "undonghareo", meaning: "為了運動", pos: "動詞+連接" },
                        { word: "나가요.", reading: "nagayo", meaning: "出去", pos: "動詞" }
                    ]
                },
                {
                    id: 1066,
                    targetText: "옷을 사려고 백화점에 가요. 살을 빼려고 운동해요. 내일 일찍 일어나려고 해요.",
                    sourceText: "為了買衣服去百貨公司。為了減肥做運動。打算明天早起。",
                    roman: "Os-eul saryeogo baekhwajeom-e gayo. Sar-eul ppaeryeogo undonghaeyo. Naeil iljjik ireonaryeogo haeyo.",
                    learningTarget: {
                        ko: "(으)려고",
                        zh: "為了/打算"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)려고 (為了.../打算...)",
                        content: "1. <b>文法重點：</b>表示動作的意圖或目的。<br>2. <b>用法：</b><br>• <span class='hl'>V-(으)려고</span>：為了做A而做B (後面接各種動詞)。<br>• <span class='hl'>V-(으)려고 하다</span>：打算做... (表示計畫)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>려고</span>，有尾音接 <span class='hl'>으려고</span>。"
                    },
                    segments: [
                        { word: "옷을", reading: "os-eul", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "사려고", reading: "saryeogo", meaning: "為了買", pos: "動詞+連接" },
                        { word: "백화점에", reading: "baekhwajeom-e", meaning: "去百貨公司", pos: "目的地" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "살을", reading: "sar-eul", meaning: "肉/體重", pos: "名詞+助詞" },
                        { word: "빼려고", reading: "ppaeryeogo", meaning: "為了減(掉)", pos: "動詞+連接" },
                        { word: "운동해요.", reading: "undonghaeyo", meaning: "運動", pos: "動詞" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "일찍", reading: "iljjik", meaning: "早", pos: "副詞" },
                        { word: "일어나려고 해요.", reading: "ireonaryeogo haeyo", meaning: "打算起床", pos: "意圖句型" }
                    ]
                },
                {
                    id: 1067,
                    targetText: "건강을 위해서 담배를 끊으세요. 가족을 위해서 열심히 일해요. 한국에 가기 위해서 돈을 모아요.",
                    sourceText: "為了健康請戒菸。為了家人努力工作。為了去韓國正在存錢。",
                    roman: "Geongang-eul wihaeseo dambae-reul kkeuneuseyo. Gajog-eul wihaeseo yeolsimhi ilhaeyo. Hangug-e gagi wihaeseo don-eul moayo.",
                    learningTarget: {
                        ko: "기 위해서",
                        zh: "為了"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "N을/를 위해(서) / V-기 위해(서) (為了...)",
                        content: "1. <b>文法重點：</b>表示為了某個利益或目標。<br>2. <b>比較：</b>比 `(으)려고` 更正式、更強調「為了...的利益」。<br>3. <b>接續：</b>名詞接 <span class='hl'>을/를 위해서</span>，動詞接 <span class='hl'>기 위해서</span>。"
                    },
                    segments: [
                        { word: "건강을", reading: "geongang-eul", meaning: "健康", pos: "名詞+助詞" },
                        { word: "위해서", reading: "wihaeseo", meaning: "為了", pos: "文法助詞" },
                        { word: "담배를", reading: "dambae-reul", meaning: "菸", pos: "名詞+助詞" },
                        { word: "끊으세요.", reading: "kkeuneuseyo", meaning: "請戒", pos: "請求句" },
                        { word: "가족을", reading: "gajog-eul", meaning: "家人", pos: "名詞+助詞" },
                        { word: "위해서", reading: "wihaeseo", meaning: "為了", pos: "文法助詞" },
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "일해요.", reading: "ilhaeyo", meaning: "工作", pos: "動詞" },
                        { word: "한국에", reading: "hangug-e", meaning: "去韓國", pos: "目的地" },
                        { word: "가기 위해서", reading: "gagi wihaeseo", meaning: "為了去", pos: "動詞片語" },
                        { word: "돈을", reading: "don-eul", meaning: "錢", pos: "名詞+助詞" },
                        { word: "모아요.", reading: "moayo", meaning: "收集/存", pos: "動詞" }
                    ]
                },
                {
                    id: 1068,
                    targetText: "술을 끊기로 했어요. 친구와 3시에 만나기로 했어요. 올해부터 운동하기로 했어요.",
                    sourceText: "決定戒酒了。和朋友決定3點見面。決定從今年開始運動。",
                    roman: "Sur-eul kkeunkiro haesseoyo. Chingu-wa samsi-e mannakiro haesseoyo. Olhae-buteo undonghakiro haesseoyo.",
                    learningTarget: {
                        ko: "기로 하다",
                        zh: "決定/約定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-기로 하다 (決定/約定做...)",
                        content: "1. <b>文法重點：</b>表示做出了某種決定、決心或與人約定。<br>2. <b>時態：</b>因為決定「已經做好了」，所以通常用過去式 <span class='hl'>-기로 했어요</span>。<br>3. <b>接續：</b>直接接在動詞語幹後。"
                    },
                    segments: [
                        { word: "술을", reading: "sur-eul", meaning: "酒", pos: "名詞+助詞" },
                        { word: "끊기로 했어요.", reading: "kkeunkiro haesseoyo", meaning: "決定戒了", pos: "文法慣用型" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "3시에", reading: "samsi-e", meaning: "在3點", pos: "時間詞" },
                        { word: "만나기로 했어요.", reading: "mannakiro haesseoyo", meaning: "約好見面", pos: "文法慣用型" },
                        { word: "올해부터", reading: "olhae-buteo", meaning: "從今年開始", pos: "時間詞" },
                        { word: "운동하기로 했어요.", reading: "undonghakiro haesseoyo", meaning: "決定運動", pos: "文法慣用型" }
                    ]
                }
            ]
        },
        {
            title: "16. 條件與假設",
            sentences: [
                {
                    id: 1069,
                    targetText: "비가 오면 집에 있어요. 시간이 있으면 놀러 오세요. 너무 매우면 먹지 마세요.",
                    sourceText: "如果下雨，我就在家。如果有時間，請來玩。如果太辣，請不要吃。",
                    roman: "Bi-ga omyeon jib-e isseoyo. Sigan-i isseumyeon nolleo oseyo. Neomu maeumyeon meokji maseyo.",
                    learningTarget: {
                        ko: "(으)면",
                        zh: "如果"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)면 (如果...)",
                        content: "1. <b>文法重點：</b>表示條件或假設的情況。<br>2. <b>用法：</b>既可以表示「如果（假設）」，也可以表示「當...的時候（習慣性條件）」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>면</span>，有尾音接 <span class='hl'>으면</span>。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "오면", reading: "omyeon", meaning: "如果下(雨)", pos: "動詞+條件" },
                        { word: "집에", reading: "jib-e", meaning: "在家", pos: "地點" },
                        { word: "있어요.", reading: "isseoyo", meaning: "在", pos: "形容詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있으면", reading: "isseumyeon", meaning: "如果有", pos: "形容詞+條件" },
                        { word: "놀러 오세요.", reading: "nolleo oseyo", meaning: "請來玩", pos: "動詞片語" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "매우면", reading: "maeumyeon", meaning: "如果辣", pos: "形容詞+條件" },
                        { word: "먹지 마세요.", reading: "meokji maseyo", meaning: "請不要吃", pos: "禁止句" }
                    ]
                },
                {
                    id: 1070,
                    targetText: "한국에 가려면 돈을 모으세요. 살을 빼려면 운동해야 해요. 친구를 만나려면 카페에 가세요.",
                    sourceText: "如果想去韓國，請存錢。如果想減肥，必須運動。如果想見朋友，請去咖啡廳。",
                    roman: "Hangug-e garyeomyeon don-eul moeuseyo. Sar-eul ppaeryeomyeon undonghaeya haeyo. Chingu-reul mannaryeomyeon kape-e gaseyo.",
                    learningTarget: {
                        ko: "(으)려면",
                        zh: "如果想要"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-(으)려면 (如果想要...)",
                        content: "1. <b>文法重點：</b>表示「如果意圖做某事...」。<br>2. <b>來源：</b>它是 `(으)려고 하면` (如果打算做...) 的縮略形。<br>3. <b>搭配：</b>後句常接建議 (하세요) 或義務 (아야 해요)。"
                    },
                    segments: [
                        { word: "한국에", reading: "hangug-e", meaning: "去韓國", pos: "目的地" },
                        { word: "가려면", reading: "garyeomyeon", meaning: "如果想去", pos: "意圖假設" },
                        { word: "돈을", reading: "don-eul", meaning: "錢", pos: "名詞+助詞" },
                        { word: "모으세요.", reading: "moeuseyo", meaning: "請存/收集", pos: "請求句" },
                        { word: "살을", reading: "sar-eul", meaning: "體重/肉", pos: "名詞+助詞" },
                        { word: "빼려면", reading: "ppaeryeomyeon", meaning: "如果想減", pos: "意圖假設" },
                        { word: "운동해야 해요.", reading: "undonghaeya haeyo", meaning: "必須運動", pos: "義務句" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만나려면", reading: "mannaryeomyeon", meaning: "如果想見", pos: "意圖假設" },
                        { word: "카페에", reading: "kape-e", meaning: "去咖啡廳", pos: "目的地" },
                        { word: "가세요.", reading: "gaseyo", meaning: "請去", pos: "請求句" }
                    ]
                },
                {
                    id: 1071,
                    targetText: "비가 와도 등산을 갈 거예요. 바빠도 밥은 먹어야 해요. 배워도 어려워요.",
                    sourceText: "即使下雨也要去登山。即使忙也要吃飯。即使學了也很難。",
                    roman: "Bi-ga wado deungsan-eul gal geoyeyo. Bappado bab-eun meogeoya haeyo. Baewodo eoryeowoyo.",
                    learningTarget: {
                        ko: "아/어도",
                        zh: "即使...也"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-아/어도 (即使...也...)",
                        content: "1. <b>文法重點：</b>表示讓步，即使前面的情況發生，後面的結果也不會改變。<br>2. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아도 / 其他接어도 / 하다接해도)。<br>3. <b>語氣：</b>強調意志堅定或情況無奈。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "와도", reading: "wado", meaning: "即使下", pos: "動詞+讓步" },
                        { word: "등산을", reading: "deungsan-eul", meaning: "登山", pos: "名詞+助詞" },
                        { word: "갈 거예요.", reading: "gal geoyeyo", meaning: "會去", pos: "未來式" },
                        { word: "바빠도", reading: "bappado", meaning: "即使忙", pos: "形容詞+讓步" },
                        { word: "밥은", reading: "bab-eun", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹어야 해요.", reading: "meogeoya haeyo", meaning: "必須吃", pos: "義務句" },
                        { word: "배워도", reading: "baewodo", meaning: "即使學了", pos: "動詞+讓步" },
                        { word: "어려워요.", reading: "eoryeowoyo", meaning: "難", pos: "形容詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法",
    units: [
        {
            title: "17. 推測",
            sentences: [
                {
                    id: 1072,
                    targetText: "피곤하겠어요. 그 영화는 재미있겠어요. 선물을 받아서 좋겠어요.",
                    sourceText: "你看起來很累(一定很累吧)。那部電影應該很有趣。收到禮物一定很開心。",
                    roman: "Pigonhagesseoyo. Geu yeonghwa-neun jaemiitgesseoyo. Seonmur-eul badaseo jokenneoyo.",
                    learningTarget: {
                        ko: "겠어요",
                        zh: "一定...吧 (推測)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-겠어요 (推測：一定...吧)",
                        content: "1. <b>文法重點：</b>表示說話者看到當下情況後的「主觀推測」或「情感共鳴」。<br>2. <b>語氣：</b>常用於同理對方的心情（例如：你一定很累吧、一定很開心吧）。<br>3. <b>接續：</b>直接接在語幹後。"
                    },
                    segments: [
                        { word: "피곤하겠어요.", reading: "pigonhagesseoyo", meaning: "一定很累吧", pos: "形容詞+推測" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "영화는", reading: "yeonghwa-neun", meaning: "電影", pos: "名詞+助詞" },
                        { word: "재미있겠어요.", reading: "jaemiitgesseoyo", meaning: "應該很有趣", pos: "形容詞+推測" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "받아서", reading: "badaseo", meaning: "因為收到", pos: "動詞+連接" },
                        { word: "좋겠어요.", reading: "jokenneoyo", meaning: "一定很開心吧", pos: "形容詞+推測" }
                    ]
                },
                {
                    id: 1073,
                    targetText: "내일은 비가 올 거예요. 친구는 지금 집에 있을 거예요. 이 옷이 비쌀 거예요.",
                    sourceText: "明天可能會下雨。朋友現在可能在家。這件衣服可能會貴。",
                    roman: "Naeir-eun bi-ga ol geoyeyo. Chingu-neun jigeum jib-e isseul geoyeyo. I os-i bissal geoyeyo.",
                    learningTarget: {
                        ko: "(으)ㄹ 거예요",
                        zh: "可能/應該會 (推測)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄹ 거예요 (推測：可能/應該會...)",
                        content: "1. <b>文法重點：</b>表示基於知識或經驗的「機率性推測」。<br>2. <b>區別：</b>雖然形式跟「未來式」一樣，但當主詞是第三人稱或非生命體時，通常表示推測。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ 거예요</span>，有尾音接 <span class='hl'>을 거예요</span>。"
                    },
                    segments: [
                        { word: "내일은", reading: "naeir-eun", meaning: "明天", pos: "時間詞+助詞" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "올 거예요.", reading: "ol geoyeyo", meaning: "可能會下", pos: "推測" },
                        { word: "친구는", reading: "chingu-neun", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "집에", reading: "jib-e", meaning: "在家", pos: "地點" },
                        { word: "있을 거예요.", reading: "isseul geoyeyo", meaning: "應該在", pos: "推測" },
                        { word: "이 옷이", reading: "i os-i", meaning: "這件衣服", pos: "名詞+助詞" },
                        { word: "비쌀 거예요.", reading: "bissal geoyeyo", meaning: "可能會貴", pos: "推測" }
                    ]
                },
                {
                    id: 1074,
                    targetText: "내일 비가 올까요? 그 사람이 올까요? 이 김치가 매울까요?",
                    sourceText: "明天會下雨嗎？(你覺得呢) 那個人會來嗎？這個泡菜會辣嗎？",
                    roman: "Naeil bi-ga olkkayo? Geu saram-i olkkayo? I gimchi-ga maeulkkayo?",
                    learningTarget: {
                        ko: "(으)ㄹ까요",
                        zh: "你覺得...嗎 (疑問推測)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄹ까요? (疑問推測：你覺得...嗎？)",
                        content: "1. <b>文法重點：</b>詢問對方對於某件事的推測或看法 (Do you think...?)。<br>2. <b>用法：</b>與 Unit 12 的「提議」不同，這裡主詞通常是第三人稱或事物。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。"
                    },
                    segments: [
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "올까요?", reading: "olkkayo", meaning: "會下嗎", pos: "推測疑問句" },
                        { word: "그 사람이", reading: "geu saram-i", meaning: "那個人", pos: "名詞+助詞" },
                        { word: "올까요?", reading: "olkkayo", meaning: "會來嗎", pos: "推測疑問句" },
                        { word: "이 김치가", reading: "i gimchi-ga", meaning: "這個泡菜", pos: "名詞+助詞" },
                        { word: "매울까요?", reading: "maeulkkayo", meaning: "會辣嗎", pos: "推測疑問句" }
                    ]
                },
                {
                    id: 1075,
                    targetText: "비가 오는 것 같아요. 저 사람은 착한 것 같아요. 벌써 집에 간 것 같아요.",
                    sourceText: "好像在下雨。那個人好像很善良。好像已經回家了。",
                    roman: "Bi-ga oneun geot gatayo. Jeo saram-eun chakan geot gatayo. Beolsseo jib-e gan geot gatayo.",
                    learningTarget: {
                        ko: "것 같다",
                        zh: "好像..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄴ/는/(으)ㄹ 것 같다 (好像...)",
                        content: "1. <b>文法重點：</b>表示不確定的推測或委婉的意見。<br>2. <b>接續(重要)：</b><br>• 動詞(現在)：接 <span class='hl'>는 것 같다</span> (오는 것 같아요)。<br>• 動詞(過去)：接 <span class='hl'>(으)ㄴ 것 같다</span> (간 것 같아요)。<br>• 形容詞(現在)：接 <span class='hl'>(으)ㄴ 것 같다</span> (착한 것 같아요)。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "오는 것 같아요.", reading: "oneun geot gatayo", meaning: "好像在下", pos: "推測(動詞現在)" },
                        { word: "저 사람은", reading: "jeo saram-eun", meaning: "那個人", pos: "名詞+助詞" },
                        { word: "착한 것 같아요.", reading: "chakan geot gatayo", meaning: "好像很善良", pos: "推測(形容詞)" },
                        { word: "벌써", reading: "beolsseo", meaning: "已經", pos: "副詞" },
                        { word: "집에", reading: "jib-e", meaning: "回家", pos: "目的地" },
                        { word: "간 것 같아요.", reading: "gan geot gatayo", meaning: "好像去了", pos: "推測(動詞過去)" }
                    ]
                }
            ]
        },
        {
            title: "18. 句子中詞語形態的轉變",
            sentences: [
                {
                    id: 1076,
                    targetText: "이것은 어제 읽은 책이에요. 저분은 지금 노래하는 사람이에요. 내일 할 일이 많아요.",
                    sourceText: "這是昨天讀的書。那位是現在正在唱歌的人。有很多明天要做的事。",
                    roman: "Igeos-eun eoje ilgeun chaeg-ieyo. Jeobun-eun jigeum noraehaneun saram-ieyo. Naeil hal ir-i manayo.",
                    learningTarget: {
                        ko: "(으)ㄴ/는/(으)ㄹ",
                        zh: "冠形詞形 (動詞修飾名詞)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "冠形詞形 (動詞修飾名詞)",
                        content: "1. <b>文法重點：</b>將動詞轉變為修飾名詞的形態 (做...的N)。<br>2. <b>時態變化：</b><br>• <b>過去：</b>V-<span class='hl'>(으)ㄴ</span> (읽은 책 讀了的書)。<br>• <b>現在：</b>V-<span class='hl'>는</span> (노래하는 사람 正在唱歌的人)。<br>• <b>未來：</b>V-<span class='hl'>(으)ㄹ</span> (할 일 要做的事)。"
                    },
                    segments: [
                        { word: "이것은", reading: "igeos-eun", meaning: "這個", pos: "代名詞+助詞" },
                        { word: "어제", reading: "eoje", meaning: "昨天", pos: "時間詞" },
                        { word: "읽은", reading: "ilgeun", meaning: "讀過的", pos: "動詞修飾形" },
                        { word: "책이에요.", reading: "chaeg-ieyo", meaning: "是書", pos: "名詞+語尾" },
                        { word: "저분은", reading: "jeobun-eun", meaning: "那位", pos: "代名詞+助詞" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "노래하는", reading: "noraehaneun", meaning: "唱歌的", pos: "動詞修飾形" },
                        { word: "사람이에요.", reading: "saram-ieyo", meaning: "是人", pos: "名詞+語尾" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "할", reading: "hal", meaning: "要做的", pos: "動詞修飾形" },
                        { word: "일이", reading: "ir-i", meaning: "事情", pos: "名詞+助詞" },
                        { word: "많아요.", reading: "manayo", meaning: "很多", pos: "形容詞" }
                    ]
                },
                {
                    id: 1077,
                    targetText: "오늘 날씨가 추워요. 저 꽃이 예뻐요. 맛있는 음식을 먹어요.",
                    sourceText: "今天天氣很冷。那朵花很漂亮。吃好吃的食物。",
                    roman: "Oneul nalssi-ga chuwoyo. Jeo kkoch-i yeppeoyo. Masinneun eumsig-eul meogeoyo.",
                    learningTarget: {
                        ko: "(으)ㄴ/는",
                        zh: "形容詞修飾名詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "形容詞修飾名詞",
                        content: "1. <b>文法重點：</b>形容詞修飾名詞時 (漂亮的、冷的)，需改變形態。<br>2. <b>接續：</b><br>• 無尾音：接 <span class='hl'>ㄴ</span> (예쁘다 ➝ 예쁜)。<br>• 有尾音：接 <span class='hl'>은</span> (작다 ➝ 작은)。<br>• <b>例外：</b><span class='hl'>있다/없다</span> 系列形容詞接 <span class='hl'>는</span> (맛있다 ➝ 맛있는)。"
                    },
                    segments: [
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "추워요.", reading: "chuwoyo", meaning: "冷", pos: "形容詞" },
                        { word: "저", reading: "jeo", meaning: "那", pos: "冠形詞" },
                        { word: "꽃이", reading: "kkochi", meaning: "花", pos: "名詞+助詞" },
                        { word: "예뻐요.", reading: "yeppeoyo", meaning: "漂亮", pos: "形容詞" },
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾形" },
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" }
                    ]
                },
                {
                    id: 1078,
                    targetText: "한국어를 공부하기가 재미있어요. 일찍 일어나기가 힘들어요. 제 취미는 음악 듣기예요.",
                    sourceText: "學韓語很有趣。早起很累。我的興趣是聽音樂。",
                    roman: "Hangugeo-reul gongbuhagi-ga jaemiisseoyo. Iljjik ireonagi-ga himdeureoyo. Je chwimi-neun eumak deutgi-yeyo.",
                    learningTarget: {
                        ko: "기",
                        zh: "名詞化"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-기 (名詞化)",
                        content: "1. <b>文法重點：</b>將動詞變成名詞 (做...這件事)。<br>2. <b>用法：</b>常當作句子的主詞，搭配形容詞 (如：...很難、...很有趣)。<br>3. <b>接續：</b>直接接在語幹後 (공부하다 ➝ 공부하기)。"
                    },
                    segments: [
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "공부하기가", reading: "gongbuhagi-ga", meaning: "唸書這件事", pos: "名詞化+助詞" },
                        { word: "재미있어요.", reading: "jaemiisseoyo", meaning: "有趣", pos: "形容詞" },
                        { word: "일찍", reading: "iljjik", meaning: "早", pos: "副詞" },
                        { word: "일어나기가", reading: "ireonagi-ga", meaning: "起床這件事", pos: "名詞化+助詞" },
                        { word: "힘들어요.", reading: "himdeureoyo", meaning: "累/辛苦", pos: "形容詞" },
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "취미는", reading: "chwimi-neun", meaning: "興趣", pos: "名詞+助詞" },
                        { word: "음악", reading: "eumak", meaning: "音樂", pos: "名詞" },
                        { word: "듣기예요.", reading: "deutgi-yeyo", meaning: "是聽", pos: "名詞化+語尾" }
                    ]
                },
                {
                    id: 1079,
                    targetText: "머리를 짧게 잘라 주세요. 아이들이 즐겁게 놀아요. 크게 말해 주세요.",
                    sourceText: "請把頭髮剪短。孩子們開心地玩耍。請大聲點說。",
                    roman: "Meori-reul jjalge jalla juseyo. Aideur-i jeulgeopge norayo. Keuge malhae juseyo.",
                    learningTarget: {
                        ko: "게",
                        zh: "地 (副詞化)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A-게 (副詞化：...地)",
                        content: "1. <b>文法重點：</b>將形容詞變為副詞，用來修飾後面的動詞。<br>2. <b>接續：</b>直接接在形容詞語幹後 (짧다 ➝ 짧게)。<br>3. <b>例句解析：</b>短(짧다) ➝ 短短地(짧게) + 剪(자르다)。"
                    },
                    segments: [
                        { word: "머리를", reading: "meori-reul", meaning: "頭髮", pos: "名詞+助詞" },
                        { word: "짧게", reading: "jjalge", meaning: "短地", pos: "副詞化" },
                        { word: "잘라 주세요.", reading: "jalla juseyo", meaning: "請剪", pos: "請求句" },
                        { word: "아이들이", reading: "aideur-i", meaning: "孩子們", pos: "名詞+助詞" },
                        { word: "즐겁게", reading: "jeulgeopge", meaning: "開心地/快樂地", pos: "副詞化" },
                        { word: "놀아요.", reading: "norayo", meaning: "玩", pos: "動詞" },
                        { word: "크게", reading: "keuge", meaning: "大聲地", pos: "副詞化" },
                        { word: "말해 주세요.", reading: "malhae juseyo", meaning: "請說", pos: "請求句" }
                    ]
                },
                {
                    id: 1080,
                    targetText: "아이들은 사탕을 좋아해요. 친구가 성적이 안 좋아서 슬퍼해요. 무서워하지 마세요.",
                    sourceText: "孩子們喜歡糖果。朋友因為成績不好而難過。請不要害怕。",
                    roman: "Aideur-eun satang-eul joahaeyo. Chingu-ga seongjeog-i an joaseo seulpeohaeyo. Museowohaji maseyo.",
                    learningTarget: {
                        ko: "아/어하다",
                        zh: "心情動詞化"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A-아/어하다 (心情動詞化)",
                        content: "1. <b>文法重點：</b>將表達心情的「形容詞」變成「動詞」。<br>2. <b>用法：</b><br>• 形容詞 (슬프다)：主詞通常是「我」。<br>• 動詞化 (슬퍼하다)：主詞通常是「第三人稱」(他/朋友)，且可以接受詞。<br>3. <b>接續：</b>依母音規則 (좋다 ➝ 좋아하다)。"
                    },
                    segments: [
                        { word: "아이들은", reading: "aideur-eun", meaning: "孩子們", pos: "名詞+助詞" },
                        { word: "사탕을", reading: "satang-eul", meaning: "糖果", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" },
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "성적이", reading: "seongjeog-i", meaning: "成績", pos: "名詞+助詞" },
                        { word: "안 좋아서", reading: "an joaseo", meaning: "因為不好", pos: "形容詞+連接" },
                        { word: "슬퍼해요.", reading: "seulpeohaeyo", meaning: "感到傷心", pos: "動詞" },
                        { word: "무서워하지 마세요.", reading: "museowohaji maseyo", meaning: "請不要害怕", pos: "禁止句" }
                    ]
                }
            ]
        },
        {
            title: "19. 狀態表達",
            sentences: [
                {
                    id: 1081,
                    targetText: "저 여자는 치마를 입고 있어요. 안경을 쓰고 있어요. 구두를 신고 있어요.",
                    sourceText: "那個女生穿著裙子。戴著眼鏡。穿著皮鞋。",
                    roman: "Jeo yeoja-neun chima-reul ipgo isseoyo. Angyeong-eul sseugo isseoyo. Gudu-reul singo isseoyo.",
                    learningTarget: {
                        ko: "고 있다",
                        zh: "穿著 (狀態持續)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-고 있다 (狀態持續：穿著)",
                        content: "1. <b>文法重點：</b>表示動作完成後，「結果狀態」的持續。<br>2. <b>用法：</b>專用於「穿戴」類動詞 (입다, 쓰다, 신다, 타다)。<br>3. <b>區別：</b>雖然形式跟「正在做」一樣，但這裡強調的是「身上穿著的狀態」，而不是正在穿的動作。"
                    },
                    segments: [
                        { word: "저", reading: "jeo", meaning: "那", pos: "冠形詞" },
                        { word: "여자는", reading: "yeoja-neun", meaning: "女生", pos: "名詞+助詞" },
                        { word: "치마를", reading: "chima-reul", meaning: "裙子", pos: "名詞+助詞" },
                        { word: "입고 있어요.", reading: "ipgo isseoyo", meaning: "穿著", pos: "狀態持續" },
                        { word: "안경을", reading: "angyeong-eul", meaning: "眼鏡", pos: "名詞+助詞" },
                        { word: "쓰고 있어요.", reading: "sseugo isseoyo", meaning: "戴著", pos: "狀態持續" },
                        { word: "구두를", reading: "gudu-reul", meaning: "皮鞋", pos: "名詞+助詞" },
                        { word: "신고 있어요.", reading: "singo isseoyo", meaning: "穿著(鞋)", pos: "狀態持續" }
                    ]
                },
                {
                    id: 1082,
                    targetText: "학생들이 앉아 있어요. 문이 열려 있어요. 꽃이 피어 있어요.",
                    sourceText: "學生們坐著。門開著。花開著。",
                    roman: "Haksaengdeur-i anja isseoyo. Mun-i yeollyeo isseoyo. Kkoch-i pieo isseoyo.",
                    learningTarget: {
                        ko: "아/어 있다",
                        zh: "...著 (狀態持續)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-아/어 있다 (狀態持續：...著)",
                        content: "1. <b>文法重點：</b>表示動作已經結束，但其狀態保留下來。<br>2. <b>限制：</b>只能用於<b>自動詞</b> (不需要受詞的動詞)，如 앉다(坐), 서다(站), 피다(開花)。<br>3. <b>比較：</b>`고 있다` 是動作進行中，`아/어 있다` 是動作結束後的靜止狀態。"
                    },
                    segments: [
                        { word: "학생들이", reading: "haksaengdeur-i", meaning: "學生們", pos: "名詞+助詞" },
                        { word: "앉아 있어요.", reading: "anja isseoyo", meaning: "坐著", pos: "狀態持續" },
                        { word: "문이", reading: "mun-i", meaning: "門", pos: "名詞+助詞" },
                        { word: "열려 있어요.", reading: "yeollyeo isseoyo", meaning: "開著", pos: "狀態持續" },
                        { word: "꽃이", reading: "kkochi", meaning: "花", pos: "名詞+助詞" },
                        { word: "피어 있어요.", reading: "pieo isseoyo", meaning: "開著", pos: "狀態持續" }
                    ]
                },
                {
                    id: 1083,
                    targetText: "날씨가 추워졌어요. 얼굴이 빨개졌어요. 청소를 해서 깨끗해졌어요.",
                    sourceText: "天氣變冷了。臉變紅了。打掃之後變得乾淨了。",
                    roman: "Nalssi-ga chuwojyeosseoyo. Eolgur-i ppalgaejyeosseoyo. Cheongso-reul haeseo kkaekkeuthaejyeosseoyo.",
                    learningTarget: {
                        ko: "아/어지다",
                        zh: "變得..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A-아/어지다 (變得...)",
                        content: "1. <b>文法重點：</b>表示狀態的變化。<br>2. <b>接續：</b>接在形容詞後 (춥다 ➝ 추워지다)。<br>3. <b>時態：</b>因為變化通常已經發生，所以常用過去式 <span class='hl'>-아/어졌어요</span>。"
                    },
                    segments: [
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "추워졌어요.", reading: "chuwojyeosseoyo", meaning: "變冷了", pos: "形容詞+變化" },
                        { word: "얼굴이", reading: "eolgur-i", meaning: "臉", pos: "名詞+助詞" },
                        { word: "빨개졌어요.", reading: "ppalgaejyeosseoyo", meaning: "變紅了", pos: "形容詞+變化" },
                        { word: "청소를", reading: "cheongso-reul", meaning: "打掃", pos: "名詞+助詞" },
                        { word: "해서", reading: "haeseo", meaning: "因為做", pos: "動詞+連接" },
                        { word: "깨끗해졌어요.", reading: "kkaekkeuthaejyeosseoyo", meaning: "變乾淨了", pos: "形容詞+變化" }
                    ]
                },
                {
                    id: 1084,
                    targetText: "김치를 좋아하게 되었어요. 한국으로 출장을 가게 되었어요. 회의 시간이 바뀌게 되었어요.",
                    sourceText: "變得喜歡泡菜了。要去韓國出差(變得要去了)。會議時間變更了。",
                    roman: "Gimchi-reul joahage doeeosseoyo. Hangug-euro chuljang-eul gage doeeosseoyo. Hoeui sigan-ibakkwige doeeosseoyo.",
                    learningTarget: {
                        ko: "게 되다",
                        zh: "變得/變成"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-게 되다 (變得.../變成...)",
                        content: "1. <b>文法重點：</b>表示由於外部原因或時間經過，導致情況發生變化。<br>2. <b>語氣：</b>強調「結果」，帶有「自然而然變成這樣」或「決定變成這樣」的意味。<br>3. <b>接續：</b>直接接在動詞語幹後。"
                    },
                    segments: [
                        { word: "김치를", reading: "gimchi-reul", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "좋아하게 되었어요.", reading: "joahage doeeosseoyo", meaning: "變得喜歡了", pos: "動詞+變化" },
                        { word: "한국으로", reading: "hangug-euro", meaning: "去韓國", pos: "地點" },
                        { word: "출장을", reading: "chuljang-eul", meaning: "出差", pos: "名詞+助詞" },
                        { word: "가게 되었어요.", reading: "gage doeeosseoyo", meaning: "變得要去了", pos: "動詞+變化" },
                        { word: "회의", reading: "hoeui", meaning: "會議", pos: "名詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "바뀌게 되었어요.", reading: "bakkwige doeeosseoyo", meaning: "被變更了", pos: "動詞+變化" }
                    ]
                }
            ]
        },
        {
            title: "20. 確認訊息",
            sentences: [
                {
                    id: 1085,
                    targetText: "저 사람이 누구인지 아세요? 이 옷이 얼마인지 모르겠어요. 내일 시간이 있는지 물어보세요.",
                    sourceText: "您知道那個人是誰嗎？不知道這件衣服多少錢。請問問看明天有沒有時間。",
                    roman: "Jeo saram-i nugu-inji aseyo? I os-i eolma-inji moreugesseoyo. Naeil sigan-i inneunji mureoboseyo.",
                    learningTarget: {
                        ko: "(으)ㄴ/는지",
                        zh: "是否/知不知道"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄴ/는지 (是否.../知不知道...)",
                        content: "1. <b>文法重點：</b>將疑問詞句轉為名詞子句，接「知道/不知道/問」等動詞。<br>2. <b>接續：</b><br>• 動詞/있다/없다 ➝ <span class='hl'>는지</span> (있는지)。<br>• 形容詞(無尾音) ➝ <span class='hl'>ㄴ지</span> (예쁜지)。<br>• 名詞 ➝ <span class='hl'>인지</span> (누구인지)。"
                    },
                    segments: [
                        { word: "저", reading: "jeo", meaning: "那", pos: "冠形詞" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "누구인지", reading: "nugu-inji", meaning: "是誰", pos: "名詞+連接" },
                        { word: "아세요?", reading: "aseyo", meaning: "知道嗎", pos: "動詞" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷이", reading: "os-i", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "얼마인지", reading: "eolma-inji", meaning: "是多少錢", pos: "名詞+連接" },
                        { word: "모르겠어요.", reading: "moreugesseoyo", meaning: "不知道", pos: "動詞" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있는지", reading: "inneunji", meaning: "有沒有", pos: "形容詞+連接" },
                        { word: "물어보세요.", reading: "mureoboseyo", meaning: "請問問看", pos: "動詞" }
                    ]
                },
                {
                    id: 1086,
                    targetText: "학교에 가는 데 30분 걸려요. 이 요리를 하는 데 1시간 걸렸어요. 집을 고치는 데 돈이 많이 들어요.",
                    sourceText: "去學校要花30分鐘。做這道料理花了一小時。修理房子花了很多錢。",
                    roman: "Hakgyo-e ganeun de samsip-bun geollyeoyo. I yori-reul haneun de han-sigan geollyeosseoyo. Jib-eul gochineun de don-i mani deureoyo.",
                    learningTarget: {
                        ko: "는 데 걸리다/들다",
                        zh: "做...花費..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "V-는 데 걸리다/들다 (做...花費...)",
                        content: "1. <b>文法重點：</b>表達做某動作所需的資源。<br>2. <b>搭配：</b><br>• 時間 ➝ <span class='hl'>걸리다</span> (花時間)。<br>• 金錢/力氣 ➝ <span class='hl'>들다</span> (花錢/費力)。<br>3. <b>注意：</b><span class='hl'>데</span> 這裡表示「情況/事情」，前面要有空格。"
                    },
                    segments: [
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "目的地" },
                        { word: "가는 데", reading: "ganeun de", meaning: "去的時候(花費)", pos: "動詞片語" },
                        { word: "30분", reading: "samsip-bun", meaning: "30分", pos: "時間" },
                        { word: "걸려요.", reading: "geollyeoyo", meaning: "花費(時間)", pos: "動詞" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "하는 데", reading: "haneun de", meaning: "做的時候(花費)", pos: "動詞片語" },
                        { word: "1시간", reading: "han-sigan", meaning: "1小時", pos: "時間" },
                        { word: "걸렸어요.", reading: "geollyeosseoyo", meaning: "花了(過去)", pos: "動詞" },
                        { word: "집을", reading: "jib-eul", meaning: "房子", pos: "名詞+助詞" },
                        { word: "고치는 데", reading: "gochineun de", meaning: "修理的時候(花費)", pos: "動詞片語" },
                        { word: "돈이", reading: "don-i", meaning: "錢", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "들어요.", reading: "deureoyo", meaning: "花費(錢)", pos: "動詞" }
                    ]
                },
                {
                    id: 1087,
                    targetText: "오늘 날씨가 춥지요? 한국 음식을 좋아하지요? 그 사람은 학생이지요?",
                    sourceText: "今天天氣很冷吧？你喜歡韓式料理吧？那個人是學生對吧？",
                    roman: "Oneul nalssi-ga chupjiyo? Hangug-eumsig-eul joahajiyo? Geu saram-eun haksaeng-ijiyo?",
                    learningTarget: {
                        ko: "지요",
                        zh: "是...吧?"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-지요? (是...吧？/對吧？)",
                        content: "1. <b>文法重點：</b>向對方確認自己已經知道，或認為對方也知道的事。<br>2. <b>縮寫：</b>口語中常縮略為 <span class='hl'>-죠?</span> (춥죠? / 학생이죠?)。<br>3. <b>接續：</b>直接接在語幹後。"
                    },
                    segments: [
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "춥지요?", reading: "chupjiyo", meaning: "冷吧", pos: "確認疑問句" },
                        { word: "한국", reading: "han-guk", meaning: "韓國", pos: "名詞" },
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "좋아하지요?", reading: "joahajiyo", meaning: "喜歡吧", pos: "確認疑問句" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "사람은", reading: "saram-eun", meaning: "人", pos: "名詞+助詞" },
                        { word: "학생이지요?", reading: "haksaeng-ijiyo", meaning: "是學生吧", pos: "確認疑問句" }
                    ]
                }
            ]
        },
        {
            title: "21. 發現與驚訝",
            sentences: [
                {
                    id: 1088,
                    targetText: "비가 오는군요! 한국말을 정말 잘하는군요! 저게 김치군요!",
                    sourceText: "原來在下雨啊！原來你韓語說得這麼好啊！原來那是泡菜啊！",
                    roman: "Bi-ga oneungunyo! Hangungmareul jeongmal jalhaneungunyo! Jeoge gimchigunyo!",
                    learningTarget: {
                        ko: "군요",
                        zh: "原來是...啊!"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-군요/는군요 (原來是...啊！)",
                        content: "1. <b>文法重點：</b>對新得知的消息或親眼確認的事實表達感嘆。<br>2. <b>接續：</b><br>• 動詞 ➝ 接 <span class='hl'>는군요</span> (오다 ➝ 오는군요)。<br>• 形容詞 ➝ 接 <span class='hl'>군요</span> (좋다 ➝ 좋군요)。<br>• 名詞 ➝ 接 <span class='hl'>이군요/군요</span>。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "오는군요!", reading: "oneungunyo", meaning: "原來在下啊", pos: "感嘆句" },
                        { word: "한국말을", reading: "hangungmareul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "잘하는군요!", reading: "jalhaneungunyo", meaning: "原來說得這麼好", pos: "感嘆句" },
                        { word: "저게", reading: "jeoge", meaning: "那個", pos: "代名詞" },
                        { word: "김치군요!", reading: "gimchigunyo", meaning: "原來是泡菜啊", pos: "名詞感嘆" }
                    ]
                },
                {
                    id: 1089,
                    targetText: "옷이 정말 예쁘네요. 시간이 참 빠르네요. 노래를 정말 잘하시네요.",
                    sourceText: "衣服真漂亮啊。時間過得真快啊。你唱歌真好聽。",
                    roman: "Os-i jeongmal yeppeuneyo. Sigan-i cham ppareuneyo. Norae-reul jeongmal jalhasineyo.",
                    learningTarget: {
                        ko: "네요",
                        zh: "真是...啊"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-네요 (真是...啊)",
                        content: "1. <b>文法重點：</b>對當下的經驗或感受表達驚訝、讚嘆或同感。<br>2. <b>比較：</b>比 `군요` 更口語、柔和，常用於對話中尋求對方的共鳴。<br>3. <b>接續：</b>直接接在語幹後 (예쁘다 ➝ 예쁘네요)。"
                    },
                    segments: [
                        { word: "옷이", reading: "os-i", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "예쁘네요.", reading: "yeppeuneyo", meaning: "真漂亮啊", pos: "感嘆句" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "참", reading: "cham", meaning: "真/很", pos: "副詞" },
                        { word: "빠르네요.", reading: "ppareuneyo", meaning: "真快啊", pos: "感嘆句" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "잘하시네요.", reading: "jalhasineyo", meaning: "唱得真好(敬語)", pos: "感嘆句" }
                    ]
                }
            ]
        },
        {
            title: "22. 附加語尾",
            sentences: [
                {
                    id: 1090,
                    targetText: "요즘 바쁜가요? 주말에 시간이 있나요? 그 영화가 재미있나요?",
                    sourceText: "最近很忙嗎？週末有時間嗎？那部電影有趣嗎？",
                    roman: "Yojeum bappeungayo? Jumal-e sigan-i innayo? Geu yeonghwa-ga jaemiinnayo?",
                    learningTarget: {
                        ko: "(으)ㄴ가요/나요",
                        zh: "溫柔疑問句"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A-(으)ㄴ가요? / V-나요? (溫柔疑問：...嗎？)",
                        content: "1. <b>文法重點：</b>比一般的 `아/어요` 更親切、溫柔的疑問句。<br>2. <b>接續：</b><br>• 形容詞：接 <span class='hl'>(으)ㄴ가요</span> (바쁘다 ➝ 바쁜가요)。<br>• 動詞：接 <span class='hl'>나요</span> (있다 ➝ 있나요)。<br>• <b>例外：</b>`이다` 接 <span class='hl'>ㄴ가요</span> (학생인가요?)。"
                    },
                    segments: [
                        { word: "요즘", reading: "yojeum", meaning: "最近", pos: "時間詞" },
                        { word: "바쁜가요?", reading: "bappeungayo", meaning: "忙嗎", pos: "形容詞疑問" },
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있나요?", reading: "innayo", meaning: "有嗎", pos: "形容詞(存在)疑問" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "영화가", reading: "yeonghwa-ga", meaning: "電影", pos: "名詞+助詞" },
                        { word: "재미있나요?", reading: "jaemiinnayo", meaning: "有趣嗎", pos: "形容詞疑問" }
                    ]
                },
                {
                    id: 1091,
                    targetText: "제가 지금 밥을 먹는데요. 이 옷은 너무 큰데요. 비가 오는데요!",
                    sourceText: "我現在正在吃飯(稍微不方便)。這件衣服太大了(我覺得)。下雨了耶(驚訝)！",
                    roman: "Je-ga jigeum bab-eul meongneundeyo. I os-eun neomu keundeyo. Bi-ga oneundeyo!",
                    learningTarget: {
                        ko: "(으)ㄴ/는데요",
                        zh: "婉轉/驚訝語尾"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "A/V-(으)ㄴ/는데요 (句尾：...)",
                        content: "1. <b>文法重點：</b>不把話說死，留有餘地的句尾。<br>2. <b>語氣功能：</b><br>• <b>婉轉拒絕/說明背景：</b>(我正在吃飯...所以現在不行)。<br>• <b>表達意見/不同意：</b>(我覺得有點大...)。<br>• <b>驚訝/感嘆：</b>(喔！下雨了耶！)。<br>3. <b>接續：</b>動詞接 <span class='hl'>는데요</span>，形容詞接 <span class='hl'>(으)ㄴ데요</span>。"
                    },
                    segments: [
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹는데요.", reading: "meongneundeyo", meaning: "正在吃...(婉轉)", pos: "動詞句尾" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷은", reading: "os-eun", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "큰데요.", reading: "keundeyo", meaning: "大...(意見)", pos: "形容詞句尾" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "오는데요!", reading: "oneundeyo", meaning: "下...耶(驚訝)", pos: "動詞句尾" }
                    ]
                }
            ]
        },
        {
            title: "23. 引用句",
            sentences: [
                {
                    id: 1092,
                    targetText: "친구가 \"내일 만나요\"라고 했어요. 여기에 \"입구\"라고 쓰여 있어요. 사람들은 저를 \"천재\"라고 불러요.",
                    sourceText: "朋友說：「明天見」。這上面寫著「入口」。大家叫我「天才」。",
                    roman: "Chingu-ga 'naeil mannayo'-rago haesseoyo. Yeogi-e 'ipgu'-rago sseuyeo isseoyo. Saramdeur-eun jeo-reul 'cheonjae'-rago bulleoyo.",
                    learningTarget: {
                        ko: "(이)라고 하다",
                        zh: "直接引用"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "直接引用 ( \"...\"(이)라고 하다 )",
                        content: "1. <b>文法重點：</b>原封不動地引用別人的話或文章內容。<br>2. <b>標點：</b>引用內容通常放在引號 <span class='hl'>\" \"</span> 中。<br>3. <b>接續：</b>引用內容結尾無尾音接 <span class='hl'>라고</span>，有尾音接 <span class='hl'>이라고</span>。"
                    },
                    segments: [
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "\"내일 만나요\"라고", reading: "naeil mannayo-rago", meaning: "說「明天見」", pos: "引用句" },
                        { word: "했어요.", reading: "haesseoyo", meaning: "說了", pos: "動詞(過去)" },
                        { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                        { word: "\"입구\"라고", reading: "ipgu-rago", meaning: "是「入口」", pos: "引用句" },
                        { word: "쓰여 있어요.", reading: "sseuyeo isseoyo", meaning: "寫著", pos: "被動狀態" },
                        { word: "사람들은", reading: "saramdeur-eun", meaning: "人們", pos: "名詞+助詞" },
                        { word: "저를", reading: "jeo-reul", meaning: "我", pos: "代名詞+助詞" },
                        { word: "\"천재\"라고", reading: "cheonjae-rago", meaning: "叫「天才」", pos: "引用句" },
                        { word: "불러요.", reading: "bulleoyo", meaning: "叫/稱呼", pos: "動詞" }
                    ]
                },
                {
                    id: 1093,
                    targetText: "친구가 여행을 간다고 해요. 오늘 날씨가 좋다고 해요. 그 사람은 의사라고 해요.",
                    sourceText: "朋友說他要去旅行。聽說今天天氣很好。他說他是醫生。",
                    roman: "Chingu-ga yeohaeng-eul gandago haeyo. Oneul nalssi-ga jotago haeyo. Geu saram-eun uisarago haeyo.",
                    learningTarget: {
                        ko: "다고/라고 하다",
                        zh: "間接引用"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "間接引用 ( ...다고/라고 하다 )",
                        content: "1. <b>文法重點：</b>轉述別人的話，不加引號。<br>2. <b>接續變化(現在式)：</b><br>• <b>動詞：</b>接 <span class='hl'>ㄴ/는다고</span> (가다 ➝ 간다고)。<br>• <b>形容詞：</b>接 <span class='hl'>다고</span> (좋다 ➝ 좋다고)。<br>• <b>名詞：</b>接 <span class='hl'>(이)라고</span> (의사 ➝ 의사라고)。"
                    },
                    segments: [
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "간다고", reading: "gandago", meaning: "說要去", pos: "動詞引用" },
                        { word: "해요.", reading: "haeyo", meaning: "說", pos: "動詞" },
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "좋다고", reading: "jotago", meaning: "說很好", pos: "形容詞引用" },
                        { word: "해요.", reading: "haeyo", meaning: "說", pos: "動詞" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "사람은", reading: "saram-eun", meaning: "人", pos: "名詞+助詞" },
                        { word: "의사라고", reading: "uisarago", meaning: "說他是醫生", pos: "名詞引用" },
                        { word: "해요.", reading: "haeyo", meaning: "說", pos: "動詞" }
                    ]
                },
                {
                    id: 1094,
                    targetText: "그 사람은 바쁘대요. 지금 잔대요. 그 친구는 학생이래요.",
                    sourceText: "聽說那個人很忙(忙대요)。聽說他在睡覺(睡대요)。聽說他是學生(學生래)。",
                    roman: "Geu saram-eun bappeudaeyo. Jigeum jandaeyo. Geu chingu-neun haksaeng-iraeyo.",
                    learningTarget: {
                        ko: "대요/래요",
                        zh: "聽說 (引用縮略)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "間接引用縮略形 ( -대요 / -래요 )",
                        content: "1. <b>文法重點：</b>口語中常用的縮寫 (聽說...)。<br>2. <b>變化公式：</b><br>• <b>...다고 해요</b> 縮寫為 <span class='hl'>...대요</span> (바쁘다고 해요 ➝ 바쁘대요)。<br>• <b>...라고 해요</b> 縮寫為 <span class='hl'>...래요</span> (학생이라고 해요 ➝ 학생이래요)。"
                    },
                    segments: [
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "사람은", reading: "saram-eun", meaning: "人", pos: "名詞+助詞" },
                        { word: "바쁘대요.", reading: "bappeudaeyo", meaning: "聽說很忙", pos: "引用縮略" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "잔대요.", reading: "jandaeyo", meaning: "聽說在睡", pos: "引用縮略" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "친구는", reading: "chingu-neun", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "학생이래요.", reading: "haksaeng-iraeyo", meaning: "聽說是學生", pos: "引用縮略" }
                    ]
                }
            ]
        },
        {
            title: "24. 不規則變化",
            sentences: [
                {
                    id: 1095,
                    targetText: "편지를 써요. 저는 바빠요. 어디에 사세요?",
                    sourceText: "寫信(쓰다)。我很忙(바쁘다)。請問您住在哪裡(살다)？",
                    roman: "Pyeonji-reul sseoyo. Jeo-neun bappayo. Eodi-e saseyo?",
                    learningTarget: {
                        ko: "ㅡ/ㄹ 不規則",
                        zh: "脫落變化"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "「ㅡ」與「ㄹ」不規則",
                        content: "1. <b>ㅡ 脫落：</b>語幹以 <span class='hl'>ㅡ</span> 結尾遇到母音時，ㅡ 脫落 (쓰다 ➝ 써요, 바쁘다 ➝ 바빠요)。<br>2. <b>ㄹ 脫落：</b>語幹以 <span class='hl'>ㄹ</span> 結尾遇到 <span class='hl'>ㄴ, ㅂ, ㅅ</span> 時，ㄹ 脫落 (살다 + 세요 ➝ 사세요)。<br>3. <b>例句：</b>살다 (住) 遇到 세요 (請)，ㄹ 消失變成 사세요。"
                    },
                    segments: [
                        { word: "편지를", reading: "pyeonji-reul", meaning: "信", pos: "名詞+助詞" },
                        { word: "써요.", reading: "sseoyo", meaning: "寫", pos: "動詞(ㅡ不規則)" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "바빠요.", reading: "bappayo", meaning: "忙", pos: "形容詞(ㅡ不規則)" },
                        { word: "어디에", reading: "eodi-e", meaning: "在哪裡", pos: "地點" },
                        { word: "사세요?", reading: "saseyo", meaning: "住嗎(敬語)", pos: "動詞(ㄹ不規則)" }
                    ]
                },
                {
                    id: 1096,
                    targetText: "날씨가 추워요. 김치가 매워요. 음악을 들어요.",
                    sourceText: "天氣很冷(춥다)。泡菜很辣(맵다)。我在聽音樂(듣다)。",
                    roman: "Nalssi-ga chuwoyo. Gimchi-ga maewoyo. Eumag-eul deureoyo.",
                    learningTarget: {
                        ko: "ㅂ/ㄷ 不規則",
                        zh: "變音變化"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "「ㅂ」與「ㄷ」不規則",
                        content: "1. <b>ㅂ 變 우：</b>以 <span class='hl'>ㅂ</span> 結尾遇到母音時，ㅂ 變成 <span class='hl'>우</span> (춥다 ➝ 추우 + 어요 ➝ 추워요)。<br>2. <b>ㄷ 變 ㄹ：</b>以 <span class='hl'>ㄷ</span> 結尾遇到母音時，ㄷ 變成 <span class='hl'>ㄹ</span> (듣다 ➝ 들 + 어요 ➝ 들어요)。<br>3. <b>注意：</b>少數單字如 입다(穿)、받다(收) 是規則變化。"
                    },
                    segments: [
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "추워요.", reading: "chuwoyo", meaning: "冷", pos: "形容詞(ㅂ不規則)" },
                        { word: "김치가", reading: "gimchi-ga", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "매워요.", reading: "maewoyo", meaning: "辣", pos: "形容詞(ㅂ不規則)" },
                        { word: "음악을", reading: "eumag-eul", meaning: "音樂", pos: "名詞+助詞" },
                        { word: "들어요.", reading: "deureoyo", meaning: "聽", pos: "動詞(ㄷ不規則)" }
                    ]
                },
                {
                    id: 1097,
                    targetText: "이름을 몰라요. 노래를 불러요. 감기가 다 나았어요?",
                    sourceText: "不知道名字(모르다)。唱歌(부르다)。感冒好了嗎(낫다)？",
                    roman: "Ireum-eul mollayo. Norae-reul bulleoyo. Gamgi-ga da naasseoyo?",
                    learningTarget: {
                        ko: "르/ㅅ 不規則",
                        zh: "變化/脫落"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "「르」與「ㅅ」不規則",
                        content: "1. <b>르 變 ㄹㄹ：</b>以 <span class='hl'>르</span> 結尾遇到母音時，變成 <span class='hl'>ㄹㄹ</span> (모르다 ➝ 몰라요)。<br>2. <b>ㅅ 脫落：</b>以 <span class='hl'>ㅅ</span> 結尾遇到母音時，<span class='hl'>ㅅ</span> 脫落 (낫다 ➝ 나 + 았어요 ➝ 나았어요)。<br>3. <b>注意：</b>雖然 ㅅ 脫落，但兩個母音不合併。"
                    },
                    segments: [
                        { word: "이름을", reading: "ireum-eul", meaning: "名字", pos: "名詞+助詞" },
                        { word: "몰라요.", reading: "mollayo", meaning: "不知道", pos: "動詞(르不規則)" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "불러요.", reading: "bulleoyo", meaning: "唱/叫", pos: "動詞(르不規則)" },
                        { word: "감기가", reading: "gamgi-ga", meaning: "感冒", pos: "名詞+助詞" },
                        { word: "다", reading: "da", meaning: "全部/都", pos: "副詞" },
                        { word: "나았어요?", reading: "naasseoyo", meaning: "好了嗎", pos: "動詞(ㅅ不規則)" }
                    ]
                }
            ]
        }
    ]
});

// #endregion Grammar
//
//
//
//
//
//
//
//
//
//
/* Append Mode: Adding Noun Sentences */
// #region Noun

courseData.push({
    category: "名詞",
    units: [
        {
            title: "1. 場所與物品",
            sentences: [
                {
                    id: 1,
                    targetText: "집이 어디예요? 집에서는 제가 요리를 합니다.",
                    sourceText: "你家在哪裡？在家裡我會做料理。",
                    roman: "Jib-i eodiyeyo? Jib-eseoneun je-ga yori-reul hamnida.",
                    learningTarget: {
                        ko: "집",
                        zh: "家"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "집 (家)",
                        content: "1. <b>疑問句：</b>어디(哪裡) + 예요(是) = <span class='hl'>어디예요?</span>。<br>2. <b>強調地點：</b>「~에서는」比單純的「~에서」多了強調語氣。"
                    },
                    segments: [
                        { word: "집이", reading: "jib-i", meaning: "家 (主詞)", pos: "名詞+助詞" },
                        { word: "어디예요?", reading: "eodiyeyo", meaning: "在哪裡", pos: "疑問詞+語尾" },
                        { word: "집에서는", reading: "jib-eseoneun", meaning: "在家裡 (強調)", pos: "名詞+助詞" },
                        { word: "제가", reading: "je-ga", meaning: "我 (主詞)", pos: "代名詞+助詞" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做", pos: "動詞" }
                    ]
                },
                {
                    id: 2,
                    targetText: "공항 버스를 타요. 제주도에 가려고 공항에 왔어요.",
                    sourceText: "搭機場巴士去。為了去濟州島，來到了機場。",
                    roman: "Gonghang beoseu-reul tayo. Jejudo-e garyeogo gonghang-e wasseoyo.",
                    learningTarget: {
                        ko: "공항",
                        zh: "機場"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공항 (機場)",
                        content: "1. <b>複合名詞：</b>공항 (機場) + 버스 (巴士)。<br>2. <b>意圖/目的：</b>「~(으)려고」表示「為了做...而採取行動」。"
                    },
                    segments: [
                        { word: "공항", reading: "gonghang", meaning: "機場", pos: "名詞" },
                        { word: "버스를", reading: "beoseu-reul", meaning: "巴士", pos: "名詞+助詞" },
                        { word: "타요.", reading: "tayo", meaning: "搭乘", pos: "動詞" },
                        { word: "제주도에", reading: "jejudo-e", meaning: "去濟州島", pos: "目的地" },
                        { word: "가려고", reading: "garyeogo", meaning: "為了去", pos: "意圖連接" },
                        { word: "공항에", reading: "gonghang-e", meaning: "來到機場", pos: "目的地" },
                        { word: "왔어요.", reading: "wasseoyo", meaning: "來了", pos: "動詞" }
                    ]
                },
                {
                    id: 3,
                    targetText: "꽃을 선물 받았어요. 봄이 되면 거리에 꽃이 많아요.",
                    sourceText: "我收到了花當禮物。一到春天，街上就有很多花。",
                    roman: "Kkoch-eul seonmul badasseoyo. Bom-i doemyeon geori-e kkochi manayo.",
                    learningTarget: {
                        ko: "꽃",
                        zh: "花"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "꽃 (花)",
                        content: "1. <b>受格助詞：</b>因為花是「被收到」的對象，所以用 <span class='hl'>을</span>。<br>2. <b>條件假設：</b>~(으)면 (如果/一到...的話)。"
                    },
                    segments: [
                        { word: "꽃을", reading: "kkoch-eul", meaning: "花 (受詞)", pos: "名詞+助詞" },
                        { word: "선물", reading: "seonmul", meaning: "禮物", pos: "名詞" },
                        { word: "받았어요.", reading: "badasseoyo", meaning: "收到了", pos: "動詞(過去)" },
                        { word: "봄이", reading: "bom-i", meaning: "春天", pos: "名詞+助詞" },
                        { word: "되면", reading: "doemyeon", meaning: "到了/變成", pos: "動詞+連接" },
                        { word: "거리에", reading: "geori-e", meaning: "在街道上", pos: "地點" },
                        { word: "꽃이", reading: "kkochi", meaning: "花 (主詞)", pos: "名詞+助詞" },
                        { word: "많아요.", reading: "manayo", meaning: "很多", pos: "形容詞" }
                    ]
                },
                {
                    id: 4,
                    targetText: "지갑에 돈이 없어요. 길에서 지갑을 주웠어요.",
                    sourceText: "錢包裡沒有錢。在路上撿到了錢包。",
                    roman: "Jigab-e don-i eopseoyo. Gireseo jigab-eul juwosseoyo.",
                    learningTarget: {
                        ko: "지갑",
                        zh: "錢包"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "지갑 (錢包)",
                        content: "1. <b>存在位置：</b>地點 + 에 (在...)。<br>2. <b>不規則變化：</b>줍다 (撿) 是ㅂ不規則，變成 주웠어요。"
                    },
                    segments: [
                        { word: "지갑에", reading: "jigab-e", meaning: "在錢包裡", pos: "地點" },
                        { word: "돈이", reading: "don-i", meaning: "錢", pos: "名詞+助詞" },
                        { word: "없어요.", reading: "eopseoyo", meaning: "沒有", pos: "形容詞" },
                        { word: "길에서", reading: "gireseo", meaning: "在路上", pos: "場所" },
                        { word: "지갑을", reading: "jigab-eul", meaning: "錢包", pos: "名詞+助詞" },
                        { word: "주웠어요.", reading: "juwosseoyo", meaning: "撿到了", pos: "動詞" }
                    ]
                },
                {
                    id: 5,
                    targetText: "시장에서 과일을 사요. 이곳은 작고 조용한 시장이었습니다.",
                    sourceText: "我在市場買水果。這裡是個小而安靜的市場。",
                    roman: "Sijang-eseogwair-eul sayo. Igot-eun jakgo joyonghan sijang-ieotseumnida.",
                    learningTarget: {
                        ko: "시장",
                        zh: "市場"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "시장 (市場)",
                        content: "1. <b>動作場所：</b>在市場(做買的動作)，用 <span class='hl'>에서</span>。<br>2. <b>並列連接：</b>「~고」連接兩個形容詞：小(작다) + 且(고) = 작고。"
                    },
                    segments: [
                        { word: "시장에서", reading: "sijang-eseo", meaning: "在市場", pos: "場所" },
                        { word: "과일을", reading: "gwair-eul", meaning: "水果", pos: "名詞+助詞" },
                        { word: "사요.", reading: "sayo", meaning: "買", pos: "動詞" },
                        { word: "이곳은", reading: "igot-eun", meaning: "這個地方", pos: "代名詞+助詞" },
                        { word: "작고", reading: "jakgo", meaning: "小而且...", pos: "形容詞+連接" },
                        { word: "조용한", reading: "joyonghan", meaning: "安靜的", pos: "形容詞修飾" },
                        { word: "시장이었습니다.", reading: "sijang-ieotseumnida", meaning: "是市場(過去式)", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 6,
                    targetText: "검은색 구두를 신었어요. 이 구두를 신어 보고 싶어요.",
                    sourceText: "穿了黑色的皮鞋。我想試穿這雙皮鞋。",
                    roman: "Geomeunsaek gudu-reul sineosseoyo. I gudu-reul sineo bogo sipeoyo.",
                    learningTarget: {
                        ko: "구두",
                        zh: "皮鞋"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "구두 (皮鞋)",
                        content: "1. <b>動詞搭配：</b>穿(鞋類) 使用 <span class='hl'>신다</span>。<br>2. <b>嘗試願望：</b>~아/어 보다 (試試) + ~고 싶다 (想)。"
                    },
                    segments: [
                        { word: "검은색", reading: "geomeunsaek", meaning: "黑色", pos: "名詞" },
                        { word: "구두를", reading: "gudu-reul", meaning: "皮鞋", pos: "名詞+助詞" },
                        { word: "신었어요.", reading: "sineosseoyo", meaning: "穿了", pos: "動詞(過去)" },
                        { word: "이", reading: "i", meaning: "這", pos: "指示代詞" },
                        { word: "구두를", reading: "gudu-reul", meaning: "皮鞋", pos: "名詞+助詞" },
                        { word: "신어", reading: "sineo", meaning: "穿", pos: "動詞" },
                        { word: "보고 싶어요.", reading: "bogo sipeoyo", meaning: "想試試看", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 7,
                    targetText: "식당에서 밥을 먹어요. 이 식당 음식이 정말 맛있어요.",
                    sourceText: "我在餐廳吃飯。這家餐廳的料理真的很好吃。",
                    roman: "Sikdang-eseo bab-eul meogeoyo. I sikdang eumsig-i jeongmal masisseoyo.",
                    learningTarget: {
                        ko: "식당",
                        zh: "餐廳"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "식당 (餐廳)",
                        content: "1. <b>場所助詞：</b>在餐廳「吃飯」，因為是動作，所以用 <span class='hl'>에서</span>。<br>2. <b>發音連音：</b>「음식이」發音為 [음시기]。"
                    },
                    segments: [
                        { word: "식당에서", reading: "sikdang-eseo", meaning: "在餐廳", pos: "場所" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" },
                        { word: "이", reading: "i", meaning: "這", pos: "指示代詞" },
                        { word: "식당", reading: "sikdang", meaning: "餐廳", pos: "名詞" },
                        { word: "음식이", reading: "eumsig-i", meaning: "食物 (主詞)", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "맛있어요.", reading: "masisseoyo", meaning: "好吃", pos: "形容詞" }
                    ]
                },
                {
                    id: 8,
                    targetText: "한국어 잡지를 읽어요. 요즘은 잡지를 인터넷으로 많이 사요.",
                    sourceText: "我在讀韓文雜誌。最近常在網路上買雜誌。",
                    roman: "Hangugeo japji-reul ilgeoyo. Yojeum-eun japji-reul inteones-euro mani sayo.",
                    learningTarget: {
                        ko: "잡지",
                        zh: "雜誌"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "잡지 (雜誌)",
                        content: "1. <b>動詞搭配：</b>읽다 (讀/看)。<br>2. <b>手段工具：</b>「~(으)로」表示「透過...」。"
                    },
                    segments: [
                        { word: "한국어", reading: "hangugeo", meaning: "韓文", pos: "名詞" },
                        { word: "잡지를", reading: "japji-reul", meaning: "雜誌", pos: "名詞+助詞" },
                        { word: "읽어요.", reading: "ilgeoyo", meaning: "讀/看", pos: "動詞" },
                        { word: "요즘은", reading: "yojeum-eun", meaning: "最近", pos: "時間詞" },
                        { word: "잡지를", reading: "japji-reul", meaning: "雜誌", pos: "名詞+助詞" },
                        { word: "인터넷으로", reading: "inteones-euro", meaning: "透過網路", pos: "手段助詞" },
                        { word: "많이", reading: "mani", meaning: "很多/常", pos: "副詞" },
                        { word: "사요.", reading: "sayo", meaning: "買", pos: "動詞" }
                    ]
                },
                {
                    id: 9,
                    targetText: "가게에 손님이 많아요. 가게에서 바지하고 치마를 삽니다.",
                    sourceText: "店裡有很多客人。在店裡買褲子和裙子。",
                    roman: "Gage-e sonnim-i manayo. Gage-eseo baji-hago chima-reul samnida.",
                    learningTarget: {
                        ko: "가게",
                        zh: "店"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가게 (店)",
                        content: "1. <b>存在 vs 動作：</b><br>• 有客人 (靜態存在) ➝ <span class='hl'>가게에</span>。<br>• 買東西 (動態行為) ➝ <span class='hl'>가게에서</span>。"
                    },
                    segments: [
                        { word: "가게에", reading: "gage-e", meaning: "在店裡", pos: "地點" },
                        { word: "손님이", reading: "sonnim-i", meaning: "客人", pos: "名詞+助詞" },
                        { word: "많아요.", reading: "manayo", meaning: "很多", pos: "形容詞" },
                        { word: "가게에서", reading: "gage-eseo", meaning: "在店裡", pos: "場所" },
                        { word: "바지하고", reading: "baji-hago", meaning: "褲子和", pos: "名詞+連接" },
                        { word: "치마를", reading: "chima-reul", meaning: "裙子", pos: "名詞+助詞" },
                        { word: "삽니다.", reading: "samnida", meaning: "買 (敬語)", pos: "動詞" }
                    ]
                },
                {
                    id: 10,
                    targetText: "신발을 벗고 들어오세요. 비가 올 때 신는 신발이라고 해요.",
                    sourceText: "請脫鞋進來。聽說這是下雨時穿的鞋子。",
                    roman: "Sinbar-eul beotgo deureooseyo. Bi-ga ol ttae sinneun sinbar-irago haeyo.",
                    learningTarget: {
                        ko: "신발",
                        zh: "鞋子"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "신발 (鞋子)",
                        content: "1. <b>動詞搭配：</b>脫鞋 (신발을 벗다)。<br>2. <b>引用：</b>~라고 해요 (說是.../叫做...)。"
                    },
                    segments: [
                        { word: "신발을", reading: "sinbar-eul", meaning: "鞋子", pos: "名詞+助詞" },
                        { word: "벗고", reading: "beotgo", meaning: "脫掉並...", pos: "動詞+連接" },
                        { word: "들어오세요.", reading: "deureooseyo", meaning: "請進來", pos: "動詞(請求)" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "올 때", reading: "ol ttae", meaning: "下的時候", pos: "動詞片語" },
                        { word: "신는", reading: "sinneun", meaning: "穿的 (修飾)", pos: "動詞修飾" },
                        { word: "신발이라고", reading: "sinbar-irago", meaning: "說是鞋子", pos: "名詞+引用" },
                        { word: "해요.", reading: "haeyo", meaning: "說/稱做", pos: "動詞" }
                    ]
                },
                {
                    id: 11,
                    targetText: "주말에 공원에 가요. 가까운 공원에서 산책을 해요.",
                    sourceText: "週末去公園。正在附近的公園散步。",
                    roman: "Jumal-e gongwon-e gayo. Gakkaun gongwon-eseo sanchaeg-eul haeyo.",
                    learningTarget: {
                        ko: "공원",
                        zh: "公園"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공원 (公園)",
                        content: "1. <b>地點助詞：</b><br>• 去公園 (目的地) ➝ <span class='hl'>공원에</span>。<br>• 在公園散步 (場所) ➝ <span class='hl'>공원에서</span>。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "공원에", reading: "gongwon-e", meaning: "去公園", pos: "目的地" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "가까운", reading: "gakkaun", meaning: "附近的", pos: "形容詞修飾" },
                        { word: "공원에서", reading: "gongwon-eseo", meaning: "在公園", pos: "場所" },
                        { word: "산책을", reading: "sanchaeg-eul", meaning: "散步", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" }
                    ]
                },
                {
                    id: 12,
                    targetText: "아이들이 과자를 좋아해요. 과자가 천 원인데 조금 비쌉니다.",
                    sourceText: "孩子們喜歡餅乾。零食是一千韓元，但稍微有點貴。",
                    roman: "Aideur-i gwaja-reul joahaeyo. Gwaja-ga cheon won-inde jogeum bissamnida.",
                    learningTarget: {
                        ko: "과자",
                        zh: "餅乾/零食"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "과자 (餅乾/零食)",
                        content: "1. <b>背景說明：</b>「~인데」表示輕微的轉折或背景鋪陳，「是...但是...」。"
                    },
                    segments: [
                        { word: "아이들이", reading: "aideur-i", meaning: "孩子們", pos: "名詞+助詞" },
                        { word: "과자를", reading: "gwaja-reul", meaning: "零食", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" },
                        { word: "과자가", reading: "gwaja-ga", meaning: "零食", pos: "名詞+助詞" },
                        { word: "천 원인데", reading: "cheon won-inde", meaning: "是1000元，但...", pos: "名詞+語尾" },
                        { word: "조금", reading: "jogeum", meaning: "稍微", pos: "副詞" },
                        { word: "비쌉니다.", reading: "bissamnida", meaning: "貴", pos: "形容詞" }
                    ]
                },
                {
                    id: 13,
                    targetText: "나무 아래에서 쉬어요. 이 공원은 나무도 많고 넓어서 좋네요.",
                    sourceText: "我在樹下休息。這個公園樹很多又寬敞，真好。",
                    roman: "Namu arae-eseo swieoyo. I gongwon-eun namu-do manko neolbeoseo jonneyo.",
                    learningTarget: {
                        ko: "나무",
                        zh: "樹"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나무 (樹)",
                        content: "1. <b>位置：</b>「나무 아래 (樹下)」。<br>2. <b>並列與原因：</b>~고 (且)，~어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "나무", reading: "namu", meaning: "樹", pos: "名詞" },
                        { word: "아래에서", reading: "arae-eseo", meaning: "在下面", pos: "方位詞" },
                        { word: "쉬어요.", reading: "swieoyo", meaning: "休息", pos: "動詞" },
                        { word: "이 공원은", reading: "i gongwon-eun", meaning: "這個公園", pos: "名詞+助詞" },
                        { word: "나무도", reading: "namu-do", meaning: "樹也", pos: "名詞+助詞" },
                        { word: "많고", reading: "manko", meaning: "很多且...", pos: "形容詞+連接" },
                        { word: "넓어서", reading: "neolbeoseo", meaning: "因為寬敞", pos: "形容詞+連接" },
                        { word: "좋네요.", reading: "jonneyo", meaning: "真好啊", pos: "形容詞" }
                    ]
                },
                {
                    id: 14,
                    targetText: "극장 앞에서 만나요. 친구와 같이 극장에서 영화를 봤어요.",
                    sourceText: "約在戲院前見面。跟朋友一起在電影院看了電影。",
                    roman: "Geukjang apeseo mannayo. Chingu-wa gachi geukjang-eseo yeonghwa-reul bwasseoyo.",
                    learningTarget: {
                        ko: "극장",
                        zh: "劇場/電影院"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "극장 (劇場/電影院)",
                        content: "1. <b>位置：</b>「극장 앞 (劇場前)」。<br>2. <b>同伴：</b>「~와/과 같이」是「和...一起」的標準用法。"
                    },
                    segments: [
                        { word: "극장", reading: "geukjang", meaning: "劇場/電影院", pos: "名詞" },
                        { word: "앞에서", reading: "apeseo", meaning: "在前面", pos: "方位詞" },
                        { word: "만나요.", reading: "mannayo", meaning: "見面吧", pos: "動詞" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "극장에서", reading: "geukjang-eseo", meaning: "在電影院", pos: "場所" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "봤어요.", reading: "bwasseoyo", meaning: "看了", pos: "動詞" }
                    ]
                },
                {
                    id: 15,
                    targetText: "백화점은 몇 시에 닫아요? 백화점에서 모자를 샀어요.",
                    sourceText: "百貨公司幾點關門？在百貨公司買了帽子。",
                    roman: "Baekhwajeom-eun myeot si-e dadayo? Baekhwajeom-eseo moja-reul sasseoyo.",
                    learningTarget: {
                        ko: "백화점",
                        zh: "百貨公司"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "백화점 (百貨公司)",
                        content: "1. <b>疑問詞：</b>몇 시 (幾點)。<br>2. <b>場所助詞：</b>在百貨公司「買東西」，用 <span class='hl'>에서</span>。"
                    },
                    segments: [
                        { word: "백화점은", reading: "baekhwajeom-eun", meaning: "百貨公司", pos: "名詞+助詞" },
                        { word: "몇 시에", reading: "myeot si-e", meaning: "在幾點", pos: "時間" },
                        { word: "닫아요?", reading: "dadayo", meaning: "關門嗎", pos: "動詞" },
                        { word: "백화점에서", reading: "baekhwajeom-eseo", meaning: "在百貨公司", pos: "場所" },
                        { word: "모자를", reading: "moja-reul", meaning: "帽子", pos: "名詞+助詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 16,
                    targetText: "시계를 선물하고 싶어요. 시계가 없어서 시간을 모르겠어요.",
                    sourceText: "我想送手錶當禮物。因為沒有時鐘，所以不知道時間。",
                    roman: "Sigye-reul seonmulhago sipeoyo. Sigye-ga eopseoseo sigan-eul moreugesseoyo.",
                    learningTarget: {
                        ko: "시계",
                        zh: "時鐘/手錶"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "시계 (時鐘/手錶)",
                        content: "1. <b>受格助詞：</b>把手錶當作禮物(送)，用 <span class='hl'>를</span>。<br>2. <b>因果：</b>없다(沒有) + 어서(因為) = 없어서。"
                    },
                    segments: [
                        { word: "시계를", reading: "sigye-reul", meaning: "手錶", pos: "名詞+助詞" },
                        { word: "선물하고 싶어요.", reading: "seonmulhago sipeoyo", meaning: "想送禮", pos: "動詞片語" },
                        { word: "시계가", reading: "sigye-ga", meaning: "時鐘", pos: "名詞+助詞" },
                        { word: "없어서", reading: "eopseoseo", meaning: "因為沒有", pos: "形容詞+連接" },
                        { word: "시간을", reading: "sigan-eul", meaning: "時間", pos: "名詞+助詞" },
                        { word: "모르겠어요.", reading: "moreugesseoyo", meaning: "不知道", pos: "動詞" }
                    ]
                },
                {
                    id: 17,
                    targetText: "이 빵집은 케이크가 유명해요. 식빵을 사러 빵집에 다녀올 겁니다.",
                    sourceText: "這家麵包店的蛋糕很有名。我要去麵包店買吐司回來。",
                    roman: "I ppangjib-eun keikeu-ga yumyeonghaeyo. Sikppang-eul sareo ppangjib-e danyeool geomnida.",
                    learningTarget: {
                        ko: "빵집",
                        zh: "麵包店"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "빵집 (麵包店)",
                        content: "1. <b>主題助詞：</b>強調「這家麵包店」的特點，用 <span class='hl'>은</span>。<br>2. <b>動作目的：</b>「~(으)러 가다」表示「為了做某事而去」。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "指示代詞" },
                        { word: "빵집은", reading: "ppangjib-eun", meaning: "麵包店", pos: "名詞+助詞" },
                        { word: "케이크가", reading: "keikeu-ga", meaning: "蛋糕", pos: "名詞+助詞" },
                        { word: "유명해요.", reading: "yumyeonghaeyo", meaning: "有名", pos: "形容詞" },
                        { word: "식빵을", reading: "sikppang-eul", meaning: "吐司", pos: "名詞+助詞" },
                        { word: "사러", reading: "sareo", meaning: "為了買", pos: "目的連接" },
                        { word: "빵집에", reading: "ppangjib-e", meaning: "去麵包店", pos: "目的地" },
                        { word: "다녀올 겁니다.", reading: "danyeool geomnida", meaning: "會去去就回", pos: "未來式" }
                    ]
                },
                {
                    id: 18,
                    targetText: "친구에게 선물을 줘요. 선물을 예쁘게 포장해 주세요.",
                    sourceText: "送禮物給朋友。請把禮物包裝得漂亮一點。",
                    roman: "Chingu-ege seonmur-eul jwoyo. Seonmur-eul yeppeuge pojanghae juseyo.",
                    learningTarget: {
                        ko: "선물",
                        zh: "禮物"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "선물 (禮物)",
                        content: "1. <b>對象助詞：</b>給朋友，用 <span class='hl'>에게</span>。<br>2. <b>請求：</b>~해 주세요 (請幫我做...)。"
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "줘요.", reading: "jwoyo", meaning: "給", pos: "動詞" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "예쁘게", reading: "yeppeuge", meaning: "漂亮地", pos: "形容詞+副詞化" },
                        { word: "포장해", reading: "pojanghae", meaning: "包裝", pos: "動詞" },
                        { word: "주세요.", reading: "juseyo", meaning: "請(幫我)", pos: "輔助動詞" }
                    ]
                },
                {
                    id: 19,
                    targetText: "은행에 돈을 찾으러 가요. 은행은 오전 9시에 문을 열어요.",
                    sourceText: "去銀行領錢。銀行上午9點開門。",
                    roman: "Eunhaeng-e don-eul chajeureo gayo. Eunhaeng-eun ojeon ahop-si-e muneul yeoreoyo.",
                    learningTarget: {
                        ko: "은행",
                        zh: "銀行"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "은행 (銀行)",
                        content: "1. <b>慣用句：</b>「돈을 찾다」是領錢的意思。<br>2. <b>時間讀法：</b>幾「點」要用韓文固有詞數字，9點是 아홉 시 (ahop-si)。"
                    },
                    segments: [
                        { word: "은행에", reading: "eunhaeng-e", meaning: "去銀行", pos: "目的地" },
                        { word: "돈을", reading: "don-eul", meaning: "錢", pos: "名詞+助詞" },
                        { word: "찾으러", reading: "chajeureo", meaning: "為了領/找", pos: "目的連接" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "은행은", reading: "eunhaeng-eun", meaning: "銀行 (主題)", pos: "名詞+助詞" },
                        { word: "오전 9시에", reading: "ojeon ahop-si-e", meaning: "在上午9點", pos: "時間" },
                        { word: "문을", reading: "muneul", meaning: "門", pos: "名詞+助詞" },
                        { word: "열어요.", reading: "yeoreoyo", meaning: "開", pos: "動詞" }
                    ]
                },
                {
                    id: 20,
                    targetText: "정원에 장미가 피었어요. 장미가 예쁘네요.",
                    sourceText: "花園裡開了玫瑰花。玫瑰花真漂亮。",
                    roman: "Jeongwon-e jangmi-ga pieosseoyo. Jangmi-ga yeppeuneyo.",
                    learningTarget: {
                        ko: "장미",
                        zh: "玫瑰"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "장미 (玫瑰)",
                        content: "1. <b>動詞搭配：</b>(花)開 <span class='hl'>피다</span>。<br>2. <b>感嘆語氣：</b>예쁘다 (漂亮) + 네요 = 예쁘네요 (真漂亮啊)。"
                    },
                    segments: [
                        { word: "정원에", reading: "jeongwon-e", meaning: "在庭院", pos: "地點" },
                        { word: "장미가", reading: "jangmi-ga", meaning: "玫瑰", pos: "名詞+助詞" },
                        { word: "피었어요.", reading: "pieosseoyo", meaning: "開了", pos: "動詞(過去)" },
                        { word: "장미가", reading: "jangmi-ga", meaning: "玫瑰 (主詞)", pos: "名詞+助詞" },
                        { word: "예쁘네요.", reading: "yeppeuneyo", meaning: "真漂亮啊", pos: "形容詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "名詞",
    units: [
        {
            title: "2. 生活物品與人際",
            sentences: [
                {
                    id: 21,
                    targetText: "건강을 위해서 운동을 해요. 매일 운동을 해야 합니다.",
                    sourceText: "為了健康做運動。每天都必須做運動。",
                    roman: "Geongang-eul wihaeseo undong-eul haeyo. Maeil undong-eul haeya hamnida.",
                    learningTarget: {
                        ko: "운동",
                        zh: "運動"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "운동 (運動)",
                        content: "1. <b>目的：</b>「~를 위해서」表示「為了...」。<br>2. <b>義務：</b>~아/어야 하다 (必須做...)。"
                    },
                    segments: [
                        { word: "건강을", reading: "geongang-eul", meaning: "健康", pos: "名詞+助詞" },
                        { word: "위해서", reading: "wihaeseo", meaning: "為了", pos: "文法助詞" },
                        { word: "운동을", reading: "undong-eul", meaning: "運動", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" },
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "운동을", reading: "undong-eul", meaning: "運動", pos: "名詞+助詞" },
                        { word: "해야 합니다.", reading: "haeya hamnida", meaning: "必須做", pos: "義務句" }
                    ]
                },
                {
                    id: 22,
                    targetText: "전화번호가 몇 번이에요? 자기만 아는 번호로 설정할 수 있어요.",
                    sourceText: "電話號碼是多少？可以設定成只有自己知道的號碼。",
                    roman: "Jeonhwabeonho-ga myeot beon-ieyo? Jagi-man aneun beonhoro seoljeonghal su isseoyo.",
                    learningTarget: {
                        ko: "번호",
                        zh: "號碼"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "번호 (號碼)",
                        content: "1. <b>疑問詞：</b>몇 번 (幾號/多少號)。<br>2. <b>限定：</b>~만 (只有/只)。"
                    },
                    segments: [
                        { word: "전화번호가", reading: "jeonhwabeonho-ga", meaning: "電話號碼", pos: "名詞+助詞" },
                        { word: "몇 번이에요?", reading: "myeot beon-ieyo", meaning: "是多少/幾號", pos: "疑問句" },
                        { word: "자기만", reading: "jagi-man", meaning: "只有自己", pos: "名詞+助詞" },
                        { word: "아는", reading: "aneun", meaning: "知道的", pos: "動詞修飾" },
                        { word: "번호로", reading: "beonhoro", meaning: "設成號碼", pos: "名詞+助詞" },
                        { word: "설정할 수 있어요.", reading: "seoljeonghal su isseoyo", meaning: "可以設定", pos: "可能形" }
                    ]
                },
                {
                    id: 23,
                    targetText: "이번 방학에 여행을 가요. 여행 가방을 하나 사려고 해요.",
                    sourceText: "這次暑假要去旅行。想買一個旅行背包。",
                    roman: "Ibeon banghag-e yeohaeng-eul gayo. Yeohaeng gabang-eul hana saryeogo haeyo.",
                    learningTarget: {
                        ko: "여행",
                        zh: "旅行"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "여행 (旅行)",
                        content: "1. <b>時間：</b>這次假期 (이번 방학)。<br>2. <b>意圖計畫：</b>~(으)려고 하다 (打算/想要做...)。"
                    },
                    segments: [
                        { word: "이번", reading: "ibeon", meaning: "這次", pos: "冠形詞" },
                        { word: "방학에", reading: "banghag-e", meaning: "在假期", pos: "時間+助詞" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" },
                        { word: "여행 가방을", reading: "yeohaeng gabang-eul", meaning: "旅行背包", pos: "複合名詞" },
                        { word: "하나", reading: "hana", meaning: "一個", pos: "數量詞" },
                        { word: "사려고 해요.", reading: "saryeogo haeyo", meaning: "想要買", pos: "意圖句型" }
                    ]
                },
                {
                    id: 24,
                    targetText: "물 한 잔 주세요. 물이 아주 차가워요.",
                    sourceText: "請給我一杯水。水非常冰涼。",
                    roman: "Mul han jan juseyo. Mur-i aju chagawoyo.",
                    learningTarget: {
                        ko: "물",
                        zh: "水"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "물 (水)",
                        content: "1. <b>量詞：</b>一杯 (한 잔)。<br>2. <b>形容詞變化：</b>차갑다 (冰涼) 是ㅂ不規則，變成 차가워요。"
                    },
                    segments: [
                        { word: "물", reading: "mul", meaning: "水", pos: "名詞" },
                        { word: "한 잔", reading: "han jan", meaning: "一杯", pos: "數量詞" },
                        { word: "주세요.", reading: "juseyo", meaning: "請給我", pos: "請求句" },
                        { word: "물이", reading: "mur-i", meaning: "水", pos: "名詞+助詞" },
                        { word: "아주", reading: "aju", meaning: "非常", pos: "副詞" },
                        { word: "차가워요.", reading: "chagawoyo", meaning: "冰涼", pos: "形容詞" }
                    ]
                },
                {
                    id: 25,
                    targetText: "선생님은 교실에 계세요. 선생님께 질문을 해도 될까요?",
                    sourceText: "老師在教室裡。可以向老師提問嗎？",
                    roman: "Seonsaengnim-eun gyosil-e gyeseyo. Seonsaengnim-kke jilmun-eul haedo doelkkayo?",
                    learningTarget: {
                        ko: "선생님",
                        zh: "老師"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "선생님 (老師)",
                        content: "1. <b>存在敬語：</b>있다 (在) 的敬語是 <span class='hl'>계시다</span>。<br>2. <b>對象敬語：</b>給/向老師 (선생님께)。"
                    },
                    segments: [
                        { word: "선생님은", reading: "seonsaengnim-eun", meaning: "老師", pos: "名詞+助詞" },
                        { word: "교실에", reading: "gyosil-e", meaning: "在教室", pos: "地點" },
                        { word: "계세요.", reading: "gyeseyo", meaning: "在(敬語)", pos: "動詞" },
                        { word: "선생님께", reading: "seonsaengnim-kke", meaning: "向老師 (敬語)", pos: "對象助詞" },
                        { word: "질문을", reading: "jilmun-eul", meaning: "提問", pos: "名詞+助詞" },
                        { word: "해도 될까요?", reading: "haedo doelkkayo", meaning: "可以做嗎", pos: "許可句型" }
                    ]
                },
                {
                    id: 26,
                    targetText: "음악을 들으면서 공부해요. 저는 다양한 음악을 좋아해요.",
                    sourceText: "一邊聽音樂一邊唸書。我喜歡各式各樣的音樂。",
                    roman: "Eumag-eul deureumyeonseo gongbuhaeyo. Jeo-neun dayanghan eumag-eul joahaeyo.",
                    learningTarget: {
                        ko: "음악",
                        zh: "音樂"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "음악 (音樂)",
                        content: "1. <b>同時動作：</b>~(으)면서 (一邊...一邊...)。<br>2. <b>形容詞修飾：</b>다양한 (多樣的)。"
                    },
                    segments: [
                        { word: "음악을", reading: "eumag-eul", meaning: "音樂", pos: "名詞+助詞" },
                        { word: "들으면서", reading: "deureumyeonseo", meaning: "一邊聽", pos: "動詞+連接" },
                        { word: "공부해요.", reading: "gongbuhaeyo", meaning: "唸書", pos: "動詞" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞" },
                        { word: "다양한", reading: "dayanghan", meaning: "多樣的", pos: "形容詞修飾" },
                        { word: "음악을", reading: "eumag-eul", meaning: "音樂", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 27,
                    targetText: "손님이 식사를 하고 있어요. 오늘은 손님이 별로 없습니다.",
                    sourceText: "客人正在吃飯。今天沒什麼客人。",
                    roman: "Sonnim-i siksa-reul hago isseoyo. Oneur-eun sonnim-i byeollo eopseumnida.",
                    learningTarget: {
                        ko: "손님",
                        zh: "客人"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "손님 (客人)",
                        content: "1. <b>進行式：</b>~고 있다 (正在...)。<br>2. <b>否定副詞：</b>별로 (不太/沒什麼)。"
                    },
                    segments: [
                        { word: "손님이", reading: "sonnim-i", meaning: "客人", pos: "名詞+助詞" },
                        { word: "식사를", reading: "siksa-reul", meaning: "用餐", pos: "名詞+助詞" },
                        { word: "하고 있어요.", reading: "hago isseoyo", meaning: "正在做", pos: "進行式" },
                        { word: "오늘은", reading: "oneur-eun", meaning: "今天", pos: "時間詞" },
                        { word: "손님이", reading: "sonnim-i", meaning: "客人", pos: "名詞+助詞" },
                        { word: "별로", reading: "byeollo", meaning: "不太/沒什麼", pos: "副詞" },
                        { word: "없습니다.", reading: "eopseumnida", meaning: "沒有", pos: "形容詞" }
                    ]
                },
                {
                    id: 28,
                    targetText: "취미가 뭐예요? 어릴 때부터 취미로 하고 있어요.",
                    sourceText: "你的興趣是什麼？從小時候開始就當作興趣在做。",
                    roman: "Chwimi-ga mwoyeyo? Eoril ttaebuteo chwimiro hago isseoyo.",
                    learningTarget: {
                        ko: "취미",
                        zh: "興趣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "취미 (興趣)",
                        content: "1. <b>疑問詞：</b>뭐 (什麼) + 예요 (是) = 뭐예요?。<br>2. <b>時間起點：</b>~부터 (從...開始)。"
                    },
                    segments: [
                        { word: "취미가", reading: "chwimi-ga", meaning: "興趣", pos: "名詞+助詞" },
                        { word: "뭐예요?", reading: "mwoyeyo", meaning: "是什麼", pos: "疑問句" },
                        { word: "어릴 때부터", reading: "eoril ttaebuteo", meaning: "從小時候開始", pos: "時間片語" },
                        { word: "취미로", reading: "chwimiro", meaning: "當作興趣", pos: "名詞+助詞" },
                        { word: "하고 있어요.", reading: "hago isseoyo", meaning: "正在做", pos: "進行式" }
                    ]
                },
                {
                    id: 29,
                    targetText: "휴대 전화를 집에 두고 왔어요. 휴대 전화로 친구에게 전화를 걸었어요.",
                    sourceText: "把手機放在家裡了。用手機打電話給了朋友。",
                    roman: "Hyudae jeonhwa-reul jib-e dugo wasseoyo. Hyudae jeonhwaro chingu-ege jeonhwa-reul georeosseoyo.",
                    learningTarget: {
                        ko: "휴대 전화",
                        zh: "手機"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "휴대 전화 (手機)",
                        content: "1. <b>動作狀態：</b>두고 오다 (放下後來了 = 忘記帶/留在那)。<br>2. <b>工具助詞：</b>~(으)로 (用...)。"
                    },
                    segments: [
                        { word: "휴대 전화를", reading: "hyudae jeonhwa-reul", meaning: "手機", pos: "名詞+助詞" },
                        { word: "집에", reading: "jib-e", meaning: "在家裡", pos: "地點" },
                        { word: "두고 왔어요.", reading: "dugo wasseoyo", meaning: "留在那裡了", pos: "動詞片語" },
                        { word: "휴대 전화로", reading: "hyudae jeonhwaro", meaning: "用手機", pos: "手段助詞" },
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "전화를 걸었어요.", reading: "jeonhwa-reul georeosseoyo", meaning: "打了電話", pos: "動詞片語" }
                    ]
                },
                {
                    id: 30,
                    targetText: "그 사람은 춤을 정말 잘 춰요. 춤을 추면 기분이 좋아져요.",
                    sourceText: "他真的跳舞跳得很好。跳舞的話心情會變好。",
                    roman: "Geu saram-eun chum-eul jeongmal jal chwoyo. Chum-eul chumyeon gibun-i joajyeoyo.",
                    learningTarget: {
                        ko: "춤",
                        zh: "舞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "춤 (舞)",
                        content: "1. <b>搭配詞：</b>춤을 추다 (跳舞)。잘 춰요 (跳得好)。<br>2. <b>變化：</b>~아/어지다 (變得...)。"
                    },
                    segments: [
                        { word: "그 사람은", reading: "geu saram-eun", meaning: "那個人", pos: "名詞+助詞" },
                        { word: "춤을", reading: "chum-eul", meaning: "舞", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "잘 춰요.", reading: "jal chwoyo", meaning: "跳得好", pos: "動詞" },
                        { word: "춤을", reading: "chum-eul", meaning: "舞", pos: "名詞+助詞" },
                        { word: "추면", reading: "chumyeon", meaning: "跳的話", pos: "動詞+條件" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "좋아져요.", reading: "joajyeoyo", meaning: "變好", pos: "動詞" }
                    ]
                },
                {
                    id: 31,
                    targetText: "저 사람은 누구예요? 이 사람은 형이고, 이 사람은 동생이에요.",
                    sourceText: "那個人是誰？這個人是哥哥，這個人是弟弟。",
                    roman: "Jeo saram-eun nuguyeyo? I saram-eun hyeong-igo, i saram-eun dongsaeng-ieyo.",
                    learningTarget: {
                        ko: "사람",
                        zh: "人"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사람 (人)",
                        content: "1. <b>指示詞：</b>저 (那-遠)，이 (這)。<br>2. <b>並列：</b>名詞 + (이)고，表示「是A，而且是B」。"
                    },
                    segments: [
                        { word: "저 사람은", reading: "jeo saram-eun", meaning: "那個人", pos: "名詞+助詞" },
                        { word: "누구예요?", reading: "nuguyeyo", meaning: "是誰", pos: "疑問句" },
                        { word: "이 사람은", reading: "i saram-eun", meaning: "這個人", pos: "名詞+助詞" },
                        { word: "형이고", reading: "hyeong-igo", meaning: "是哥哥，且", pos: "名詞+連接" },
                        { word: "이 사람은", reading: "i saram-eun", meaning: "這個人", pos: "名詞+助詞" },
                        { word: "동생이에요.", reading: "dongsaeng-ieyo", meaning: "是弟弟/弟妹", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 32,
                    targetText: "주말에 수영장에서 수영을 해요. 친구와 함께 수영을 배우고 있습니다.",
                    sourceText: "週末去游泳池游泳。跟朋友一起正在學游泳。",
                    roman: "Jumal-e suyeongjang-eseo suyeong-eul haeyo. Chingu-wa hamkke suyeong-eul baeugo itseumnida.",
                    learningTarget: {
                        ko: "수영",
                        zh: "游泳"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "수영 (游泳)",
                        content: "1. <b>場所：</b>수영장 (游泳池)。<br>2. <b>進行式：</b>~고 있다 (正在做...)。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "수영장에서", reading: "suyeongjang-eseo", meaning: "在游泳池", pos: "場所" },
                        { word: "수영을", reading: "suyeong-eul", meaning: "游泳", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "함께", reading: "hamkke", meaning: "一起", pos: "副詞" },
                        { word: "수영을", reading: "suyeong-eul", meaning: "游泳", pos: "名詞+助詞" },
                        { word: "배우고 있습니다.", reading: "baeugo itseumnida", meaning: "正在學", pos: "進行式" }
                    ]
                },
                {
                    id: 33,
                    targetText: "따뜻한 차를 한잔 마셔요. 차를 자주 마셔요.",
                    sourceText: "喝杯熱茶吧。我常喝茶。",
                    roman: "Ttatteutan cha-reul hanjan masyeoyo. Cha-reul jaju masyeoyo.",
                    learningTarget: {
                        ko: "차",
                        zh: "茶"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "차 (茶)",
                        content: "1. <b>形容詞修飾：</b>따뜻하다 (溫暖) + ㄴ = 따뜻한 (溫暖的/熱的)。<br>2. <b>頻率副詞：</b>자주 (經常/常常)。"
                    },
                    segments: [
                        { word: "따뜻한", reading: "ttatteutan", meaning: "熱的/溫暖的", pos: "形容詞修飾" },
                        { word: "차를", reading: "cha-reul", meaning: "茶", pos: "名詞+助詞" },
                        { word: "한잔", reading: "hanjan", meaning: "一杯", pos: "數量詞" },
                        { word: "마셔요.", reading: "masyeoyo", meaning: "喝", pos: "動詞" },
                        { word: "차를", reading: "cha-reul", meaning: "茶", pos: "名詞+助詞" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "마셔요.", reading: "masyeoyo", meaning: "喝", pos: "動詞" }
                    ]
                },
                {
                    id: 34,
                    targetText: "이분은 우리 회사 사장님입니다. 바쁘시면 다른 분께 부탁해 볼게요.",
                    sourceText: "這位是我們公司的社長。如果忙的話，我會拜託那位試試。",
                    roman: "Ibun-eun uri hoesa sajangnim-imnida. Bappeusimyeon dareun bun-kke butakhae bolgeyo.",
                    learningTarget: {
                        ko: "분",
                        zh: "位/人"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "분 (位/人)",
                        content: "1. <b>代名詞敬語：</b>이분 (這位)。<br>2. <b>對象敬語：</b>분 + 께 (向那位/給那位)。"
                    },
                    segments: [
                        { word: "이분은", reading: "ibun-eun", meaning: "這位", pos: "代名詞+助詞" },
                        { word: "우리", reading: "uri", meaning: "我們", pos: "代名詞" },
                        { word: "회사", reading: "hoesa", meaning: "公司", pos: "名詞" },
                        { word: "사장님입니다.", reading: "sajangnim-imnida", meaning: "是社長", pos: "名詞+語尾" },
                        { word: "바쁘시면", reading: "bappeusimyeon", meaning: "如果您忙的話", pos: "條件+敬語" },
                        { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                        { word: "분께", reading: "bun-kke", meaning: "向那位", pos: "名詞+敬語助詞" },
                        { word: "부탁해 볼게요.", reading: "butakhae bolgeyo", meaning: "我會拜託看看", pos: "意志句型" }
                    ]
                },
                {
                    id: 35,
                    targetText: "친구가 서울에 살아요. 오늘은 친구를 만날 거예요.",
                    sourceText: "朋友住在首爾。今天打算見朋友。",
                    roman: "Chingu-ga Seour-e sarayo. Oneur-eun chingu-reul mannal geoyeyo.",
                    learningTarget: {
                        ko: "친구",
                        zh: "朋友"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "친구 (朋友)",
                        content: "1. <b>居住地：</b>地點 + 에 살다 (住在...)。<br>2. <b>未來計畫：</b>~(으)ㄹ 거예요 (打算.../將要...)。"
                    },
                    segments: [
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "서울에", reading: "seour-e", meaning: "在首爾", pos: "地點" },
                        { word: "살아요.", reading: "sarayo", meaning: "住", pos: "動詞" },
                        { word: "오늘은", reading: "oneur-eun", meaning: "今天", pos: "時間詞" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만날 거예요.", reading: "mannal geoyeyo", meaning: "打算見面", pos: "未來式" }
                    ]
                },
                {
                    id: 36,
                    targetText: "어제 재미있는 영화를 봤어요. 이 영화는 영화관에서 보는 게 좋습니다.",
                    sourceText: "昨天看了有趣的電影。這部電影最好在電影院看。",
                    roman: "Eoje jaemiinneun yeonghwa-reul bwasseoyo. I yeonghwa-neun yeonghwagwan-eseo boneun ge josseumnida.",
                    learningTarget: {
                        ko: "영화",
                        zh: "電影"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "영화 (電影)",
                        content: "1. <b>修飾語：</b>재미있는 (有趣的)。<br>2. <b>建議：</b>~는 게 좋다 (做...比較好)。"
                    },
                    segments: [
                        { word: "어제", reading: "eoje", meaning: "昨天", pos: "時間詞" },
                        { word: "재미있는", reading: "jaemiinneun", meaning: "有趣的", pos: "形容詞修飾" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "봤어요.", reading: "bwasseoyo", meaning: "看了", pos: "動詞(過去)" },
                        { word: "이 영화는", reading: "i yeonghwa-neun", meaning: "這部電影", pos: "名詞+助詞" },
                        { word: "영화관에서", reading: "yeonghwagwan-eseo", meaning: "在電影院", pos: "場所" },
                        { word: "보는 게", reading: "boneun ge", meaning: "看的這件事", pos: "動名詞短語" },
                        { word: "좋습니다.", reading: "josseumnida", meaning: "好/比較好", pos: "形容詞" }
                    ]
                },
                {
                    id: 37,
                    targetText: "봄은 등산하기에 좋아요. 산을 좋아해서 등산을 자주 합니다.",
                    sourceText: "春天很適合登山。因為喜歡山，所以常去登山。",
                    roman: "Bom-eun deungsanhagi-e joayo. San-eul joahaeseo deungsan-eul jaju hamnida.",
                    learningTarget: {
                        ko: "등산",
                        zh: "登山"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "등산 (登山)",
                        content: "1. <b>適合：</b>~하기에 좋다 (適合做...)。<br>2. <b>原因：</b>~아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "봄은", reading: "bom-eun", meaning: "春天", pos: "名詞+助詞" },
                        { word: "등산하기에", reading: "deungsanhagi-e", meaning: "對於登山來說", pos: "名詞化+助詞" },
                        { word: "좋아요.", reading: "joayo", meaning: "好/適合", pos: "形容詞" },
                        { word: "산을", reading: "san-eul", meaning: "山", pos: "名詞+助詞" },
                        { word: "좋아해서", reading: "joahaeseo", meaning: "因為喜歡", pos: "動詞+連接" },
                        { word: "등산을", reading: "deungsan-eul", meaning: "登山", pos: "名詞+助詞" },
                        { word: "자주 합니다.", reading: "jaju hamnida", meaning: "常去/常做", pos: "動詞片語" }
                    ]
                },
                {
                    id: 38,
                    targetText: "백화점에서 쇼핑을 해요. 쇼핑은 즐거운 취미예요.",
                    sourceText: "在百貨公司購物。購物是快樂的興趣。",
                    roman: "Baekhwajeom-eseo syoping-eul haeyo. Syoping-eun jeulgeoun chwimi-yeyo.",
                    learningTarget: {
                        ko: "쇼핑",
                        zh: "購物"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "쇼핑 (購物)",
                        content: "1. <b>動詞搭配：</b>쇼핑을 하다 (購物)。<br>2. <b>形容詞修飾：</b>즐겁다 (快樂) ➝ 즐거운 (快樂的)。"
                    },
                    segments: [
                        { word: "백화점에서", reading: "baekhwajeom-eseo", meaning: "在百貨公司", pos: "場所" },
                        { word: "쇼핑을", reading: "syoping-eul", meaning: "購物", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" },
                        { word: "쇼핑은", reading: "syoping-eun", meaning: "購物", pos: "名詞+助詞" },
                        { word: "즐거운", reading: "jeulgeoun", meaning: "快樂的", pos: "形容詞修飾" },
                        { word: "취미예요.", reading: "chwimi-yeyo", meaning: "是興趣", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 39,
                    targetText: "전화가 왔어요. 필요한 것이 있으면 전화해 주십시오.",
                    sourceText: "電話響了。如果有需要的東西，請打電話。",
                    roman: "Jeonhwa-ga wasseoyo. Piryohan geosi isseumyeon jeonhwahae jusipsio.",
                    learningTarget: {
                        ko: "전화",
                        zh: "電話"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "전화 (電話)",
                        content: "1. <b>慣用：</b>전화가 오다 (電話來了/響了)。<br>2. <b>正式請求：</b>~해 주십시오 (請幫忙...)。"
                    },
                    segments: [
                        { word: "전화가", reading: "jeonhwa-ga", meaning: "電話", pos: "名詞+助詞" },
                        { word: "왔어요.", reading: "wasseoyo", meaning: "來了/響了", pos: "動詞(過去)" },
                        { word: "필요한", reading: "piryohan", meaning: "需要的", pos: "形容詞修飾" },
                        { word: "것이", reading: "geosi", meaning: "東西 (主詞)", pos: "名詞+助詞" },
                        { word: "있으면", reading: "isseumyeon", meaning: "如果有", pos: "條件假設" },
                        { word: "전화해", reading: "jeonhwahae", meaning: "打電話", pos: "動詞" },
                        { word: "주십시오.", reading: "jusipsio", meaning: "請(做)", pos: "輔助動詞" }
                    ]
                },
                {
                    id: 40,
                    targetText: "벽에 그림이 걸려 있어요. 저는 그림을 배웁니다.",
                    sourceText: "牆上掛著一幅畫。我正在學畫畫。",
                    roman: "Byeog-e geurim-i geollyeo isseoyo. Jeo-neun geurim-eul baeumnida.",
                    learningTarget: {
                        ko: "그림",
                        zh: "畫/圖畫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "그림 (畫/圖畫)",
                        content: "1. <b>狀態持續：</b>걸려 있다 (掛著)。<br>2. <b>動詞搭配：</b>그림을 배우다 (學畫畫)。"
                    },
                    segments: [
                        { word: "벽에", reading: "byeog-e", meaning: "在牆上", pos: "地點" },
                        { word: "그림이", reading: "geurim-i", meaning: "畫", pos: "名詞+助詞" },
                        { word: "걸려 있어요.", reading: "geollyeo isseoyo", meaning: "掛著", pos: "狀態持續" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞" },
                        { word: "그림을", reading: "geurim-eul", meaning: "畫/圖畫", pos: "名詞+助詞" },
                        { word: "배웁니다.", reading: "baeumnida", meaning: "學習", pos: "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "名詞",
    units: [
        {
            title: "3. 地點、時間與學習",
            sentences: [
                {
                    id: 41,
                    targetText: "공책에 이름을 쓰세요. 미안하지만 공책 좀 빌려 줄 수 있어요?",
                    sourceText: "請在筆記本上寫名字。不好意思，能借我筆記本嗎？",
                    roman: "Gongchaeg-e ireum-eul sseuseyo. Mianhajiman gongchaek jom billyeo jul su isseoyo?",
                    learningTarget: {
                        ko: "공책",
                        zh: "筆記本"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공책 (筆記本)",
                        content: "1. <b>位置：</b>寫「在」筆記本上，用 <span class='hl'>에</span>。<br>2. <b>請求：</b>~아/어 줄 수 있어요? (能幫我...嗎？)。"
                    },
                    segments: [
                        { word: "공책에", reading: "gongchaeg-e", meaning: "在筆記本上", pos: "地點" },
                        { word: "이름을", reading: "ireum-eul", meaning: "名字", pos: "名詞+助詞" },
                        { word: "쓰세요.", reading: "sseuseyo", meaning: "請寫", pos: "請求句" },
                        { word: "미안하지만", reading: "mianhajiman", meaning: "雖然抱歉", pos: "連接語尾" },
                        { word: "공책", reading: "gongchaek", meaning: "筆記本", pos: "名詞" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "빌려 줄 수 있어요?", reading: "billyeo jul su isseoyo", meaning: "能借我嗎", pos: "請求句型" }
                    ]
                },
                {
                    id: 42,
                    targetText: "이 길은 아주 넓어요. 비가 와서 길이 미끄러워요.",
                    sourceText: "這條路很寬。因為下雨，路很滑。",
                    roman: "I gir-eun aju neolbeoyo. Bi-ga waseo gir-i mikkeureowoyo.",
                    learningTarget: {
                        ko: "길",
                        zh: "路"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "길 (路)",
                        content: "1. <b>形容詞修飾：</b>넓다 (寬)。<br>2. <b>原因：</b>~아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "길은", reading: "gir-eun", meaning: "路", pos: "名詞+助詞" },
                        { word: "아주", reading: "aju", meaning: "非常", pos: "副詞" },
                        { word: "넓어요.", reading: "neolbeoyo", meaning: "寬", pos: "形容詞" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "와서", reading: "waseo", meaning: "因為下/來", pos: "動詞+連接" },
                        { word: "길이", reading: "gir-i", meaning: "路", pos: "名詞+助詞" },
                        { word: "미끄러워요.", reading: "mikkeureowoyo", meaning: "滑", pos: "形容詞" }
                    ]
                },
                {
                    id: 43,
                    targetText: "이 책의 내용이 재미있어요. 축제 내용을 좀 알려 주실 수 있어요?",
                    sourceText: "這本書的內容很有趣。能稍微告訴我慶典的內容嗎？",
                    roman: "I chaeg-ui naeyong-i jaemiisseoyo. Chukje naeyong-eul jom allyeo jusil su isseoyo.",
                    learningTarget: {
                        ko: "내용",
                        zh: "內容"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "내용 (內容)",
                        content: "1. <b>所有格：</b>책의 (書的)，發音為 [채게]。<br>2. <b>敬語請求：</b>주실 수 있어요? (您可以...嗎？)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "책의", reading: "chaeg-ui", meaning: "書的", pos: "名詞+助詞" },
                        { word: "내용이", reading: "naeyong-i", meaning: "內容", pos: "名詞+助詞" },
                        { word: "재미있어요.", reading: "jaemiisseoyo", meaning: "有趣", pos: "形容詞" },
                        { word: "축제", reading: "chukje", meaning: "慶典/祭典", pos: "名詞" },
                        { word: "내용을", reading: "naeyong-eul", meaning: "內容", pos: "名詞+助詞" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "알려 주실 수 있어요?", reading: "allyeo jusil su isseoyo", meaning: "能告訴我嗎", pos: "請求句型" }
                    ]
                },
                {
                    id: 44,
                    targetText: "주말에 무슨 계획이 있어요? 계획을 세우고 여행을 가면 좋습니다.",
                    sourceText: "週末有什麼計畫嗎？我覺得制定計畫去旅行比較好。",
                    roman: "Jumal-e museun gyehoeg-i isseoyo? Gyehoeg-eul seugo yeohaeng-eul gamyeon josseumnida.",
                    learningTarget: {
                        ko: "계획",
                        zh: "計畫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "계획 (計畫)",
                        content: "1. <b>搭配詞：</b>계획을 세우다 (制定計畫)。<br>2. <b>假設：</b>~(으)면 (如果...)。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "무슨", reading: "museun", meaning: "什麼", pos: "疑問冠形詞" },
                        { word: "계획이", reading: "gyehoeg-i", meaning: "計畫", pos: "名詞+助詞" },
                        { word: "있어요?", reading: "isseoyo", meaning: "有嗎", pos: "形容詞" },
                        { word: "계획을", reading: "gyehoeg-eul", meaning: "計畫", pos: "名詞+助詞" },
                        { word: "세우고", reading: "seugo", meaning: "制定且...", pos: "動詞+連接" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "가면", reading: "gamyeon", meaning: "去的話", pos: "動詞+條件" },
                        { word: "좋습니다.", reading: "josseumnida", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 45,
                    targetText: "의자에 앉으세요. 오래 앉아 있어도 의자가 편안합니다.",
                    sourceText: "請坐在椅子上。就算坐很久，這椅子也很舒服。",
                    roman: "Uija-e anjeuseyo. Orae anja isseodo uija-ga pyeonanhamnida.",
                    learningTarget: {
                        ko: "의자",
                        zh: "椅子"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "의자 (椅子)",
                        content: "1. <b>動作地點：</b>坐在... (에 앉다)。<br>2. <b>讓步：</b>~아/어도 (即使...也...)。"
                    },
                    segments: [
                        { word: "의자에", reading: "uija-e", meaning: "在椅子上", pos: "地點" },
                        { word: "앉으세요.", reading: "anjeuseyo", meaning: "請坐", pos: "請求句" },
                        { word: "오래", reading: "orae", meaning: "很久", pos: "副詞" },
                        { word: "앉아 있어도", reading: "anja isseodo", meaning: "即使坐著", pos: "動詞片語" },
                        { word: "의자가", reading: "uija-ga", meaning: "椅子", pos: "名詞+助詞" },
                        { word: "편안합니다.", reading: "pyeonanhamnida", meaning: "舒適/舒服", pos: "形容詞" }
                    ]
                },
                {
                    id: 46,
                    targetText: "약속 장소가 어디예요? 이곳이 사진 찍기 좋은 장소라고 해요.",
                    sourceText: "約定場所在哪裡？聽說這裡是適合拍照的好地方。",
                    roman: "Yaksok jangso-ga eodiyeyo? Igos-i sajin jjikgi joeun jangsorago haeyo.",
                    learningTarget: {
                        ko: "장소",
                        zh: "場所/地方"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "장소 (場所/地方)",
                        content: "1. <b>名詞化：</b>사진 찍기 (拍照這件事)。<br>2. <b>引用：</b>~라고 해요 (說是.../叫做...)。"
                    },
                    segments: [
                        { word: "약속", reading: "yaksok", meaning: "約定", pos: "名詞" },
                        { word: "장소가", reading: "jangso-ga", meaning: "場所", pos: "名詞+助詞" },
                        { word: "어디예요?", reading: "eodiyeyo", meaning: "在哪裡", pos: "疑問句" },
                        { word: "이곳이", reading: "igos-i", meaning: "這裡", pos: "代名詞+助詞" },
                        { word: "사진 찍기", reading: "sajin jjikgi", meaning: "拍照", pos: "名詞化片語" },
                        { word: "좋은", reading: "joeun", meaning: "好的", pos: "形容詞修飾" },
                        { word: "장소라고", reading: "jangsorago", meaning: "說是場所", pos: "名詞+引用" },
                        { word: "해요.", reading: "haeyo", meaning: "說/稱做", pos: "動詞" }
                    ]
                },
                {
                    id: 47,
                    targetText: "시험을 위해서 열심히 공부를 해요. 공부와 일을 같이 하려면 힘들겠어요.",
                    sourceText: "為了考試努力唸書。要兼顧唸書和工作很辛苦吧。",
                    roman: "Siheom-eul wihaeseo yeolsimhi gongbu-reul haeyo. Gongbu-wa ir-eul gachi haryeomyeon himdeulgesseoyo.",
                    learningTarget: {
                        ko: "공부",
                        zh: "唸書/學習"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공부 (唸書/學習)",
                        content: "1. <b>目的：</b>~를 위해서 (為了...)。<br>2. <b>意圖假設：</b>~(으)려면 (如果想要做...的話)。"
                    },
                    segments: [
                        { word: "시험을", reading: "siheom-eul", meaning: "考試", pos: "名詞+助詞" },
                        { word: "위해서", reading: "wihaeseo", meaning: "為了", pos: "文法助詞" },
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "공부를", reading: "gongbu-reul", meaning: "唸書", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" },
                        { word: "공부와", reading: "gongbu-wa", meaning: "唸書和", pos: "名詞+連接" },
                        { word: "일을", reading: "ir-eul", meaning: "工作", pos: "名詞+助詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "하려면", reading: "haryeomyeon", meaning: "如果想做", pos: "條件假設" },
                        { word: "힘들겠어요.", reading: "himdeulgesseoyo", meaning: "會很辛苦吧", pos: "形容詞+推測" }
                    ]
                },
                {
                    id: 48,
                    targetText: "지금 시간이 없어요. 보고 싶은 시간에 볼 수 있습니다.",
                    sourceText: "現在沒有時間。可以在想看的時間看。",
                    roman: "Jigeum sigan-i eopseoyo. Bogo sipeun sigan-e bol su itseumnida.",
                    learningTarget: {
                        ko: "시간",
                        zh: "時間"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "시간 (時間)",
                        content: "1. <b>想做...：</b>~고 싶다 (想)。<br>2. <b>能力/可能：</b>~(으)ㄹ 수 있다 (可以...)。"
                    },
                    segments: [
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "없어요.", reading: "eopseoyo", meaning: "沒有", pos: "形容詞" },
                        { word: "보고 싶은", reading: "bogo sipeun", meaning: "想看的", pos: "修飾句" },
                        { word: "시간에", reading: "sigan-e", meaning: "在時間", pos: "名詞+助詞" },
                        { word: "볼 수 있습니다.", reading: "bol su itseumnida", meaning: "可以看", pos: "可能形" }
                    ]
                },
                {
                    id: 49,
                    targetText: "연필이 세 자루 있어요. 연필로 쓰지 마세요.",
                    sourceText: "我有三枝鉛筆。請不要用鉛筆寫。",
                    roman: "Yeonpir-i se jaru isseoyo. Yeonpillo sseuji maseyo.",
                    learningTarget: {
                        ko: "연필",
                        zh: "鉛筆"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연필 (鉛筆)",
                        content: "1. <b>量詞：</b>鉛筆的量詞是 자루 (枝/把)。<br>2. <b>工具：</b>~(으)로 (用...)。"
                    },
                    segments: [
                        { word: "연필이", reading: "yeonpir-i", meaning: "鉛筆", pos: "名詞+助詞" },
                        { word: "세 자루", reading: "se jaru", meaning: "三枝", pos: "數量詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" },
                        { word: "연필로", reading: "yeonpillo", meaning: "用鉛筆", pos: "手段助詞" },
                        { word: "쓰지 마세요.", reading: "sseuji maseyo", meaning: "請不要寫", pos: "禁止句型" }
                    ]
                },
                {
                    id: 50,
                    targetText: "제 고향은 부산이에요. 마리 씨 고향은 지금 겨울이에요?",
                    sourceText: "我的故鄉是釜山。瑪麗小姐的故鄉現在是冬天嗎？",
                    roman: "Je gohyang-eun Busanieyo. Mari ssi gohyang-eun jigeum gyeour-ieyo?",
                    learningTarget: {
                        ko: "고향",
                        zh: "故鄉"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고향 (故鄉)",
                        content: "1. <b>介紹：</b>A은/는 B이에요/예요 (A是B)。<br>2. <b>稱呼：</b>名字 + 씨 (先生/小姐)。"
                    },
                    segments: [
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "고향은", reading: "gohyang-eun", meaning: "故鄉", pos: "名詞+助詞" },
                        { word: "부산이에요.", reading: "busanieyo", meaning: "是釜山", pos: "名詞+語尾" },
                        { word: "마리 씨", reading: "mari ssi", meaning: "瑪麗小姐", pos: "人名+稱謂" },
                        { word: "고향은", reading: "gohyang-eun", meaning: "故鄉", pos: "名詞+助詞" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "겨울이에요?", reading: "gyeour-ieyo", meaning: "是冬天嗎", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 51,
                    targetText: "오늘 숙제가 어려워요. 친구 집에서 숙제를 할 겁니다.",
                    sourceText: "今天的作業很難。打算在朋友家寫作業。",
                    roman: "Oneul sukje-ga eoryeowoyo. Chingu jib-eseo sukje-reul hal geomnida.",
                    learningTarget: {
                        ko: "숙제",
                        zh: "作業"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "숙제 (宿題/作業)",
                        content: "1. <b>不規則：</b>어렵다(難) 是ㅂ不規則，變成 어려워요。<br>2. <b>未來意志：</b>~(으)ㄹ 겁니다 (打算...)。"
                    },
                    segments: [
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "숙제가", reading: "sukje-ga", meaning: "作業", pos: "名詞+助詞" },
                        { word: "어려워요.", reading: "eoryeowoyo", meaning: "難", pos: "形容詞" },
                        { word: "친구 집에서", reading: "chingu jib-eseo", meaning: "在朋友家", pos: "地點" },
                        { word: "숙제를", reading: "sukje-reul", meaning: "作業", pos: "名詞+助詞" },
                        { word: "할 겁니다.", reading: "hal geomnida", meaning: "將會做", pos: "未來式" }
                    ]
                },
                {
                    id: 52,
                    targetText: "휴일에는 보통 집에서 쉬어요. 휴일에 친구 집에 가려고 합니다.",
                    sourceText: "假日通常在家休息。假日打算去朋友家。",
                    roman: "Hyuir-eneun botong jib-eseo swieoyo. Hyuir-e chingu jib-e garyeogo hamnida.",
                    learningTarget: {
                        ko: "휴일",
                        zh: "休日/假日"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "휴일 (休日/假日)",
                        content: "1. <b>頻率：</b>보통 (通常/普通)。<br>2. <b>意圖：</b>~(으)려고 하다 (打算做...)。"
                    },
                    segments: [
                        { word: "휴일에는", reading: "hyuir-eneun", meaning: "在假日(強調)", pos: "時間+助詞" },
                        { word: "보통", reading: "botong", meaning: "通常", pos: "副詞" },
                        { word: "집에서", reading: "jib-eseo", meaning: "在家", pos: "地點" },
                        { word: "쉬어요.", reading: "swieoyo", meaning: "休息", pos: "動詞" },
                        { word: "휴일에", reading: "hyuir-e", meaning: "在假日", pos: "時間詞" },
                        { word: "친구 집에", reading: "chingu jib-e", meaning: "去朋友家", pos: "目的地" },
                        { word: "가려고 합니다.", reading: "garyeogo hamnida", meaning: "打算去", pos: "意圖句型" }
                    ]
                },
                {
                    id: 53,
                    targetText: "도서관에서 책을 빌렸어요. 책은 몇 권까지 빌릴 수 있어요?",
                    sourceText: "在圖書館借了書。書可以借到幾本呢？",
                    roman: "Doseogwan-eseo chaeg-eul billyeosseoyo. Chaeg-eun myeot gwonkkaji billil su isseoyo?",
                    learningTarget: {
                        ko: "책",
                        zh: "書"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "책 (書)",
                        content: "1. <b>量詞：</b>권 (本/卷)。<br>2. <b>範圍：</b>~까지 (到...)。"
                    },
                    segments: [
                        { word: "도서관에서", reading: "doseogwan-eseo", meaning: "在圖書館", pos: "場所" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "빌렸어요.", reading: "billyeosseoyo", meaning: "借了", pos: "動詞(過去)" },
                        { word: "책은", reading: "chaeg-eun", meaning: "書(主題)", pos: "名詞+助詞" },
                        { word: "몇 권까지", reading: "myeot gwonkkaji", meaning: "到幾本", pos: "數量詞" },
                        { word: "빌릴 수 있어요?", reading: "billil su isseoyo", meaning: "可以借嗎", pos: "可能形" }
                    ]
                },
                {
                    id: 54,
                    targetText: "그 가게의 주소를 몰라요. 여기에 주소를 기입해 주세요.",
                    sourceText: "我不知道那家店的地址。請在這裡填寫地址。",
                    roman: "Geu gage-ui juso-reul mollayo. Yeogi-e juso-reul giiphae juseyo.",
                    learningTarget: {
                        ko: "주소",
                        zh: "住所/地址"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "주소 (住所/地址)",
                        content: "1. <b>所有格：</b>가게의 (店的)。<br>2. <b>請求：</b>~아/어 주세요 (請做...)。"
                    },
                    segments: [
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "가게의", reading: "gage-ui", meaning: "店的", pos: "名詞+助詞" },
                        { word: "주소를", reading: "juso-reul", meaning: "地址", pos: "名詞+助詞" },
                        { word: "몰라요.", reading: "mollayo", meaning: "不知道", pos: "動詞" },
                        { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                        { word: "주소를", reading: "juso-reul", meaning: "地址", pos: "名詞+助詞" },
                        { word: "기입해 주세요.", reading: "giiphae juseyo", meaning: "請填寫", pos: "請求句" }
                    ]
                },
                {
                    id: 55,
                    targetText: "겨울 방학이 곧 시작돼요. 여름 방학에 바다에 가고 싶어요.",
                    sourceText: "寒假快到了。暑假想去海邊。",
                    roman: "Gyeoul banghag-i got sijakdwaeyo. Yeoreum banghag-e bada-e gago sipeoyo.",
                    learningTarget: {
                        ko: "방학",
                        zh: "放假/假期"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "방학 (放假/假期)",
                        content: "1. <b>詞彙：</b>겨울 방학 (寒假), 여름 방학 (暑假)。<br>2. <b>願望：</b>~고 싶다 (想要...)。"
                    },
                    segments: [
                        { word: "겨울", reading: "gyeoul", meaning: "冬天", pos: "名詞" },
                        { word: "방학이", reading: "banghag-i", meaning: "假期", pos: "名詞+助詞" },
                        { word: "곧", reading: "got", meaning: "馬上/快要", pos: "副詞" },
                        { word: "시작돼요.", reading: "sijakdwaeyo", meaning: "開始", pos: "動詞" },
                        { word: "여름", reading: "yeoreum", meaning: "夏天", pos: "名詞" },
                        { word: "방학에", reading: "banghag-e", meaning: "在假期", pos: "名詞+助詞" },
                        { word: "바다에", reading: "bada-e", meaning: "去海邊", pos: "目的地" },
                        { word: "가고 싶어요.", reading: "gago sipeoyo", meaning: "想去", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 56,
                    targetText: "예쁜 필통을 샀어요. 필통에 지우개가 들어 있어요.",
                    sourceText: "買了漂亮的筆袋。筆袋裡裝著橡皮擦。",
                    roman: "Yeppeun piltong-eul sasseoyo. Piltong-e jiugae-ga deureo isseoyo.",
                    learningTarget: {
                        ko: "필통",
                        zh: "筆筒/筆袋"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "필통 (筆筒/筆袋)",
                        content: "1. <b>形容詞修飾：</b>예쁘다(漂亮) + ㄴ = 예쁜。<br>2. <b>狀態：</b>들어 있다 (裝著/在裡面)。"
                    },
                    segments: [
                        { word: "예쁜", reading: "yeppeun", meaning: "漂亮的", pos: "形容詞修飾" },
                        { word: "필통을", reading: "piltong-eul", meaning: "筆袋", pos: "名詞+助詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" },
                        { word: "필통에", reading: "piltong-e", meaning: "在筆袋裡", pos: "地點" },
                        { word: "지우개가", reading: "jiugae-ga", meaning: "橡皮擦", pos: "名詞+助詞" },
                        { word: "들어 있어요.", reading: "deureo isseoyo", meaning: "裝著/有", pos: "動詞片語" }
                    ]
                },
                {
                    id: 57,
                    targetText: "어제 친구와 약속이 있었어요. 약속 시간에 늦지 마세요.",
                    sourceText: "昨天和朋友有約。請不要遲得比約定時間晚。",
                    roman: "Eoje chingu-wa yaksog-i isseosseoyo. Yaksok sigan-e neutji maseyo.",
                    learningTarget: {
                        ko: "약속",
                        zh: "約定/約會"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "약속 (約定/約會)",
                        content: "1. <b>搭配：</b>약속이 있다 (有約)。<br>2. <b>禁止：</b>~지 마세요 (請不要...)。"
                    },
                    segments: [
                        { word: "어제", reading: "eoje", meaning: "昨天", pos: "時間詞" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "약속이", reading: "yaksog-i", meaning: "約定", pos: "名詞+助詞" },
                        { word: "있었어요.", reading: "isseosseoyo", meaning: "有了(過去)", pos: "形容詞(過去)" },
                        { word: "약속", reading: "yaksok", meaning: "約定", pos: "名詞" },
                        { word: "시간에", reading: "sigan-e", meaning: "在時間", pos: "名詞+助詞" },
                        { word: "늦지 마세요.", reading: "neutji maseyo", meaning: "請別遲到", pos: "禁止句型" }
                    ]
                },
                {
                    id: 58,
                    targetText: "책상이 깨끗해요. 물건을 책상 위에 놓았습니다.",
                    sourceText: "書桌很乾淨。把東西放在桌子上了。",
                    roman: "Chaeksang-i kkaekkeutaeyo. Mulgeon-eul chaeksang wi-e noatseumnida.",
                    learningTarget: {
                        ko: "책상",
                        zh: "書桌"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "책상 (書桌)",
                        content: "1. <b>形容詞：</b>깨끗하다 (乾淨)。<br>2. <b>位置：</b>名詞 + 위 (上面)。"
                    },
                    segments: [
                        { word: "책상이", reading: "chaeksang-i", meaning: "書桌", pos: "名詞+助詞" },
                        { word: "깨끗해요.", reading: "kkaekkeutaeyo", meaning: "乾淨", pos: "形容詞" },
                        { word: "물건을", reading: "mulgeon-eul", meaning: "東西/物品", pos: "名詞+助詞" },
                        { word: "책상", reading: "chaeksang", meaning: "書桌", pos: "名詞" },
                        { word: "위에", reading: "wi-e", meaning: "上面", pos: "方位詞" },
                        { word: "놓았습니다.", reading: "noatseumnida", meaning: "放了", pos: "動詞" }
                    ]
                },
                {
                    id: 59,
                    targetText: "도서관에서 사전을 찾았어요. 저기요, 사전을 좀 사고 싶은데요.",
                    sourceText: "在圖書館找了辭典。不好意思，我想買辭典。",
                    roman: "Doseogwan-eseo sajeon-eul chajasseoyo. Jeogiyo, sajeon-eul jom sago sipeundeyo.",
                    learningTarget: {
                        ko: "사전",
                        zh: "辭典"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사전 (辭典)",
                        content: "1. <b>動詞搭配：</b>사전을 찾다 (查辭典/找辭典)。<br>2. <b>委婉結尾：</b>~는데요 (我想.../那個...)。"
                    },
                    segments: [
                        { word: "도서관에서", reading: "doseogwan-eseo", meaning: "在圖書館", pos: "場所" },
                        { word: "사전을", reading: "sajeon-eul", meaning: "辭典", pos: "名詞+助詞" },
                        { word: "찾았어요.", reading: "chajasseoyo", meaning: "找了", pos: "動詞(過去)" },
                        { word: "저기요", reading: "jeogiyo", meaning: "不好意思(叫人)", pos: "感嘆詞" },
                        { word: "사전을", reading: "sajeon-eul", meaning: "辭典", pos: "名詞+助詞" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "사고 싶은데요.", reading: "sago sipeundeyo", meaning: "想買...", pos: "委婉表達" }
                    ]
                },
                {
                    id: 60,
                    targetText: "여기는 점심때 사람이 많아요. 지하철을 탈 때보다 일찍 나옵니다.",
                    sourceText: "這裡午餐時間人很多。比搭地鐵的時候更早出門。",
                    roman: "Yeogi-neun jeomsim-ttae saram-i manayo. Jihacheor-eul tal ttaeboda iljjik naomnida.",
                    learningTarget: {
                        ko: "때",
                        zh: "時候"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "때 (時候)",
                        content: "1. <b>名詞接續：</b>午餐時間 (점심때)。<br>2. <b>比較：</b>名詞 + 보다 (比...)。"
                    },
                    segments: [
                        { word: "여기는", reading: "yeogi-neun", meaning: "這裡是", pos: "代名詞+助詞" },
                        { word: "점심때", reading: "jeomsim-ttae", meaning: "午餐時間", pos: "時間詞" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "많아요.", reading: "manayo", meaning: "很多", pos: "形容詞" },
                        { word: "지하철을", reading: "jihacheor-eul", meaning: "地鐵", pos: "名詞+助詞" },
                        { word: "탈 때보다", reading: "tal ttaeboda", meaning: "比搭乘的時候", pos: "動詞片語+比較" },
                        { word: "일찍", reading: "iljjik", meaning: "早/提早", pos: "副詞" },
                        { word: "나옵니다.", reading: "naomnida", meaning: "出來/出門", pos: "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "名詞",
    units: [
        {
            title: "4. 社交、人際與溝通",
            sentences: [
                {
                    id: 61,
                    targetText: "맛있는 식사를 하세요. 식사는 지하 1층 식당에서 하면 됩니다.",
                    sourceText: "請享用美味的餐點。用餐在一樓地下室餐廳即可。",
                    roman: "Masinneun siksa-reul haseyo. Siksa-neun jiha il-cheung sikdang-eseo hamyeon doemnida.",
                    learningTarget: {
                        ko: "식사",
                        zh: "餐飲/用餐"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "식사 (餐飲/用餐)",
                        content: "1. <b>形容詞修飾：</b>맛있다 (好吃) + 는 = 맛있는 (好吃的)。<br>2. <b>允許/可以：</b>~(으)면 되다 (如果...就可以/即可)。"
                    },
                    segments: [
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾" },
                        { word: "식사를", reading: "siksa-reul", meaning: "用餐", pos: "名詞+助詞" },
                        { word: "하세요.", reading: "haseyo", meaning: "請做/請享用", pos: "請求句" },
                        { word: "식사는", reading: "siksa-neun", meaning: "用餐(主題)", pos: "名詞+助詞" },
                        { word: "지하 1층", reading: "jiha il-cheung", meaning: "地下1樓", pos: "地點" },
                        { word: "식당에서", reading: "sikdang-eseo", meaning: "在餐廳", pos: "場所" },
                        { word: "하면 됩니다.", reading: "hamyeon doemnida", meaning: "做即可", pos: "文法慣用型" }
                    ]
                },
                {
                    id: 62,
                    targetText: "이름이 뭐예요? 제 이름에는 특별한 의미가 있습니다.",
                    sourceText: "你的名字是什麼？我的名字裡有特別的含義。",
                    roman: "Ireum-i mwoyeyo? Je ireum-eneun teukbyeolhan uimi-ga itseumnida.",
                    learningTarget: {
                        ko: "이름",
                        zh: "名字"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "이름 (名字)",
                        content: "1. <b>疑問句：</b>뭐 (什麼) + 예요 (是) = 뭐예요?。<br>2. <b>存在：</b>N에 있다 (在...裡面有...)。"
                    },
                    segments: [
                        { word: "이름이", reading: "ireum-i", meaning: "名字", pos: "名詞+助詞" },
                        { word: "뭐예요?", reading: "mwoyeyo", meaning: "是什麼", pos: "疑問句" },
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "이름에는", reading: "ireum-eneun", meaning: "在名字裡", pos: "名詞+助詞" },
                        { word: "특별한", reading: "teukbyeolhan", meaning: "特別的", pos: "形容詞修飾" },
                        { word: "의미가", reading: "uimi-ga", meaning: "含義", pos: "名詞+助詞" },
                        { word: "있습니다.", reading: "itseumnida", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 63,
                    targetText: "매일 한국어를 연습해요. 매일 말하기 연습을 했습니다.",
                    sourceText: "每天練習韓語。每天都做了口說練習。",
                    roman: "Maeil hangugeo-reul yeonseuphaeyo. Maeil malhagi yeonseub-eul haetseumnida.",
                    learningTarget: {
                        ko: "연습",
                        zh: "練習"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연습 (練習)",
                        content: "1. <b>動詞搭配：</b>연습하다 (練習) / 연습을 하다 (做練習)。<br>2. <b>名詞化：</b>말하기 (說話/口說)。"
                    },
                    segments: [
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "연습해요.", reading: "yeonseuphaeyo", meaning: "練習", pos: "動詞" },
                        { word: "말하기", reading: "malhagi", meaning: "口說/說話", pos: "名詞化" },
                        { word: "연습을", reading: "yeonseub-eul", meaning: "練習", pos: "名詞+助詞" },
                        { word: "했습니다.", reading: "haetseumnida", meaning: "做了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 64,
                    targetText: "큰 소리를 내지 마세요. 그 소리를 듣고 깜짝 놀랐어요.",
                    sourceText: "請不要發出大聲音。聽到那個聲音嚇了一跳。",
                    roman: "Keun sori-reul naeji maseyo. Geu sori-reul deutgo kkamjjak nollasseoyo.",
                    learningTarget: {
                        ko: "소리",
                        zh: "聲音"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "소리 (聲音)",
                        content: "1. <b>動詞搭配：</b>소리를 내다 (發出聲音)。<br>2. <b>禁止：</b>~지 마세요 (請不要...)。<br>3. <b>連接：</b>~고 (動作先後：聽到...然後...嚇到)。"
                    },
                    segments: [
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "소리를", reading: "sori-reul", meaning: "聲音", pos: "名詞+助詞" },
                        { word: "내지 마세요.", reading: "naeji maseyo", meaning: "請不要發出", pos: "禁止句" },
                        { word: "그", reading: "geu", meaning: "那個", pos: "冠形詞" },
                        { word: "소리를", reading: "sori-reul", meaning: "聲音", pos: "名詞+助詞" },
                        { word: "듣고", reading: "deutgo", meaning: "聽了之後", pos: "動詞+連接" },
                        { word: "깜짝 놀랐어요.", reading: "kkamjjak nollasseoyo", meaning: "嚇了一跳", pos: "動詞片語" }
                    ]
                },
                {
                    id: 65,
                    targetText: "저 여자는 제 여동생이에요. 저는 여자 가수 노래를 자주 들어요.",
                    sourceText: "那個女生是我的妹妹。我經常聽女歌手的歌。",
                    roman: "Jeo yeoja-neun je yeodongsaeng-ieyo. Jeo-neun yeoja gasu norae-reul jaju deureoyo.",
                    learningTarget: {
                        ko: "여자",
                        zh: "女子/女性"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "여자 (女子/女性)",
                        content: "1. <b>介紹：</b>A은/는 B이에요 (A是B)。<br>2. <b>複合名詞：</b>여자 가수 (女歌手)。<br>3. <b>頻率：</b>자주 (經常)。"
                    },
                    segments: [
                        { word: "저", reading: "jeo", meaning: "那", pos: "冠形詞" },
                        { word: "여자는", reading: "yeoja-neun", meaning: "女生", pos: "名詞+助詞" },
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "여동생이에요.", reading: "yeodongsaeng-ieyo", meaning: "是妹妹", pos: "名詞+語尾" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "여자 가수", reading: "yeoja gasu", meaning: "女歌手", pos: "複合名詞" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "들어요.", reading: "deureoyo", meaning: "聽", pos: "動詞" }
                    ]
                },
                {
                    id: 66,
                    targetText: "저는 한국 요리를 좋아해요. 어머니한테서 요리를 배웁니다.",
                    sourceText: "我喜歡韓國料理。向母親學習做料理。",
                    roman: "Jeo-neun hanguk yori-reul joahaeyo. Eomeonihanteseo yori-reul baeumnida.",
                    learningTarget: {
                        ko: "요리",
                        zh: "料理"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "요리 (料理)",
                        content: "1. <b>動詞搭配：</b>요리를 하다 (做菜)、요리를 배우다 (學做菜)。<br>2. <b>來源助詞：</b>~한테서 (向/從...那裡)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "한국", reading: "hanguk", meaning: "韓國", pos: "名詞" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" },
                        { word: "어머니한테서", reading: "eomeonihanteseo", meaning: "向母親", pos: "對象助詞" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "배웁니다.", reading: "baeumnida", meaning: "學習", pos: "動詞" }
                    ]
                },
                {
                    id: 67,
                    targetText: "자기 소개를 해 주세요. 그 가게는 방송에 소개되었습니다.",
                    sourceText: "請做自我介紹。那間店在電視節目上被介紹了。",
                    roman: "Jagi sogae-reul hae juseyo. Geu gage-neun bangsong-e sogaedoeeotseumnida.",
                    learningTarget: {
                        ko: "소개",
                        zh: "介紹"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "소개 (介紹)",
                        content: "1. <b>請求：</b>~아/어 주세요 (請幫我...)。<br>2. <b>被動：</b>소개되다 (被介紹)。"
                    },
                    segments: [
                        { word: "자기", reading: "jagi", meaning: "自我", pos: "代名詞" },
                        { word: "소개를", reading: "sogae-reul", meaning: "介紹", pos: "名詞+助詞" },
                        { word: "해 주세요.", reading: "hae juseyo", meaning: "請做", pos: "請求句" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "가게는", reading: "gage-neun", meaning: "店", pos: "名詞+助詞" },
                        { word: "방송에", reading: "bangsong-e", meaning: "在廣播/節目", pos: "媒體+助詞" },
                        { word: "소개되었습니다.", reading: "sogaedoeeotseumnida", meaning: "被介紹了", pos: "被動詞(過去)" }
                    ]
                },
                {
                    id: 68,
                    targetText: "답을 공책에 쓰세요. 이 문제의 답을 모르겠어요.",
                    sourceText: "請把答案寫在筆記本上。我不知道這個問題的答案。",
                    roman: "Dab-eul gongchaeg-e sseuseyo. I munje-ui dab-eul moreugesseoyo.",
                    learningTarget: {
                        ko: "답",
                        zh: "答/答案"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "답 (答/答案)",
                        content: "1. <b>位置：</b>공책에 (在筆記本上)。<br>2. <b>所有格：</b>문제의 (問題的)，發音 [문제에]。"
                    },
                    segments: [
                        { word: "답을", reading: "dab-eul", meaning: "答案", pos: "名詞+助詞" },
                        { word: "공책에", reading: "gongchaeg-e", meaning: "在筆記本上", pos: "地點" },
                        { word: "쓰세요.", reading: "sseuseyo", meaning: "請寫", pos: "請求句" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "문제의", reading: "munje-ui", meaning: "問題的", pos: "名詞+助詞" },
                        { word: "답을", reading: "dab-eul", meaning: "答案", pos: "名詞+助詞" },
                        { word: "모르겠어요.", reading: "moreugesseoyo", meaning: "不知道", pos: "動詞" }
                    ]
                },
                {
                    id: 69,
                    targetText: "수업이 언제 시작해요? 수업이 끝나고 같이 노래방에 갑니다.",
                    sourceText: "課程什麼時候開始？課程結束後，一起去KTV。",
                    roman: "Sueob-i eonje sijakhaeyo? Sueob-i kkeunnago gachi noraebang-e gamnida.",
                    learningTarget: {
                        ko: "수업",
                        zh: "課/課程"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "수업 (課、課程)",
                        content: "1. <b>疑問詞：</b>언제 (什麼時候)。<br>2. <b>順序：</b>V-고 (做完...然後...)。"
                    },
                    segments: [
                        { word: "수업이", reading: "sueob-i", meaning: "課程", pos: "名詞+助詞" },
                        { word: "언제", reading: "eonje", meaning: "什麼時候", pos: "疑問詞" },
                        { word: "시작해요?", reading: "sijakhaeyo", meaning: "開始", pos: "動詞" },
                        { word: "수업이", reading: "sueob-i", meaning: "課程", pos: "名詞+助詞" },
                        { word: "끝나고", reading: "kkeunnago", meaning: "結束後", pos: "動詞+連接" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "노래방에", reading: "noraebang-e", meaning: "去KTV", pos: "目的地" },
                        { word: "갑니다.", reading: "gamnida", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 70,
                    targetText: "우리는 나이가 같아요. 나이를 물어봐도 될까요?",
                    sourceText: "我們年齡一樣。可以問一下年齡嗎？",
                    roman: "Uri-neun nai-ga gatayo. Nai-reul mureobwado doelkkayo?",
                    learningTarget: {
                        ko: "나이",
                        zh: "年齡"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나이 (年齡)",
                        content: "1. <b>形容詞：</b>같다 (一樣)。<br>2. <b>許可：</b>~아/어도 되다 (可以...嗎)。"
                    },
                    segments: [
                        { word: "우리는", reading: "uri-neun", meaning: "我們", pos: "代名詞+助詞" },
                        { word: "나이가", reading: "nai-ga", meaning: "年齡", pos: "名詞+助詞" },
                        { word: "같아요.", reading: "gatayo", meaning: "一樣", pos: "形容詞" },
                        { word: "나이를", reading: "nai-reul", meaning: "年齡", pos: "名詞+助詞" },
                        { word: "물어봐도 될까요?", reading: "mureobwado doelkkayo", meaning: "可以問嗎", pos: "許可疑問句" }
                    ]
                },
                {
                    id: 71,
                    targetText: "음식을 버리지 마세요. 음식을 배달해서 먹는 것이 좋습니다.",
                    sourceText: "請不要浪費食物。最好是叫外送食物來吃。",
                    roman: "Eumsig-eul beoriji maseyo. Eumsig-eul baedalhaeseo meongneun geosi josseumnida.",
                    learningTarget: {
                        ko: "음식",
                        zh: "食物"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "음식 (食物)",
                        content: "1. <b>禁止：</b>~지 마세요 (請不要...)。<br>2. <b>建議：</b>~는 것이 좋다 (做...比較好)。"
                    },
                    segments: [
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "버리지 마세요.", reading: "beoriji maseyo", meaning: "請不要丟/浪費", pos: "禁止句" },
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "배달해서", reading: "baedalhaeseo", meaning: "叫外送然後...", pos: "動詞+連接" },
                        { word: "먹는 것이", reading: "meongneun geosi", meaning: "吃的這件事", pos: "名詞化+助詞" },
                        { word: "좋습니다.", reading: "josseumnida", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 72,
                    targetText: "어제 시험 공부를 했어요. 시험이 쉬워 보인 것 같아요.",
                    sourceText: "昨天唸書準備考試。考試好像很簡單的樣子。",
                    roman: "Eoje siheom gongbu-reul haesseoyo. Siheom-i swiwo boin geot gatayo.",
                    learningTarget: {
                        ko: "시험",
                        zh: "考試"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "시험 (考試)",
                        content: "1. <b>搭配：</b>시험 공부 (考試唸書/備考)。<br>2. <b>推測：</b>~아/어 보이다 (看起來...)。"
                    },
                    segments: [
                        { word: "어제", reading: "eoje", meaning: "昨天", pos: "時間詞" },
                        { word: "시험", reading: "siheom", meaning: "考試", pos: "名詞" },
                        { word: "공부를", reading: "gongbu-reul", meaning: "唸書", pos: "名詞+助詞" },
                        { word: "했어요.", reading: "haesseoyo", meaning: "做了", pos: "動詞(過去)" },
                        { word: "시험이", reading: "siheom-i", meaning: "考試", pos: "名詞+助詞" },
                        { word: "쉬워 보인", reading: "swiwo boin", meaning: "看起來簡單的", pos: "動詞修飾" },
                        { word: "것 같아요.", reading: "geot gatayo", meaning: "好像", pos: "推測句型" }
                    ]
                },
                {
                    id: 73,
                    targetText: "쓰레기는 휴지통에 버리세요. 쓰레기도 잘 생기고 좋네요.",
                    sourceText: "請將垃圾丟進垃圾桶。連垃圾分類也做得很好。",
                    roman: "Sseuregi-neun hyujitong-e beoriseyo. Sseuregi-do jal saenggigo jonneyo.",
                    learningTarget: {
                        ko: "쓰레기",
                        zh: "垃圾"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "쓰레기 (垃圾)",
                        content: "1. <b>位置：</b>~에 버리다 (丟在...)。<br>2. <b>註解：</b>「쓰레기도 잘 생기고」為原句保留，語意上理解為垃圾處理得當。"
                    },
                    segments: [
                        { word: "쓰레기는", reading: "sseuregi-neun", meaning: "垃圾", pos: "名詞+助詞" },
                        { word: "휴지통에", reading: "hyujitong-e", meaning: "在垃圾桶", pos: "地點" },
                        { word: "버리세요.", reading: "beoriseyo", meaning: "請丟", pos: "請求句" },
                        { word: "쓰레기도", reading: "sseuregi-do", meaning: "連垃圾也", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好", pos: "副詞" },
                        { word: "생기고", reading: "saenggigo", meaning: "發生/產生且", pos: "動詞+連接" },
                        { word: "좋네요.", reading: "jonneyo", meaning: "很好啊", pos: "形容詞" }
                    ]
                },
                {
                    id: 74,
                    targetText: "초대해 주셔서 감사합니다. 오늘 미소 씨를 집에 초대했습니다.",
                    sourceText: "謝謝您的邀請。今天邀請了美笑小姐來家裡。",
                    roman: "Chodaehae jusyeoseo gamsahamnida. Oneul Miso ssi-reul jib-e chodaehaetseumnida.",
                    learningTarget: {
                        ko: "초대",
                        zh: "招待/邀請"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "초대 (招待、邀請)",
                        content: "1. <b>感謝：</b>~아/어서 감사합니다 (因為...所以謝謝)。<br>2. <b>動詞：</b>초대하다 (邀請)。"
                    },
                    segments: [
                        { word: "초대해", reading: "chodaehae", meaning: "邀請", pos: "動詞" },
                        { word: "주셔서", reading: "jusyeoseo", meaning: "因為給予", pos: "敬語連接" },
                        { word: "감사합니다.", reading: "gamsahamnida", meaning: "感謝", pos: "動詞" },
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "미소 씨를", reading: "miso ssi-reul", meaning: "美笑小姐", pos: "人名+受格" },
                        { word: "집에", reading: "jib-e", meaning: "來家裡", pos: "目的地" },
                        { word: "초대했습니다.", reading: "chodaehaetseumnida", meaning: "邀請了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 75,
                    targetText: "같이 이야기를 합시다. 힘들 때 친구와 이야기를 합니다.",
                    sourceText: "我們一起聊聊吧。辛苦的時候會和朋友聊天。",
                    roman: "Gachi iyagi-reul hapsida. Himdeul ttae chingu-wa iyagi-reul hamnida.",
                    learningTarget: {
                        ko: "이야기",
                        zh: "故事/談話"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "이야기 (故事、談話)",
                        content: "1. <b>勸誘：</b>~(으)ㅂ시다 (一起...吧)。<br>2. <b>時候：</b>~(으)ㄹ 때 (...的時候)。"
                    },
                    segments: [
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "이야기를", reading: "iyagi-reul", meaning: "談話/故事", pos: "名詞+助詞" },
                        { word: "합시다.", reading: "hapsida", meaning: "做吧/聊吧", pos: "勸誘句" },
                        { word: "힘들 때", reading: "himdeul ttae", meaning: "辛苦的時候", pos: "形容詞片語" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "이야기를", reading: "iyagi-reul", meaning: "聊天", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做", pos: "動詞" }
                    ]
                },
                {
                    id: 76,
                    targetText: "남자 화장실이 어디에 있어요? 그 남자는 도시 생활을 좋아합니다.",
                    sourceText: "男廁在哪裡？那位男子喜歡都市生活。",
                    roman: "Namja hwajangsil-i eodi-e isseoyo? Geu namja-neun dosi saenghwar-eul joahamnida.",
                    learningTarget: {
                        ko: "남자",
                        zh: "男子/男性"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "남자 (男子、男性)",
                        content: "1. <b>複合名詞：</b>남자 화장실 (男廁)。<br>2. <b>喜好：</b>N을/를 좋아하다 (喜歡...)。"
                    },
                    segments: [
                        { word: "남자", reading: "namja", meaning: "男子", pos: "名詞" },
                        { word: "화장실이", reading: "hwajangsil-i", meaning: "洗手間", pos: "名詞+助詞" },
                        { word: "어디에", reading: "eodi-e", meaning: "在哪裡", pos: "疑問詞" },
                        { word: "있어요?", reading: "isseoyo", meaning: "有/在嗎", pos: "形容詞" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "남자는", reading: "namja-neun", meaning: "男子", pos: "名詞+助詞" },
                        { word: "도시", reading: "dosi", meaning: "都市", pos: "名詞" },
                        { word: "생활을", reading: "saenghwar-eul", meaning: "生活", pos: "名詞+助詞" },
                        { word: "좋아합니다.", reading: "joahamnida", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 77,
                    targetText: "영어를 할 수 있어요? 영어 수업은 한 달 동안 합니다.",
                    sourceText: "你會說英語嗎？英語課為期一個月。",
                    roman: "Yeongeo-reul hal su isseoyo? Yeongeo sueob-eun han dal dongan hamnida.",
                    learningTarget: {
                        ko: "영어",
                        zh: "英語"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "영어 (英語)",
                        content: "1. <b>能力：</b>~(으)ㄹ 수 있다 (會/能...)。<br>2. <b>期間：</b>~동안 (期間/為期)。"
                    },
                    segments: [
                        { word: "영어를", reading: "hangugeo-reul", meaning: "英語", pos: "名詞+助詞" },
                        { word: "할 수 있어요?", reading: "hal su isseoyo", meaning: "會做(說)嗎", pos: "可能形" },
                        { word: "영어", reading: "yeongeo", meaning: "英語", pos: "名詞" },
                        { word: "수업은", reading: "sueob-eun", meaning: "課程", pos: "名詞+助詞" },
                        { word: "한 달", reading: "han dal", meaning: "一個月", pos: "時間詞" },
                        { word: "동안", reading: "dongan", meaning: "期間", pos: "名詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做/進行", pos: "動詞" }
                    ]
                },
                {
                    id: 78,
                    targetText: "말을 천천히 하세요. 선생님이 새로운 말을 가르쳐 주셨어요.",
                    sourceText: "請慢點說。老師教了我們新的單字。",
                    roman: "Mar-eul cheoncheonhi haseyo. Seonsaengnim-i saeroun mar-eul gareuchyeo jusyeosseoyo.",
                    learningTarget: {
                        ko: "말",
                        zh: "言/話"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "말 (言、話)",
                        content: "1. <b>請求：</b>~(으)세요 (請...)。<br>2. <b>授受表現：</b>~아/어 주시다 (給予/為...)。"
                    },
                    segments: [
                        { word: "말을", reading: "mar-eul", meaning: "話", pos: "名詞+助詞" },
                        { word: "천천히", reading: "cheoncheonhi", meaning: "慢慢地", pos: "副詞" },
                        { word: "하세요.", reading: "haseyo", meaning: "請做/說", pos: "請求句" },
                        { word: "선생님이", reading: "seonsaengnim-i", meaning: "老師", pos: "名詞+助詞" },
                        { word: "새로운", reading: "saeroun", meaning: "新的", pos: "形容詞修飾" },
                        { word: "말을", reading: "mar-eul", meaning: "話/單字", pos: "名詞+助詞" },
                        { word: "가르쳐 주셨어요.", reading: "gareuchyeo jusyeosseoyo", meaning: "教給(我們)了", pos: "動詞片語" }
                    ]
                },
                {
                    id: 79,
                    targetText: "음료를 드시겠어요? 시원한 음료를 마시는 게 좋아요.",
                    sourceText: "您要喝點飲料嗎？喝點涼的飲料比較好。",
                    roman: "Eumnyo-reul deusigesseoyo? Siwonhan eumnyo-reul masineun ge joayo.",
                    learningTarget: {
                        ko: "음료",
                        zh: "飲料"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "음료 (飲料)",
                        content: "1. <b>敬語意願：</b>~시겠어요? (您要...嗎？)。<br>2. <b>建議：</b>~는 게 좋다 (做...比較好)。"
                    },
                    segments: [
                        { word: "음료를", reading: "eumnyo-reul", meaning: "飲料", pos: "名詞+助詞" },
                        { word: "드시겠어요?", reading: "deusigesseoyo", meaning: "您要喝嗎", pos: "敬語疑問句" },
                        { word: "시원한", reading: "siwonhan", meaning: "涼爽的", pos: "形容詞修飾" },
                        { word: "음료를", reading: "eumnyo-reul", meaning: "飲料", pos: "名詞+助詞" },
                        { word: "마시는 게", reading: "masineun ge", meaning: "喝這件事", pos: "動名詞" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 80,
                    targetText: "제 발음을 고쳐 주세요. 한국어 이름은 발음이 쉽지 않습니다.",
                    sourceText: "請糾正我的發音。韓國名字的發音不簡單。",
                    roman: "Je bareum-eul gochyeo juseyo. Hangugeo ireum-eun bareum-i swipji anseumnida.",
                    learningTarget: {
                        ko: "발음",
                        zh: "發音"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "발음 (發音)",
                        content: "1. <b>請求：</b>고쳐 주세요 (請幫我改)。<br>2. <b>否定：</b>~지 않다 (不...)。"
                    },
                    segments: [
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "발음을", reading: "bareum-eul", meaning: "發音", pos: "名詞+助詞" },
                        { word: "고쳐 주세요.", reading: "gochyeo juseyo", meaning: "請糾正/改", pos: "請求句" },
                        { word: "한국어", reading: "hangugeo", meaning: "韓語", pos: "名詞" },
                        { word: "이름은", reading: "ireum-eun", meaning: "名字", pos: "名詞+助詞" },
                        { word: "발음이", reading: "bareum-i", meaning: "發音", pos: "名詞+助詞" },
                        { word: "쉽지 않습니다.", reading: "swipji anseumnida", meaning: "不簡單", pos: "否定句" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "名詞",
    units: [
        {
            title: "5. 日常生活與居家",
            sentences: [
                {
                    id: 81,
                    targetText: "비가 오니까 우산을 챙기세요. 우산이 없어서 그냥 비를 맞았습니다.",
                    sourceText: "因為下雨，請帶雨傘。因為沒有雨傘，所以就直接淋雨了。",
                    roman: "Bi-ga onikka usan-eul chaenggiseyo. Usan-i eopseoseo geunyang bi-reul majatseumnida.",
                    learningTarget: {
                        ko: "우산",
                        zh: "雨傘"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "우산 (雨傘)",
                        content: "1. <b>原因：</b>~(으)니까 (因為...)。<br>2. <b>動詞：</b>비를 맞다 (淋雨)。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "오니까", reading: "onikka", meaning: "因為下", pos: "動詞+連接" },
                        { word: "우산을", reading: "usan-eul", meaning: "雨傘", pos: "名詞+助詞" },
                        { word: "챙기세요.", reading: "chaenggiseyo", meaning: "請帶/收拾", pos: "請求句" },
                        { word: "우산이", reading: "usan-i", meaning: "雨傘", pos: "名詞+助詞" },
                        { word: "없어서", reading: "eopseoseo", meaning: "因為沒有", pos: "形容詞+連接" },
                        { word: "그냥", reading: "geunyang", meaning: "就/直接", pos: "副詞" },
                        { word: "비를", reading: "bi-reul", meaning: "雨", pos: "名詞+助詞" },
                        { word: "맞았습니다.", reading: "majatseumnida", meaning: "淋了/被打了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 82,
                    targetText: "제 방은 작지만 깨끗해요. 집에 방이 몇 개예요?",
                    sourceText: "我的房間雖小但很乾淨。家裡有幾個房間？",
                    roman: "Je bang-eun jakjiman kkaekkeuthaeyo. Jib-e bang-i myeot gaeyeyo?",
                    learningTarget: {
                        ko: "방",
                        zh: "房間"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "방 (房間)",
                        content: "1. <b>轉折：</b>~지만 (雖然...但是...)。<br>2. <b>數量：</b>몇 개 (幾個)。"
                    },
                    segments: [
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "방은", reading: "bang-eun", meaning: "房間", pos: "名詞+助詞" },
                        { word: "작지만", reading: "jakjiman", meaning: "雖然小", pos: "形容詞+連接" },
                        { word: "깨끗해요.", reading: "kkaekkeuthaeyo", meaning: "乾淨", pos: "形容詞" },
                        { word: "집에", reading: "jib-e", meaning: "在家裡", pos: "地點" },
                        { word: "방이", reading: "bang-i", meaning: "房間", pos: "名詞+助詞" },
                        { word: "몇 개예요?", reading: "myeot gaeyeyo", meaning: "是幾個", pos: "疑問句" }
                    ]
                },
                {
                    id: 83,
                    targetText: "아버지는 거실에서 신문을 보세요. 저는 매일 아침 신문을 읽습니다.",
                    sourceText: "爸爸在客廳看報紙。我每天早上讀報紙。",
                    roman: "Abeoji-neun geosil-eseo sinmun-eul boseyo. Jeo-neun maeil achim sinmun-eul ilkseumnida.",
                    learningTarget: {
                        ko: "신문",
                        zh: "報紙"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "신문 (報紙)",
                        content: "1. <b>敬語：</b>보세요 (看 - 敬語)。<br>2. <b>動詞搭配：</b>신문을 읽다 (讀報紙)。"
                    },
                    segments: [
                        { word: "아버지는", reading: "abeoji-neun", meaning: "爸爸", pos: "名詞+助詞" },
                        { word: "거실에서", reading: "geosil-eseo", meaning: "在客廳", pos: "場所" },
                        { word: "신문을", reading: "sinmun-eul", meaning: "報紙", pos: "名詞+助詞" },
                        { word: "보세요.", reading: "boseyo", meaning: "看(敬語)", pos: "動詞" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞" },
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "아침", reading: "achim", meaning: "早上", pos: "時間詞" },
                        { word: "읽습니다.", reading: "ilkseumnida", meaning: "讀", pos: "動詞" }
                    ]
                },
                {
                    id: 84,
                    targetText: "주말에 친구와 공연을 보러 가요. 공연 시간이 몇 시인가요?",
                    sourceText: "週末要跟朋友去看表演。表演時間是幾點？",
                    roman: "Jumal-e chingu-wa gongyeon-eul boreo gayo. Gongyeon sigan-i myeot siingayo?",
                    learningTarget: {
                        ko: "공연",
                        zh: "公演/表演"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공연 (公演、表演)",
                        content: "1. <b>目的：</b>~(으)러 가다 (為了做...而去)。<br>2. <b>疑問：</b>~인가요? (是...嗎？)。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "공연을", reading: "gongyeon-eul", meaning: "表演", pos: "名詞+助詞" },
                        { word: "보러 가요.", reading: "boreo gayo", meaning: "去看", pos: "動詞片語" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "몇 시인가요?", reading: "myeot siingayo", meaning: "是幾點嗎", pos: "疑問句" }
                    ]
                },
                {
                    id: 85,
                    targetText: "어머니가 부엌에 계십니다. 부엌에서 식사를 준비합니다.",
                    sourceText: "母親在廚房。在廚房準備餐點。",
                    roman: "Eomeoni-ga bueok-e gyesimnida. Bueok-eseo siksa-reul junbihamnida.",
                    learningTarget: {
                        ko: "부엌",
                        zh: "廚房"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "부엌 (廚房)",
                        content: "1. <b>存在敬語：</b>계시다 (在 - 敬語)。<br>2. <b>場所助詞：</b>에서 (在...做動作)。"
                    },
                    segments: [
                        { word: "어머니가", reading: "eomeoni-ga", meaning: "母親", pos: "名詞+助詞" },
                        { word: "부엌에", reading: "bueok-e", meaning: "在廚房", pos: "地點" },
                        { word: "계십니다.", reading: "gyesimnida", meaning: "在(敬語)", pos: "動詞" },
                        { word: "부엌에서", reading: "bueok-eseo", meaning: "在廚房", pos: "場所" },
                        { word: "식사를", reading: "siksa-reul", meaning: "餐點", pos: "名詞+助詞" },
                        { word: "준비합니다.", reading: "junbihamnida", meaning: "準備", pos: "動詞" }
                    ]
                },
                {
                    id: 86,
                    targetText: "백화점에서 할인 행사를 하고 있어요. 이번 행사에는 많은 사람들이 참석할 거예요.",
                    sourceText: "百貨公司正在舉辦折扣活動。這次活動預計會有很多人參加。",
                    roman: "Baekhwajeom-eseo harin haengsa-reul hago isseoyo. Ibeon haengsa-eneun maneun saramdeur-i chamseokal geoyeyo.",
                    learningTarget: {
                        ko: "행사",
                        zh: "活動"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "행사 (活動)",
                        content: "1. <b>進行式：</b>~고 있다 (正在...)。<br>2. <b>推測/未來：</b>~(으)ㄹ 거예요 (將會...)。"
                    },
                    segments: [
                        { word: "백화점에서", reading: "baekhwajeom-eseo", meaning: "在百貨公司", pos: "場所" },
                        { word: "할인", reading: "harin", meaning: "折扣", pos: "名詞" },
                        { word: "행사를", reading: "haengsa-reul", meaning: "活動", pos: "名詞+助詞" },
                        { word: "하고 있어요.", reading: "hago isseoyo", meaning: "正在做/舉辦", pos: "進行式" },
                        { word: "이번", reading: "ibeon", meaning: "這次", pos: "冠形詞" },
                        { word: "행사에는", reading: "haengsa-eneun", meaning: "在活動中", pos: "名詞+助詞" },
                        { word: "많은", reading: "maneun", meaning: "很多的", pos: "形容詞修飾" },
                        { word: "사람들이", reading: "saramdeur-i", meaning: "人們", pos: "名詞+助詞" },
                        { word: "참석할 거예요.", reading: "chamseokal geoyeyo", meaning: "將會參加", pos: "未來式" }
                    ]
                },
                {
                    id: 87,
                    targetText: "비가 그치고 날씨가 맑아졌어요. 내일은 비가 올 것으로 예상됩니다.",
                    sourceText: "雨停了，天氣變晴朗了。預計明天會下雨。",
                    roman: "Bi-ga geuchigo nalssi-ga malgajyeosseoyo. Naeir-eun bi-ga ol geoseuro yesangdoemnida.",
                    learningTarget: {
                        ko: "비",
                        zh: "雨"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "비 (雨)",
                        content: "1. <b>變化：</b>맑다 (晴朗) + 아/어지다 = 맑아지다 (變晴朗)。<br>2. <b>被動：</b>예상되다 (被預想/預計)。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "그치고", reading: "geuchigo", meaning: "停了且", pos: "動詞+連接" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "맑아졌어요.", reading: "malgajyeosseoyo", meaning: "變晴朗了", pos: "形容詞變化" },
                        { word: "내일은", reading: "naeir-eun", meaning: "明天", pos: "時間詞+助詞" },
                        { word: "올 것으로", reading: "ol geoseuro", meaning: "會來的這件事", pos: "名詞化+助詞" },
                        { word: "예상됩니다.", reading: "yesangdoemnida", meaning: "被預計", pos: "被動詞" }
                    ]
                },
                {
                    id: 88,
                    targetText: "식탁 위에 맛있는 음식이 있어요. 식사 전에 식탁을 깨끗이 닦았어요.",
                    sourceText: "餐桌上有好吃的食物。吃飯前把餐桌擦乾淨了。",
                    roman: "Siktak wi-e masinneun eumsig-i isseoyo. Siksa jeon-e siktag-eul kkaekkeusi dakkasseoyo.",
                    learningTarget: {
                        ko: "식탁",
                        zh: "餐桌"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "식탁 (餐桌)",
                        content: "1. <b>位置：</b>위 (上面)。<br>2. <b>時間：</b>전 (之前)。<br>3. <b>副詞：</b>깨끗이 (乾淨地)。"
                    },
                    segments: [
                        { word: "식탁", reading: "siktak", meaning: "餐桌", pos: "名詞" },
                        { word: "위에", reading: "wi-e", meaning: "在上面", pos: "方位詞" },
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾" },
                        { word: "음식이", reading: "eumsig-i", meaning: "食物", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" },
                        { word: "식사", reading: "siksa", meaning: "用餐", pos: "名詞" },
                        { word: "전에", reading: "jeon-e", meaning: "之前", pos: "時間詞" },
                        { word: "식탁을", reading: "siktag-eul", meaning: "餐桌", pos: "名詞+助詞" },
                        { word: "깨끗이", reading: "kkaekkeusi", meaning: "乾淨地", pos: "副詞" },
                        { word: "닦았어요.", reading: "dakkasseoyo", meaning: "擦了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 89,
                    targetText: "고향에 있는 부모님께 편지를 보냈어요. 선생님께 감사의 편지를 썼습니다.",
                    sourceText: "寄信給在故鄉的父母。我寫了一封感謝信給老師。",
                    roman: "Gohyang-e inneun bumonim-kke pyeonji-reul bonaesseoyo. Seonsaengnim-kke gamsa-ui pyeonji-reul sseotseumnida.",
                    learningTarget: {
                        ko: "편지",
                        zh: "信件"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "편지 (信件)",
                        content: "1. <b>修飾：</b>있는 (在...的)。<br>2. <b>對象敬語：</b>께 (給/向 - 敬語)。<br>3. <b>動詞：</b>쓰다 (寫)。"
                    },
                    segments: [
                        { word: "고향에", reading: "gohyang-e", meaning: "在故鄉", pos: "地點" },
                        { word: "있는", reading: "inneun", meaning: "在的", pos: "形容詞修飾" },
                        { word: "부모님께", reading: "bumonim-kke", meaning: "給父母", pos: "名詞+敬語助詞" },
                        { word: "편지를", reading: "pyeonji-reul", meaning: "信", pos: "名詞+助詞" },
                        { word: "보냈어요.", reading: "bonaesseoyo", meaning: "寄了", pos: "動詞(過去)" },
                        { word: "선생님께", reading: "seonsaengnim-kke", meaning: "給老師", pos: "名詞+敬語助詞" },
                        { word: "감사의", reading: "gamsa-ui", meaning: "感謝的", pos: "名詞+助詞" },
                        { word: "썼습니다.", reading: "sseotseumnida", meaning: "寫了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 90,
                    targetText: "나갈 때 문을 꼭 닫아 주세요. 문 좀 열어 주시겠어요?",
                    sourceText: "出去時請務必關門。可以幫我開一下門嗎？",
                    roman: "Nagal ttae mun-eul kkok dada juseyo. Mun jom yeoreo jusigesseoyo?",
                    learningTarget: {
                        ko: "문",
                        zh: "門"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "문 (門)",
                        content: "1. <b>時候：</b>~(으)ㄹ 때 (...的時候)。<br>2. <b>副詞：</b>꼭 (一定/務必)。<br>3. <b>委婉請求：</b>~아/어 주시겠어요? (能幫我...嗎？)。"
                    },
                    segments: [
                        { word: "나갈 때", reading: "nagal ttae", meaning: "出去的時候", pos: "動詞片語" },
                        { word: "문을", reading: "mun-eul", meaning: "門", pos: "名詞+助詞" },
                        { word: "꼭", reading: "kkok", meaning: "務必", pos: "副詞" },
                        { word: "닫아 주세요.", reading: "dada juseyo", meaning: "請關上", pos: "請求句" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "열어 주시겠어요?", reading: "yeoreo jusigesseoyo", meaning: "能幫我開嗎", pos: "委婉請求" }
                    ]
                },
                {
                    id: 91,
                    targetText: "식당 입구에서 친구를 기다려요. 입구에 사진 찍기 말기 하는 곳이 있습니다.",
                    sourceText: "在餐廳入口等朋友。入口處有禁止拍照的地方。",
                    roman: "Sikdang ipgu-eseo chingu-reul gidaryeoyo. Ipgu-e sajin jjikgi malgi haneun gosi itseumnida.",
                    learningTarget: {
                        ko: "입구",
                        zh: "入口"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "입구 (入口)",
                        content: "1. <b>場所：</b>~에서 (在...做動作)。<br>2. <b>動詞：</b>기다리다 (等待)。<br>3. <b>註解：</b>原文「사진 찍기 말기」意指「禁止拍照」。"
                    },
                    segments: [
                        { word: "식당", reading: "sikdang", meaning: "餐廳", pos: "名詞" },
                        { word: "입구에서", reading: "ipgu-eseo", meaning: "在入口", pos: "場所" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "기다려요.", reading: "gidaryeoyo", meaning: "等", pos: "動詞" },
                        { word: "입구에", reading: "ipgu-e", meaning: "在入口", pos: "地點" },
                        { word: "사진 찍기", reading: "sajin jjikgi", meaning: "拍照", pos: "名詞化片語" },
                        { word: "말기 하는", reading: "malgi haneun", meaning: "禁止的", pos: "動詞修飾" },
                        { word: "곳이", reading: "gosi", meaning: "地方", pos: "名詞+助詞" },
                        { word: "있습니다.", reading: "itseumnida", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 92,
                    targetText: "도로에 차가 너무 많아요. 차가 고장 나서 수리하러 갔어요.",
                    sourceText: "馬路上車子太多了。車子故障了，所以去修理了。",
                    roman: "Doro-e cha-ga neomu manayo. Cha-ga gojang naseo surihareo gasseoyo.",
                    learningTarget: {
                        ko: "차",
                        zh: "車"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "차 (車)",
                        content: "1. <b>原因：</b>~아/어서 (因為...所以...)。<br>2. <b>目的：</b>~(으)러 가다 (為了...去)。"
                    },
                    segments: [
                        { word: "도로에", reading: "doro-e", meaning: "在馬路上", pos: "地點" },
                        { word: "차가", reading: "cha-ga", meaning: "車", pos: "名詞+助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "많아요.", reading: "manayo", meaning: "很多", pos: "形容詞" },
                        { word: "고장 나서", reading: "gojang naseo", meaning: "因為故障", pos: "動詞+連接" },
                        { word: "수리하러", reading: "surihareo", meaning: "為了修理", pos: "動詞+連接" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 93,
                    targetText: "가족들이 거실에 모여 있어요. 거실에서 텔레비전을 보고 있어요.",
                    sourceText: "家人們聚集在客廳。正在客廳看電視。",
                    roman: "Gajokdeur-i geosil-e moyeo isseoyo. Geosil-eseo tellebijeon-eul bogo isseoyo.",
                    learningTarget: {
                        ko: "거실",
                        zh: "客廳"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "거실 (客廳)",
                        content: "1. <b>狀態持續：</b>~아/어 있다 (聚集著)。<br>2. <b>進行式：</b>~고 있다 (正在看)。"
                    },
                    segments: [
                        { word: "가족들이", reading: "gajokdeur-i", meaning: "家人們", pos: "名詞+助詞" },
                        { word: "거실에", reading: "geosil-e", meaning: "在客廳", pos: "地點" },
                        { word: "모여 있어요.", reading: "moyeo isseoyo", meaning: "聚集著", pos: "狀態持續" },
                        { word: "거실에서", reading: "geosil-eseo", meaning: "在客廳", pos: "場所" },
                        { word: "텔레비전을", reading: "tellebijeon-eul", meaning: "電視", pos: "名詞+助詞" },
                        { word: "보고 있어요.", reading: "bogo isseoyo", meaning: "正在看", pos: "進行式" }
                    ]
                },
                {
                    id: 94,
                    targetText: "잃어버린 물건을 찾고 있어요. 이 가게에는 다양한 물건이 있어요.",
                    sourceText: "正在找遺失的物品。這間店裡有各式各樣的物品。",
                    roman: "Ireobeorin mulgeon-eul chatgo isseoyo. I gage-eneun dayanghan mulgeon-i isseoyo.",
                    learningTarget: {
                        ko: "물건",
                        zh: "物品/東西"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "물건 (物品、東西)",
                        content: "1. <b>過去修飾：</b>잃어버리다 + ㄴ = 잃어버린 (遺失的)。<br>2. <b>形容詞修飾：</b>다양하다 + ㄴ = 다양한 (多樣的)。"
                    },
                    segments: [
                        { word: "잃어버린", reading: "ireobeorin", meaning: "遺失的", pos: "動詞修飾" },
                        { word: "물건을", reading: "mulgeon-eul", meaning: "物品", pos: "名詞+助詞" },
                        { word: "찾고 있어요.", reading: "chatgo isseoyo", meaning: "正在找", pos: "進行式" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "가게에는", reading: "gage-eneun", meaning: "在店裡", pos: "地點+助詞" },
                        { word: "다양한", reading: "dayanghan", meaning: "多樣的", pos: "形容詞修飾" },
                        { word: "물건이", reading: "mulgeon-i", meaning: "物品", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 95,
                    targetText: "불꽃 축제를 보러 한강에 갔어요. 장미 축제는 이번 주에 시작합니다.",
                    sourceText: "去漢江看煙火節。玫瑰慶典在這週開始。",
                    roman: "Bulkkot chukje-reul boreo Hangang-e gasseoyo. Jangmi chukje-neun ibeon ju-e sijakhamnida.",
                    learningTarget: {
                        ko: "축제",
                        zh: "慶典/節日"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "축제 (慶典、節日)",
                        content: "1. <b>複合名詞：</b>불꽃 (煙火) + 축제。<br>2. <b>時間：</b>이번 주 (這週)。"
                    },
                    segments: [
                        { word: "불꽃", reading: "bulkkot", meaning: "煙火", pos: "名詞" },
                        { word: "축제를", reading: "chukje-reul", meaning: "慶典", pos: "名詞+助詞" },
                        { word: "보러", reading: "boreo", meaning: "為了看", pos: "目的連接" },
                        { word: "한강에", reading: "hangang-e", meaning: "去漢江", pos: "目的地" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "장미", reading: "jangmi", meaning: "玫瑰", pos: "名詞" },
                        { word: "축제는", reading: "chukje-neun", meaning: "慶典", pos: "名詞+助詞" },
                        { word: "이번 주에", reading: "ibeon ju-e", meaning: "在這週", pos: "時間詞" },
                        { word: "시작합니다.", reading: "sijakhamnida", meaning: "開始", pos: "動詞" }
                    ]
                },
                {
                    id: 96,
                    targetText: "다음 역에서 내려야 해요. 서울역은 매우 크고 복잡하다고 해요.",
                    sourceText: "必須在下一站下車。聽說首爾站非常大且複雜。",
                    roman: "Daeum yeog-eseo naeryeoya haeyo. Seoul-yeog-eun maeu keugo bokjaphadago haeyo.",
                    learningTarget: {
                        ko: "역",
                        zh: "車站"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "역 (車站)",
                        content: "1. <b>義務：</b>~아/어야 하다 (必須...)。<br>2. <b>間接引用：</b>~다고 하다 (聽說/說...)。"
                    },
                    segments: [
                        { word: "다음", reading: "daeum", meaning: "下一", pos: "名詞" },
                        { word: "역에서", reading: "yeog-eseo", meaning: "在車站", pos: "地點" },
                        { word: "내려야 해요.", reading: "naeryeoya haeyo", meaning: "必須下車", pos: "義務句" },
                        { word: "서울역은", reading: "seoul-yeog-eun", meaning: "首爾站", pos: "名詞+助詞" },
                        { word: "매우", reading: "maeu", meaning: "非常", pos: "副詞" },
                        { word: "크고", reading: "keugo", meaning: "大且", pos: "形容詞+連接" },
                        { word: "복잡하다고", reading: "bokjaphadago", meaning: "說很複雜", pos: "引用句" },
                        { word: "해요.", reading: "haeyo", meaning: "說", pos: "動詞" }
                    ]
                },
                {
                    id: 97,
                    targetText: "노래 부르는 것을 좋아해요. 자기 전에 좋아하는 노래를 들어요.",
                    sourceText: "喜歡唱歌。睡前會聽喜歡的歌。",
                    roman: "Norae bureuneun geoseul joahaeyo. Jagi jeon-e joahaneun norae-reul deureoyo.",
                    learningTarget: {
                        ko: "노래",
                        zh: "歌"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "노래 (歌)",
                        content: "1. <b>名詞化：</b>~는 것 (做...這件事)。<br>2. <b>時間：</b>~기 전에 (在做...之前)。"
                    },
                    segments: [
                        { word: "노래", reading: "norae", meaning: "歌", pos: "名詞" },
                        { word: "부르는 것을", reading: "bureuneun geoseul", meaning: "唱(歌)這件事", pos: "名詞化" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" },
                        { word: "자기 전에", reading: "jagi jeon-e", meaning: "睡覺前", pos: "時間片語" },
                        { word: "좋아하는", reading: "joahaneun", meaning: "喜歡的", pos: "動詞修飾" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "들어요.", reading: "deureoyo", meaning: "聽", pos: "動詞" }
                    ]
                },
                {
                    id: 98,
                    targetText: "집 근처에 맛있는 빵집이 있어요. 병원 근처에 버스 정류장이 있습니다.",
                    sourceText: "家附近有好吃的麵包店。醫院附近有公車站。",
                    roman: "Jib geuncheo-e masinneun ppangjib-i isseoyo. Byeongwon geuncheo-e beoseu jeongnyujang-i itseumnida.",
                    learningTarget: {
                        ko: "근처",
                        zh: "附近"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "근처 (附近)",
                        content: "1. <b>位置：</b>名詞 + 근처에 (在...附近)。<br>2. <b>修飾：</b>맛있는 (好吃的)。"
                    },
                    segments: [
                        { word: "집", reading: "jib", meaning: "家", pos: "名詞" },
                        { word: "근처에", reading: "geuncheo-e", meaning: "在附近", pos: "地點" },
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾" },
                        { word: "빵집이", reading: "ppangjib-i", meaning: "麵包店", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" },
                        { word: "병원", reading: "byeongwon", meaning: "醫院", pos: "名詞" },
                        { word: "버스 정류장이", reading: "beoseu jeongnyujang-i", meaning: "公車站", pos: "複合名詞" },
                        { word: "있습니다.", reading: "itseumnida", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 99,
                    targetText: "환기를 위해 창문을 열었어요. 바람이 부니까 창문을 닫아 주세요.",
                    sourceText: "為了通風打開了窗戶。因為風在吹，請把窗戶關上。",
                    roman: "Hwangi-reul wihae changmun-eul yeoreosseoyo. Baram-i bunikka changmun-eul dada juseyo.",
                    learningTarget: {
                        ko: "창문",
                        zh: "窗戶"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "창문 (窗戶)",
                        content: "1. <b>目的：</b>~를 위해 (為了...)。<br>2. <b>動詞搭配：</b>열다 (開) / 닫다 (關)。"
                    },
                    segments: [
                        { word: "환기를", reading: "hwangi-reul", meaning: "通風", pos: "名詞+助詞" },
                        { word: "위해", reading: "wihae", meaning: "為了", pos: "文法助詞" },
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "열었어요.", reading: "yeoreosseoyo", meaning: "開了", pos: "動詞(過去)" },
                        { word: "바람이", reading: "baram-i", meaning: "風", pos: "名詞+助詞" },
                        { word: "부니까", reading: "bunikka", meaning: "因為吹", pos: "動詞+連接" },
                        { word: "닫아 주세요.", reading: "dada juseyo", meaning: "請關上", pos: "請求句" }
                    ]
                },
                {
                    id: 100,
                    targetText: "열쇠를 잃어버려서 못 들어갔어요. 문을 열 때 항상 열쇠를 사용했습니다.",
                    sourceText: "因為弄丟鑰匙，沒能進去。開門時總是使用鑰匙。",
                    roman: "Yeolsoe-reul ireobeoryeoseo mot deureogasseoyo. Mun-eul yeol ttae hangsang yeolsoe-reul sayonghaetseumnida.",
                    learningTarget: {
                        ko: "열쇠",
                        zh: "鑰匙"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "열쇠 (鑰匙)",
                        content: "1. <b>原因：</b>~아/어서 (因為...)。<br>2. <b>否定：</b>못 (無法/沒能)。<br>3. <b>頻率：</b>항상 (總是/經常)。"
                    },
                    segments: [
                        { word: "열쇠를", reading: "yeolsoe-reul", meaning: "鑰匙", pos: "名詞+助詞" },
                        { word: "잃어버려서", reading: "ireobeoryeoseo", meaning: "因為遺失", pos: "動詞+連接" },
                        { word: "못", reading: "mot", meaning: "無法/沒能", pos: "否定副詞" },
                        { word: "들어갔어요.", reading: "deureogasseoyo", meaning: "進去", pos: "動詞(過去)" },
                        { word: "문을", reading: "mun-eul", meaning: "門", pos: "名詞+助詞" },
                        { word: "열 때", reading: "yeol ttae", meaning: "開的時候", pos: "動詞片語" },
                        { word: "항상", reading: "hangsang", meaning: "總是", pos: "副詞" },
                        { word: "사용했습니다.", reading: "sayonghaetseumnida", meaning: "使用了", pos: "動詞(過去)" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "名詞",
    units: [
        {
            title: "6. 自然、商業與抽象概念",
            sentences: [
                {
                    id: 101,
                    targetText: "바다에서 수영을 할 수 있어요. 저는 여름에 바다에 가 보고 싶습니다.",
                    sourceText: "可以在海裡游泳。我夏天想去看看海。",
                    roman: "Bada-eseo suyeong-eul hal su isseoyo. Jeo-neun yeoreum-e bada-e ga bogo sipseumnida.",
                    learningTarget: {
                        ko: "바다",
                        zh: "海"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "바다 (海)",
                        content: "1. <b>能力：</b>~(으)ㄹ 수 있다 (能/會...)。<br>2. <b>嘗試願望：</b>~아/어 보고 싶다 (想嘗試...)。"
                    },
                    segments: [
                        { word: "바다에서", reading: "bada-eseo", meaning: "在海裡", pos: "場所" },
                        { word: "수영을", reading: "suyeong-eul", meaning: "游泳", pos: "名詞+助詞" },
                        { word: "할 수 있어요.", reading: "hal su isseoyo", meaning: "能做", pos: "可能形" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "여름에", reading: "yeoreum-e", meaning: "在夏天", pos: "時間詞" },
                        { word: "바다에", reading: "bada-e", meaning: "去海邊", pos: "目的地" },
                        { word: "가 보고 싶습니다.", reading: "ga bogo sipseumnida", meaning: "想去看看", pos: "動詞片語" }
                    ]
                },
                {
                    id: 102,
                    targetText: "이 산은 경치가 아주 아름다워요. 예쁜 경치가 보이면 내려서 구경합니다.",
                    sourceText: "這座山的景色非常美麗。看到美麗的景色就會下車觀賞。",
                    roman: "I san-eun gyeongchi-ga aju areumdawoyo. Yeppeun gyeongchi-ga boimyeon naeryeoseo gugyeonghamnida.",
                    learningTarget: {
                        ko: "경치",
                        zh: "景色"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "경치 (景色)",
                        content: "1. <b>副詞：</b>아주 (非常)。<br>2. <b>修飾：</b>예쁘다 (漂亮) + ㄴ = 예쁜。<br>3. <b>假設與順序：</b>~(으)면 (如果) + ~아/어서 (然後)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "산은", reading: "san-eun", meaning: "山", pos: "名詞+助詞" },
                        { word: "경치가", reading: "gyeongchi-ga", meaning: "景色", pos: "名詞+助詞" },
                        { word: "아주", reading: "aju", meaning: "非常", pos: "副詞" },
                        { word: "아름다워요.", reading: "areumdawoyo", meaning: "美麗", pos: "形容詞" },
                        { word: "예쁜", reading: "yeppeun", meaning: "美麗的", pos: "形容詞修飾" },
                        { word: "보이면", reading: "boimyeon", meaning: "如果看到", pos: "動詞+條件" },
                        { word: "내려서", reading: "naeryeoseo", meaning: "下車然後", pos: "動詞+連接" },
                        { word: "구경합니다.", reading: "gugyeonghamnida", meaning: "觀賞", pos: "動詞" }
                    ]
                },
                {
                    id: 103,
                    targetText: "이 문제에는 여러 가지 해결 방법이 있어요. 빵을 만드는 방법을 배우고 싶어요.",
                    sourceText: "這個問題有多種解決方法。想學習製作麵包的方法。",
                    roman: "I munje-eneun yeoreo gaji haegyeol bangbeob-i isseoyo. Ppang-eul mandeuneun bangbeob-eul baeugo sipeoyo.",
                    learningTarget: {
                        ko: "방법",
                        zh: "方法"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "방법 (方法)",
                        content: "1. <b>數量：</b>여러 가지 (多種/好幾種)。<br>2. <b>修飾：</b>V-는 N (正在做的 N)。<br>3. <b>願望：</b>~고 싶다 (想做...)."
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "문제에는", reading: "munje-eneun", meaning: "在問題裡", pos: "名詞+助詞" },
                        { word: "여러 가지", reading: "yeoreo gaji", meaning: "多種", pos: "數量詞" },
                        { word: "해결", reading: "haegyeol", meaning: "解決", pos: "名詞" },
                        { word: "방법이", reading: "bangbeob-i", meaning: "方法", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" },
                        { word: "빵을", reading: "ppang-eul", meaning: "麵包", pos: "名詞+助詞" },
                        { word: "만드는", reading: "mandeuneun", meaning: "製作的", pos: "動詞修飾" },
                        { word: "방법을", reading: "bangbeob-eul", meaning: "方法", pos: "名詞+助詞" },
                        { word: "배우고 싶어요.", reading: "baeugo sipeoyo", meaning: "想學習", pos: "動詞片語" }
                    ]
                },
                {
                    id: 104,
                    targetText: "중요한 메모를 수첩에 적어 뒀어요. 중요한 수첩을 잃어버렸어요.",
                    sourceText: "我把重要備註寫在筆記本上了。我不見了一本重要的筆記本。",
                    roman: "Jung-yohan memo-reul sucheob-e jeogeo duotseoyo. Jung-yohan sucheob-eul ireobeoryeosseoyo.",
                    learningTarget: {
                        ko: "수첩",
                        zh: "手冊/筆記本"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "수첩 (手冊、筆記本)",
                        content: "1. <b>修飾：</b>중요한 (重要的)。<br>2. <b>動詞：</b>적다 (寫)；잃어버리다 (弄丟)。<br>3. <b>狀態：</b>~아/어 두다 (保留狀態/先做下來)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "메모를", reading: "memo-reul", meaning: "備註", pos: "名詞+助詞" },
                        { word: "수첩에", reading: "sucheob-e", meaning: "在筆記本上", pos: "地點" },
                        { word: "적어 뒀어요.", reading: "jeogeo duotseoyo", meaning: "寫下來了", pos: "動詞片語" },
                        { word: "수첩을", reading: "sucheob-eul", meaning: "筆記本", pos: "名詞+助詞" },
                        { word: "잃어버렸어요.", reading: "ireobeoryeosseoyo", meaning: "弄丟了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 105,
                    targetText: "여행 갔을 때 사진을 많이 찍었어요. 경복궁 앞에서 사진을 찍을 겁니다.",
                    sourceText: "旅行時拍了很多照片。打算在景福宮前拍照。",
                    roman: "Yeohaeng gasseul ttae sajin-eul mani jjigeosseoyo. Gyeongbokgung ap-eseo sajin-eul jjigeul geomnida.",
                    learningTarget: {
                        ko: "사진",
                        zh: "照片"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사진 (照片)",
                        content: "1. <b>動詞：</b>사진을 찍다 (拍照)。<br>2. <b>時候：</b>~(으)ㄹ 때 (...的時候)。<br>3. <b>位置：</b>N 앞에서 (在...前面)。"
                    },
                    segments: [
                        { word: "여행", reading: "yeohaeng", meaning: "旅行", pos: "名詞" },
                        { word: "갔을 때", reading: "gasseul ttae", meaning: "去的時候", pos: "動詞片語" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "찍었어요.", reading: "jjigeosseoyo", meaning: "拍了", pos: "動詞(過去)" },
                        { word: "경복궁", reading: "gyeongbokgung", meaning: "景福宮", pos: "名詞" },
                        { word: "앞에서", reading: "ap-eseo", meaning: "在前面", pos: "方位詞" },
                        { word: "찍을 겁니다.", reading: "jjigeul geomnida", meaning: "將會拍", pos: "未來式" }
                    ]
                },
                {
                    id: 106,
                    targetText: "제 생각에는 그것이 더 좋은 것 같아요. 제 생각을 친구에게 이야기해요.",
                    sourceText: "我的想法是那個好像更好。我把我的想法告訴朋友。",
                    roman: "Je saenggag-e-neun geugeos-i deo joeun geot gatayo. Je saenggag-eul chingu-ege iyagihaeyo.",
                    learningTarget: {
                        ko: "생각",
                        zh: "想法/思考"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "생각 (想法、思考)",
                        content: "1. <b>推測：</b>~는 것 같다 (好像...)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>複合助詞：</b>N에 + 는 (在...中/強調)。"
                    },
                    segments: [
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "생각에는", reading: "saenggag-e-neun", meaning: "在想法中", pos: "名詞+助詞" },
                        { word: "그것이", reading: "geugeos-i", meaning: "那個", pos: "代名詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" },
                        { word: "생각을", reading: "saenggag-eul", meaning: "想法", pos: "名詞+助詞" },
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "이야기해요.", reading: "iyagihaeyo", meaning: "說/談話", pos: "動詞" }
                    ]
                },
                {
                    id: 107,
                    targetText: "이상한 냄새가 나서 창문을 열었어요. 하루가 지나면 냄새가 나지 않습니다.",
                    sourceText: "因為聞到奇怪的味道，所以開了窗戶。過了一天就沒有味道了。",
                    roman: "Isanghan naemsae-ga naseo changmun-eul yeoreosseoyo. Haru-ga jinamyeon naemsae-ga naji anseumnida.",
                    learningTarget: {
                        ko: "냄새",
                        zh: "味道/氣味"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "냄새 (味道、氣味)",
                        content: "1. <b>動詞搭配：</b>냄새가 나다 (發出味道)。<br>2. <b>原因：</b>~아/어서 (因為...)。<br>3. <b>條件與否定：</b>~(으)면 (如果) + ~지 않다 (不...)。"
                    },
                    segments: [
                        { word: "이상한", reading: "isanghan", meaning: "奇怪的", pos: "形容詞修飾" },
                        { word: "냄새가", reading: "naemsae-ga", meaning: "味道", pos: "名詞+助詞" },
                        { word: "나서", reading: "naseo", meaning: "因為發出", pos: "動詞+連接" },
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "열었어요.", reading: "yeoreosseoyo", meaning: "開了", pos: "動詞(過去)" },
                        { word: "하루가", reading: "haru-ga", meaning: "一天", pos: "名詞+助詞" },
                        { word: "지나면", reading: "jinamyeon", meaning: "如果過了", pos: "動詞+條件" },
                        { word: "나지 않습니다.", reading: "naji anseumnida", meaning: "不發出", pos: "否定句" }
                    ]
                },
                {
                    id: 108,
                    targetText: "책값이 비싸서 못 샀어요. 음식 값이 싸고 김치가 맛있습니다.",
                    sourceText: "因為書很貴，所以沒能買。食物價格便宜，泡菜也很好吃。",
                    roman: "Chaekgab-i bissaseo mot sasseoyo. Eumsik gab-i ssago gimchi-ga masisseumnida.",
                    learningTarget: {
                        ko: "값",
                        zh: "價錢/價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "값 (價錢、價格)",
                        content: "1. <b>複合名詞：</b>책값 (書價)。<br>2. <b>原因：</b>~아/어서 (因為...)。<br>3. <b>否定與並列：</b>못 V (無法做)；~고 (且/並列)。"
                    },
                    segments: [
                        { word: "책값이", reading: "chaekgab-i", meaning: "書價", pos: "複合名詞" },
                        { word: "비싸서", reading: "bissaseo", meaning: "因為貴", pos: "形容詞+連接" },
                        { word: "못", reading: "mot", meaning: "無法/沒能", pos: "否定副詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買", pos: "動詞(過去)" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "값이", reading: "gab-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "싸고", reading: "ssago", meaning: "便宜且", pos: "形容詞+連接" },
                        { word: "김치가", reading: "gimchi-ga", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "맛있습니다.", reading: "masisseumnida", meaning: "好吃", pos: "形容詞" }
                    ]
                },
                {
                    id: 109,
                    targetText: "휴대전화가 고장 나서 AS센터에 갔어요. 에어컨 고장 때문에 너무 더워요.",
                    sourceText: "手機故障了，所以去了維修中心。因為冷氣故障，所以非常熱。",
                    roman: "Hyudaejeonhwa-ga gojang naseo AS senteo-e gasseoyo. Eeokeon gojang ttaemune neomu deowoyo.",
                    learningTarget: {
                        ko: "고장",
                        zh: "故障"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고장 (故障)",
                        content: "1. <b>動詞搭配：</b>고장 나다 (發生故障)。<br>2. <b>原因：</b>~아/어서 (因為...) 和 N 때문에 (因為 N)。"
                    },
                    segments: [
                        { word: "휴대전화가", reading: "hyudaejeonhwa-ga", meaning: "手機", pos: "名詞+助詞" },
                        { word: "고장 나서", reading: "gojang naseo", meaning: "因為故障", pos: "動詞+連接" },
                        { word: "AS센터에", reading: "as senteo-e", meaning: "去維修中心", pos: "目的地" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "에어컨", reading: "eeokeon", meaning: "冷氣", pos: "名詞" },
                        { word: "고장", reading: "gojang", meaning: "故障", pos: "名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "더워요.", reading: "deowoyo", meaning: "熱", pos: "形容詞" }
                    ]
                },
                {
                    id: 110,
                    targetText: "맛있는 것을 먹으면 기분이 좋아져요. 기분이 좋아지는 방법을 알고 싶어요.",
                    sourceText: "吃了好吃的東西心情會變好。想知道讓心情變好的方法。",
                    roman: "Masinneun geoseul meogeumyeon gibun-i joajyeoyo. Gibun-i joajineun bangbeob-eul algo sipeoyo.",
                    learningTarget: {
                        ko: "기분",
                        zh: "心情"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "기분 (心情)",
                        content: "1. <b>條件：</b>~(으)면 (如果...的話)。<br>2. <b>變化：</b>~아/어지다 (變得...)。<br>3. <b>修飾與願望：</b>~는 N (正在做的 N) + ~고 싶다 (想做...)。"
                    },
                    segments: [
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "東西", pos: "名詞+助詞" },
                        { word: "먹으면", reading: "meogeumyeon", meaning: "如果吃", pos: "動詞+條件" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "좋아져요.", reading: "joajyeoyo", meaning: "變好", pos: "動詞(變化)" },
                        { word: "좋아지는", reading: "joajineun", meaning: "變好的", pos: "動詞修飾" },
                        { word: "방법을", reading: "bangbeob-eul", meaning: "方法", pos: "名詞+助詞" },
                        { word: "알고 싶어요.", reading: "algo sipeoyo", meaning: "想知道", pos: "動詞片語" }
                    ]
                },
                {
                    id: 111,
                    targetText: "할인을 받아서 싸게 샀어요. 마토의 할인 상품을 소개하려고 합니다.",
                    sourceText: "因為獲得折扣，所以買得很便宜。我想介紹一下超市的折扣商品。",
                    roman: "Harin-eul badaseo ssage sasseoyo. Mateu-ui harin sangpum-eul sogaeharyeogo hamnida.",
                    learningTarget: {
                        ko: "할인",
                        zh: "折扣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "할인 (折扣)",
                        content: "1. <b>動詞搭配：</b>할인을 받다 (獲得折扣)。<br>2. <b>副詞化：</b>싸다 (便宜) + 게 = 싸게 (便宜地)。<br>3. <b>意圖：</b>~(으)려고 하다 (打算/想要...)."
                    },
                    segments: [
                        { word: "할인을", reading: "harin-eul", meaning: "折扣", pos: "名詞+助詞" },
                        { word: "받아서", reading: "badaseo", meaning: "因為獲得", pos: "動詞+連接" },
                        { word: "싸게", reading: "ssage", meaning: "便宜地", pos: "副詞化" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" },
                        { word: "마토의", reading: "mateu-ui", meaning: "超市的", pos: "名詞+助詞" },
                        { word: "할인 상품을", reading: "harin sangpum-eul", meaning: "折扣商品", pos: "複合名詞" },
                        { word: "소개하려고 합니다.", reading: "sogaeharyeogo hamnida", meaning: "打算介紹", pos: "意圖句型" }
                    ]
                },
                {
                    id: 112,
                    targetText: "한강에서 자전거를 탔습니다. 강을 건너 마을에 도착했습니다.",
                    sourceText: "在漢江騎腳踏車。渡過河後抵達了村莊。",
                    roman: "Hangang-eseo jajeongeo-reul tatseumnida. Gang-eul geonneo maeul-e dochakhaetseumnida.",
                    learningTarget: {
                        ko: "강",
                        zh: "江/河"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "강 (江、河)",
                        content: "1. <b>場所：</b>N에서 (在...做動作)。<br>2. <b>動詞搭配：</b>건너다 (渡過)；도착하다 (抵達)。"
                    },
                    segments: [
                        { word: "한강에서", reading: "hangang-eseo", meaning: "在漢江", pos: "場所" },
                        { word: "자전거를", reading: "jajeongeo-reul", meaning: "腳踏車", pos: "名詞+助詞" },
                        { word: "탔습니다.", reading: "tatseumnida", meaning: "騎了", pos: "動詞(過去)" },
                        { word: "강을", reading: "gang-eul", meaning: "河", pos: "名詞+助詞" },
                        { word: "건너", reading: "geonneo", meaning: "渡過", pos: "動詞" },
                        { word: "마을에", reading: "maeul-e", meaning: "到村莊", pos: "目的地" },
                        { word: "도착했습니다.", reading: "dochakhaetseumnida", meaning: "抵達了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 113,
                    targetText: "여기는 공기가 맑고 시원해요. 산 위는 공기가 더 좋은 것 같아요.",
                    sourceText: "這裡空氣清新又涼爽。山上的空氣好像更好。",
                    roman: "Yeogi-neun gonggi-ga malgo siwonhaeyo. San wi-neun gonggi-ga deo joeun geot gatayo.",
                    learningTarget: {
                        ko: "공기",
                        zh: "空氣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공기 (空氣)",
                        content: "1. <b>並列：</b>A-고 (A且B)。<br>2. <b>位置：</b>N 위 (N 上面)。<br>3. <b>推測：</b>~는 것 같다 (好像...)。"
                    },
                    segments: [
                        { word: "여기는", reading: "yeogi-neun", meaning: "這裡是", pos: "代名詞+助詞" },
                        { word: "공기가", reading: "gonggi-ga", meaning: "空氣", pos: "名詞+助詞" },
                        { word: "맑고", reading: "malgo", meaning: "清新且", pos: "形容詞+連接" },
                        { word: "시원해요.", reading: "siwonhaeyo", meaning: "涼爽", pos: "形容詞" },
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "위는", reading: "wi-neun", meaning: "上面", pos: "方位詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" }
                    ]
                },
                {
                    id: 114,
                    targetText: "이 옷의 가격이 얼마예요? 이 우산의 가격은 다른 우산과 비슷해요.",
                    sourceText: "這件衣服的價格是多少？這把雨傘的價格和其他傘差不多。",
                    roman: "I os-ui gyeog-i eolmayeyo? I usan-ui gyeog-eun dareun usan-gwa biseuthaeyo.",
                    learningTarget: {
                        ko: "가격",
                        zh: "價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가격 (價格)",
                        content: "1. <b>疑問詞：</b>얼마 (多少)。<br>2. <b>所有格：</b>N의 N (...的...)。<br>3. <b>比較：</b>N과/와 비슷하다 (和...相似)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷의", reading: "os-ui", meaning: "衣服的", pos: "名詞+助詞" },
                        { word: "가격이", reading: "gyeog-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "얼마예요?", reading: "eolmayeyo", meaning: "是多少", pos: "疑問句" },
                        { word: "이 우산의", reading: "i usan-ui", meaning: "這雨傘的", pos: "名詞+助詞" },
                        { word: "가격은", reading: "gyeog-eun", meaning: "價格", pos: "名詞+助詞" },
                        { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                        { word: "우산과", reading: "usan-gwa", meaning: "和雨傘", pos: "名詞+助詞" },
                        { word: "비슷해요.", reading: "biseuthaeyo", meaning: "差不多/相似", pos: "形容詞" }
                    ]
                },
                {
                    id: 115,
                    targetText: "저는 마음이 넓은 사람이 되고 싶어요. 그는 마음이 따뜻한 사람입니다.",
                    sourceText: "我想成為一個心胸寬廣的人。他是個心地善良的人。",
                    roman: "Jeo-neun maeum-i neolbeun saram-i doego sipeoyo. Geu-neun maeum-i ttatteutan saram-imnida.",
                    learningTarget: {
                        ko: "마음",
                        zh: "心/心意"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마음 (心、心意)",
                        content: "1. <b>修飾：</b>A-(으)ㄴ N (修飾名詞：넓은, 따뜻한)。<br>2. <b>願望：</b>~고 싶다 (想做...)。<br>3. <b>動詞：</b>되다 (成為)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "마음이", reading: "maeum-i", meaning: "心", pos: "名詞+助詞" },
                        { word: "넓은", reading: "neolbeun", meaning: "寬廣的", pos: "形容詞修飾" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "되고 싶어요.", reading: "doego sipeoyo", meaning: "想成為", pos: "動詞片語" },
                        { word: "그는", reading: "geu-neun", meaning: "他", pos: "代名詞+助詞" },
                        { word: "따뜻한", reading: "ttatteutan", meaning: "溫暖的/善良的", pos: "形容詞修飾" },
                        { word: "사람입니다.", reading: "saram-imnida", meaning: "是人", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 116,
                    targetText: "한국은 음식 배달이 빨라서 좋아요. 배달료를 포함해서 만 오천 원입니다.",
                    sourceText: "韓國的食物外送很快，很好。包含運費共一萬五千韓元。",
                    roman: "Hangug-eun eumsik baedal-i ppallaseo joayo. Baedallyo-reul pohamhaeseo man ocheon won-imnida.",
                    learningTarget: {
                        ko: "배달",
                        zh: "配送/外送"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "배달 (配送、外送)",
                        content: "1. <b>原因：</b>~아/어서 (因為...所以...)。<br>2. <b>搭配：</b>배달료 (運費)；~를 포함하다 (包含...)。"
                    },
                    segments: [
                        { word: "한국은", reading: "hangug-eun", meaning: "韓國", pos: "名詞+助詞" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "배달이", reading: "baedal-i", meaning: "外送", pos: "名詞+助詞" },
                        { word: "빨라서", reading: "ppallaseo", meaning: "因為快", pos: "形容詞+連接" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" },
                        { word: "배달료를", reading: "baedallyo-reul", meaning: "運費", pos: "名詞+助詞" },
                        { word: "포함해서", reading: "pohamhaeseo", meaning: "包含後", pos: "動詞+連接" },
                        { word: "만 오천 원입니다.", reading: "man ocheon won-imnida", meaning: "是一萬五千元", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 117,
                    targetText: "산 정상에 올라가니 경치가 멋있어요. 저는 시간이 있을 때마다 산에 가요.",
                    sourceText: "爬到山頂，景色很棒。我每當有時間就去爬山。",
                    roman: "San jeongsang-e ollagani gyeongchi-ga meosisseoyo. Jeo-neun sigan-i isseul ttaemada san-e gayo.",
                    learningTarget: {
                        ko: "산",
                        zh: "山"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "산 (山)",
                        content: "1. <b>發現：</b>~ (으)니(까) (做了...後發現)。<br>2. <b>複合：</b>산 정상 (山頂)。<br>3. <b>頻率：</b>~ㄹ 때마다 (每當...時候)。"
                    },
                    segments: [
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "정상에", reading: "jeongsang-e", meaning: "去山頂", pos: "目的地" },
                        { word: "올라가니", reading: "ollagani", meaning: "爬上去後發現", pos: "動詞+連接" },
                        { word: "경치가", reading: "gyeongchi-ga", meaning: "景色", pos: "名詞+助詞" },
                        { word: "멋있어요.", reading: "meosisseoyo", meaning: "很棒/帥氣", pos: "形容詞" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있을 때마다", reading: "isseul ttaemada", meaning: "每當有時候", pos: "時間片語" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 118,
                    targetText: "오랜만에 선배에게 연락했어요. 친구와 자주 연락을 합니다.",
                    sourceText: "隔了很久聯繫了前輩。經常和朋友保持聯繫。",
                    roman: "Oraenman-e seonbae-ege yeollakhaesseoyo. Chingu-wa jaju yeollag-eul hamnida.",
                    learningTarget: {
                        ko: "연락",
                        zh: "聯繫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연락 (聯繫)",
                        content: "1. <b>時間：</b>오랜만에 (隔了很久)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>頻率：</b>자주 (經常)。"
                    },
                    segments: [
                        { word: "오랜만에", reading: "oraenman-e", meaning: "隔了很久", pos: "時間片語" },
                        { word: "선배에게", reading: "seonbae-ege", meaning: "給前輩", pos: "對象助詞" },
                        { word: "연락했어요.", reading: "yeollakhaesseoyo", meaning: "聯繫了", pos: "動詞(過去)" },
                        { word: "친구가", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "연락을", reading: "yeollag-eul", meaning: "聯繫", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做/保持", pos: "動詞" }
                    ]
                },
                {
                    id: 119,
                    targetText: "이 영화는 제가 본 영화 중에 최고입니다. 케이팝 가수들은 춤이 정말 최고예요.",
                    sourceText: "這部電影是我看過的電影中最棒的。K-POP 歌手們的舞跳得真的最棒。",
                    roman: "I yeonghwa-neun je-ga bon yeonghwa jung-e choego-imnida. Keipap gasudeur-eun chum-i jeongmal choegoyeyo.",
                    learningTarget: {
                        ko: "최고",
                        zh: "最好/最高"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "최고 (最好、最高)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：看過的電影)。<br>2. <b>範圍：</b>N 중에 (在...之中)。<br>3. <b>副詞：</b>정말 (真的)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "영화는", reading: "yeonghwa-neun", meaning: "電影", pos: "名詞+助詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "본", reading: "bon", meaning: "看過的", pos: "動詞修飾" },
                        { word: "영화", reading: "yeonghwa", meaning: "電影", pos: "名詞" },
                        { word: "중에", reading: "jung-e", meaning: "之中", pos: "名詞+助詞" },
                        { word: "최고입니다.", reading: "choego-imnida", meaning: "是最棒的", pos: "名詞+語尾" },
                        { word: "케이팝 가수들은", reading: "keipap gasudeur-eun", meaning: "K-POP歌手們", pos: "名詞+助詞" },
                        { word: "춤이", reading: "chum-i", meaning: "舞", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "최고예요.", reading: "choegoyeyo", meaning: "是最棒的", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 120,
                    targetText: "선생님 덕분에 큰 도움을 받았어요. 도움이 필요하면 언제든지 말해 주세요.",
                    sourceText: "多虧老師，我得到了很大的幫助。如果需要幫助，請隨時告訴我。",
                    roman: "Seonsaengnim deokbun-e keun doum-eul badasseoyo. Doum-i piryohamyeon eonjedeunji malhae juseyo.",
                    learningTarget: {
                        ko: "도움",
                        zh: "幫助"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "도움 (幫助)",
                        content: "1. <b>原因：</b>N 덕분에 (多虧 N)。<br>2. <b>條件：</b>~(으)면 (如果...)。<br>3. <b>請求：</b>~아/어 주세요 (請做...)。"
                    },
                    segments: [
                        { word: "선생님", reading: "seonsaengnim", meaning: "老師", pos: "名詞" },
                        { word: "덕분에", reading: "deokbun-e", meaning: "多虧", pos: "文法助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "도움을", reading: "doum-eul", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "받았어요.", reading: "badatsseoyo", meaning: "得到了", pos: "動詞(過去)" },
                        { word: "도움이", reading: "doum-i", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "필요하면", reading: "piryohamyeon", meaning: "如果需要", pos: "動詞+條件" },
                        { word: "언제든지", reading: "eonjedeunji", meaning: "隨時", pos: "副詞" },
                        { word: "말해 주세요.", reading: "malhae juseyo", meaning: "請告訴我", pos: "請求句" }
                    ]
                },
                {
                    id: 107,
                    targetText: "이상한 냄새가 나서 창문을 열었어요. 하루가 지나면 냄새가 나지 않습니다.",
                    sourceText: "因為聞到奇怪的味道，所以開了窗戶。過了一天就沒有味道了。",
                    roman: "Isanghan naemsae-ga naseo changmun-eul yeoreosseoyo. Haru-ga jinamyeon naemsae-ga naji anseumnida.",
                    learningTarget: {
                        ko: "냄새",
                        zh: "味道/氣味"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "냄새 (味道、氣味)",
                        content: "1. <b>動詞搭配：</b>냄새가 나다 (發出味道)。<br>2. <b>原因：</b>~아/어서 (因為...)。<br>3. <b>條件與否定：</b>~(으)면 (如果) + ~지 않다 (不...)。"
                    },
                    segments: [
                        { word: "이상한", reading: "isanghan", meaning: "奇怪的", pos: "形容詞修飾" },
                        { word: "냄새가", reading: "naemsae-ga", meaning: "味道", pos: "名詞+助詞" },
                        { word: "나서", reading: "naseo", meaning: "因為發出", pos: "動詞+連接" },
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "열었어요.", reading: "yeoreosseoyo", meaning: "開了", pos: "動詞(過去)" },
                        { word: "하루가", reading: "haru-ga", meaning: "一天", pos: "名詞+助詞" },
                        { word: "지나면", reading: "jinamyeon", meaning: "如果過了", pos: "動詞+條件" },
                        { word: "나지 않습니다.", reading: "naji anseumnida", meaning: "不發出", pos: "否定句" }
                    ]
                },
                {
                    id: 112,
                    targetText: "한강에서 자전거를 탔습니다. 강을 건너 마을에 도착했습니다.",
                    sourceText: "在漢江騎腳踏車。渡過河後抵達了村莊。",
                    roman: "Hangang-eseo jajeongeo-reul tatseumnida. Gang-eul geonneo maeul-e dochakhaetseumnida.",
                    learningTarget: {
                        ko: "강",
                        zh: "江/河"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "강 (江、河)",
                        content: "1. <b>場所：</b>N에서 (在...做動作)。<br>2. <b>動詞搭配：</b>건너다 (渡過)；도착하다 (抵達)。"
                    },
                    segments: [
                        { word: "한강에서", reading: "hangang-eseo", meaning: "在漢江", pos: "場所" },
                        { word: "자전거를", reading: "jajeongeo-reul", meaning: "腳踏車", pos: "名詞+助詞" },
                        { word: "탔습니다.", reading: "tatseumnida", meaning: "騎了", pos: "動詞(過去)" },
                        { word: "강을", reading: "gang-eul", meaning: "河", pos: "名詞+助詞" },
                        { word: "건너", reading: "geonneo", meaning: "渡過", pos: "動詞" },
                        { word: "마을에", reading: "maeul-e", meaning: "到村莊", pos: "目的地" },
                        { word: "도착했습니다.", reading: "dochakhaetseumnida", meaning: "抵達了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 113,
                    targetText: "여기는 공기가 맑고 시원해요. 산 위는 공기가 더 좋은 것 같아요.",
                    sourceText: "這裡空氣清新又涼爽。山上的空氣好像更好。",
                    roman: "Yeogi-neun gonggi-ga malgo siwonhaeyo. San wi-neun gonggi-ga deo joeun geot gatayo.",
                    learningTarget: {
                        ko: "공기",
                        zh: "空氣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공기 (空氣)",
                        content: "1. <b>並列：</b>A-고 (A且B)。<br>2. <b>位置：</b>N 위 (N 上面)。<br>3. <b>推測：</b>~는 것 같다 (好像...)。"
                    },
                    segments: [
                        { word: "여기는", reading: "yeogi-neun", meaning: "這裡是", pos: "代名詞+助詞" },
                        { word: "공기가", reading: "gonggi-ga", meaning: "空氣", pos: "名詞+助詞" },
                        { word: "맑고", reading: "malgo", meaning: "清新且", pos: "形容詞+連接" },
                        { word: "시원해요.", reading: "siwonhaeyo", meaning: "涼爽", pos: "形容詞" },
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "위는", reading: "wi-neun", meaning: "上面", pos: "方位詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" }
                    ]
                },
                {
                    id: 114,
                    targetText: "이 옷의 가격이 얼마예요? 이 우산의 가격은 다른 우산과 비슷해요.",
                    sourceText: "這件衣服的價格是多少？這把雨傘的價格和其他傘差不多。",
                    roman: "I os-ui gyeog-i eolmayeyo? I usan-ui gyeog-eun dareun usan-gwa biseuthaeyo.",
                    learningTarget: {
                        ko: "가격",
                        zh: "價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가격 (價格)",
                        content: "1. <b>疑問詞：</b>얼마 (多少)。<br>2. <b>所有格：</b>N의 N (...的...)。<br>3. <b>比較：</b>N과/와 비슷하다 (和...相似)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷의", reading: "os-ui", meaning: "衣服的", pos: "名詞+助詞" },
                        { word: "가격이", reading: "gyeog-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "얼마예요?", reading: "eolmayeyo", meaning: "是多少", pos: "疑問句" },
                        { word: "이 우산의", reading: "i usan-ui", meaning: "這雨傘的", pos: "名詞+助詞" },
                        { word: "가격은", reading: "gyeog-eun", meaning: "價格", pos: "名詞+助詞" },
                        { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                        { word: "우산과", reading: "usan-gwa", meaning: "和雨傘", pos: "名詞+助詞" },
                        { word: "비슷해요.", reading: "biseuthaeyo", meaning: "差不多/相似", pos: "形容詞" }
                    ]
                },
                {
                    id: 115,
                    targetText: "저는 마음이 넓은 사람이 되고 싶어요. 그는 마음이 따뜻한 사람입니다.",
                    sourceText: "我想成為一個心胸寬廣的人。他是個心地善良的人。",
                    roman: "Jeo-neun maeum-i neolbeun saram-i doego sipeoyo. Geu-neun maeum-i ttatteutan saram-imnida.",
                    learningTarget: {
                        ko: "마음",
                        zh: "心/心意"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마음 (心、心意)",
                        content: "1. <b>修飾：</b>A-(으)ㄴ N (修飾名詞：넓은, 따뜻한)。<br>2. <b>願望：</b>~고 싶다 (想做...)。<br>3. <b>動詞：</b>되다 (成為)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "마음이", reading: "maeum-i", meaning: "心", pos: "名詞+助詞" },
                        { word: "넓은", reading: "neolbeun", meaning: "寬廣的", pos: "形容詞修飾" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "되고 싶어요.", reading: "doego sipeoyo", meaning: "想成為", pos: "動詞片語" },
                        { word: "그는", reading: "geu-neun", meaning: "他", pos: "代名詞+助詞" },
                        { word: "따뜻한", reading: "ttatteutan", meaning: "溫暖的/善良的", pos: "形容詞修飾" },
                        { word: "사람입니다.", reading: "saram-imnida", meaning: "是人", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 116,
                    targetText: "한국은 음식 배달이 빨라서 좋아요. 배달료를 포함해서 만 오천 원입니다.",
                    sourceText: "韓國的食物外送很快，很好。包含運費共一萬五千韓元。",
                    roman: "Hangug-eun eumsik baedal-i ppallaseo joayo. Baedallyo-reul pohamhaeseo man ocheon won-imnida.",
                    learningTarget: {
                        ko: "배달",
                        zh: "配送/外送"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "배달 (配送、外送)",
                        content: "1. <b>原因：</b>~아/어서 (因為...所以...)。<br>2. <b>搭配：</b>배달료 (運費)；~를 포함하다 (包含...)。"
                    },
                    segments: [
                        { word: "한국은", reading: "hangug-eun", meaning: "韓國", pos: "名詞+助詞" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "배달이", reading: "baedal-i", meaning: "外送", pos: "名詞+助詞" },
                        { word: "빨라서", reading: "ppallaseo", meaning: "因為快", pos: "形容詞+連接" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" },
                        { word: "배달료를", reading: "baedallyo-reul", meaning: "運費", pos: "名詞+助詞" },
                        { word: "포함해서", reading: "pohamhaeseo", meaning: "包含後", pos: "動詞+連接" },
                        { word: "만 오천 원입니다.", reading: "man ocheon won-imnida", meaning: "是一萬五千元", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 117,
                    targetText: "산 정상에 올라가니 경치가 멋있어요. 저는 시간이 있을 때마다 산에 가요.",
                    sourceText: "爬到山頂，景色很棒。我每當有時間就去爬山。",
                    roman: "San jeongsang-e ollagani gyeongchi-ga meosisseoyo. Jeo-neun sigan-i isseul ttaemada san-e gayo.",
                    learningTarget: {
                        ko: "산",
                        zh: "山"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "산 (山)",
                        content: "1. <b>發現：</b>~ (으)니(까) (做了...後發現)。<br>2. <b>複合：</b>산 정상 (山頂)。<br>3. <b>頻率：</b>~ㄹ 때마다 (每當...時候)。"
                    },
                    segments: [
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "정상에", reading: "jeongsang-e", meaning: "去山頂", pos: "目的地" },
                        { word: "올라가니", reading: "ollagani", meaning: "爬上去後發現", pos: "動詞+連接" },
                        { word: "경치가", reading: "gyeongchi-ga", meaning: "景色", pos: "名詞+助詞" },
                        { word: "멋있어요.", reading: "meosisseoyo", meaning: "很棒/帥氣", pos: "形容詞" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있을 때마다", reading: "isseul ttaemada", meaning: "每當有時候", pos: "時間片語" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 118,
                    targetText: "오랜만에 선배에게 연락했어요. 친구와 자주 연락을 합니다.",
                    sourceText: "隔了很久聯繫了前輩。經常和朋友保持聯繫。",
                    roman: "Oraenman-e seonbae-ege yeollakhaesseoyo. Chingu-wa jaju yeollag-eul hamnida.",
                    learningTarget: {
                        ko: "연락",
                        zh: "聯繫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연락 (聯繫)",
                        content: "1. <b>時間：</b>오랜만에 (隔了很久)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>頻率：</b>자주 (經常)。"
                    },
                    segments: [
                        { word: "오랜만에", reading: "oraenman-e", meaning: "隔了很久", pos: "時間片語" },
                        { word: "선배에게", reading: "seonbae-ege", meaning: "給前輩", pos: "對象助詞" },
                        { word: "연락했어요.", reading: "yeollakhaesseoyo", meaning: "聯繫了", pos: "動詞(過去)" },
                        { word: "친구가", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "연락을", reading: "yeollag-eul", meaning: "聯繫", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做/保持", pos: "動詞" }
                    ]
                },
                {
                    id: 119,
                    targetText: "이 영화는 제가 본 영화 중에 최고입니다. 케이팝 가수들은 춤이 정말 최고예요.",
                    sourceText: "這部電影是我看過的電影中最棒的。K-POP 歌手們的舞跳得真的最棒。",
                    roman: "I yeonghwa-neun je-ga bon yeonghwa jung-e choego-imnida. Keipap gasudeur-eun chum-i jeongmal choegoyeyo.",
                    learningTarget: {
                        ko: "최고",
                        zh: "最好/最高"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "최고 (最好、最高)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：看過的電影)。<br>2. <b>範圍：</b>N 중에 (在...之中)。<br>3. <b>副詞：</b>정말 (真的)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "영화는", reading: "yeonghwa-neun", meaning: "電影", pos: "名詞+助詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "본", reading: "bon", meaning: "看過的", pos: "動詞修飾" },
                        { word: "영화", reading: "yeonghwa", meaning: "電影", pos: "名詞" },
                        { word: "중에", reading: "jung-e", meaning: "之中", pos: "名詞+助詞" },
                        { word: "최고입니다.", reading: "choego-imnida", meaning: "是最棒的", pos: "名詞+語尾" },
                        { word: "케이팝 가수들은", reading: "keipap gasudeur-eun", meaning: "K-POP歌手們", pos: "名詞+助詞" },
                        { word: "춤이", reading: "chum-i", meaning: "舞", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "최고예요.", reading: "choegoyeyo", meaning: "是最棒的", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 120,
                    targetText: "선생님 덕분에 큰 도움을 받았어요. 도움이 필요하면 언제든지 말해 주세요.",
                    sourceText: "多虧老師，我得到了很大的幫助。如果需要幫助，請隨時告訴我。",
                    roman: "Seonsaengnim deokbun-e keun doum-eul badasseoyo. Doum-i piryohamyeon eonjedeunji malhae juseyo.",
                    learningTarget: {
                        ko: "도움",
                        zh: "幫助"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "도움 (幫助)",
                        content: "1. <b>原因：</b>N 덕분에 (多虧 N)。<br>2. <b>條件：</b>~(으)면 (如果...)。<br>3. <b>請求：</b>~아/어 주세요 (請做...)。"
                    },
                    segments: [
                        { word: "선생님", reading: "seonsaengnim", meaning: "老師", pos: "名詞" },
                        { word: "덕분에", reading: "deokbun-e", meaning: "多虧", pos: "文法助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "도움을", reading: "doum-eul", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "받았어요.", reading: "badatsseoyo", meaning: "得到了", pos: "動詞(過去)" },
                        { word: "도움이", reading: "doum-i", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "필요하면", reading: "piryohamyeon", meaning: "如果需要", pos: "動詞+條件" },
                        { word: "언제든지", reading: "eonjedeunji", meaning: "隨時", pos: "副詞" },
                        { word: "말해 주세요.", reading: "malhae juseyo", meaning: "請告訴我", pos: "請求句" }
                    ]
                },
                {
                    id: 104,
                    targetText: "중요한 메모를 수첩에 적어 뒀어요. 중요한 수첩을 잃어버렸어요.",
                    sourceText: "我把重要備註寫在筆記本上了。我不見了一本重要的筆記本。",
                    roman: "Jung-yohan memo-reul sucheob-e jeogeo duotseoyo. Jung-yohan sucheob-eul ireobeoryeosseoyo.",
                    learningTarget: {
                        ko: "수첩",
                        zh: "手冊/筆記本"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "수첩 (手冊、筆記本)",
                        content: "1. <b>修飾：</b>중요한 (重要的)。<br>2. <b>動詞：</b>적다 (寫)；잃어버리다 (弄丟)。<br>3. <b>狀態：</b>~아/어 두다 (保留狀態/先做下來)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "메모를", reading: "memo-reul", meaning: "備註", pos: "名詞+助詞" },
                        { word: "수첩에", reading: "sucheob-e", meaning: "在筆記本上", pos: "地點" },
                        { word: "적어 뒀어요.", reading: "jeogeo duotseoyo", meaning: "寫下來了", pos: "動詞片語" },
                        { word: "수첩을", reading: "sucheob-eul", meaning: "筆記本", pos: "名詞+助詞" },
                        { word: "잃어버렸어요.", reading: "ireobeoryeosseoyo", meaning: "弄丟了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 105,
                    targetText: "여행 갔을 때 사진을 많이 찍었어요. 경복궁 앞에서 사진을 찍을 겁니다.",
                    sourceText: "旅行時拍了很多照片。打算在景福宮前拍照。",
                    roman: "Yeohaeng gasseul ttae sajin-eul mani jjigeosseoyo. Gyeongbokgung ap-eseo sajin-eul jjigeul geomnida.",
                    learningTarget: {
                        ko: "사진",
                        zh: "照片"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사진 (照片)",
                        content: "1. <b>動詞：</b>사진을 찍다 (拍照)。<br>2. <b>時候：</b>~(으)ㄹ 때 (...的時候)。<br>3. <b>位置：</b>N 앞에서 (在...前面)。"
                    },
                    segments: [
                        { word: "여행", reading: "yeohaeng", meaning: "旅行", pos: "名詞" },
                        { word: "갔을 때", reading: "gasseul ttae", meaning: "去的時候", pos: "動詞片語" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "찍었어요.", reading: "jjigeosseoyo", meaning: "拍了", pos: "動詞(過去)" },
                        { word: "경복궁", reading: "gyeongbokgung", meaning: "景福宮", pos: "名詞" },
                        { word: "앞에서", reading: "ap-eseo", meaning: "在前面", pos: "方位詞" },
                        { word: "찍을 겁니다.", reading: "jjigeul geomnida", meaning: "將會拍", pos: "未來式" }
                    ]
                },
                {
                    id: 106,
                    targetText: "제 생각에는 그것이 더 좋은 것 같아요. 제 생각을 친구에게 이야기해요.",
                    sourceText: "我的想法是那個好像更好。我把我的想法告訴朋友。",
                    roman: "Je saenggag-e-neun geugeos-i deo joeun geot gatayo. Je saenggag-eul chingu-ege iyagihaeyo.",
                    learningTarget: {
                        ko: "생각",
                        zh: "想法/思考"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "생각 (想法、思考)",
                        content: "1. <b>推測：</b>~는 것 같다 (好像...)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>複合助詞：</b>N에 + 는 (在...中/強調)。"
                    },
                    segments: [
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "생각에는", reading: "saenggag-e-neun", meaning: "在想法中", pos: "名詞+助詞" },
                        { word: "그것이", reading: "geugeos-i", meaning: "那個", pos: "代名詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" },
                        { word: "생각을", reading: "saenggag-eul", meaning: "想法", pos: "名詞+助詞" },
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "이야기해요.", reading: "iyagihaeyo", meaning: "說/談話", pos: "動詞" }
                    ]
                },
                {
                    id: 108,
                    targetText: "책값이 비싸서 못 샀어요. 음식 값이 싸고 김치가 맛있습니다.",
                    sourceText: "因為書很貴，所以沒能買。食物價格便宜，泡菜也很好吃。",
                    roman: "Chaekgab-i bissaseo mot sasseoyo. Eumsik gab-i ssago gimchi-ga masisseumnida.",
                    learningTarget: {
                        ko: "값",
                        zh: "價錢/價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "값 (價錢、價格)",
                        content: "1. <b>複合名詞：</b>책값 (書價)。<br>2. <b>原因：</b>~아/어서 (因為...)。<br>3. <b>否定與並列：</b>못 V (無法做)；~고 (且/並列)。"
                    },
                    segments: [
                        { word: "책값이", reading: "chaekgab-i", meaning: "書價", pos: "複合名詞" },
                        { word: "비싸서", reading: "bissaseo", meaning: "因為貴", pos: "形容詞+連接" },
                        { word: "못", reading: "mot", meaning: "無法/沒能", pos: "否定副詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買", pos: "動詞(過去)" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "값이", reading: "gab-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "싸고", reading: "ssago", meaning: "便宜且", pos: "形容詞+連接" },
                        { word: "김치가", reading: "gimchi-ga", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "맛있습니다.", reading: "masisseumnida", meaning: "好吃", pos: "形容詞" }
                    ]
                },
                {
                    id: 109,
                    targetText: "휴대전화가 고장 나서 AS센터에 갔어요. 에어컨 고장 때문에 너무 더워요.",
                    sourceText: "手機故障了，所以去了維修中心。因為冷氣故障，所以非常熱。",
                    roman: "Hyudaejeonhwa-ga gojang naseo AS senteo-e gasseoyo. Eeokeon gojang ttaemune neomu deowoyo.",
                    learningTarget: {
                        ko: "고장",
                        zh: "故障"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고장 (故障)",
                        content: "1. <b>動詞搭配：</b>고장 나다 (發生故障)。<br>2. <b>原因：</b>~아/어서 (因為...) 和 N 때문에 (因為 N)。"
                    },
                    segments: [
                        { word: "휴대전화가", reading: "hyudaejeonhwa-ga", meaning: "手機", pos: "名詞+助詞" },
                        { word: "고장 나서", reading: "gojang naseo", meaning: "因為故障", pos: "動詞+連接" },
                        { word: "AS센터에", reading: "as senteo-e", meaning: "去維修中心", pos: "目的地" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "에어컨", reading: "eeokeon", meaning: "冷氣", pos: "名詞" },
                        { word: "고장", reading: "gojang", meaning: "故障", pos: "名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "더워요.", reading: "deowoyo", meaning: "熱", pos: "形容詞" }
                    ]
                },
                {
                    id: 110,
                    targetText: "맛있는 것을 먹으면 기분이 좋아져요. 기분이 좋아지는 방법을 알고 싶어요.",
                    sourceText: "吃了好吃的東西心情會變好。想知道讓心情變好的方法。",
                    roman: "Masinneun geoseul meogeumyeon gibun-i joajyeoyo. Gibun-i joajineun bangbeob-eul algo sipeoyo.",
                    learningTarget: {
                        ko: "기분",
                        zh: "心情"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "기분 (心情)",
                        content: "1. <b>條件：</b>~(으)면 (如果...的話)。<br>2. <b>變化：</b>~아/어지다 (變得...)。<br>3. <b>修飾與願望：</b>~는 N (正在做的 N) + ~고 싶다 (想做...)。"
                    },
                    segments: [
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "東西", pos: "名詞+助詞" },
                        { word: "먹으면", reading: "meogeumyeon", meaning: "如果吃", pos: "動詞+條件" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "좋아져요.", reading: "joajyeoyo", meaning: "變好", pos: "動詞(變化)" },
                        { word: "좋아지는", reading: "joajineun", meaning: "變好的", pos: "動詞修飾" },
                        { word: "방법을", reading: "bangbeob-eul", meaning: "方法", pos: "名詞+助詞" },
                        { word: "알고 싶어요.", reading: "algo sipeoyo", meaning: "想知道", pos: "動詞片語" }
                    ]
                },
                {
                    id: 111,
                    targetText: "할인을 받아서 싸게 샀어요. 마토의 할인 상품을 소개하려고 합니다.",
                    sourceText: "因為獲得折扣，所以買得很便宜。我想介紹一下超市的折扣商品。",
                    roman: "Harin-eul badaseo ssage sasseoyo. Mateu-ui harin sangpum-eul sogaeharyeogo hamnida.",
                    learningTarget: {
                        ko: "할인",
                        zh: "折扣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "할인 (折扣)",
                        content: "1. <b>動詞搭配：</b>할인을 받다 (獲得折扣)。<br>2. <b>副詞化：</b>싸다 (便宜) + 게 = 싸게 (便宜地)。<br>3. <b>意圖：</b>~(으)려고 하다 (打算/想要...)."
                    },
                    segments: [
                        { word: "할인을", reading: "harin-eul", meaning: "折扣", pos: "名詞+助詞" },
                        { word: "받아서", reading: "badaseo", meaning: "因為獲得", pos: "動詞+連接" },
                        { word: "싸게", reading: "ssage", meaning: "便宜地", pos: "副詞化" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" },
                        { word: "마토의", reading: "mateu-ui", meaning: "超市的", pos: "名詞+助詞" },
                        { word: "할인 상품을", reading: "harin sangpum-eul", meaning: "折扣商品", pos: "複合名詞" },
                        { word: "소개하려고 합니다.", reading: "sogaeharyeogo hamnida", meaning: "打算介紹", pos: "意圖句型" }
                    ]
                },
                {
                    id: 112,
                    targetText: "한강에서 자전거를 탔습니다. 강을 건너 마을에 도착했습니다.",
                    sourceText: "在漢江騎腳踏車。渡過河後抵達了村莊。",
                    roman: "Hangang-eseo jajeongeo-reul tatseumnida. Gang-eul geonneo maeul-e dochakhaetseumnida.",
                    learningTarget: {
                        ko: "강",
                        zh: "江/河"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "강 (江、河)",
                        content: "1. <b>場所：</b>N에서 (在...做動作)。<br>2. <b>動詞搭配：</b>건너다 (渡過)；도착하다 (抵達)。"
                    },
                    segments: [
                        { word: "한강에서", reading: "hangang-eseo", meaning: "在漢江", pos: "場所" },
                        { word: "자전거를", reading: "jajeongeo-reul", meaning: "腳踏車", pos: "名詞+助詞" },
                        { word: "탔습니다.", reading: "tatseumnida", meaning: "騎了", pos: "動詞(過去)" },
                        { word: "강을", reading: "gang-eul", meaning: "河", pos: "名詞+助詞" },
                        { word: "건너", reading: "geonneo", meaning: "渡過", pos: "動詞" },
                        { word: "마을에", reading: "maeul-e", meaning: "到村莊", pos: "目的地" },
                        { word: "도착했습니다.", reading: "dochakhaetseumnida", meaning: "抵達了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 113,
                    targetText: "여기는 공기가 맑고 시원해요. 산 위는 공기가 더 좋은 것 같아요.",
                    sourceText: "這裡空氣清新又涼爽。山上的空氣好像更好。",
                    roman: "Yeogi-neun gonggi-ga malgo siwonhaeyo. San wi-neun gonggi-ga deo joeun geot gatayo.",
                    learningTarget: {
                        ko: "공기",
                        zh: "空氣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공기 (空氣)",
                        content: "1. <b>並列：</b>A-고 (A且B)。<br>2. <b>位置：</b>N 위 (N 上面)。<br>3. <b>推測：</b>~는 것 같다 (好像...)。"
                    },
                    segments: [
                        { word: "여기는", reading: "yeogi-neun", meaning: "這裡是", pos: "代名詞+助詞" },
                        { word: "공기가", reading: "gonggi-ga", meaning: "空氣", pos: "名詞+助詞" },
                        { word: "맑고", reading: "malgo", meaning: "清新且", pos: "形容詞+連接" },
                        { word: "시원해요.", reading: "siwonhaeyo", meaning: "涼爽", pos: "形容詞" },
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "위는", reading: "wi-neun", meaning: "上面", pos: "方位詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" }
                    ]
                },
                {
                    id: 114,
                    targetText: "이 옷의 가격이 얼마예요? 이 우산의 가격은 다른 우산과 비슷해요.",
                    sourceText: "這件衣服的價格是多少？這把雨傘的價格和其他傘差不多。",
                    roman: "I os-ui gyeog-i eolmayeyo? I usan-ui gyeog-eun dareun usan-gwa biseuthaeyo.",
                    learningTarget: {
                        ko: "가격",
                        zh: "價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가격 (價格)",
                        content: "1. <b>疑問詞：</b>얼마 (多少)。<br>2. <b>所有格：</b>N의 N (...的...)。<br>3. <b>比較：</b>N과/와 비슷하다 (和...相似)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷의", reading: "os-ui", meaning: "衣服的", pos: "名詞+助詞" },
                        { word: "가격이", reading: "gyeog-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "얼마예요?", reading: "eolmayeyo", meaning: "是多少", pos: "疑問句" },
                        { word: "이 우산의", reading: "i usan-ui", meaning: "這雨傘的", pos: "名詞+助詞" },
                        { word: "가격은", reading: "gyeog-eun", meaning: "價格", pos: "名詞+助詞" },
                        { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                        { word: "우산과", reading: "usan-gwa", meaning: "和雨傘", pos: "名詞+助詞" },
                        { word: "비슷해요.", reading: "biseuthaeyo", meaning: "差不多/相似", pos: "形容詞" }
                    ]
                },
                {
                    id: 115,
                    targetText: "저는 마음이 넓은 사람이 되고 싶어요. 그는 마음이 따뜻한 사람입니다.",
                    sourceText: "我想成為一個心胸寬廣的人。他是個心地善良的人。",
                    roman: "Jeo-neun maeum-i neolbeun saram-i doego sipeoyo. Geu-neun maeum-i ttatteutan saram-imnida.",
                    learningTarget: {
                        ko: "마음",
                        zh: "心/心意"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마음 (心、心意)",
                        content: "1. <b>修飾：</b>A-(으)ㄴ N (修飾名詞：넓은, 따뜻한)。<br>2. <b>願望：</b>~고 싶다 (想做...)。<br>3. <b>動詞：</b>되다 (成為)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "마음이", reading: "maeum-i", meaning: "心", pos: "名詞+助詞" },
                        { word: "넓은", reading: "neolbeun", meaning: "寬廣的", pos: "形容詞修飾" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "되고 싶어요.", reading: "doego sipeoyo", meaning: "想成為", pos: "動詞片語" },
                        { word: "그는", reading: "geu-neun", meaning: "他", pos: "代名詞+助詞" },
                        { word: "따뜻한", reading: "ttatteutan", meaning: "溫暖的/善良的", pos: "形容詞修飾" },
                        { word: "사람입니다.", reading: "saram-imnida", meaning: "是人", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 116,
                    targetText: "한국은 음식 배달이 빨라서 좋아요. 배달료를 포함해서 만 오천 원입니다.",
                    sourceText: "韓國的食物外送很快，很好。包含運費共一萬五千韓元。",
                    roman: "Hangug-eun eumsik baedal-i ppallaseo joayo. Baedallyo-reul pohamhaeseo man ocheon won-imnida.",
                    learningTarget: {
                        ko: "배달",
                        zh: "配送/外送"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "배달 (配送、外送)",
                        content: "1. <b>原因：</b>~아/어서 (因為...所以...)。<br>2. <b>搭配：</b>배달료 (運費)；~를 포함하다 (包含...)。"
                    },
                    segments: [
                        { word: "한국은", reading: "hangug-eun", meaning: "韓國", pos: "名詞+助詞" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "배달이", reading: "baedal-i", meaning: "外送", pos: "名詞+助詞" },
                        { word: "빨라서", reading: "ppallaseo", meaning: "因為快", pos: "形容詞+連接" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" },
                        { word: "배달료를", reading: "baedallyo-reul", meaning: "運費", pos: "名詞+助詞" },
                        { word: "포함해서", reading: "pohamhaeseo", meaning: "包含後", pos: "動詞+連接" },
                        { word: "만 오천 원입니다.", reading: "man ocheon won-imnida", meaning: "是一萬五千元", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 117,
                    targetText: "산 정상에 올라가니 경치가 멋있어요. 저는 시간이 있을 때마다 산에 가요.",
                    sourceText: "爬到山頂，景色很棒。我每當有時間就去爬山。",
                    roman: "San jeongsang-e ollagani gyeongchi-ga meosisseoyo. Jeo-neun sigan-i isseul ttaemada san-e gayo.",
                    learningTarget: {
                        ko: "산",
                        zh: "山"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "산 (山)",
                        content: "1. <b>發現：</b>~ (으)니(까) (做了...後發現)。<br>2. <b>複合：</b>산 정상 (山頂)。<br>3. <b>頻率：</b>~ㄹ 때마다 (每當...時候)。"
                    },
                    segments: [
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "정상에", reading: "jeongsang-e", meaning: "去山頂", pos: "目的地" },
                        { word: "올라가니", reading: "ollagani", meaning: "爬上去後發現", pos: "動詞+連接" },
                        { word: "경치가", reading: "gyeongchi-ga", meaning: "景色", pos: "名詞+助詞" },
                        { word: "멋있어요.", reading: "meosisseoyo", meaning: "很棒/帥氣", pos: "形容詞" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있을 때마다", reading: "isseul ttaemada", meaning: "每當有時候", pos: "時間片語" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 118,
                    targetText: "오랜만에 선배에게 연락했어요. 친구와 자주 연락을 합니다.",
                    sourceText: "隔了很久聯繫了前輩。經常和朋友保持聯繫。",
                    roman: "Oraenman-e seonbae-ege yeollakhaesseoyo. Chingu-wa jaju yeollag-eul hamnida.",
                    learningTarget: {
                        ko: "연락",
                        zh: "聯繫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연락 (聯繫)",
                        content: "1. <b>時間：</b>오랜만에 (隔了很久)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>頻率：</b>자주 (經常)。"
                    },
                    segments: [
                        { word: "오랜만에", reading: "oraenman-e", meaning: "隔了很久", pos: "時間片語" },
                        { word: "선배에게", reading: "seonbae-ege", meaning: "給前輩", pos: "對象助詞" },
                        { word: "연락했어요.", reading: "yeollakhaesseoyo", meaning: "聯繫了", pos: "動詞(過去)" },
                        { word: "친구가", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "연락을", reading: "yeollag-eul", meaning: "聯繫", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做/保持", pos: "動詞" }
                    ]
                },
                {
                    id: 119,
                    targetText: "이 영화는 제가 본 영화 중에 최고입니다. 케이팝 가수들은 춤이 정말 최고예요.",
                    sourceText: "這部電影是我看過的電影中最棒的。K-POP 歌手們的舞跳得真的最棒。",
                    roman: "I yeonghwa-neun je-ga bon yeonghwa jung-e choego-imnida. Keipap gasudeur-eun chum-i jeongmal choegoyeyo.",
                    learningTarget: {
                        ko: "최고",
                        zh: "最好/最高"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "최고 (最好、最高)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：看過的電影)。<br>2. <b>範圍：</b>N 중에 (在...之中)。<br>3. <b>副詞：</b>정말 (真的)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "영화는", reading: "yeonghwa-neun", meaning: "電影", pos: "名詞+助詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "본", reading: "bon", meaning: "看過的", pos: "動詞修飾" },
                        { word: "영화", reading: "yeonghwa", meaning: "電影", pos: "名詞" },
                        { word: "중에", reading: "jung-e", meaning: "之中", pos: "名詞+助詞" },
                        { word: "최고입니다.", reading: "choego-imnida", meaning: "是最棒的", pos: "名詞+語尾" },
                        { word: "케이팝 가수들은", reading: "keipap gasudeur-eun", meaning: "K-POP歌手們", pos: "名詞+助詞" },
                        { word: "춤이", reading: "chum-i", meaning: "舞", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "최고예요.", reading: "choegoyeyo", meaning: "是最棒的", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 120,
                    targetText: "선생님 덕분에 큰 도움을 받았어요. 도움이 필요하면 언제든지 말해 주세요.",
                    sourceText: "多虧老師，我得到了很大的幫助。如果需要幫助，請隨時告訴我。",
                    roman: "Seonsaengnim deokbun-e keun doum-eul badasseoyo. Doum-i piryohamyeon eonjedeunji malhae juseyo.",
                    learningTarget: {
                        ko: "도움",
                        zh: "幫助"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "도움 (幫助)",
                        content: "1. <b>原因：</b>N 덕분에 (多虧 N)。<br>2. <b>條件：</b>~(으)면 (如果...)。<br>3. <b>請求：</b>~아/어 주세요 (請做...)。"
                    },
                    segments: [
                        { word: "선생님", reading: "seonsaengnim", meaning: "老師", pos: "名詞" },
                        { word: "덕분에", reading: "deokbun-e", meaning: "多虧", pos: "文法助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "도움을", reading: "doum-eul", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "받았어요.", reading: "badatsseoyo", meaning: "得到了", pos: "動詞(過去)" },
                        { word: "도움이", reading: "doum-i", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "필요하면", reading: "piryohamyeon", meaning: "如果需要", pos: "動詞+條件" },
                        { word: "언제든지", reading: "eonjedeunji", meaning: "隨時", pos: "副詞" },
                        { word: "말해 주세요.", reading: "malhae juseyo", meaning: "請告訴我", pos: "請求句" }
                    ]
                },
                {
                    id: 103,
                    targetText: "이 문제에는 여러 가지 해결 방법이 있어요. 빵을 만드는 방법을 배우고 싶어요.",
                    sourceText: "這個問題有多種解決方法。想學習製作麵包的方法。",
                    roman: "I munje-eneun yeoreo gaji haegyeol bangbeob-i isseoyo. Ppang-eul mandeuneun bangbeob-eul baeugo sipeoyo.",
                    learningTarget: {
                        ko: "방법",
                        zh: "方法"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "방법 (方法)",
                        content: "1. <b>數量：</b>여러 가지 (多種/好幾種)。<br>2. <b>修飾：</b>V-는 N (正在做的 N)。<br>3. <b>願望：</b>~고 싶다 (想做...)."
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "문제에는", reading: "munje-eneun", meaning: "在問題裡", pos: "名詞+助詞" },
                        { word: "여러 가지", reading: "yeoreo gaji", meaning: "多種", pos: "數量詞" },
                        { word: "해결", reading: "haegyeol", meaning: "解決", pos: "名詞" },
                        { word: "방법이", reading: "bangbeob-i", meaning: "方法", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" },
                        { word: "빵을", reading: "ppang-eul", meaning: "麵包", pos: "名詞+助詞" },
                        { word: "만드는", reading: "mandeuneun", meaning: "製作的", pos: "動詞修飾" },
                        { word: "방법을", reading: "bangbeob-eul", meaning: "方法", pos: "名詞+助詞" },
                        { word: "배우고 싶어요.", reading: "baeugo sipeoyo", meaning: "想學習", pos: "動詞片語" }
                    ]
                },
                {
                    id: 104,
                    targetText: "중요한 메모를 수첩에 적어 뒀어요. 중요한 수첩을 잃어버렸어요.",
                    sourceText: "我把重要備註寫在筆記本上了。我不見了一本重要的筆記本。",
                    roman: "Jung-yohan memo-reul sucheob-e jeogeo duotseoyo. Jung-yohan sucheob-eul ireobeoryeosseoyo.",
                    learningTarget: {
                        ko: "수첩",
                        zh: "手冊/筆記本"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "수첩 (手冊、筆記本)",
                        content: "1. <b>修飾：</b>중요한 (重要的)。<br>2. <b>動詞：</b>적다 (寫)；잃어버리다 (弄丟)。<br>3. <b>狀態：</b>~아/어 두다 (保留狀態/先做下來)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "메모를", reading: "memo-reul", meaning: "備註", pos: "名詞+助詞" },
                        { word: "수첩에", reading: "sucheob-e", meaning: "在筆記本上", pos: "地點" },
                        { word: "적어 뒀어요.", reading: "jeogeo duotseoyo", meaning: "寫下來了", pos: "動詞片語" },
                        { word: "수첩을", reading: "sucheob-eul", meaning: "筆記本", pos: "名詞+助詞" },
                        { word: "잃어버렸어요.", reading: "ireobeoryeosseoyo", meaning: "弄丟了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 105,
                    targetText: "여행 갔을 때 사진을 많이 찍었어요. 경복궁 앞에서 사진을 찍을 겁니다.",
                    sourceText: "旅行時拍了很多照片。打算在景福宮前拍照。",
                    roman: "Yeohaeng gasseul ttae sajin-eul mani jjigeosseoyo. Gyeongbokgung ap-eseo sajin-eul jjigeul geomnida.",
                    learningTarget: {
                        ko: "사진",
                        zh: "照片"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사진 (照片)",
                        content: "1. <b>動詞：</b>사진을 찍다 (拍照)。<br>2. <b>時候：</b>~(으)ㄹ 때 (...的時候)。<br>3. <b>位置：</b>N 앞에서 (在...前面)。"
                    },
                    segments: [
                        { word: "여행", reading: "yeohaeng", meaning: "旅行", pos: "名詞" },
                        { word: "갔을 때", reading: "gasseul ttae", meaning: "去的時候", pos: "動詞片語" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "찍었어요.", reading: "jjigeosseoyo", meaning: "拍了", pos: "動詞(過去)" },
                        { word: "경복궁", reading: "gyeongbokgung", meaning: "景福宮", pos: "名詞" },
                        { word: "앞에서", reading: "ap-eseo", meaning: "在前面", pos: "方位詞" },
                        { word: "찍을 겁니다.", reading: "jjigeul geomnida", meaning: "將會拍", pos: "未來式" }
                    ]
                },
                {
                    id: 106,
                    targetText: "제 생각에는 그것이 더 좋은 것 같아요. 제 생각을 친구에게 이야기해요.",
                    sourceText: "我的想法是那個好像更好。我把我的想法告訴朋友。",
                    roman: "Je saenggag-e-neun geugeos-i deo joeun geot gatayo. Je saenggag-eul chingu-ege iyagihaeyo.",
                    learningTarget: {
                        ko: "생각",
                        zh: "想法/思考"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "생각 (想法、思考)",
                        content: "1. <b>推測：</b>~는 것 같다 (好像...)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>複合助詞：</b>N에 + 는 (在...中/強調)。"
                    },
                    segments: [
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "생각에는", reading: "saenggag-e-neun", meaning: "在想法中", pos: "名詞+助詞" },
                        { word: "그것이", reading: "geugeos-i", meaning: "那個", pos: "代名詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" },
                        { word: "생각을", reading: "saenggag-eul", meaning: "想法", pos: "名詞+助詞" },
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "이야기해요.", reading: "iyagihaeyo", meaning: "說/談話", pos: "動詞" }
                    ]
                },
                {
                    id: 108,
                    targetText: "책값이 비싸서 못 샀어요. 음식 값이 싸고 김치가 맛있습니다.",
                    sourceText: "因為書很貴，所以沒能買。食物價格便宜，泡菜也很好吃。",
                    roman: "Chaekgab-i bissaseo mot sasseoyo. Eumsik gab-i ssago gimchi-ga masisseumnida.",
                    learningTarget: {
                        ko: "값",
                        zh: "價錢/價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "값 (價錢、價格)",
                        content: "1. <b>複合名詞：</b>책값 (書價)。<br>2. <b>原因：</b>~아/어서 (因為...)。<br>3. <b>否定與並列：</b>못 V (無法做)；~고 (且/並列)。"
                    },
                    segments: [
                        { word: "책값이", reading: "chaekgab-i", meaning: "書價", pos: "複合名詞" },
                        { word: "비싸서", reading: "bissaseo", meaning: "因為貴", pos: "形容詞+連接" },
                        { word: "못", reading: "mot", meaning: "無法/沒能", pos: "否定副詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買", pos: "動詞(過去)" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "값이", reading: "gab-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "싸고", reading: "ssago", meaning: "便宜且", pos: "形容詞+連接" },
                        { word: "김치가", reading: "gimchi-ga", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "맛있습니다.", reading: "masisseumnida", meaning: "好吃", pos: "形容詞" }
                    ]
                },
                {
                    id: 109,
                    targetText: "휴대전화가 고장 나서 AS센터에 갔어요. 에어컨 고장 때문에 너무 더워요.",
                    sourceText: "手機故障了，所以去了維修中心。因為冷氣故障，所以非常熱。",
                    roman: "Hyudaejeonhwa-ga gojang naseo AS senteo-e gasseoyo. Eeokeon gojang ttaemune neomu deowoyo.",
                    learningTarget: {
                        ko: "고장",
                        zh: "故障"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고장 (故障)",
                        content: "1. <b>動詞搭配：</b>고장 나다 (發生故障)。<br>2. <b>原因：</b>~아/어서 (因為...) 和 N 때문에 (因為 N)。"
                    },
                    segments: [
                        { word: "휴대전화가", reading: "hyudaejeonhwa-ga", meaning: "手機", pos: "名詞+助詞" },
                        { word: "고장 나서", reading: "gojang naseo", meaning: "因為故障", pos: "動詞+連接" },
                        { word: "AS센터에", reading: "as senteo-e", meaning: "去維修中心", pos: "目的地" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "에어컨", reading: "eeokeon", meaning: "冷氣", pos: "名詞" },
                        { word: "고장", reading: "gojang", pos: "名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "더워요.", reading: "deowoyo", meaning: "熱", pos: "形容詞" }
                    ]
                },
                {
                    id: 110,
                    targetText: "맛있는 것을 먹으면 기분이 좋아져요. 기분이 좋아지는 방법을 알고 싶어요.",
                    sourceText: "吃了好吃的東西心情會變好。想知道讓心情變好的方法。",
                    roman: "Masinneun geoseul meogeumyeon gibun-i joajyeoyo. Gibun-i joajineun bangbeob-eul algo sipeoyo.",
                    learningTarget: {
                        ko: "기분",
                        zh: "心情"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "기분 (心情)",
                        content: "1. <b>條件：</b>~(으)면 (如果...的話)。<br>2. <b>變化：</b>~아/어지다 (變得...)。<br>3. <b>修飾與願望：</b>~는 N (正在做的 N) + ~고 싶다 (想做...)。"
                    },
                    segments: [
                        { word: "맛있는", reading: "masinneun", meaning: "好吃的", pos: "形容詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "東西", pos: "名詞+助詞" },
                        { word: "먹으면", reading: "meogeumyeon", meaning: "如果吃", pos: "動詞+條件" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "좋아져요.", reading: "joajyeoyo", meaning: "變好", pos: "動詞(變化)" },
                        { word: "좋아지는", reading: "joajineun", meaning: "變好的", pos: "動詞修飾" },
                        { word: "방법을", reading: "bangbeob-eul", meaning: "方法", pos: "名詞+助詞" },
                        { word: "알고 싶어요.", reading: "algo sipeoyo", meaning: "想知道", pos: "動詞片語" }
                    ]
                },
                {
                    id: 111,
                    targetText: "할인을 받아서 싸게 샀어요. 마토의 할인 상품을 소개하려고 합니다.",
                    sourceText: "因為獲得折扣，所以買得很便宜。我想介紹一下超市的折扣商品。",
                    roman: "Harin-eul badaseo ssage sasseoyo. Mateu-ui harin sangpum-eul sogaeharyeogo hamnida.",
                    learningTarget: {
                        ko: "할인",
                        zh: "折扣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "할인 (折扣)",
                        content: "1. <b>動詞搭配：</b>할인을 받다 (獲得折扣)。<br>2. <b>副詞化：</b>싸다 (便宜) + 게 = 싸게 (便宜地)。<br>3. <b>意圖：</b>~(으)려고 하다 (打算/想要...)."
                    },
                    segments: [
                        { word: "할인을", reading: "harin-eul", meaning: "折扣", pos: "名詞+助詞" },
                        { word: "받아서", reading: "badaseo", meaning: "因為獲得", pos: "動詞+連接" },
                        { word: "싸게", reading: "ssage", meaning: "便宜地", pos: "副詞化" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" },
                        { word: "마토의", reading: "mateu-ui", meaning: "超市的", pos: "名詞+助詞" },
                        { word: "할인 상품을", reading: "harin sangpum-eul", meaning: "折扣商品", pos: "複合名詞" },
                        { word: "소개하려고 합니다.", reading: "sogaeharyeogo hamnida", meaning: "打算介紹", pos: "意圖句型" }
                    ]
                },
                {
                    id: 112,
                    targetText: "한강에서 자전거를 탔습니다. 강을 건너 마을에 도착했습니다.",
                    sourceText: "在漢江騎腳踏車。渡過河後抵達了村莊。",
                    roman: "Hangang-eseo jajeongeo-reul tatseumnida. Gang-eul geonneo maeul-e dochakhaetseumnida.",
                    learningTarget: {
                        ko: "강",
                        zh: "江/河"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "강 (江、河)",
                        content: "1. <b>場所：</b>N에서 (在...做動作)。<br>2. <b>動詞搭配：</b>건너다 (渡過)；도착하다 (抵達)。"
                    },
                    segments: [
                        { word: "한강에서", reading: "hangang-eseo", meaning: "在漢江", pos: "場所" },
                        { word: "자전거를", reading: "jajeongeo-reul", meaning: "腳踏車", pos: "名詞+助詞" },
                        { word: "탔습니다.", reading: "tatseumnida", meaning: "騎了", pos: "動詞(過去)" },
                        { word: "강을", reading: "gang-eul", meaning: "河", pos: "名詞+助詞" },
                        { word: "건너", reading: "geonneo", meaning: "渡過", pos: "動詞" },
                        { word: "마을에", reading: "maeul-e", meaning: "到村莊", pos: "目的地" },
                        { word: "도착했습니다.", reading: "dochakhaetseumnida", meaning: "抵達了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 113,
                    targetText: "여기는 공기가 맑고 시원해요. 산 위는 공기가 더 좋은 것 같아요.",
                    sourceText: "這裡空氣清新又涼爽。山上的空氣好像更好。",
                    roman: "Yeogi-neun gonggi-ga malgo siwonhaeyo. San wi-neun gonggi-ga deo joeun geot gatayo.",
                    learningTarget: {
                        ko: "공기",
                        zh: "空氣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "공기 (空氣)",
                        content: "1. <b>並列：</b>A-고 (A且B)。<br>2. <b>位置：</b>N 위 (N 上面)。<br>3. <b>推測：</b>~는 것 같다 (好像...)。"
                    },
                    segments: [
                        { word: "여기는", reading: "yeogi-neun", meaning: "這裡是", pos: "代名詞+助詞" },
                        { word: "공기가", reading: "gonggi-ga", meaning: "空氣", pos: "名詞+助詞" },
                        { word: "맑고", reading: "malgo", meaning: "清新且", pos: "形容詞+連接" },
                        { word: "시원해요.", reading: "siwonhaeyo", meaning: "涼爽", pos: "形容詞" },
                        { word: "산", reading: "san", pos: "名詞" },
                        { word: "위는", reading: "wi-neun", meaning: "上面", pos: "方位詞+助詞" },
                        { word: "더", reading: "deo", meaning: "更", pos: "副詞" },
                        { word: "좋은 것 같아요.", reading: "joeun geot gatayo", meaning: "好像是好的", pos: "推測句型" }
                    ]
                },
                {
                    id: 114,
                    targetText: "이 옷의 가격이 얼마예요? 이 우산의 가격은 다른 우산과 비슷해요.",
                    sourceText: "這件衣服的價格是多少？這把雨傘的價格和其他傘差不多。",
                    roman: "I os-ui gyeog-i eolmayeyo? I usan-ui gyeog-eun dareun usan-gwa biseuthaeyo.",
                    learningTarget: {
                        ko: "가격",
                        zh: "價格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가격 (價格)",
                        content: "1. <b>疑問詞：</b>얼마 (多少)。<br>2. <b>所有格：</b>N의 N (...的...)。<br>3. <b>比較：</b>N과/와 비슷하다 (和...相似)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷의", reading: "os-ui", meaning: "衣服的", pos: "名詞+助詞" },
                        { word: "가격이", reading: "gyeog-i", meaning: "價格", pos: "名詞+助詞" },
                        { word: "얼마예요?", reading: "eolmayeyo", meaning: "是多少", pos: "疑問句" },
                        { word: "이 우산의", reading: "i usan-ui", meaning: "這雨傘的", pos: "名詞+助詞" },
                        { word: "가격은", reading: "gyeog-eun", meaning: "價格", pos: "名詞+助詞" },
                        { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                        { word: "우산과", reading: "usan-gwa", meaning: "和雨傘", pos: "名詞+助詞" },
                        { word: "비슷해요.", reading: "biseuthaeyo", meaning: "差不多/相似", pos: "形容詞" }
                    ]
                },
                {
                    id: 115,
                    targetText: "저는 마음이 넓은 사람이 되고 싶어요. 그는 마음이 따뜻한 사람입니다.",
                    sourceText: "我想成為一個心胸寬廣的人。他是個心地善良的人。",
                    roman: "Jeo-neun maeum-i neolbeun saram-i doego sipeoyo. Geu-neun maeum-i ttatteutan saram-imnida.",
                    learningTarget: {
                        ko: "마음",
                        zh: "心/心意"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마음 (心、心意)",
                        content: "1. <b>修飾：</b>A-(으)ㄴ N (修飾名詞：넓은, 따뜻한)。<br>2. <b>願望：</b>~고 싶다 (想做...)。<br>3. <b>動詞：</b>되다 (成為)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "마음이", reading: "maeum-i", meaning: "心", pos: "名詞+助詞" },
                        { word: "넓은", reading: "neolbeun", meaning: "寬廣的", pos: "形容詞修飾" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "되고 싶어요.", reading: "doego sipeoyo", meaning: "想成為", pos: "動詞片語" },
                        { word: "그는", reading: "geu-neun", meaning: "他", pos: "代名詞+助詞" },
                        { word: "따뜻한", reading: "ttatteutan", meaning: "溫暖的/善良的", pos: "形容詞修飾" },
                        { word: "사람입니다.", reading: "saram-imnida", meaning: "是人", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 116,
                    targetText: "한국은 음식 배달이 빨라서 좋아요. 배달료를 포함해서 만 오천 원입니다.",
                    sourceText: "韓國的食物外送很快，很好。包含運費共一萬五千韓元。",
                    roman: "Hangug-eun eumsik baedal-i ppallaseo joayo. Baedallyo-reul pohamhaeseo man ocheon won-imnida.",
                    learningTarget: {
                        ko: "배달",
                        zh: "配送/外送"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "배달 (配送、外送)",
                        content: "1. <b>原因：</b>~아/어서 (因為...所以...)。<br>2. <b>搭配：</b>배달료 (運費)；~를 포함하다 (包含...)。"
                    },
                    segments: [
                        { word: "한국은", reading: "hangug-eun", meaning: "韓國", pos: "名詞+助詞" },
                        { word: "음식", reading: "eumsik", meaning: "食物", pos: "名詞" },
                        { word: "배달이", reading: "baedal-i", meaning: "外送", pos: "名詞+助詞" },
                        { word: "빨라서", reading: "ppallaseo", meaning: "因為快", pos: "形容詞+連接" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" },
                        { word: "배달료를", reading: "baedallyo-reul", meaning: "運費", pos: "名詞+助詞" },
                        { word: "포함해서", reading: "pohamhaeseo", meaning: "包含後", pos: "動詞+連接" },
                        { word: "만 오천 원입니다.", reading: "man ocheon won-imnida", meaning: "是一萬五千元", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 117,
                    targetText: "산 정상에 올라가니 경치가 멋있어요. 저는 시간이 있을 때마다 산에 가요.",
                    sourceText: "爬到山頂，景色很棒。我每當有時間就去爬山。",
                    roman: "San jeongsang-e ollagani gyeongchi-ga meosisseoyo. Jeo-neun sigan-i isseul ttaemada san-e gayo.",
                    learningTarget: {
                        ko: "산",
                        zh: "山"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "산 (山)",
                        content: "1. <b>發現：</b>~ (으)니(까) (做了...後發現)。<br>2. <b>複合：</b>산 정상 (山頂)。<br>3. <b>頻率：</b>~ㄹ 때마다 (每當...時候)。"
                    },
                    segments: [
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "정상에", reading: "jeongsang-e", meaning: "去山頂", pos: "目的地" },
                        { word: "올라가니", reading: "ollagani", meaning: "爬上去後發現", pos: "動詞+連接" },
                        { word: "경치가", reading: "gyeongchi-ga", meaning: "景色", pos: "名詞+助詞" },
                        { word: "멋있어요.", reading: "meosisseoyo", meaning: "很棒/帥氣", pos: "形容詞" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "시간이", reading: "sigan-i", pos: "名詞+助詞" },
                        { word: "있을 때마다", reading: "isseul ttaemada", meaning: "每當有時候", pos: "時間片語" },
                        { word: "가요.", reading: "gayo", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 118,
                    targetText: "오랜만에 선배에게 연락했어요. 친구와 자주 연락을 합니다.",
                    sourceText: "隔了很久聯繫了前輩。經常和朋友保持聯繫。",
                    roman: "Oraenman-e seonbae-ege yeollakhaesseoyo. Chingu-wa jaju yeollag-eul hamnida.",
                    learningTarget: {
                        ko: "연락",
                        zh: "聯繫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연락 (聯繫)",
                        content: "1. <b>時間：</b>오랜만에 (隔了很久)。<br>2. <b>對象：</b>N에게 (給/向對象)。<br>3. <b>頻率：</b>자주 (經常)。"
                    },
                    segments: [
                        { word: "오랜만에", reading: "oraenman-e", meaning: "隔了很久", pos: "時間片語" },
                        { word: "선배에게", reading: "seonbae-ege", meaning: "給前輩", pos: "對象助詞" },
                        { word: "연락했어요.", reading: "yeollakhaesseoyo", meaning: "聯繫了", pos: "動詞(過去)" },
                        { word: "친구가", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "연락을", reading: "yeollag-eul", meaning: "聯繫", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做/保持", pos: "動詞" }
                    ]
                },
                {
                    id: 119,
                    targetText: "이 영화는 제가 본 영화 중에 최고입니다. 케이팝 가수들은 춤이 정말 최고예요.",
                    sourceText: "這部電影是我看過的電影中最棒的。K-POP 歌手們的舞跳得真的最棒。",
                    roman: "I yeonghwa-neun je-ga bon yeonghwa jung-e choego-imnida. Keipap gasudeur-eun chum-i jeongmal choegoyeyo.",
                    learningTarget: {
                        ko: "최고",
                        zh: "最好/最高"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "최고 (最好、最高)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：看過的電影)。<br>2. <b>範圍：</b>N 중에 (在...之中)。<br>3. <b>副詞：</b>정말 (真的)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "영화는", reading: "yeonghwa-neun", meaning: "電影", pos: "名詞+助詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "본", reading: "bon", meaning: "看過的", pos: "動詞修飾" },
                        { word: "영화", reading: "yeonghwa", meaning: "電影", pos: "名詞" },
                        { word: "중에", reading: "jung-e", meaning: "之中", pos: "名詞+助詞" },
                        { word: "최고입니다.", reading: "choego-imnida", meaning: "是最棒的", pos: "名詞+語尾" },
                        { word: "케이팝 가수들은", reading: "keipap gasudeur-eun", meaning: "K-POP歌手們", pos: "名詞+助詞" },
                        { word: "춤이", reading: "chum-i", meaning: "舞", pos: "名詞+助詞" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "최고예요.", reading: "choegoyeyo", meaning: "是最棒的", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 120,
                    targetText: "선생님 덕분에 큰 도움을 받았어요. 도움이 필요하면 언제든지 말해 주세요.",
                    sourceText: "多虧老師，我得到了很大的幫助。如果需要幫助，請隨時告訴我。",
                    roman: "Seonsaengnim deokbun-e keun doum-eul badasseoyo. Doum-i piryohamyeon eonjedeunji malhae juseyo.",
                    learningTarget: {
                        ko: "도움",
                        zh: "幫助"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "도움 (幫助)",
                        content: "1. <b>原因：</b>N 덕분에 (多虧 N)。<br>2. <b>條件：</b>~(으)면 (如果...)。<br>3. <b>請求：</b>~아/어 주세요 (請做...)。"
                    },
                    segments: [
                        { word: "선생님", reading: "seonsaengnim", meaning: "老師", pos: "名詞" },
                        { word: "덕분에", reading: "deokbun-e", meaning: "多虧", pos: "文法助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "도움을", reading: "doum-eul", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "받았어요.", reading: "badatsseoyo", meaning: "得到了", pos: "動詞(過去)" },
                        { word: "도움이", reading: "doum-i", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "필요하면", reading: "piryohamyeon", meaning: "如果需要", pos: "動詞+條件" },
                        { word: "언제든지", reading: "eonjedeunji", meaning: "隨時", pos: "副詞" },
                        { word: "말해 주세요.", reading: "malhae juseyo", meaning: "請告訴我", pos: "請求句" }
                    ]
                }
            ]
        }
    ]
});

// #endregion
//
//
//
//
//
//
//
//
//
//
/* Append Mode: Adding Verb Sentences */
// #region Verb

courseData.push({
    category: "動詞",
    units: [
        {
            title: "1. 基本動作與存在",
            sentences: [
                {
                    id: 351,
                    targetText: "이 책은 제가 제일 좋아하는 책이에요. 저는 잡지를 읽는 것을 좋아해요.",
                    sourceText: "這本書是我最喜歡的書。我喜歡讀雜誌。",
                    roman: "I chaeg-eun je-ga jeil joahaneun chaeg-ieyo. Jeo-neun japji-reul ilgeuneun geoseul joahaeyo.",
                    learningTarget: {
                        ko: "읽다",
                        zh: "讀"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "읽다 (讀)",
                        content: "1. <b>修飾：</b>V-는 N (正在做的 N) / V-(으)ㄴ N (過去做的 N)。<br>2. <b>名詞化：</b>V-는 것 (做...這件事)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "책은", reading: "chaeg-eun", meaning: "書", pos: "名詞+助詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "제일", reading: "jeil", meaning: "最", pos: "副詞" },
                        { word: "좋아하는", reading: "joahaneun", meaning: "喜歡的", pos: "動詞修飾" },
                        { word: "책이에요.", reading: "chaeg-ieyo", meaning: "是書", pos: "名詞+語尾" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "잡지를", reading: "japji-reul", meaning: "雜誌", pos: "名詞+助詞" },
                        { word: "읽는 것을", reading: "ilgeuneun geoseul", meaning: "讀這件事", pos: "動詞名詞化" },
                        { word: "좋아해요.", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 352,
                    targetText: "주말에 친구를 만나기로 했어요. 내일 몇 시에 만날까요?",
                    sourceText: "週末決定要見朋友了。明天幾點見面呢？",
                    roman: "Jumal-e chingu-reul mannagiro haesseoyo. Naeil myeot si-e mannal kkayo?",
                    learningTarget: {
                        ko: "만나다",
                        zh: "見面"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "만나다 (見面)",
                        content: "1. <b>決定/約定：</b>V-기로 하다 (決定/約定做...)。<br>2. <b>提議：</b>V-(으)ㄹ까요? (要...嗎？)。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "만나기로 했어요.", reading: "mannagiro haesseoyo", meaning: "決定見面了", pos: "動詞片語" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "몇 시에", reading: "myeot si-e", meaning: "在幾點", pos: "疑問詞" },
                        { word: "만날까요?", reading: "mannal kkayo", meaning: "見面嗎", pos: "動詞+疑問句" }
                    ]
                },
                {
                    id: 353,
                    targetText: "영화를 보려면 표를 사야 해요. 집에서 축구를 볼 거예요.",
                    sourceText: "如果想看電影，必須買票。會在在家裡看足球。",
                    roman: "Yeonghwa-reul boryeomyeon pyo-reul saya haeyo. Jib-eseo chuggu-reul bol geoyeyo.",
                    learningTarget: {
                        ko: "보다",
                        zh: "看"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "보다 (看)",
                        content: "1. <b>意圖假設：</b>V-(으)려면 (如果想要...)。<br>2. <b>義務：</b>V-아/어야 하다 (必須...)。<br>3. <b>未來式：</b>V-(으)ㄹ 거예요 (將會...)。"
                    },
                    segments: [
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "보려면", reading: "boryeomyeon", meaning: "如果想看", pos: "動詞+條件" },
                        { word: "표를", reading: "pyo-reul", meaning: "票", pos: "名詞+助詞" },
                        { word: "사야 해요.", reading: "saya haeyo", meaning: "必須買", pos: "動詞片語" },
                        { word: "집에서", reading: "jib-eseo", meaning: "在家裡", pos: "場所" },
                        { word: "축구를", reading: "chuggu-reul", meaning: "足球", pos: "名詞+助詞" },
                        { word: "볼 거예요.", reading: "bol geoyeyo", meaning: "將會看", pos: "未來式" }
                    ]
                },
                {
                    id: 354,
                    targetText: "한국 드라마를 들으면서 공부해요. 가끔 한국 노래를 듣습니다.",
                    sourceText: "一邊聽韓劇一邊學習。偶爾聽韓國歌曲。",
                    roman: "Hanguk deurama-reul deureumyeonseo gongbuhaeyo. Gakkeum hanguk norae-reul deukseumnida.",
                    learningTarget: {
                        ko: "듣다",
                        zh: "聽"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "듣다 (聽)",
                        content: "1. <b>同時動作：</b>V-(으)면서 (一邊...一邊...)。<br>2. <b>頻率：</b>가끔 (偶爾)。<br>3. <b>不規則：</b>ㄷ不規則 (듣다 ➝ 들으면서)。"
                    },
                    segments: [
                        { word: "한국", reading: "hanguk", meaning: "韓國", pos: "名詞" },
                        { word: "드라마를", reading: "deurama-reul", meaning: "電視劇", pos: "名詞+助詞" },
                        { word: "들으면서", reading: "deureumyeonseo", meaning: "一邊聽", pos: "動詞+連接" },
                        { word: "공부해요.", reading: "gongbuhaeyo", meaning: "學習", pos: "動詞" },
                        { word: "가끔", reading: "gakkeum", meaning: "偶爾", pos: "副詞" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌曲", pos: "名詞+助詞" },
                        { word: "듣습니다.", reading: "deukseumnida", meaning: "聽", pos: "動詞" }
                    ]
                },
                {
                    id: 355,
                    targetText: "운전하는 것을 배우고 싶어요. 한국 친구한테서 한국어를 배워요.",
                    sourceText: "想學習開車。跟韓國朋友學習韓語。",
                    roman: "Unjeonhaneun geoseul baeugo sipeoyo. Hanguk chingu-hanteseo hangugeo-reul baeugoyo.",
                    learningTarget: {
                        ko: "배우다",
                        zh: "學習"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "배우다 (學習)",
                        content: "1. <b>名詞化與願望：</b>V-는 것 (名詞化) + V-고 싶다 (想做...)。<br>2. <b>來源：</b>N한테서 (從...那裡)。"
                    },
                    segments: [
                        { word: "운전하는", reading: "unjeonhaneun", meaning: "開車的", pos: "動詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "這件事", pos: "名詞+助詞" },
                        { word: "배우고 싶어요.", reading: "baeugo sipeoyo", meaning: "想學習", pos: "動詞片語" },
                        { word: "한국", reading: "hanguk", meaning: "韓國", pos: "名詞" },
                        { word: "친구한테서", reading: "chingu-hanteseo", meaning: "從朋友那裡", pos: "對象助詞" },
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "배워요.", reading: "baeugoyo", meaning: "學習", pos: "動詞" }
                    ]
                },
                {
                    id: 356,
                    targetText: "아침에 밥을 먹지 않았어요. 식당에서 김밥을 먹어요.",
                    sourceText: "早上沒吃飯。在餐廳吃紫菜包飯。",
                    roman: "Achim-e bab-eul meokji anasseoyo. Sikdang-eseo gimbab-eul meogeoyo.",
                    learningTarget: {
                        ko: "먹다",
                        zh: "吃"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "먹다 (吃)",
                        content: "1. <b>長否定：</b>V-지 않다 (不... / 沒做...)。<br>2. <b>地點：</b>N에서 (在...做動作)。"
                    },
                    segments: [
                        { word: "아침에", reading: "achim-e", meaning: "在早上", pos: "時間詞" },
                        { word: "밥을", reading: "bab-eul", meaning: "飯", pos: "名詞+助詞" },
                        { word: "먹지 않았어요.", reading: "meokji anasseoyo", meaning: "沒吃", pos: "否定句" },
                        { word: "식당에서", reading: "sikdang-eseo", meaning: "在餐廳", pos: "場所" },
                        { word: "김밥을", reading: "gimbab-eul", meaning: "紫菜包飯", pos: "名詞+助詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" }
                    ]
                },
                {
                    id: 357,
                    targetText: "가방 안에 책이 있어요. 주말에 집에 있어요.",
                    sourceText: "包包裡有書。週末在家。",
                    roman: "Gabang an-e chaeg-i isseoyo. Jumal-e jib-e isseoyo.",
                    learningTarget: {
                        ko: "있다",
                        zh: "有/在"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "있다 (有、在)",
                        content: "1. <b>位置：</b>N 안/위/앞/뒤에 (在 N 裡面/上面/前面/後面...)。<br>2. <b>時間：</b>N에 (在時間/地點)。"
                    },
                    segments: [
                        { word: "가방", reading: "gabang", meaning: "包包", pos: "名詞" },
                        { word: "안에", reading: "an-e", meaning: "在裡面", pos: "方位詞" },
                        { word: "책이", reading: "chaeg-i", meaning: "書", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有/在", pos: "形容詞" },
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "집에", reading: "jib-e", meaning: "在家", pos: "地點" }
                    ]
                },
                {
                    id: 358,
                    targetText: "강아지에게 간식을 줍니다. 입학 선물로 여동생에게 책을 줬어요.",
                    sourceText: "給小狗零食。我送書給妹妹當作入學禮物。",
                    roman: "Gangaji-ege gansig-eul jumnida. Iphak seonmur-lo yeodongsaeng-ege chaeg-eul jwotseoyo.",
                    learningTarget: {
                        ko: "주다",
                        zh: "給予"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "주다 (給予)",
                        content: "1. <b>對象：</b>N에게 (給對象)。<br>2. <b>手段：</b>N(으)로 (作為... / 以...方式)。<br>3. <b>動詞變化：</b>주다 + 았어요 ➝ 줬어요。"
                    },
                    segments: [
                        { word: "강아지에게", reading: "gangaji-ege", meaning: "給小狗", pos: "名詞+助詞" },
                        { word: "간식을", reading: "gansig-eul", meaning: "零食", pos: "名詞+助詞" },
                        { word: "줍니다.", reading: "jumnida", meaning: "給", pos: "動詞" },
                        { word: "입학", reading: "iphak", meaning: "入學", pos: "名詞" },
                        { word: "선물로", reading: "seonmur-lo", meaning: "作為禮物", pos: "名詞+助詞" },
                        { word: "여동생에게", reading: "yeodongsaeng-ege", meaning: "給妹妹", pos: "對象助詞" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "줬어요.", reading: "jwotseoyo", meaning: "給了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 359,
                    targetText: "비가 많이 와서 길이 막혔어요. 언니가 다음 주에 놀러 올 겁니다.",
                    sourceText: "因為下大雨，所以路塞車了。姊姊下週要來玩。",
                    roman: "Bi-ga mani waseo gir-i makyeosseoyo. Eonni-ga daeum ju-e nolleo ol geomnida.",
                    learningTarget: {
                        ko: "오다",
                        zh: "來"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "오다 (來)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>目的：</b>V-러 오다 (為了做...而來)。<br>3. <b>未來意志：</b>V-(으)ㄹ 겁니다 (將會...)。"
                    },
                    segments: [
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "와서", reading: "waseo", meaning: "因為來/下", pos: "動詞+連接" },
                        { word: "길이", reading: "gir-i", meaning: "路", pos: "名詞+助詞" },
                        { word: "막혔어요.", reading: "makyeosseoyo", meaning: "塞了", pos: "動詞(過去)" },
                        { word: "언니가", reading: "eonni-ga", meaning: "姊姊", pos: "名詞+助詞" },
                        { word: "다음 주에", reading: "daeum ju-e", meaning: "在下週", pos: "時間詞" },
                        { word: "놀러", reading: "nolleo", meaning: "為了玩", pos: "目的連接" },
                        { word: "올 겁니다.", reading: "ol geomnida", meaning: "會來", pos: "未來式" }
                    ]
                },
                {
                    id: 360,
                    targetText: "친구에게 선물을 보냈어요. 집에 가서 바로 메일을 보낼게요.",
                    sourceText: "寄了禮物給朋友。我回家後馬上寄郵件給你。",
                    roman: "Chingu-ege seonmur-eul bonaesseoyo. Jib-e gaseo baro meil-eul bonaelgeyo.",
                    learningTarget: {
                        ko: "보내다",
                        zh: "寄送"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "보내다 (寄送)",
                        content: "1. <b>對象：</b>N에게 (給對象)。<br>2. <b>順序：</b>V-아/어서 (做了...然後...)。<br>3. <b>承諾：</b>V-(으)ㄹ게요 (我會...的)。"
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "보냈어요.", reading: "bonaesseoyo", meaning: "寄了", pos: "動詞(過去)" },
                        { word: "집에", reading: "jib-e", meaning: "回家", pos: "目的地" },
                        { word: "가서", reading: "gaseo", meaning: "去了之後", pos: "動詞+連接" },
                        { word: "바로", reading: "baro", meaning: "馬上", pos: "副詞" },
                        { word: "메일을", reading: "meil-eul", meaning: "郵件", pos: "名詞+助詞" },
                        { word: "보낼게요.", reading: "bonaelgeyo", meaning: "會寄", pos: "承諾句" }
                    ]
                },
                {
                    id: 361,
                    targetText: "선물을 받아서 정말 기뻤어요. 생일에 어머니께 받은 선물이에요.",
                    sourceText: "收到禮物真的很開心。這是生日時從媽媽那裡收到的禮物。",
                    roman: "Seonmur-eul badaseo jeongmal gippeosseoyo. Saengir-e eomeonim-kke badeun seonmur-ieyo.",
                    learningTarget: {
                        ko: "받다",
                        zh: "收到"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "받다 (收到)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>修飾：</b>V-(으)ㄴ N (過去修飾：收到的禮物)。<br>3. <b>對象敬語：</b>N께 (從 N 那裡-敬語)。"
                    },
                    segments: [
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "받아서", reading: "badaseo", meaning: "因為收到", pos: "動詞+連接" },
                        { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                        { word: "기뻤어요.", reading: "gippeosseoyo", meaning: "開心", pos: "形容詞(過去)" },
                        { word: "생일에", reading: "saengir-e", meaning: "在生日", pos: "時間詞" },
                        { word: "어머니께", reading: "eomeonim-kke", meaning: "從媽媽那裡", pos: "名詞+助詞" },
                        { word: "받은", reading: "badeun", meaning: "收到的", pos: "動詞修飾" },
                        { word: "선물이에요.", reading: "seonmur-ieyo", meaning: "是禮物", pos: "名詞+語尾" }
                    ]
                },
                {
                    id: 362,
                    targetText: "내일은 청소를 해야 합니다. 친구가 지난달에 결혼을 했습니다.",
                    sourceText: "明天必須要打掃。朋友在上個月結婚了。",
                    roman: "Naeil-eun cheongso-reul haeya hamnida. Chingu-ga jinandal-e gyeolhon-eul haetseumnida.",
                    learningTarget: {
                        ko: "하다",
                        zh: "做"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "하다 (做)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須做...)。<br>2. <b>時間：</b>지난달 (上個月)。<br>3. <b>複合動詞：</b>결혼을 하다 (結婚)。"
                    },
                    segments: [
                        { word: "내일은", reading: "naeil-eun", meaning: "明天", pos: "時間詞" },
                        { word: "청소를", reading: "cheongso-reul", meaning: "打掃", pos: "名詞+助詞" },
                        { word: "해야 합니다.", reading: "haeya hamnida", meaning: "必須做", pos: "義務句" },
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "지난달에", reading: "jinandal-e", meaning: "在上個月", pos: "時間詞" },
                        { word: "결혼을", reading: "gyeolhon-eul", meaning: "結婚", pos: "名詞+助詞" },
                        { word: "했습니다.", reading: "haetseumnida", meaning: "做了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 363,
                    targetText: "동생에게 영어를 가르쳐 줬어요. 학교에서 영어를 가르칩니다.",
                    sourceText: "教了妹妹英語。在學校教英語。",
                    roman: "Dongsaeng-ege yeongeo-reul gareuchyeo jwotseoyo. Hakgyo-eseo yeongeo-reul gareuchimnida.",
                    learningTarget: {
                        ko: "가르치다",
                        zh: "教導"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가르치다 (教導)",
                        content: "1. <b>對象：</b>N에게 (給對象)。<br>2. <b>授受：</b>V-아/어 주다 (為...做)。<br>3. <b>地點：</b>N에서 (在...做動作)。"
                    },
                    segments: [
                        { word: "동생에게", reading: "dongsaeng-ege", meaning: "給妹妹", pos: "對象助詞" },
                        { word: "영어를", reading: "yeongeo-reul", meaning: "英語", pos: "名詞+助詞" },
                        { word: "가르쳐 줬어요.", reading: "gareuchyeo jwotseoyo", meaning: "教了", pos: "動詞片語(過去)" },
                        { word: "학교에서", reading: "hakgyo-eseo", meaning: "在學校", pos: "場所" },
                        { word: "가르칩니다.", reading: "gareuchimnida", meaning: "教", pos: "動詞" }
                    ]
                },
                {
                    id: 364,
                    targetText: "백화점에 쇼핑하러 갈 거예요. 학교까지 지하철로 갑니다.",
                    sourceText: "打算去百貨公司購物。搭地鐵去學校。",
                    roman: "Baekhwajeom-e syopinghareo gal geoyeyo. Hakgyo-kkaji jihacheol-lo gamnida.",
                    learningTarget: {
                        ko: "가다",
                        zh: "去"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가다 (去)",
                        content: "1. <b>目的：</b>V-러 가다 (為了做...而去)。<br>2. <b>未來式：</b>V-(으)ㄹ 거예요 (將會...)。<br>3. <b>範圍：</b>N까지 (到...為止)。"
                    },
                    segments: [
                        { word: "백화점에", reading: "baekhwajeom-e", meaning: "去百貨公司", pos: "目的地" },
                        { word: "쇼핑하러", reading: "syopinghareo", meaning: "為了購物", pos: "目的連接" },
                        { word: "갈 거예요.", reading: "gal geoyeyo", meaning: "將會去", pos: "未來式" },
                        { word: "학교까지", reading: "hakgyo-kkaji", meaning: "到學校", pos: "地點+助詞" },
                        { word: "지하철로", reading: "jihacheol-lo", meaning: "搭地鐵", pos: "手段助詞" },
                        { word: "갑니다.", reading: "gamnida", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 365,
                    targetText: "아침 7시에 일어났어요. 일찍 일어나서 조금 힘드네요.",
                    sourceText: "早上七點起床了。起得早，有點累呢。",
                    roman: "Achim ilgop si-e ireonatseoyo. Iljjik ireonaseo jogeum himdeu neyo.",
                    learningTarget: {
                        ko: "일어나다",
                        zh: "起床"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "일어나다 (起床)",
                        content: "1. <b>時間：</b>N 시에 (在 N 點)。<br>2. <b>原因：</b>V-아/어서 (因為...所以...)。<br>3. <b>感嘆：</b>V-네요 (真是...啊/呢)。"
                    },
                    segments: [
                        { word: "아침", reading: "achim", meaning: "早上", pos: "名詞" },
                        { word: "7시에", reading: "ilgop si-e", meaning: "在七點", pos: "時間詞" },
                        { word: "일어났어요.", reading: "ireonatseoyo", meaning: "起床了", pos: "動詞(過去)" },
                        { word: "일찍", reading: "iljjik", meaning: "早", pos: "副詞" },
                        { word: "일어나서", reading: "ireonaseo", meaning: "因為起床", pos: "動詞+連接" },
                        { word: "조금", reading: "jogeum", meaning: "稍微", pos: "副詞" },
                        { word: "힘드네요.", reading: "himdeu neyo", meaning: "累呢", pos: "形容詞+語尾" }
                    ]
                },
                {
                    id: 366,
                    targetText: "어젯밤에 늦게 잤어요. 매일 밤 열 시에 잠이 잡니다.",
                    sourceText: "昨晚睡得很晚。每天晚上十點睡覺。",
                    roman: "Eojetbam-e neutge jasseoyo. Maeil bam yeol si-e jam-i jamnida.",
                    learningTarget: {
                        ko: "자다",
                        zh: "睡覺"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "자다 (睡覺)",
                        content: "1. <b>時間：</b>N에 (在時間)。<br>2. <b>副詞：</b>늦게 (晚地)。<br>3. <b>慣用：</b>잠이 자다 (睡覺)。"
                    },
                    segments: [
                        { word: "어젯밤에", reading: "eojetbam-e", meaning: "在昨晚", pos: "時間詞" },
                        { word: "늦게", reading: "neutge", meaning: "晚地", pos: "副詞" },
                        { word: "잤어요.", reading: "jasseoyo", meaning: "睡了", pos: "動詞(過去)" },
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "밤", reading: "bam", meaning: "晚上", pos: "名詞" },
                        { word: "열 시에", reading: "yeol si-e", meaning: "在十點", pos: "時間詞" },
                        { word: "잠이", reading: "jam-i", meaning: "覺", pos: "名詞+助詞" },
                        { word: "잡니다.", reading: "jamnida", meaning: "睡", pos: "動詞" }
                    ]
                },
                {
                    id: 367,
                    targetText: "친구 생일 케이크를 직접 만들었어요. 지금 된장찌개를 만듭니다.",
                    sourceText: "親自做了朋友的生日蛋糕。正在製作大醬湯。",
                    roman: "Chingu saengil keikeu-reul jikjeop mandeureosseoyo. Jigeum doenjangjjigae-reul mandeumnida.",
                    learningTarget: {
                        ko: "만들다",
                        zh: "製作"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "만들다 (製作)",
                        content: "1. <b>副詞：</b>직접 (親自)。<br>2. <b>不規則：</b>ㄹ不規則 (만들다 ➝ 만듭니다)。"
                    },
                    segments: [
                        { word: "친구", reading: "chingu", meaning: "朋友", pos: "名詞" },
                        { word: "생일", reading: "saengil", meaning: "生日", pos: "名詞" },
                        { word: "케이크를", reading: "keikeu-reul", meaning: "蛋糕", pos: "名詞+助詞" },
                        { word: "직접", reading: "jikjeop", meaning: "親自", pos: "副詞" },
                        { word: "만들었어요.", reading: "mandeureosseoyo", meaning: "製作了", pos: "動詞(過去)" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "된장찌개를", reading: "doenjangjjigae-reul", meaning: "大醬湯", pos: "名詞+助詞" },
                        { word: "만듭니다.", reading: "mandeumnida", meaning: "製作", pos: "動詞" }
                    ]
                },
                {
                    id: 368,
                    targetText: "비행기를 타 본 적이 없어요. 요즘 버스를 타고 회사에 갑니다.",
                    sourceText: "沒有搭過飛機。最近搭公車去公司。",
                    roman: "Bihaenggi-reul ta bon jeog-i eopseoyo. Yojeum beoseu-reul tago hoesa-e gamnida.",
                    learningTarget: {
                        ko: "타다",
                        zh: "搭乘"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "타다 (搭乘)",
                        content: "1. <b>經驗：</b>V-아/어 본 적이 없다 (沒有做過...)。<br>2. <b>順序：</b>V-고 (做了...然後...)。"
                    },
                    segments: [
                        { word: "비행기를", reading: "bihaenggi-reul", meaning: "飛機", pos: "名詞+助詞" },
                        { word: "타 본 적이", reading: "ta bon jeog-i", meaning: "搭過的經驗", pos: "動詞片語" },
                        { word: "없어요.", reading: "eopseoyo", meaning: "沒有", pos: "形容詞" },
                        { word: "요즘", reading: "yojeum", meaning: "最近", pos: "時間詞" },
                        { word: "버스를", reading: "beoseu-reul", meaning: "公車", pos: "名詞+助詞" },
                        { word: "타고", reading: "tago", meaning: "搭乘後", pos: "動詞+連接" },
                        { word: "회사에", reading: "hoesa-e", meaning: "去公司", pos: "目的地" },
                        { word: "갑니다.", reading: "gamnida", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 369,
                    targetText: "더우니까 시원한 물을 마시세요. 저는 아침마다 우유를 마십니다.",
                    sourceText: "因為很熱，請喝涼水。我每天早上喝牛奶。",
                    roman: "Deounikka siwonhan mur-eul masiseyo. Jeo-neun achimmada uyu-reul masimnida.",
                    learningTarget: {
                        ko: "마시다",
                        zh: "喝"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마시다 (喝)",
                        content: "1. <b>原因與請求：</b>V-(으)니까 (因為...) + V-(으)세요 (請...)。<br>2. <b>頻率：</b>N마다 (每 N)。"
                    },
                    segments: [
                        { word: "더우니까", reading: "deounikka", meaning: "因為熱", pos: "形容詞+連接" },
                        { word: "시원한", reading: "siwonhan", meaning: "涼爽的", pos: "形容詞修飾" },
                        { word: "물을", reading: "mur-eul", meaning: "水", pos: "名詞+助詞" },
                        { word: "마시세요.", reading: "masiseyo", meaning: "請喝", pos: "請求句" },
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "아침마다", reading: "achimmada", meaning: "每天早上", pos: "時間詞" },
                        { word: "우유를", reading: "uyu-reul", meaning: "牛奶", pos: "名詞+助詞" },
                        { word: "마십니다.", reading: "masimnida", meaning: "喝", pos: "動詞" }
                    ]
                },
                {
                    id: 370,
                    targetText: "공원에서 혼자 놀고 싶지 않아요. 친구들과 학교 운동장에서 놀았어요.",
                    sourceText: "不想一個人在公園玩。和朋友們在學校運動場玩了。",
                    roman: "Gongwon-eseo honja nolgo sipji anayo. Chingu-deulgwa hakgyo undongjang-eseo norasseoyo.",
                    learningTarget: {
                        ko: "놀다",
                        zh: "玩"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "놀다 (玩)",
                        content: "1. <b>否定願望：</b>V-고 싶지 않다 (不想做...)。<br>2. <b>地點：</b>N에서 (在...做動作)。"
                    },
                    segments: [
                        { word: "공원에서", reading: "gongwon-eseo", meaning: "在公園", pos: "場所" },
                        { word: "혼자", reading: "honja", meaning: "獨自", pos: "副詞" },
                        { word: "놀고 싶지 않아요.", reading: "nolgo sipji anayo", meaning: "不想玩", pos: "否定願望" },
                        { word: "친구들과", reading: "chingu-deulgwa", meaning: "和朋友們", pos: "名詞+助詞" },
                        { word: "학교", reading: "hakgyo", meaning: "學校", pos: "名詞" },
                        { word: "운동장에서", reading: "undongjang-eseo", meaning: "在運動場", pos: "場所" },
                        { word: "놀았어요.", reading: "norasseoyo", meaning: "玩了", pos: "動詞(過去)" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "2. 狀態變化與交易",
            sentences: [
                {
                    id: 371,
                    targetText: "내일까지 숙제를 끝내야 합니다. 이것만 끝내고 가겠습니다.",
                    sourceText: "明天前必須完成作業。我會完成這個就走。",
                    roman: "Naeil-kkaji sukje-reul kkeutnaeya hamnida. Igeos-man kkeutnaego gagesseumnida.",
                    learningTarget: {
                        ko: "끝내다",
                        zh: "完成"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "끝내다 (完成)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須做...)。<br>2. <b>範圍與順序：</b>N까지 (到...為止)；V-고 (做了...然後...)."
                    },
                    segments: [
                        { word: "내일까지", reading: "naeil-kkaji", meaning: "到明天為止", pos: "時間+助詞" },
                        { word: "숙제를", reading: "sukje-reul", meaning: "作業", pos: "名詞+助詞" },
                        { word: "끝내야 합니다.", reading: "kkeutnaeya hamnida", meaning: "必須完成", pos: "義務句" },
                        { word: "이것만", reading: "igeos-man", meaning: "只有這個", pos: "代名詞+助詞" },
                        { word: "끝내고", reading: "kkeutnaego", meaning: "完成後", pos: "動詞+連接" },
                        { word: "가겠습니다.", reading: "gagesseumnida", meaning: "將會走", pos: "意志句" }
                    ]
                },
                {
                    id: 372,
                    targetText: "친구를 오랫동안 기다렸어요. 얼마나 기다려야 돼요?",
                    sourceText: "等朋友等了很久。需要等多久呢？",
                    roman: "Chingu-reul oraetdongan gidaryeosseoyo. Eolmana gidaryeoya dwaeyo?",
                    learningTarget: {
                        ko: "기다리다",
                        zh: "等待"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "기다리다 (等待)",
                        content: "1. <b>期間：</b>N 동안 (在...期間)。<br>2. <b>疑問與義務：</b>얼마나 (多久)；V-아/어야 되다 (必須...)."
                    },
                    segments: [
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "오랫동안", reading: "oraetdongan", meaning: "很長時間", pos: "時間副詞" },
                        { word: "기다렸어요.", reading: "gidaryeosseoyo", meaning: "等待了", pos: "動詞(過去)" },
                        { word: "얼마나", reading: "eolmana", meaning: "多久/多少", pos: "疑問詞" },
                        { word: "기다려야", reading: "gidaryeoya", meaning: "必須等待", pos: "動詞+連接" },
                        { word: "돼요?", reading: "dwaeyo", meaning: "可以嗎/必須嗎", pos: "疑問句" }
                    ]
                },
                {
                    id: 373,
                    targetText: "아이들이 신나게 춤을 춥니다. 노래를 들으면서 춤춰요.",
                    sourceText: "孩子們興奮地跳舞。聽著歌跳舞。",
                    roman: "Aideur-i sinnake chum-eul chumnida. Norae-reul deureumyeonseo chumchwoyo.",
                    learningTarget: {
                        ko: "춤추다",
                        zh: "跳舞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "춤추다 (跳舞)",
                        content: "1. <b>副詞化：</b>A-게 (A地)。<br>2. <b>同時動作：</b>V-(으)면서 (一邊...一邊...)."
                    },
                    segments: [
                        { word: "아이들이", reading: "aideur-i", meaning: "孩子們", pos: "名詞+助詞" },
                        { word: "신나게", reading: "sinnage", meaning: "興奮地", pos: "副詞化" },
                        { word: "춤을", reading: "chum-eul", meaning: "舞", pos: "名詞+助詞" },
                        { word: "춥니다.", reading: "chumnida", meaning: "跳", pos: "動詞" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "들으면서", reading: "deureumyeonseo", meaning: "一邊聽", pos: "動詞+連接" },
                        { word: "춤춰요.", reading: "chumchwoyo", meaning: "跳舞", pos: "動詞" }
                    ]
                },
                {
                    id: 374,
                    targetText: "집에 들어오면 외투를 벗으세요. 신발을 벗고 들어가야 합니다.",
                    sourceText: "進家門請脫掉外套。必須脫鞋才能進去。",
                    roman: "Jib-e deureo-omyeon oetu-reul beotseuseyo. Sinbar-eul beotgo deureogaya hamnida.",
                    learningTarget: {
                        ko: "벗다",
                        zh: "脫掉"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "벗다 (脫掉)",
                        content: "1. <b>條件與請求：</b>V-(으)면 (如果...) + V-(으)세요 (請...)。<br>2. <b>順序與義務：</b>V-고 (然後) + V-아/어야 하다 (必須...)."
                    },
                    segments: [
                        { word: "집에", reading: "jib-e", meaning: "進家門", pos: "目的地" },
                        { word: "들어오면", reading: "deureo-omyeon", meaning: "如果進來", pos: "動詞+條件" },
                        { word: "외투를", reading: "oetu-reul", meaning: "外套", pos: "名詞+助詞" },
                        { word: "벗으세요.", reading: "beotseuseyo", meaning: "請脫掉", pos: "請求句" },
                        { word: "신발을", reading: "sinbar-eul", meaning: "鞋子", pos: "名詞+助詞" },
                        { word: "벗고", reading: "beotgo", meaning: "脫掉並", pos: "動詞+連接" },
                        { word: "들어가야 합니다.", reading: "deureogaya hamnida", meaning: "必須進去", pos: "義務句" }
                    ]
                },
                {
                    id: 375,
                    targetText: "영화는 10분 후에 끝날 거예요. 수업이 모두 끝났습니다.",
                    sourceText: "電影將在10分鐘後結束。課程全部結束了。",
                    roman: "Yeonghwa-neun sip-bun hu-e kkeutnal geoyeyo. Sueob-i modu kkeutnatseumnida.",
                    learningTarget: {
                        ko: "끝나다",
                        zh: "結束"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "끝나다 (結束)",
                        content: "1. <b>未來推測：</b>V-(으)ㄹ 거예요 (將會...)。<br>2. <b>時間：</b>N 후에 (在...之後)。<br>3. <b>副詞：</b>모두 (全部)。"
                    },
                    segments: [
                        { word: "영화는", reading: "yeonghwa-neun", meaning: "電影", pos: "名詞+助詞" },
                        { word: "10분", reading: "sip-bun", meaning: "10分", pos: "時間詞" },
                        { word: "후에", reading: "hu-e", meaning: "之後", pos: "時間詞" },
                        { word: "끝날 거예요.", reading: "kkeutnal geoyeyo", meaning: "將會結束", pos: "未來式" },
                        { word: "수업이", reading: "sueob-i", meaning: "課程", pos: "名詞+助詞" },
                        { word: "모두", reading: "modu", meaning: "全部", pos: "副詞" },
                        { word: "끝났습니다.", reading: "kkeutnatseumnida", meaning: "結束了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 376,
                    targetText: "그 단어의 뜻은 저도 모릅니다. 그 사람에 대해서는 잘 모릅니다.",
                    sourceText: "那個單字的意思我也不知道。我對那個人不太了解。",
                    roman: "Geu dan-eo-ui tteus-eun jeo-do moreumnida. Geu saram-e daehaeseo-neun jal moreumnida.",
                    learningTarget: {
                        ko: "모르다",
                        zh: "不知道"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "모르다 (不知道)",
                        content: "1. <b>所有格與強調：</b>N의 N (N 的 N)；N도 (也)。<br>2. <b>主題：</b>N에 대해서 (關於 N)。"
                    },
                    segments: [
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "단어의", reading: "dan-eo-ui", meaning: "單字的", pos: "名詞+助詞" },
                        { word: "뜻은", reading: "tteus-eun", meaning: "意思", pos: "名詞+助詞" },
                        { word: "저도", reading: "jeo-do", meaning: "我也", pos: "代名詞+助詞" },
                        { word: "모릅니다.", reading: "moreumnida", meaning: "不知道", pos: "動詞" },
                        { word: "사람에", reading: "saram-e", meaning: "人", pos: "名詞+助詞" },
                        { word: "대해서는", reading: "daehaeseo-neun", meaning: "關於", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好/很", pos: "副詞" }
                    ]
                },
                {
                    id: 377,
                    targetText: "우리는 어제 재미있는 이야기를 많이 했어요. 카페에서 이야기합시다.",
                    sourceText: "我們昨天聊了很多有趣的故事。我們在咖啡廳聊聊天吧。",
                    roman: "Uri-neun eoje jaemiinneun iyagi-reul mani haesseoyo. Kape-eseo iyagihapsida.",
                    learningTarget: {
                        ko: "이야기하다",
                        zh: "說話/談話"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "이야기하다 (說話、談話)",
                        content: "1. <b>修飾：</b>V-는 N (正在做/有趣的 N)。<br>2. <b>地點：</b>N에서 (在...做動作)。<br>3. <b>勸誘：</b>V-ㅂ시다 (我們一起...吧)。"
                    },
                    segments: [
                        { word: "우리는", reading: "uri-neun", meaning: "我們", pos: "代名詞+助詞" },
                        { word: "어제", reading: "eoje", meaning: "昨天", pos: "時間詞" },
                        { word: "재미있는", reading: "jaemiinneun", meaning: "有趣的", pos: "形容詞修飾" },
                        { word: "이야기를", reading: "iyagi-reul", meaning: "談話", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "했어요.", reading: "haesseoyo", meaning: "做了", pos: "動詞(過去)" },
                        { word: "카페에서", reading: "kape-eseo", meaning: "在咖啡廳", pos: "場所" },
                        { word: "이야기합시다.", reading: "iyagihapsida", meaning: "聊聊天吧", pos: "動詞+勸誘句" }
                    ]
                },
                {
                    id: 378,
                    targetText: "운전을 배우는 데 시간이 많이 걸려요. 한 시간 정도 걸릴 것 같습니다.",
                    sourceText: "學開車花費很多時間。好像會花費大約一小時。",
                    roman: "Unjeonhaneun de sigan-i mani geollyeoyo. Han sigan jeongdo geollil geos gatseumnida.",
                    learningTarget: {
                        ko: "걸리다",
                        zh: "花費時間"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "걸리다 (花費時間)",
                        content: "1. <b>時間/資源花費：</b>V-는 데 걸리다 (做...花費時間)。<br>2. <b>推測：</b>V-(으)ㄹ 것 같다 (好像會...)。"
                    },
                    segments: [
                        { word: "운전을", reading: "unjeon-eul", meaning: "開車", pos: "名詞+助詞" },
                        { word: "배우는 데", reading: "baeuneun de", meaning: "學的時候", pos: "動詞名詞化" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "걸려요.", reading: "geollyeoyo", meaning: "花費", pos: "動詞" },
                        { word: "한 시간", reading: "han sigan", meaning: "一小時", pos: "時間詞" },
                        { word: "정도", reading: "jeongdo", meaning: "左右/程度", pos: "名詞" },
                        { word: "걸릴 것 같습니다.", reading: "geollil geos gatseumnida", meaning: "好像會花費", pos: "推測句型" }
                    ]
                },
                {
                    id: 379,
                    targetText: "오늘 무슨 옷을 입을까요? 치마는 잘 안 입습니다.",
                    sourceText: "今天穿什麼衣服好呢？不常穿裙子。",
                    roman: "Oneul museun os-eul ibeul kkayo? Chima-neun jal an ipseumnida.",
                    learningTarget: {
                        ko: "입다",
                        zh: "穿"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "입다 (穿)",
                        content: "1. <b>疑問與提議：</b>V-(으)ㄹ까요? (穿什麼好呢？)。<br>2. <b>否定：</b>안 V (不.../沒...)。"
                    },
                    segments: [
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "무슨", reading: "museun", meaning: "什麼", pos: "疑問冠形詞" },
                        { word: "옷을", reading: "os-eul", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "입을까요?", reading: "ibeul kkayo", meaning: "穿什麼好呢", pos: "疑問句" },
                        { word: "치마는", reading: "chima-neun", meaning: "裙子", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好/常", pos: "副詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "입습니다.", reading: "ipseumnida", meaning: "穿", pos: "動詞" }
                    ]
                },
                {
                    id: 380,
                    targetText: "건강을 위해서 매일 30분씩 걸어요. 버스 정류장까지 걸어서 갑니다.",
                    sourceText: "為了健康每天走30分鐘。走路到公車站。",
                    roman: "Geongang-eul wihaeseo maeil samsip-bun-ssik georeoyo. Beoseu jeongnyujang-kkaji georeoseo gamnida.",
                    learningTarget: {
                        ko: "걷다",
                        zh: "走路"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "걷다 (走路)",
                        content: "1. <b>目的：</b>N을/를 위해 (為了 N)。<br>2. <b>頻率：</b>N씩 (每 N)。<br>3. <b>不規則：</b>ㄷ不規則 (걷다 ➝ 걸어서)。"
                    },
                    segments: [
                        { word: "건강을", reading: "geongang-eul", meaning: "健康", pos: "名詞+助詞" },
                        { word: "위해서", reading: "wihaeseo", meaning: "為了", pos: "文法助詞" },
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "30분씩", reading: "samsip-bun-ssik", meaning: "每 30 分鐘", pos: "數量詞" },
                        { word: "걸어요.", reading: "georeoyo", meaning: "走路", pos: "動詞" },
                        { word: "버스", reading: "beoseu", meaning: "公車", pos: "名詞" },
                        { word: "정류장까지", reading: "jeongnyujang-kkaji", meaning: "到公車站", pos: "地點+助詞" },
                        { word: "걸어서", reading: "georeoseo", meaning: "走路然後", pos: "動詞+連接" },
                        { word: "갑니다.", reading: "gamnida", meaning: "去", pos: "動詞" }
                    ]
                },
                {
                    id: 381,
                    targetText: "추우니까 창문을 닫아 주세요. 주말에는 늦게 가게를 닫습니다.",
                    sourceText: "因為很冷，請幫我把窗戶關上。週末很晚才關店。",
                    roman: "Chuunikka changmun-eul dada juseyo. Jumal-eneun neutge gage-reul datseumnida.",
                    learningTarget: {
                        ko: "닫다",
                        zh: "關閉"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "닫다 (關閉)",
                        content: "1. <b>原因與請求：</b>V-(으)니까 (因為...) + V-아/어 주다 (請...)。<br>2. <b>時間：</b>늦게 (晚地) + N에 (在時間)。"
                    },
                    segments: [
                        { word: "추우니까", reading: "chuunikka", meaning: "因為冷", pos: "形容詞+連接" },
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "닫아 주세요.", reading: "dada juseyo", meaning: "請關上", pos: "請求句" },
                        { word: "주말에는", reading: "jumal-eneun", meaning: "在週末", pos: "時間+助詞" },
                        { word: "늦게", reading: "neutge", meaning: "晚地", pos: "副詞" },
                        { word: "가게를", reading: "gage-reul", meaning: "店", pos: "名詞+助詞" },
                        { word: "닫습니다.", reading: "datseumnida", meaning: "關閉", pos: "動詞" }
                    ]
                },
                {
                    id: 382,
                    targetText: "일이 힘들어서 회사를 그만두기로 결정했어요. 오랫동안 다니던 회사를 그만두었습니다.",
                    sourceText: "因為工作太辛苦，所以決定辭職了。我辭掉了長期以來一直在上的公司。",
                    roman: "Ir-i himdeureoseo hoesa-reul geumandugiro gyeoljeonghaesseoyo. Oraetdongan danideon hoesa-reul geumandueotseumnida.",
                    learningTarget: {
                        ko: "그만두다",
                        zh: "停止/辭職"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "그만두다 (停止、辭職)",
                        content: "1. <b>原因與決定：</b>V-아/어서 (因為...) + V-기로 하다 (決定做...)。<br>2. <b>修飾：</b>V-던 N (過去持續做...的 N)。"
                    },
                    segments: [
                        { word: "일이", reading: "ir-i", meaning: "工作", pos: "名詞+助詞" },
                        { word: "힘들어서", reading: "himdeureoseo", meaning: "因為辛苦", pos: "形容詞+連接" },
                        { word: "회사를", reading: "hoesa-reul", meaning: "公司", pos: "名詞+助詞" },
                        { word: "그만두기로", reading: "geumandugiro", meaning: "決定辭職", pos: "動詞+連接" },
                        { word: "결정했어요.", reading: "gyeoljeonghaesseoyo", meaning: "決定了", pos: "動詞(過去)" },
                        { word: "오랫동안", reading: "oraetdongan", meaning: "很長時間", pos: "時間副詞" },
                        { word: "다니던", reading: "danideon", meaning: " 다니던 (上/通勤的)", pos: "動詞修飾" },
                        { word: "회사를", reading: "hoesa-reul", meaning: "公司", pos: "名詞+助詞" },
                        { word: "그만두었습니다.", reading: "geumandueotseumnida", meaning: "辭掉了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 383,
                    targetText: "산 정상에서 바다가 아주 잘 보였어요. 예쁜 경치가 보이면 내려서 구경합니다.",
                    sourceText: "在山頂看得很清楚海邊。看到美麗的景色就會下車觀賞。",
                    roman: "San jeongsang-eseo bada-ga aju jal boyeosseoyo. Yeppeun gyeongchi-ga boimyeon naeryeoseo gugyeonghamnida.",
                    learningTarget: {
                        ko: "보이다",
                        zh: "被看見"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "보이다 (被看見)",
                        content: "1. <b>動詞：</b>보이다 (被動/能看見)；구경하다 (觀賞)。<br>2. <b>條件與順序：</b>V-(으)면 (如果...) + V-아/어서 (然後)。"
                    },
                    segments: [
                        { word: "산", reading: "san", meaning: "山", pos: "名詞" },
                        { word: "정상에서", reading: "jeongsang-eseo", meaning: "在山頂", pos: "場所" },
                        { word: "바다가", reading: "bada-ga", meaning: "海", pos: "名詞+助詞" },
                        { word: "아주", reading: "aju", meaning: "非常", pos: "副詞" },
                        { word: "잘", reading: "jal", meaning: "好", pos: "副詞" },
                        { word: "보였어요.", reading: "boyeosseoyo", meaning: "被看見了", pos: "動詞(過去)" },
                        { word: "예쁜", reading: "yeppeun", meaning: "美麗的", pos: "形容詞修飾" },
                        { word: "경치가", reading: "gyeongchi-ga", meaning: "景色", pos: "名詞+助詞" },
                        { word: "보이면", reading: "boimyeon", meaning: "如果看見", pos: "動詞+條件" },
                        { word: "내려서", reading: "naeryeoseo", meaning: "下車後", pos: "動詞+連接" },
                        { word: "구경합니다.", reading: "gugyeonghamnida", meaning: "觀賞", pos: "動詞" }
                    ]
                },
                {
                    id: 384,
                    targetText: "한국말을 조금 할 줄 알아요. 한국의 역사에 대해서 잘 알 수 있습니다.",
                    sourceText: "我會說一點韓語。可以很好地了解韓國的歷史。",
                    roman: "Hangukmal-eul jogeum hal jul arayo. Hangug-ui yeoksa-e daehaeseo jal al su itseumnida.",
                    learningTarget: {
                        ko: "알다",
                        zh: "知道"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "알다 (知道)",
                        content: "1. <b>能力與技能：</b>V-(으)ㄹ 줄 알다 (會做某事/有能力)。<br>2. <b>可能：</b>V-(으)ㄹ 수 있다 (可以...)。<br>3. <b>主題：</b>N에 대해서 (關於 N)。"
                    },
                    segments: [
                        { word: "한국말을", reading: "hangukmal-eul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "조금", reading: "jogeum", meaning: "一點", pos: "副詞" },
                        { word: "할 줄 알아요.", reading: "hal jul arayo", meaning: "會做/說", pos: "動詞片語" },
                        { word: "한국의", reading: "hangug-ui", meaning: "韓國的", pos: "名詞+助詞" },
                        { word: "역사에", reading: "yeoksa-e", meaning: "歷史", pos: "名詞+助詞" },
                        { word: "대해서", reading: "daehaeseo", meaning: "關於", pos: "文法助詞" },
                        { word: "잘", reading: "jal", meaning: "好地/很", pos: "副詞" },
                        { word: "알 수 있습니다.", reading: "al su itseumnida", meaning: "可以知道/了解", pos: "可能形" }
                    ]
                },
                {
                    id: 385,
                    targetText: "친구가 사용하던 책을 인터넷에 팔았어요. 여기서는 전자제품은 팔지 않습니다.",
                    sourceText: "朋友把使用過的書在網路上賣了。這裡不賣電子產品。",
                    roman: "Chingu-ga sayonghadeon chaeg-eul inteones-e parasseoyo. Yeogiseo-neun jeonjajepum-eun palji anseumnida.",
                    learningTarget: {
                        ko: "팔다",
                        zh: "賣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "팔다 (賣)",
                        content: "1. <b>過去持續：</b>V-던 N (過去持續做...的 N)。<br>2. <b>地點：</b>N에 (在...上)。<br>3. <b>否定：</b>V-지 않다 (不... / 沒做...)."
                    },
                    segments: [
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "사용하던", reading: "sayonghadeon", meaning: "使用過的", pos: "動詞修飾" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "인터넷에", reading: "inteones-e", meaning: "在網路", pos: "地點" },
                        { word: "팔았어요.", reading: "parasseoyo", meaning: "賣了", pos: "動詞(過去)" },
                        { word: "여기서는", reading: "yeogiseo-neun", meaning: "在這裡", pos: "場所+助詞" },
                        { word: "전자제품은", reading: "jeonjajepum-eun", meaning: "電子產品", pos: "名詞+助詞" },
                        { word: "팔지 않습니다.", reading: "palji anseumnida", meaning: "不賣", pos: "否定句" }
                    ]
                },
                {
                    id: 386,
                    targetText: "너무 무리하지 말고 잠깐 쉬세요. 오늘은 피곤해서 집에서 쉽니다.",
                    sourceText: "不要太操勞，請休息一下。今天因為太累，所以在家休息。",
                    roman: "Neomu murihaji malgo jamkkan swiseyo. Oneul-eun pigonhaeseo jib-eseo swimnida.",
                    learningTarget: {
                        ko: "쉬다",
                        zh: "休息"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "쉬다 (休息)",
                        content: "1. <b>勸阻：</b>V-지 말고 (不要做...)。<br>2. <b>副詞：</b>잠깐 (暫時)。<br>3. <b>原因：</b>V-아/어서 (因為...所以...)."
                    },
                    segments: [
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "무리하지", reading: "murihaji", meaning: "操勞", pos: "動詞" },
                        { word: "말고", reading: "malgo", meaning: "不要", pos: "連接語尾" },
                        { word: "잠깐", reading: "jamkkan", meaning: "暫時", pos: "副詞" },
                        { word: "쉬세요.", reading: "swiseyo", meaning: "請休息", pos: "請求句" },
                        { word: "오늘은", reading: "oneul-eun", meaning: "今天", pos: "時間+助詞" },
                        { word: "피곤해서", reading: "pigonhaeseo", meaning: "因為累", pos: "形容詞+連接" },
                        { word: "집에서", reading: "jib-eseo", meaning: "在家", pos: "場所" },
                        { word: "쉽니다.", reading: "swimnida", meaning: "休息", pos: "動詞" }
                    ]
                },
                {
                    id: 387,
                    targetText: "가게 문을 일찍 열었어요. 창문을 열면 바람이 잘 통할 거예요.",
                    sourceText: "很早開了店門。如果打開窗戶，空氣會流通得很好。",
                    roman: "Gage mun-eul iljjik yeoreosseoyo. Changmun-eul yeolmyeon baram-i jal tonghal geoyeyo.",
                    learningTarget: {
                        ko: "열다",
                        zh: "打開"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "열다 (打開)",
                        content: "1. <b>副詞：</b>일찍 (早地)。<br>2. <b>條件與推測：</b>V-(으)면 (如果...) + V-(으)ㄹ 거예요 (將會...)。"
                    },
                    segments: [
                        { word: "가게", reading: "gage", meaning: "店", pos: "名詞" },
                        { word: "문을", reading: "mun-eul", meaning: "門", pos: "名詞+助詞" },
                        { word: "일찍", reading: "iljjik", meaning: "早地", pos: "副詞" },
                        { word: "열었어요.", reading: "yeoreosseoyo", meaning: "開了", pos: "動詞(過去)" },
                        { word: "창문을", reading: "changmun-eul", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "열면", reading: "yeolmyeon", meaning: "如果開", pos: "動詞+條件" },
                        { word: "바람이", reading: "baram-i", meaning: "風", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好", pos: "副詞" },
                        { word: "통할 거예요.", reading: "tonghal geoyeyo", meaning: "將會流通", pos: "未來式" }
                    ]
                },
                {
                    id: 388,
                    targetText: "드디어 우리 가게가 내일부터 영업을 시작해요. 한국어를 시작한 지 한 달 됐어요.",
                    sourceText: "我們店終於從明天開始營業了。開始學韓語已經一個月了。",
                    roman: "Deudieo uri gage-ga naeil-buteo yeong-eob-eul sijakhaeyo. Hangugeo-reul sijakhan ji han dal dwaesseoyo.",
                    learningTarget: {
                        ko: "시작하다",
                        zh: "開始"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "시작하다 (開始)",
                        content: "1. <b>時間起點：</b>N부터 (從 N 開始)。<br>2. <b>持續時間：</b>V-(으)ㄴ 지 N 되다 (做...已經 N 久了)。"
                    },
                    segments: [
                        { word: "드디어", reading: "deudieo", meaning: "終於", pos: "副詞" },
                        { word: "우리", reading: "uri", meaning: "我們", pos: "代名詞" },
                        { word: "가게가", reading: "gage-ga", meaning: "店", pos: "名詞+助詞" },
                        { word: "내일부터", reading: "naeil-buteo", meaning: "從明天開始", pos: "時間+助詞" },
                        { word: "영업을", reading: "yeong-eob-eul", meaning: "營業", pos: "名詞+助詞" },
                        { word: "시작해요.", reading: "sijakhaeyo", meaning: "開始", pos: "動詞" },
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "시작한 지", reading: "sijakhan ji", meaning: "開始以來", pos: "動詞片語" },
                        { word: "한 달", reading: "han dal", meaning: "一個月", pos: "時間詞" },
                        { word: "됐어요.", reading: "dwaesseoyo", meaning: "到了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 389,
                    targetText: "운동할 때는 운동화를 신는 것이 좋아요. 운동화를 신어 봐도 돼요?",
                    sourceText: "運動時穿運動鞋比較好。可以試穿運動鞋嗎？",
                    roman: "Undonghal ttae-neun undonghwa-reul sinneun geosi joayo. Undonghwa-reul sineo bwado dwaeyo?",
                    learningTarget: {
                        ko: "신다",
                        zh: "穿鞋"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "신다 (穿鞋)",
                        content: "1. <b>建議：</b>V-는 것이 좋다 (做...比較好)。<br>2. <b>許可：</b>V-아/어도 되다 (可以...嗎)。<br>3. <b>嘗試：</b>V-아/어 보다 (試著做...)."
                    },
                    segments: [
                        { word: "운동할", reading: "undonghal", meaning: "運動的", pos: "動詞修飾" },
                        { word: "때는", reading: "ttae-neun", meaning: "時候", pos: "名詞+助詞" },
                        { word: "운동화를", reading: "undonghwa-reul", meaning: "運動鞋", pos: "名詞+助詞" },
                        { word: "신는 것이", reading: "sinneun geosi", meaning: "穿這件事", pos: "動名詞" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" },
                        { word: "신어 봐도", reading: "sineo bwado", meaning: "即使試穿", pos: "動詞+讓步" },
                        { word: "돼요?", reading: "dwaeyo", meaning: "可以嗎", pos: "疑問句" }
                    ]
                },
                {
                    id: 390,
                    targetText: "시장에서 싱싱한 과일을 사 왔어요. 바지와 치마를 삽니다.",
                    sourceText: "從市場買了新鮮的水果回來。買褲子和裙子。",
                    roman: "Sijang-eseo singsinghan gwair-eul sa wasseoyo. Baji-wa chima-reul samnida.",
                    learningTarget: {
                        ko: "사다",
                        zh: "買"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사다 (買)",
                        content: "1. <b>場所：</b>N에서 (在...做動作)。<br>2. <b>狀態：</b>V-아/어 오다 (做了...回來)。<br>3. <b>並列：</b>N과/와 (和/跟)。"
                    },
                    segments: [
                        { word: "시장에서", reading: "sijang-eseo", meaning: "在市場", pos: "場所" },
                        { word: "싱싱한", reading: "singsinghan", meaning: "新鮮的", pos: "形容詞修飾" },
                        { word: "과일을", reading: "gwair-eul", meaning: "水果", pos: "名詞+助詞" },
                        { word: "사 왔어요.", reading: "sa wasseoyo", meaning: "買回來了", pos: "動詞片語" },
                        { word: "바지와", reading: "baji-wa", meaning: "褲子和", pos: "名詞+助詞" },
                        { word: "치마를", reading: "chima-reul", meaning: "裙子", pos: "名詞+助詞" },
                        { word: "삽니다.", reading: "samnida", meaning: "買", pos: "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "3. 狀態、情感與日常行為",
            sentences: [
                {
                    id: 391,
                    targetText: "너무 어두우니까 불을 켜 주세요. 다시 텔레비전을 켜 보세요.",
                    sourceText: "因為太暗了，請幫我開燈。請再試著把電視打開。",
                    roman: "Neomu eoduunikka bur-eul kyeo juseyo. Dasi tellebijeon-eul kyeo boseyo.",
                    learningTarget: {
                        ko: "켜다",
                        zh: "打開電源"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "켜다 (打開電源)",
                        content: "1. <b>原因與請求：</b>V-(으)니까 (因為...) + V-아/어 주다 (請幫我...)。<br>2. <b>嘗試：</b>V-아/어 보다 (試著做...)。"
                    },
                    segments: [
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "어두우니까", reading: "eoduunikka", meaning: "因為暗", pos: "形容詞+連接" },
                        { word: "불을", reading: "bur-eul", meaning: "燈", pos: "名詞+助詞" },
                        { word: "켜 주세요.", reading: "kyeo juseyo", meaning: "請打開", pos: "請求句" },
                        { word: "다시", reading: "dasi", meaning: "再/重新", pos: "副詞" },
                        { word: "텔레비전을", reading: "tellebijeon-eul", meaning: "電視", pos: "名詞+助詞" },
                        { word: "켜 보세요.", reading: "kyeo boseyo", meaning: "請試著打開", pos: "動詞片語" }
                    ]
                },
                {
                    id: 392,
                    targetText: "다음 역에서 지하철을 내리세요. 버스에서 내리면 바로 보일 겁니다.",
                    sourceText: "請在下一站下地鐵。一下公車就會馬上看到。",
                    roman: "Daeum yeog-eseo jihacheor-eul naeriseyo. Beoseu-eseo naerimyeon baro boil geomnida.",
                    learningTarget: {
                        ko: "내리다",
                        zh: "下來"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "내리다 (下來)",
                        content: "1. <b>請求：</b>V-(으)세요 (請...)。<br>2. <b>條件與推測：</b>V-(으)면 (如果...) + V-(으)ㄹ 겁니다 (將會...)."
                    },
                    segments: [
                        { word: "다음", reading: "daeum", meaning: "下一", pos: "名詞" },
                        { word: "역에서", reading: "yeog-eseo", meaning: "在車站", pos: "場所" },
                        { word: "지하철을", reading: "jihacheor-eul", meaning: "地鐵", pos: "名詞+助詞" },
                        { word: "내리세요.", reading: "naeriseyo", meaning: "請下", pos: "請求句" },
                        { word: "버스에서", reading: "beoseu-eseo", meaning: "從公車", pos: "場所" },
                        { word: "내리면", reading: "naerimyeon", meaning: "如果下車", pos: "動詞+條件" },
                        { word: "바로", reading: "baro", meaning: "馬上", pos: "副詞" },
                        { word: "보일 겁니다.", reading: "boil geomnida", meaning: "將會被看到", pos: "未來式" }
                    ]
                },
                {
                    id: 393,
                    targetText: "오늘은 일이 많아서 운동은 안 될 것 같아요. 산에서는 인터넷이 안될 때도 있어요.",
                    sourceText: "今天工作很多，運動好像不行了。在山上也有收不到網路的時候。",
                    roman: "Oneur-eun ir-i manaseo undong-eun an doel geos gatayo. San-eseo-neun inteones-i an doel ttae-do isseoyo.",
                    learningTarget: {
                        ko: "안되다",
                        zh: "不行/沒成功"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "안되다 (不行、沒成功)",
                        content: "1. <b>否定推測：</b>V-(으)ㄹ 것 같다 (好像不行)。<br>2. <b>時候：</b>V-(으)ㄹ 때 (做...的時候) + 도 (也)。"
                    },
                    segments: [
                        { word: "오늘은", reading: "oneur-eun", meaning: "今天", pos: "時間+助詞" },
                        { word: "일이", reading: "ir-i", meaning: "工作", pos: "名詞+助詞" },
                        { word: "많아서", reading: "manaseo", meaning: "因為多", pos: "形容詞+連接" },
                        { word: "운동은", reading: "undong-eun", meaning: "運動", pos: "名詞+助詞" },
                        { word: "안 될 것 같아요.", reading: "an doel geos gatayo", meaning: "好像不行", pos: "否定推測" },
                        { word: "산에서는", reading: "san-eseo-neun", meaning: "在山上", pos: "場所+助詞" },
                        { word: "인터넷이", reading: "inteones-i", meaning: "網路", pos: "名詞+助詞" },
                        { word: "안될 때도", reading: "an doel ttae-do", meaning: "不行的時候也", pos: "動詞修飾+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 394,
                    targetText: "기차가 곧 출발하니까 자리에 앉으세요. 무리하지 말고 좀 앉으세요.",
                    sourceText: "火車馬上出發，請坐到位子上。不要太勉強，請坐一下。",
                    roman: "Gicha-ga got chulbalhanikka jari-e anjeuseyo. Murihaji malgo jom anjeuseyo.",
                    learningTarget: {
                        ko: "앉다",
                        zh: "坐"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "앉다 (坐)",
                        content: "1. <b>原因與請求：</b>V-(으)니까 (因為...) + V-(으)세요 (請...)。<br>2. <b>勸阻與請求：</b>V-지 말고 (不要做...) + 좀 (請稍微...)。"
                    },
                    segments: [
                        { word: "기차가", reading: "gicha-ga", meaning: "火車", pos: "名詞+助詞" },
                        { word: "곧", reading: "got", meaning: "馬上", pos: "副詞" },
                        { word: "출발하니까", reading: "chulbalhanikka", meaning: "因為出發", pos: "動詞+連接" },
                        { word: "자리에", reading: "jari-e", meaning: "在位子", pos: "地點" },
                        { word: "앉으세요.", reading: "anjeuseyo", meaning: "請坐", pos: "請求句" },
                        { word: "무리하지", reading: "murihaji", meaning: "勉強", pos: "動詞" },
                        { word: "말고", reading: "malgo", meaning: "不要", pos: "連接語尾" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" }
                    ]
                },
                {
                    id: 395,
                    targetText: "노래를 못해서 노래방에 잘 안 가요. 한국어를 잘 못합니다.",
                    sourceText: "因為不擅長唱歌，所以不常去KTV。不太擅長韓語。",
                    roman: "Norae-reul mothaeseo noraebang-e jal an gayo. Hangugeo-reul jal mothamnida.",
                    learningTarget: {
                        ko: "못하다",
                        zh: "不擅長/做不好"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "못하다 (不擅長、做不好)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>否定：</b>잘 안 V (不常做...)。"
                    },
                    segments: [
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "못해서", reading: "mothaeseo", meaning: "因為不擅長", pos: "動詞+連接" },
                        { word: "노래방에", reading: "noraebang-e", meaning: "去KTV", pos: "目的地" },
                        { word: "잘", reading: "jal", meaning: "好/常", pos: "副詞" },
                        { word: "안 가요.", reading: "an gayo", meaning: "不常去", pos: "否定句" },
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", pos: "副詞" },
                        { word: "못합니다.", reading: "mothamnida", meaning: "不擅長", pos: "動詞" }
                    ]
                },
                {
                    id: 396,
                    targetText: "기분이 안 좋을 때도 억지로 웃었어요. 웃는 모습이 너무 예쁩니다.",
                    sourceText: "心情不好的時候也勉強笑了。笑的樣子非常漂亮。",
                    roman: "Gibun-i an joeul ttae-do eokjiro useosseoyo. Unneun moseub-i neomu yeppeumnida.",
                    learningTarget: {
                        ko: "웃다",
                        zh: "笑"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "웃다 (笑)",
                        content: "1. <b>讓步：</b>V-(으)ㄹ 때도 (做...的時候也)。<br>2. <b>修飾：</b>V-는 N (正在做...的 N)。"
                    },
                    segments: [
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "안 좋을", reading: "an joeul", meaning: "不好的", pos: "否定形容詞修飾" },
                        { word: "때도", reading: "ttae-do", meaning: "時候也", pos: "名詞+助詞" },
                        { word: "억지로", reading: "eokjiro", meaning: "勉強地", pos: "副詞" },
                        { word: "웃었어요.", reading: "useosseoyo", meaning: "笑了", pos: "動詞(過去)" },
                        { word: "웃는", reading: "unneun", meaning: "笑的", pos: "動詞修飾" },
                        { word: "모습이", reading: "moseub-i", meaning: "樣子", pos: "名詞+助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "예쁩니다.", reading: "yeppeumnida", meaning: "漂亮", pos: "形容詞" }
                    ]
                },
                {
                    id: 397,
                    targetText: "한국에 혼자 산 지 3년 됐어요. 어렸을 때는 서울에서 살았어요.",
                    sourceText: "在韓國獨自生活已經三年了。小時候住在首爾。",
                    roman: "Hangug-e honja san ji sam nyeon dwaesseoyo. Eoryeosseul ttae-neun Seoul-eseo sarasseoyo.",
                    learningTarget: {
                        ko: "살다",
                        zh: "居住"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "살다 (居住)",
                        content: "1. <b>時間：</b>V-(으)ㄴ 지 N 되다 (做...已經 N 久了)。<br>2. <b>時間：</b>N-(으)ㄹ 때 (在...時候)。<br>3. <b>不規則：</b>ㄹ不規則 (살다 ➝ 살았어요)。"
                    },
                    segments: [
                        { word: "한국에", reading: "hangug-e", meaning: "在韓國", pos: "地點" },
                        { word: "혼자", reading: "honja", meaning: "獨自", pos: "副詞" },
                        { word: "산 지", reading: "san ji", meaning: "住以來", pos: "動詞片語" },
                        { word: "3년", reading: "sam nyeon", meaning: "三年", pos: "時間詞" },
                        { word: "됐어요.", reading: "dwaesseoyo", meaning: "到了", pos: "動詞(過去)" },
                        { word: "어렸을", reading: "eoryeosseul", meaning: "小時候", pos: "形容詞修飾" },
                        { word: "때는", reading: "ttae-neun", meaning: "時候", pos: "名詞+助詞" },
                        { word: "서울에서", reading: "seoul-eseo", meaning: "在首爾", pos: "場所" },
                        { word: "살았어요.", reading: "sarasseoyo", meaning: "居住了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 398,
                    targetText: "자기 전에 스마트폰을 끄고 잡니다. 나가기 전에 불을 껐는지 확인했어요.",
                    sourceText: "睡覺前會關掉手機睡覺。出門前確認了有沒有關燈。",
                    roman: "Jagi jeon-e seumateupon-eul kkeugo jamnida. Nagagi jeon-e bur-eul kkeotneunji hwaginhesseoyo.",
                    learningTarget: {
                        ko: "끄다",
                        zh: "關閉電源"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "끄다 (關閉電源)",
                        content: "1. <b>順序：</b>V-고 (做了...然後...)。<br>2. <b>時間：</b>V-기 전에 (在...之前)。<br>3. <b>疑問名詞化：</b>V-았/었는지 (是否做過...)。"
                    },
                    segments: [
                        { word: "자기 전에", reading: "jagi jeon-e", meaning: "睡覺前", pos: "動詞片語" },
                        { word: "스마트폰을", reading: "seumateupon-eul", meaning: "手機", pos: "名詞+助詞" },
                        { word: "끄고", reading: "kkeugo", meaning: "關掉後", pos: "動詞+連接" },
                        { word: "잠니다.", reading: "jamnida", meaning: "睡覺", pos: "動詞" },
                        { word: "나가기 전에", reading: "nagagi jeon-e", meaning: "出門前", pos: "動詞片語" },
                        { word: "불을", reading: "bur-eul", meaning: "燈", pos: "名詞+助詞" },
                        { word: "껐는지", reading: "kkeotneunji", meaning: "是否關了", pos: "動詞名詞化" },
                        { word: "확인했어요.", reading: "hwaginhesseoyo", meaning: "確認了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 399,
                    targetText: "매운 음식은 별로 좋아하지 않아요. 과자를 좋아해서 자주 먹어요.",
                    sourceText: "不太喜歡辣的食物。因為喜歡餅乾，所以經常吃。",
                    roman: "Maeun eumsig-eun byeollo joahaji anayo. Gwaja-reul joahaeseo jaju meogeoyo.",
                    learningTarget: {
                        ko: "좋아하다",
                        zh: "喜歡"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "좋아하다 (喜歡)",
                        content: "1. <b>否定：</b>별로 V-지 않다 (不太... / 不常...)。<br>2. <b>原因與頻率：</b>V-아/어서 (因為...) + 자주 (經常)。"
                    },
                    segments: [
                        { word: "매운", reading: "maeun", meaning: "辣的", pos: "形容詞修飾" },
                        { word: "음식은", reading: "eumsig-eun", meaning: "食物", pos: "名詞+助詞" },
                        { word: "별로", reading: "byeollo", meaning: "不太/不怎麼", pos: "副詞" },
                        { word: "좋아하지 않아요.", reading: "joahaji anayo", meaning: "不喜歡", pos: "否定句" },
                        { word: "과자를", reading: "gwaja-reul", meaning: "餅乾", pos: "名詞+助詞" },
                        { word: "좋아해서", reading: "joahaeseo", meaning: "因為喜歡", pos: "動詞+連接" },
                        { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                        { word: "먹어요.", reading: "meogeoyo", meaning: "吃", pos: "動詞" }
                    ]
                },
                {
                    id: 400,
                    targetText: "차가 막혀서 약속에 늦을 것 같아요. 수업 시간에 늦으면 안 됩니다.",
                    sourceText: "因為塞車，約會好像要遲到了。上課時間不能遲到。",
                    roman: "Cha-ga makyeoseo yaksog-e neujeul geos gatayo. Sueop sigan-e neujeumyeon an doemnida.",
                    learningTarget: {
                        ko: "늦다",
                        zh: "遲到"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "늦다 (遲到)",
                        content: "1. <b>原因與推測：</b>V-아/어서 (因為...) + V-(으)ㄹ 것 같다 (將會...)。<br>2. <b>條件與禁止：</b>V-(으)면 안 되다 (如果...就不行/禁止)。"
                    },
                    segments: [
                        { word: "차가", reading: "cha-ga", meaning: "車", pos: "名詞+助詞" },
                        { word: "막혀서", reading: "makyeoseo", meaning: "因為塞車", pos: "動詞+連接" },
                        { word: "약속에", reading: "yaksog-e", meaning: "在約會", pos: "地點" },
                        { word: "늦을 것 같아요.", reading: "neujeul geos gatayo", meaning: "好像會遲到", pos: "推測句型" },
                        { word: "수업", reading: "sueop", meaning: "上課", pos: "名詞" },
                        { word: "시간에", reading: "sigan-e", meaning: "在時間", pos: "名詞+助詞" },
                        { word: "늦으면", reading: "neujeumyeon", meaning: "如果遲到", pos: "動詞+條件" },
                        { word: "안 됩니다.", reading: "an doemnida", meaning: "不行", pos: "否定句" }
                    ]
                },
                {
                    id: 401,
                    targetText: "여권 사진을 찍어야 해요. 같이 찍은 사진을 볼래요?",
                    sourceText: "必須拍護照照片。要不要看看一起拍的照片？",
                    roman: "Yeogwon sajin-eul jjigeoya haeyo. Gachi jjigeun sajin-eul bollaeyo?",
                    learningTarget: {
                        ko: "찍다",
                        zh: "拍/蓋章"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "찍다 (拍、蓋章)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須...)。<br>2. <b>過去修飾：</b>V-(으)ㄴ N (過去做...的 N)。<br>3. <b>意願：</b>V-(으)ㄹ래요? (要不要...呢？)。"
                    },
                    segments: [
                        { word: "여권", reading: "yeogwon", meaning: "護照", pos: "名詞" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "찍어야 해요.", reading: "jjigeoya haeyo", meaning: "必須拍", pos: "義務句" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "찍은", reading: "jjigeun", meaning: "拍的", pos: "動詞修飾" },
                        { word: "사진을", reading: "sajin-eul", pos: "名詞+助詞" },
                        { word: "볼래요?", reading: "bollaeyo", meaning: "要看嗎", pos: "意願疑問句" }
                    ]
                },
                {
                    id: 402,
                    targetText: "저는 커서 의사가 되고 싶어요. 배우가 되기 위해 연극영화과에 입학했어요.",
                    sourceText: "我長大後想成為醫生。為了成為演員，進入了戲劇電影系。",
                    roman: "Jeo-neun keoseo uisa-ga doego sipeoyo. Baeuga doegi wihae yeongeukyeonghwagwa-e iphakhaesseoyo.",
                    learningTarget: {
                        ko: "되다",
                        zh: "成為/變成"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "되다 (成為、變成)",
                        content: "1. <b>目標與願望：</b>N이/가 되다 (成為 N) + V-고 싶다 (想做...)。<br>2. <b>目的：</b>V-기 위해 (為了做...)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "커서", reading: "keoseo", meaning: "長大後", pos: "動詞+連接" },
                        { word: "의사가", reading: "uisa-ga", meaning: "醫生", pos: "名詞+助詞" },
                        { word: "되고 싶어요.", reading: "doego sipeoyo", meaning: "想成為", pos: "動詞片語" },
                        { word: "배우가", reading: "baeuga", meaning: "演員", pos: "名詞+助詞" },
                        { word: "되기 위해", reading: "doegi wihae", meaning: "為了成為", pos: "目的片語" },
                        { word: "연극영화과에", reading: "yeongeukyeonghwagwa-e", meaning: "進入戲劇電影系", pos: "地點" },
                        { word: "입학했어요.", reading: "iphakhaesseoyo", meaning: "入學了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 403,
                    targetText: "저는 매주 토요일에 한국어 학원에 다닙니다. 매일 학교에 다닙니다.",
                    sourceText: "我每週六去韓語補習班。每天去學校上學。",
                    roman: "Jeo-neun maeju toyoil-e hangugeo hagwon-e danimnida. Maeil hakgyo-e danimnida.",
                    learningTarget: {
                        ko: "다니다",
                        zh: "往返/就學"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "다니다 (往返、就學)",
                        content: "1. <b>頻率：</b>매주 (每週) / 매일 (每天)。<br>2. <b>地點：</b>N에 다니다 (往返/去 N 上學)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "매주", reading: "maeju", meaning: "每週", pos: "時間詞" },
                        { word: "토요일에", reading: "toyoil-e", meaning: "在週六", pos: "時間詞" },
                        { word: "한국어", reading: "hangugeo", meaning: "韓語", pos: "名詞" },
                        { word: "학원에", reading: "hagwon-e", meaning: "在補習班", pos: "地點" },
                        { word: "다닙니다.", reading: "danimnida", meaning: "上學/往返", pos: "動詞" },
                        { word: "매일", reading: "maeil", pos: "時間詞" },
                        { word: "학교에", reading: "hakgyo-e", meaning: "去學校", pos: "地點" }
                    ]
                },
                {
                    id: 404,
                    targetText: "한국말을 아주 잘해서 깜짝 놀랐어요. 요리를 아주 잘합니다.",
                    sourceText: "因為韓語說得太好，嚇了一跳。非常擅長做料理。",
                    roman: "Hangukmal-eul aju jalhaeseo kkamjjak nollasseoyo. Yori-reul aju jalhamnida.",
                    learningTarget: {
                        ko: "잘하다",
                        zh: "擅長/做得好"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "잘하다 (擅長、做得好)",
                        content: "1. <b>副詞：</b>아주 잘 (非常擅長)。<br>2. <b>原因與結果：</b>V-아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "한국말을", reading: "hangukmal-eul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "아주", reading: "aju", meaning: "非常", pos: "副詞" },
                        { word: "잘해서", reading: "jalhaeseo", meaning: "因為做得好", pos: "動詞+連接" },
                        { word: "깜짝", reading: "kkamjjak", meaning: "嚇一跳地", pos: "副詞" },
                        { word: "놀랐어요.", reading: "nollasseoyo", meaning: "嚇了一跳", pos: "動詞(過去)" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        { word: "잘합니다.", reading: "jalhamnida", meaning: "擅長", pos: "動詞" }
                    ]
                },
                {
                    id: 405,
                    targetText: "아이가 넘어져서 크게 울었어요. 아기가 큰 소리로 울어요.",
                    sourceText: "孩子跌倒了，大聲地哭了。嬰兒大聲地哭了。",
                    roman: "Ai-ga neomeojyeoseo keuge urosseoyo. Agi-ga keun sori-ro uroyo.",
                    learningTarget: {
                        ko: "울다",
                        zh: "哭"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "울다 (哭)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>修飾：</b>크게 (大聲地) / N(으)로 (以...方式)。"
                    },
                    segments: [
                        { word: "아이가", reading: "ai-ga", meaning: "孩子", pos: "名詞+助詞" },
                        { word: "넘어져서", reading: "neomeojyeoseo", meaning: "因為跌倒", pos: "動詞+連接" },
                        { word: "크게", reading: "keuge", meaning: "大聲地", pos: "副詞" },
                        { word: "울었어요.", reading: "urotsseoyo", meaning: "哭了", pos: "動詞(過去)" },
                        { word: "아기가", reading: "agi-ga", meaning: "嬰兒", pos: "名詞+助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "소리로", reading: "sori-ro", meaning: "以聲音", pos: "名詞+助詞" },
                        { word: "울어요.", reading: "uroyo", meaning: "哭", pos: "動詞" }
                    ]
                },
                {
                    id: 406,
                    targetText: "지하철에서는 자리가 없어서 서서 갔어요. 혼자라서 서서 가도 괜찮아요.",
                    sourceText: "在地鐵裡沒有位子，所以站著去了。因為只有一個人，所以站著去也沒關係。",
                    roman: "Jihacheol-eseo-neun jari-ga eopseoseo seoseo gasseoyo. Honja-raseo seoseo gado gwaenchanayo.",
                    learningTarget: {
                        ko: "서다",
                        zh: "站立"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "서다 (站立)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>讓步：</b>V-아/어도 괜찮다 (即使...也沒關係)。"
                    },
                    segments: [
                        { word: "지하철에서는", reading: "jihacheol-eseo-neun", meaning: "在地鐵裡", pos: "場所+助詞" },
                        { word: "자리가", reading: "jari-ga", meaning: "位子", pos: "名詞+助詞" },
                        { word: "없어서", reading: "eopseoseo", meaning: "因為沒有", pos: "形容詞+連接" },
                        { word: "서서", reading: "seoseo", meaning: "站著", pos: "動詞+連接" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "혼자라서", reading: "honja-raseo", meaning: "因為是獨自一人", pos: "名詞+助詞" },
                        { word: "가도", reading: "gado", meaning: "即使去", pos: "動詞+讓步" },
                        { word: "괜찮아요.", reading: "gwaenchanayo", meaning: "沒關係", pos: "形容詞" }
                    ]
                },
                {
                    id: 407,
                    targetText: "숙제가 많으면 싫어하는 학생들이 많아요. 싫어하는 것도 해야 합니다.",
                    sourceText: "作業多，討厭的學生就多。討厭的事情也必須做。",
                    roman: "Sukje-ga maneumyeon sirheohaneun haksaengdeur-i manayo. Sirheohaneun geos-do haeya hamnida.",
                    learningTarget: {
                        ko: "싫어하다",
                        zh: "討厭"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "싫어하다 (討厭)",
                        content: "1. <b>條件與推測：</b>V-(으)면 (如果...) + V-는 N (正在做的 N)。<br>2. <b>義務：</b>V-아/어야 하다 (必須做...)。"
                    },
                    segments: [
                        { word: "숙제가", reading: "sukje-ga", meaning: "作業", pos: "名詞+助詞" },
                        { word: "많으면", reading: "maneumyeon", meaning: "如果多", pos: "形容詞+條件" },
                        { word: "싫어하는", reading: "sirheohaneun", meaning: "討厭的", pos: "動詞修飾" },
                        { word: "학생들이", reading: "haksaengdeur-i", meaning: "學生們", pos: "名詞+助詞" },
                        { word: "많아요.", reading: "manayo", meaning: "多", pos: "形容詞" },
                        { word: "싫어하는", reading: "sirheohaneun", pos: "動詞修飾" },
                        { word: "것도", reading: "geos-do", meaning: "事情也", pos: "名詞+助詞" },
                        { word: "해야 합니다.", reading: "haeya hamnida", meaning: "必須做", pos: "義務句" }
                    ]
                },
                {
                    id: 408,
                    targetText: "친구에게 편지를 예쁘게 썼어요. 이 컴퓨터를 써도 돼요?",
                    sourceText: "漂亮地給朋友寫了信。可以用這台電腦嗎？",
                    roman: "Chingu-ege pyeonji-reul yeppeuge sseosseoyo. I keompyuteo-reul sseodo dwaeyo?",
                    learningTarget: {
                        ko: "쓰다",
                        zh: "寫/使用"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "쓰다 (寫、使用)",
                        content: "1. <b>副詞化：</b>A-게 (A地)。<br>2. <b>許可：</b>V-아/어도 되다 (可以使用嗎)。"
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "편지를", reading: "pyeonji-reul", meaning: "信", pos: "名詞+助詞" },
                        { word: "예쁘게", reading: "yeppeuge", meaning: "漂亮地", pos: "副詞化" },
                        { word: "썼어요.", reading: "sseosseoyo", meaning: "寫了", pos: "動詞(過去)" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "컴퓨터를", reading: "keompyuteo-reul", meaning: "電腦", pos: "名詞+助詞" },
                        { word: "써도 돼요?", reading: "sseodo dwaeyo", meaning: "可以用嗎", pos: "許可疑問句" }
                    ]
                },
                {
                    id: 409,
                    targetText: "잠시 밖에 다녀오겠습니다. 빵집에 다녀오려고 해요.",
                    sourceText: "我暫時出去一下就回來。我打算去一趟麵包店就回來。",
                    roman: "Jamsi bakke danyeo-ogessemnida. Ppangjib-e danyeo-oryeogo haeyo.",
                    learningTarget: {
                        ko: "다녀오다",
                        zh: "去一趟就回來"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "다녀오다 (去一趟就回來)",
                        content: "1. <b>意志：</b>V-겠습니다 (我將會...)。<br>2. <b>意圖：</b>V-(으)려고 하다 (打算...)."
                    },
                    segments: [
                        { word: "잠시", reading: "jamsi", meaning: "暫時", pos: "副詞" },
                        { word: "밖에", reading: "bakke", meaning: "外面", pos: "地點" },
                        { word: "다녀오겠습니다.", reading: "danyeo-ogessemnida", meaning: "會去一下就回來", pos: "動詞(意志)" },
                        { word: "빵집에", reading: "ppangjib-e", meaning: "去麵包店", pos: "目的地" },
                        { word: "다녀오려고", reading: "danyeo-oryeogo", meaning: "打算去一下就回來", pos: "動詞+意圖" },
                        { word: "해요.", reading: "haeyo", meaning: "做", pos: "動詞" }
                    ]
                },
                {
                    id: 410,
                    targetText: "저는 1990년에 한국에서 태어났어요. 저는 부산에서 태어났어요.",
                    sourceText: "我在1990年在韓國出生。我在釜山出生。",
                    roman: "Jeo-neun cheongubaekgusip nyeon-e hangug-eseo taeeonatseoyo. Jeo-neun Busan-eseo taeeonatseoyo.",
                    learningTarget: {
                        ko: "태어나다",
                        zh: "出生"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "태어나다 (出生)",
                        content: "1. <b>時間：</b>N년에 (在 N 年)。<br>2. <b>地點：</b>N에서 (在 N 地方)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "1990년에", reading: "cheongubaekgusip nyeon-e", meaning: "在 1990 年", pos: "時間詞" },
                        { word: "한국에서", reading: "hangug-eseo", meaning: "在韓國", pos: "場所" },
                        { word: "태어났어요.", reading: "taeeonatseoyo", meaning: "出生了", pos: "動詞(過去)" },
                        { word: "부산에서", reading: "Busan-eseo", meaning: "在釜山", pos: "場所" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "4. 身體、情感與維護",
            sentences: [
                {
                    id: 411,
                    targetText: "너무 늦게 와서 남자친구가 화났어요. 저 때문에 친구가 화난 것 같습니다.",
                    sourceText: "因為來得太晚，男朋友生氣了。朋友好像因為我生氣了。",
                    roman: "Neomu neutge waseo namjachingu-ga hwanasseoyo. Je ttaemune chingu-ga hwanan geot gatseumnida.",
                    learningTarget: {
                        ko: "화나다",
                        zh: "生氣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "화나다 (生氣)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...) 和 N 때문에 (因為 N)。<br>2. <b>推測：</b>V-(으)ㄴ 것 같다 (好像...了)。"
                    },
                    segments: [
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "늦게", reading: "neutge", meaning: "晚地", pos: "副詞" },
                        { word: "와서", reading: "waseo", meaning: "因為來", pos: "動詞+連接" },
                        { word: "남자친구가", reading: "namjachingu-ga", meaning: "男朋友", pos: "名詞+助詞" },
                        { word: "화났어요.", reading: "hwanasseoyo", meaning: "生氣了", pos: "動詞(過去)" },
                        { word: "저", reading: "jeo", meaning: "我", pos: "代名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "화난 것 같습니다.", reading: "hwanan geos gatseumnida", meaning: "好像生氣了", pos: "推測句型" }
                    ]
                },
                {
                    id: 412,
                    targetText: "친구가 숙제를 하는 것을 제가 도왔습니다. 아버지를 도와서 봉사활동을 했어요.",
                    sourceText: "我幫助朋友做作業。幫助父親做了志願服務活動。",
                    roman: "Chingu-ga sukje-reul haneun geoseul je-ga dowatseumnida. Abeoji-reul dowaseo bongsahwaldong-eul haesseoyo.",
                    learningTarget: {
                        ko: "돕다",
                        zh: "幫助"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "돕다 (幫助)",
                        content: "1. <b>名詞化：</b>V-는 것 (做...這件事)。<br>2. <b>不規則：</b>ㅂ不規則 (돕다 ➝ 도와서)。<br>3. <b>複合名詞：</b>봉사활동 (志願服務活動)。"
                    },
                    segments: [
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "숙제를", reading: "sukje-reul", meaning: "作業", pos: "名詞+助詞" },
                        { word: "하는 것을", reading: "haneun geoseul", meaning: "做這件事", pos: "動詞名詞化" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "도왔습니다.", reading: "dowatseumnida", meaning: "幫助了", pos: "動詞(過去)" },
                        { word: "아버지를", reading: "abeoji-reul", meaning: "父親", pos: "名詞+助詞" },
                        { word: "도와서", reading: "dowaseo", meaning: "幫助了然後", pos: "動詞+連接" },
                        { word: "봉사활동을", reading: "bongsahwaldong-eul", meaning: "志願服務活動", pos: "名詞+助詞" },
                        { word: "했어요.", reading: "haesseoyo", meaning: "做了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 413,
                    targetText: "무단 횡단을 하면 안 됩니다. 길을 건너면 왼쪽에 우체국이 있어요.",
                    sourceText: "不可以闖紅燈/任意橫穿馬路。過馬路到左邊有郵局。",
                    roman: "Mudan hoengdan-eul hamyeon an doemnida. Gir-eul geonneomyeon wencog-e uchegug-i isseoyo.",
                    learningTarget: {
                        ko: "건너다",
                        zh: "渡過/橫越"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "건너다 (渡過、橫越)",
                        content: "1. <b>禁止：</b>V-(으)면 안 되다 (不可以...)。<br>2. <b>條件：</b>V-(으)면 (如果...)。<br>3. <b>方向與位置：</b>왼쪽 (左邊)；N에 있다 (在...有)。"
                    },
                    segments: [
                        { word: "무단", reading: "mudan", meaning: "任意地", pos: "名詞" },
                        { word: "횡단을", reading: "hoengdan-eul", meaning: "橫穿", pos: "名詞+助詞" },
                        { word: "하면 안 됩니다.", reading: "hamyeon an doemnida", meaning: "不可以做", pos: "禁止句" },
                        { word: "길을", reading: "gir-eul", meaning: "馬路", pos: "名詞+助詞" },
                        { word: "건너면", reading: "geonneomyeon", meaning: "如果渡過", pos: "動詞+條件" },
                        { word: "왼쪽에", reading: "wencog-e", meaning: "在左邊", pos: "地點" },
                        { word: "우체국이", reading: "uchegug-i", meaning: "郵局", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 414,
                    targetText: "운동 중에 발목을 다쳤어요. 운동을 할 때 다친 상처가 남아 있어요.",
                    sourceText: "運動中腳踝受傷了。做運動時受傷的傷痕還留著。",
                    roman: "Undong jung-e balmok-eul dachyeosseoyo. Undong-eul hal ttae dachin sangcheo-ga nama isseoyo.",
                    learningTarget: {
                        ko: "다치다",
                        zh: "受傷"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "다치다 (受傷)",
                        content: "1. <b>時間：</b>N 중에 (在 N 期間)；V-(으)ㄹ 때 (在...時候)。<br>2. <b>修飾：</b>V-(으)ㄴ N (過去修飾：受傷的傷痕)。<br>3. <b>狀態：</b>남아 있다 (留著/殘留)。"
                    },
                    segments: [
                        { word: "운동", reading: "undong", meaning: "運動", pos: "名詞" },
                        { word: "중에", reading: "jung-e", meaning: "期間", pos: "名詞+助詞" },
                        { word: "발목을", reading: "balmok-eul", meaning: "腳踝", pos: "名詞+助詞" },
                        { word: "다쳤어요.", reading: "dachyeosseoyo", meaning: "受傷了", pos: "動詞(過去)" },
                        { word: "할 때", reading: "hal ttae", meaning: "做的時候", pos: "動詞片語" },
                        { word: "다친", reading: "dachin", meaning: "受傷的", pos: "動詞修飾" },
                        { word: "상처가", reading: "sangcheo-ga", meaning: "傷痕", pos: "名詞+助詞" },
                        { word: "남아 있어요.", reading: "nama isseoyo", meaning: "留著", pos: "狀態持續" }
                    ]
                },
                {
                    id: 415,
                    targetText: "빌린 돈은 다음 달에 돌려주기로 약속했습니다. 도서관에 책을 돌려주러 가는 길이에요.",
                    sourceText: "約定下個月歸還借來的錢。正在去圖書館還書的路上。",
                    roman: "Billin don-eun daeum dar-e dollyeojugiro yaksokhaetseumnida. Doseogwan-e chaeg-eul dollyeojureo ganeun gir-ieyo.",
                    learningTarget: {
                        ko: "돌려주다",
                        zh: "歸還"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "돌려주다 (歸還)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：借來的錢)。<br>2. <b>約定：</b>V-기로 하다 (約定做...)。<br>3. <b>目的：</b>V-러 가다 (為了做...去)。"
                    },
                    segments: [
                        { word: "빌린", reading: "billin", meaning: "借來的", pos: "動詞修飾" },
                        { word: "돈은", reading: "don-eun", meaning: "錢", pos: "名詞+助詞" },
                        { word: "다음 달에", reading: "daeum dar-e", meaning: "下個月", pos: "時間詞" },
                        { word: "돌려주기로", reading: "dollyeojugiro", meaning: "歸還", pos: "動詞+連接" },
                        { word: "약속했습니다.", reading: "yaksokhaetseumnida", meaning: "約定了", pos: "動詞(過去)" },
                        { word: "도서관에", reading: "doseogwan-e", meaning: "去圖書館", pos: "目的地" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "돌려주러", reading: "dollyeojureo", meaning: "為了歸還", pos: "目的連接" },
                        { word: "가는 길이에요.", reading: "ganeun gir-ieyo", meaning: "是在路上", pos: "動詞名詞化" }
                    ]
                },
                {
                    id: 416,
                    targetText: "무거운 짐을 들어 주셔서 감사합니다. 선생님께서 많이 도와주셨어요.",
                    sourceText: "謝謝幫我提重物。老師給予了我很多幫助。",
                    roman: "Mugeoun jim-eul deureo jusyeoseo gamsahamnida. Seonsaengnim-kkeseo mani dowajusyeosseoyo.",
                    learningTarget: {
                        ko: "도와주다",
                        zh: "幫助"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "도와주다 (幫助)",
                        content: "1. <b>原因與感謝：</b>V-아/어 주셔서 감사합니다 (謝謝幫我...)。<br>2. <b>主詞敬語：</b>N께서 (老師 - 敬語)。<br>3. <b>授受：</b>V-아/어 주시다 (為...做 - 敬語)。"
                    },
                    segments: [
                        { word: "무거운", reading: "mugeoun", meaning: "沉重的", pos: "形容詞修飾" },
                        { word: "짐을", reading: "jim-eul", meaning: "重物", pos: "名詞+助詞" },
                        { word: "들어 주셔서", reading: "deureo jusyeoseo", meaning: "因為幫提", pos: "動詞+連接(敬語)" },
                        { word: "감사합니다.", reading: "gamsahamnida", meaning: "感謝", pos: "動詞" },
                        { word: "선생님께서", reading: "seonsaengnim-kkeseo", meaning: "老師", pos: "主詞+敬語助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "도와주셨어요.", reading: "dowajusyeosseoyo", meaning: "給予了幫助", pos: "動詞(過去敬語)" }
                    ]
                },
                {
                    id: 417,
                    targetText: "한국어를 배우면서 새로운 친구를 사귀었어요. 친구를 사귀고 싶어서 동아리에 가입했어요.",
                    sourceText: "學韓語時交了新朋友。因為想交朋友，所以加入了社團。",
                    roman: "Hangugeo-reul baeumyeonseo saeroun chingu-reul sagwieosseoyo. Chingu-reul sagwigo sipeoseo dong-ari-e gaiphaesseoyo.",
                    learningTarget: {
                        ko: "사귀다",
                        zh: "結交/交往"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "사귀다 (結交、交往)",
                        content: "1. <b>同時動作：</b>V-(으)면서 (一邊...一邊...)。<br>2. <b>願望與原因：</b>V-고 싶다 (想做...) + V-아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "한국어를", reading: "hangugeo-reul", meaning: "韓語", pos: "名詞+助詞" },
                        { word: "배우면서", reading: "baeumyeonseo", meaning: "一邊學", pos: "動詞+連接" },
                        { word: "새로운", reading: "saeroun", meaning: "新的", pos: "形容詞修飾" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "사귀었어요.", reading: "sagwieosseoyo", meaning: "交了", pos: "動詞(過去)" },
                        { word: "사귀고 싶어서", reading: "sagwigo sipeoseo", meaning: "因為想交", pos: "動詞片語+連接" },
                        { word: "동아리에", reading: "dong-ari-e", meaning: "到社團", pos: "目的地" },
                        { word: "가입했어요.", reading: "gaiphaesseoyo", meaning: "加入了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 418,
                    targetText: "오늘 날씨가 갑자기 추워진 것을 느꼈습니다. 어머니의 사랑을 느꼈습니다.",
                    sourceText: "感覺到今天天氣突然變冷了。感受到了母親的愛。",
                    roman: "Oneul nalssi-ga gapjagi chuwojin geoseul neukkyeosseumnida. Eomeoni-ui sarang-eul neukkyeosseumnida.",
                    learningTarget: {
                        ko: "느끼다",
                        zh: "感覺"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "느끼다 (感覺)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：變冷的這件事)。<br>2. <b>副詞：</b>갑자기 (突然)。<br>3. <b>變化：</b>~아/어지다 (變得...)。"
                    },
                    segments: [
                        { word: "오늘", reading: "oneul", meaning: "今天", pos: "時間詞" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "추워진", reading: "chuwojin", meaning: "變冷的", pos: "動詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "這件事", pos: "名詞+助詞" },
                        { word: "느꼈습니다.", reading: "neukkyeosseumnida", meaning: "感覺到了", pos: "動詞(過去)" },
                        { word: "어머니의", reading: "eomeoni-ui", meaning: "母親的", pos: "名詞+助詞" },
                        { word: "사랑을", reading: "sarang-eul", meaning: "愛", pos: "名詞+助詞" }
                    ]
                },
                {
                    id: 419,
                    targetText: "친구가 갑자기 나타나서 너무 놀랐어요. 텔레비전을 보고 깜짝 놀랐습니다.",
                    sourceText: "朋友突然出現，讓我嚇了一跳。看了電視後嚇了一跳。",
                    roman: "Chingu-ga gapjagi natanaseo neomu nollasseoyo. Tellebijeon-eul bogo kkamjjak nollatseumnida.",
                    learningTarget: {
                        ko: "놀라다",
                        zh: "驚訝"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "놀라다 (驚訝)",
                        content: "1. <b>副詞：</b>갑자기 (突然)；깜짝 (嚇一跳地)。<br>2. <b>原因：</b>V-아/어서 (因為...)。<br>3. <b>順序：</b>V-고 (做了...然後...)."
                    },
                    segments: [
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "나타나서", reading: "natanaseo", meaning: "因為出現", pos: "動詞+連接" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "놀랐어요.", reading: "nollasseoyo", meaning: "驚訝了", pos: "動詞(過去)" },
                        { word: "텔레비전을", reading: "tellebijeon-eul", meaning: "電視", pos: "名詞+助詞" },
                        { word: "보고", reading: "bogo", meaning: "看了之後", pos: "動詞+連接" },
                        { word: "깜짝", reading: "kkamjjak", meaning: "突然地/驚訝地", pos: "副詞" },
                        { word: "놀랐습니다.", reading: "nollatseumnida", meaning: "驚訝了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 420,
                    targetText: "식사 전에는 손을 꼭 씻어야 해요. 손을 깨끗이 씻습니다.",
                    sourceText: "飯前一定要洗手。把手洗乾淨。",
                    roman: "Siksa jeon-e-neun son-eul kkok ssiseoya haeyo. Son-eul kkaekkeusi sseumnida.",
                    learningTarget: {
                        ko: "씻다",
                        zh: "洗"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "씻다 (洗)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須做...)。<br>2. <b>副詞：</b>꼭 (一定)；깨끗이 (乾淨地)。<br>3. <b>時間：</b>N 전에 (在 N 之前)。"
                    },
                    segments: [
                        { word: "식사", reading: "siksa", meaning: "用餐", pos: "名詞" },
                        { word: "전에는", reading: "jeon-e-neun", meaning: "在之前", pos: "時間+助詞" },
                        { word: "손을", reading: "son-eul", meaning: "手", pos: "名詞+助詞" },
                        { word: "꼭", reading: "kkok", meaning: "一定", pos: "副詞" },
                        { word: "씻어야 해요.", reading: "ssiseoya haeyo", meaning: "必須洗", pos: "義務句" },
                        { word: "깨끗이", reading: "kkaekkeusi", meaning: "乾淨地", pos: "副詞" },
                        { word: "씻습니다.", reading: "sseumnida", meaning: "洗", pos: "動詞" }
                    ]
                },
                {
                    id: 421,
                    targetText: "어제부터 감기 기운이 나서 약을 먹었어요. 아침부터 갑자기 열이 나요.",
                    sourceText: "從昨天開始出現感冒症狀，所以吃了藥。從早上開始突然發燒了。",
                    roman: "Eojebuteo gamgi giun-i naseo yag-eul meogeosseoyo. Achimbuteo gapjagi yeor-i nayo.",
                    learningTarget: {
                        ko: "나다",
                        zh: "出現"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나다 (出現)",
                        content: "1. <b>時間起點：</b>N부터 (從 N 開始)。<br>2. <b>原因：</b>V-아/어서 (因為...所以...)。<br>3. <b>慣用：</b>열이 나다 (發燒)；감기 기운이 나다 (出現感冒症狀)。"
                    },
                    segments: [
                        { word: "어제부터", reading: "eojebuteo", meaning: "從昨天開始", pos: "時間+助詞" },
                        { word: "감기", reading: "gamgi", meaning: "感冒", pos: "名詞" },
                        { word: "기운이", reading: "giun-i", meaning: "氣運/症狀", pos: "名詞+助詞" },
                        { word: "나서", reading: "naseo", meaning: "因為出現", pos: "動詞+連接" },
                        { word: "약을", reading: "yag-eul", meaning: "藥", pos: "名詞+助詞" },
                        { word: "먹었어요.", reading: "meogeosseoyo", meaning: "吃了", pos: "動詞(過去)" },
                        { word: "아침부터", reading: "achimbuteo", meaning: "從早上開始", pos: "時間+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "열이", reading: "yeor-i", meaning: "熱/燒", pos: "名詞+助詞" },
                        { word: "나요.", reading: "nayo", meaning: "出現/發", pos: "動詞" }
                    ]
                },
                {
                    id: 422,
                    targetText: "늦어서 버스를 타려고 뛰었어요. 아침마다 5킬로쯤 달리는 연습을 해요.",
                    sourceText: "因為遲了，所以跑著去搭公車。每天早上練習跑約 5 公里。",
                    roman: "Neujeoseo beoseu-reul taryeogo ttwieosseoyo. Achimmada okillo-jjeum dallineun yeonseub-eul haeyo.",
                    learningTarget: {
                        ko: "달리다",
                        zh: "跑"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "달리다 (跑)",
                        content: "1. <b>原因與目的：</b>V-아/어서 (因為...) + V-(으)려고 (為了...)。<br>2. <b>頻率與數量：</b>N마다 (每 N)；N쯤 (約 N)。<br>3. <b>修飾：</b>V-는 N (正在做的 N)。"
                    },
                    segments: [
                        { word: "늦어서", reading: "neujeoseo", meaning: "因為遲了", pos: "形容詞+連接" },
                        { word: "버스를", reading: "beoseu-reul", meaning: "公車", pos: "名詞+助詞" },
                        { word: "타려고", reading: "taryeogo", meaning: "為了搭", pos: "動詞+連接" },
                        { word: "뛰었어요.", reading: "ttwieosseoyo", meaning: "跑了", pos: "動詞(過去)" },
                        { word: "아침마다", reading: "achimmada", meaning: "每天早上", pos: "時間詞" },
                        { word: "5킬로쯤", reading: "okillo-jjeum", meaning: "約 5 公里", pos: "數量詞" },
                        { word: "달리는", reading: "dallineun", meaning: "跑的", pos: "動詞修飾" },
                        { word: "연습을", reading: "yeonseub-eul", meaning: "練習", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", pos: "動詞" }
                    ]
                },
                {
                    id: 423,
                    targetText: "중요한 서류는 직접 가지고 가세요. 돈을 가지고 있습니다.",
                    sourceText: "重要的文件請親自帶去。帶著錢。",
                    roman: "Jung-yohan seoryu-neun jikjeop gajigo gaseyo. Don-eul gajigo itseumnida.",
                    learningTarget: {
                        ko: "가지다",
                        zh: "擁有"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가지다 (擁有)",
                        content: "1. <b>副詞與請求：</b>직접 (親自)；V-(으)세요 (請...)。<br>2. <b>狀態持續：</b>V-고 있다 (擁有/帶著)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "서류는", reading: "seoryu-neun", meaning: "文件", pos: "名詞+助詞" },
                        { word: "직접", reading: "jikjeop", meaning: "親自", pos: "副詞" },
                        { word: "가지고", reading: "gajigo", meaning: "帶著", pos: "動詞+連接" },
                        { word: "가세요.", reading: "gaseyo", meaning: "請去", pos: "請求句" },
                        { word: "돈을", reading: "don-eul", meaning: "錢", pos: "名詞+助詞" },
                        { word: "있습니다.", reading: "itseumnida", meaning: "有/在", pos: "形容詞" }
                    ]
                },
                {
                    id: 424,
                    targetText: "잃어버린 지갑을 찾으러 경찰서에 갔어요. 아무리 찾아도 안경이 없어요.",
                    sourceText: "去了警察局找遺失的錢包。怎麼找也找不到眼鏡。",
                    roman: "Ireobeorin jigab-eul chajeureo gyeongchalseo-e gasseoyo. Amuri chajado angyeong-i eopseoyo.",
                    learningTarget: {
                        ko: "찾다",
                        zh: "尋找"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "찾다 (尋找)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：遺失的錢包)。<br>2. <b>目的：</b>V-러 가다 (為了...去)。<br>3. <b>讓步：</b>아무리 V-아/어도 (無論怎麼 V 也...)."
                    },
                    segments: [
                        { word: "잃어버린", reading: "ireobeorin", meaning: "遺失的", pos: "動詞修飾" },
                        { word: "지갑을", reading: "jigab-eul", meaning: "錢包", pos: "名詞+助詞" },
                        { word: "찾으러", reading: "chajeureo", meaning: "為了找", pos: "目的連接" },
                        { word: "경찰서에", reading: "gyeongchalseo-e", meaning: "去警察局", pos: "目的地" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "아무리", reading: "amuri", meaning: "無論如何", pos: "副詞" },
                        { word: "찾아도", reading: "chajado", meaning: "即使找", pos: "動詞+讓步" },
                        { word: "안경이", reading: "angyeong-i", meaning: "眼鏡", pos: "名詞+助詞" },
                        { word: "없어요.", reading: "eopseoyo", meaning: "沒有", pos: "形容詞" }
                    ]
                },
                {
                    id: 425,
                    targetText: "친구에게서 책을 빌리고 돌려주지 못했어요. 일주일 동안 빌릴 수 있습니다.",
                    sourceText: "向朋友借了書，沒能還。可以借一個星期。",
                    roman: "Chingu-egeseo chaeg-eul billigo dollyeojuji mothaesseoyo. Iljuil dongan billil su itseumnida.",
                    learningTarget: {
                        ko: "빌리다",
                        zh: "借"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "빌리다 (借)",
                        content: "1. <b>來源：</b>N에게서 (從 N 那裡)。<br>2. <b>順序與否定：</b>V-고 (然後) + V-지 못하다 (沒能做...)。<br>3. <b>時間與可能：</b>N 동안 (期間) + V-(으)ㄹ 수 있다 (可以...)。"
                    },
                    segments: [
                        { word: "친구에게서", reading: "chingu-egeseo", meaning: "向朋友", pos: "來源助詞" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "빌리고", reading: "billigo", meaning: "借了並", pos: "動詞+連接" },
                        { word: "돌려주지", reading: "dollyeojuji", meaning: "歸還", pos: "動詞" },
                        { word: "못했어요.", reading: "mothaesseoyo", meaning: "沒能做", pos: "動詞(過去)" },
                        { word: "일주일", reading: "iljuil", meaning: "一星期", pos: "時間詞" },
                        { word: "동안", reading: "dongan", meaning: "期間", pos: "名詞" },
                        { word: "빌릴 수 있습니다.", reading: "billil su itseumnida", meaning: "可以借", pos: "可能形" }
                    ]
                },
                {
                    id: 426,
                    targetText: "이 강아지는 주인을 보면 항상 뛰어옵니다. 여기서는 뛰지 마세요.",
                    sourceText: "這隻狗看到主人總會跑過來。請不要在這裡奔跑。",
                    roman: "I gangaji-neun juin-eul bomyeon hangsang ttwieo-omnida. Yeogiseo-neun ttwiji maseyo.",
                    learningTarget: {
                        ko: "뛰다",
                        zh: "跑/跳"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "뛰다 (跑、跳)",
                        content: "1. <b>條件與頻率：</b>V-(으)면 (如果...) + 항상 (總是)。<br>2. <b>複合動詞：</b>뛰어오다 (跑過來)。<br>3. <b>禁止：</b>V-지 마세요 (請不要...)."
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "강아지는", reading: "gangaji-neun", meaning: "小狗", pos: "名詞+助詞" },
                        { word: "주인을", reading: "juin-eul", meaning: "主人", pos: "名詞+助詞" },
                        { word: "보면", reading: "bomyeon", meaning: "如果看", pos: "動詞+條件" },
                        { word: "항상", reading: "hangsang", meaning: "總是", pos: "副詞" },
                        { word: "뛰어옵니다.", reading: "ttwieo-omnida", meaning: "跑過來", pos: "複合動詞" },
                        { word: "여기서는", reading: "yeogiseo-neun", meaning: "在這裡", pos: "場所+助詞" },
                        { word: "뛰지 마세요.", reading: "ttwiji maseyo", meaning: "請不要跑", pos: "禁止句" }
                    ]
                },
                {
                    id: 427,
                    targetText: "저는 병원에서 간호사로 일합니다. 미용실에서 일하고 있습니다.",
                    sourceText: "我在醫院當護士。在美髮店工作。",
                    roman: "Jeo-neun byeongwon-eseo ganhosa-ro ilhamnida. Miyongsil-eseo ilhago itseumnida.",
                    learningTarget: {
                        ko: "일하다",
                        zh: "工作"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "일하다 (工作)",
                        content: "1. <b>身分：</b>N(으)로 (作為/以...身分)。<br>2. <b>場所：</b>N에서 (在...做動作)。<br>3. <b>狀態持續：</b>V-고 있다 (正在做/持續做)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "병원에서", reading: "byeongwon-eseo", meaning: "在醫院", pos: "場所" },
                        { word: "간호사로", reading: "ganhosa-ro", meaning: "作為護士", pos: "名詞+助詞" },
                        { word: "일합니다.", reading: "ilhamnida", meaning: "工作", pos: "動詞" },
                        { word: "미용실에서", reading: "miyongsil-eseo", meaning: "在美髮店", pos: "場所" },
                        { word: "일하고 있습니다.", reading: "ilhago itseumnida", meaning: "正在工作", pos: "狀態持續" }
                    ]
                },
                {
                    id: 428,
                    targetText: "아무리 힘들어도 절대 죽고 싶지 않아요. 그 나라는 죽기 전에 한 번 가보고 싶습니다.",
                    sourceText: "無論多辛苦，絕對不想死。我想在死前去那個國家一次。",
                    roman: "Amuri himdeureodo jeoldae jukgo sipji anayo. Geu nara-neun jukgi jeon-e han beon gabogo sipseumnida.",
                    learningTarget: {
                        ko: "죽다",
                        zh: "死亡"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "죽다 (死亡)",
                        content: "1. <b>讓步：</b>아무리 V-아/어도 (無論怎麼 V 也...)。<br>2. <b>否定願望：</b>V-고 싶지 않다 (不想做...)。<br>3. <b>時間：</b>V-기 전에 (在做...之前)。"
                    },
                    segments: [
                        { word: "아무리", reading: "amuri", meaning: "無論如何", pos: "副詞" },
                        { word: "힘들어도", reading: "himdeureodo", meaning: "即使辛苦", pos: "形容詞+讓步" },
                        { word: "절대", reading: "jeoldae", meaning: "絕對", pos: "副詞" },
                        { word: "죽고 싶지 않아요.", reading: "jukgo sipji anayo", meaning: "不想死", pos: "否定願望" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "나라는", reading: "nara-neun", meaning: "國家", pos: "名詞+助詞" },
                        { word: "죽기 전에", reading: "jukgi jeon-e", meaning: "死前", pos: "時間片語" },
                        { word: "한 번", reading: "han beon", meaning: "一次", pos: "數量詞" },
                        { word: "가보고 싶습니다.", reading: "gabogo sipseumnida", meaning: "想去看看", pos: "嘗試願望" }
                    ]
                },
                {
                    id: 429,
                    targetText: "메모지에 전화번호를 적었습니다. 여기에 이름을 깨끗이 적어 주세요.",
                    sourceText: "在備忘錄上寫了電話號碼。請在這裡把名字寫清楚。",
                    roman: "Memoji-e jeonhwabeonho-reul jeogeotseumnida. Yeogi-e ireum-eul kkaekkeusi jeogeo juseyo.",
                    learningTarget: {
                        ko: "적다",
                        zh: "寫下"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "적다 (寫下)",
                        content: "1. <b>位置：</b>N에 (在 N 上)。<br>2. <b>副詞與請求：</b>깨끗이 (乾淨地) + V-아/어 주다 (請幫我做)。"
                    },
                    segments: [
                        { word: "메모지에", reading: "memoji-e", meaning: "在備忘錄上", pos: "地點" },
                        { word: "전화번호를", reading: "jeonhwabeonho-reul", meaning: "電話號碼", pos: "名詞+助詞" },
                        { word: "적었습니다.", reading: "jeogeotseumnida", meaning: "寫了", pos: "動詞(過去)" },
                        { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                        { word: "이름을", reading: "ireum-eul", meaning: "名字", pos: "名詞+助詞" },
                        { word: "깨끗이", reading: "kkaekkeusi", meaning: "乾淨地/清楚地", pos: "副詞" },
                        { word: "적어 주세요.", reading: "jeogeo juseyo", meaning: "請寫下", pos: "請求句" }
                    ]
                },
                {
                    id: 430,
                    targetText: "고장 난 시계를 수리점에 맡겼어요. 컴퓨터가 고장 났는데 고칠 수 있을까요?",
                    sourceText: "把壞掉的手錶送去修裡店修理了。電腦壞了，可以修理嗎？",
                    roman: "Gojang nan sigye-reul surijeom-e matgyeosseoyo. Keompyuteo-ga gojang natneunde gochil su isseulkkayo?",
                    learningTarget: {
                        ko: "고치다",
                        zh: "修理/治療"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고치다 (修理、治療)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：壞掉的手錶)。<br>2. <b>疑問與可能：</b>V-(으)ㄹ 수 있다 (可以...) + V-(으)ㄹ까요? (會...嗎)。<br>3. <b>背景：</b>V-(으)ㄴ/는데 (背景說明/但是)。"
                    },
                    segments: [
                        { word: "고장 난", reading: "gojang nan", meaning: "壞掉的", pos: "動詞修飾" },
                        { word: "시계를", reading: "sigye-reul", meaning: "手錶", pos: "名詞+助詞" },
                        { word: "수리점에", reading: "surijeom-e", meaning: "到修理店", pos: "目的地" },
                        { word: "맡겼어요.", reading: "matgyeosseoyo", meaning: "委託了", pos: "動詞(過去)" },
                        { word: "컴퓨터가", reading: "keompyuteo-ga", meaning: "電腦", pos: "名詞+助詞" },
                        { word: "고장 났는데", reading: "gojang natneunde", meaning: "壞了但是", pos: "動詞+連接" },
                        { word: "고칠 수 있을까요?", reading: "gochil su isseulkkayo", meaning: "可以修理嗎", pos: "可能疑問句" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "5. 改變、移動與心理活動",
            sentences: [
                {
                    id: 431,
                    targetText: "신발을 벗고 방으로 들어오세요. 아직 영화 시작 안 했으니까 들어올까요.",
                    sourceText: "請脫鞋進房間。因為電影還沒開始，所以先進來吧。",
                    roman: "Sinbar-eul beotgo bang-euro deureo-oseyo. Ajik yeonghwa sijak an haetseunikka deureo-ol kkayo.",
                    learningTarget: {
                        ko: "들어오다",
                        zh: "進來"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "들어오다 (進來)",
                        content: "1. <b>順序與地點：</b>V-고 (然後)；N(으)로 (往...方向)。<br>2. <b>原因與勸誘：</b>V-(으)니까 (因為...) + V-(으)ㄹ까요? (要不要...呢？)。"
                    },
                    segments: [
                        { word: "신발을", reading: "sinbar-eul", meaning: "鞋子", pos: "名詞+助詞" },
                        { word: "벗고", reading: "beotgo", meaning: "脫掉並", pos: "動詞+連接" },
                        { word: "방으로", reading: "bang-euro", meaning: "往房間", pos: "目的地" },
                        { word: "들어오세요.", reading: "deureo-oseyo", meaning: "請進來", pos: "請求句" },
                        { word: "아직", reading: "ajik", meaning: "還/仍然", pos: "副詞" },
                        { word: "영화", reading: "yeonghwa", meaning: "電影", pos: "名詞" },
                        { word: "시작", reading: "sijak", meaning: "開始", pos: "名詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "했으니까", reading: "haetseunikka", meaning: "因為做了", pos: "動詞+連接" },
                        { word: "들어올까요.", reading: "deureo-ol kkayo", meaning: "進來嗎/進來吧", pos: "勸誘句" }
                    ]
                },
                {
                    id: 432,
                    targetText: "마음에 드는 디자인을 골랐습니다. 오랫동안 고민한 후에 선물을 골랐습니다.",
                    sourceText: "我選了喜歡的設計。苦惱了很久之後才選好了禮物。",
                    roman: "Maeum-e deuneun dijain-eul gollatseumnida. Oraetdongan gominhaneun hu-e seonmur-eul gollatseumnida.",
                    learningTarget: {
                        ko: "고르다",
                        zh: "挑選/選擇"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고르다 (挑選、選擇)",
                        content: "1. <b>修飾：</b>V-는 N (正在做...的 N)。<br>2. <b>時間：</b>N 후에 (在...之後)。<br>3. <b>慣用：</b>마음에 들다 (中意/喜歡)。"
                    },
                    segments: [
                        { word: "마음에", reading: "maeum-e", meaning: "在心裡", pos: "名詞+助詞" },
                        { word: "드는", reading: "deuneun", meaning: "中意的", pos: "動詞修飾" },
                        { word: "디자인을", reading: "dijain-eul", meaning: "設計", pos: "名詞+助詞" },
                        { word: "골랐습니다.", reading: "gollatseumnida", meaning: "選了", pos: "動詞(過去)" },
                        { word: "오랫동안", reading: "oraetdongan", meaning: "很長時間", pos: "時間副詞" },
                        { word: "고민한", reading: "gominhaneun", meaning: "苦惱過的", pos: "動詞修飾" },
                        { word: "후에", reading: "hu-e", meaning: "之後", pos: "名詞+助詞" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" }
                    ]
                },
                {
                    id: 433,
                    targetText: "일이 끝난 후 바로 집으로 돌아갈 거예요. 고향으로 돌아가서 가족들과 시간을 보냈어요.",
                    sourceText: "工作結束後，我會馬上回家。回到故鄉和家人們度過了時光。",
                    roman: "Ir-i kkeutnan hu baro jib-euro doragal geoyeyo. Gohyang-euro doragaseo gajokdeul-gwa sigan-eul bonaesseoyo.",
                    learningTarget: {
                        ko: "돌아가다",
                        zh: "回去/返回"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "돌아가다 (回去、返回)",
                        content: "1. <b>時間：</b>V-(으)ㄴ 후 (做了...之後)。<br>2. <b>未來意志：</b>V-(으)ㄹ 거예요 (將會...)。<br>3. <b>順序：</b>V-아/어서 (做了...然後...)。"
                    },
                    segments: [
                        { word: "일이", reading: "ir-i", meaning: "工作", pos: "名詞+助詞" },
                        { word: "끝난 후", reading: "kkeutnan hu", meaning: "結束之後", pos: "動詞片語" },
                        { word: "바로", reading: "baro", meaning: "馬上", pos: "副詞" },
                        { word: "집으로", reading: "jib-euro", meaning: "往家裡", pos: "目的地" },
                        { word: "돌아갈 거예요.", reading: "doragal geoyeyo", meaning: "將會回去", pos: "未來式" },
                        { word: "고향으로", reading: "gohyang-euro", meaning: "往故鄉", pos: "目的地" },
                        { word: "돌아가서", reading: "doragaseo", meaning: "回去了然後", pos: "動詞+連接" },
                        { word: "가족들과", reading: "gajokdeul-gwa", meaning: "和家人們", pos: "名詞+助詞" },
                        { word: "시간을", reading: "sigan-eul", meaning: "時間", pos: "名詞+助詞" },
                        { word: "보냈어요.", reading: "bonaesseoyo", meaning: "度過了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 434,
                    targetText: "중요한 약속을 잊지 않도록 메모했어요. 잊지 않고 연습하는 게 중요해요.",
                    sourceText: "為了不忘記重要約定，所以做了筆記。不要忘記並練習是很重要的。",
                    roman: "Jung-yohan yaksok-eul itji antorok memohaesseoyo. Itji anko yeonseuphaneun ge jung-yohaeyo.",
                    learningTarget: {
                        ko: "잊다",
                        zh: "忘記"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "잊다 (忘記)",
                        content: "1. <b>目的：</b>V-지 않도록 (為了不要...)。<br>2. <b>順序與否定：</b>V-지 않고 (不...並.../然後不...)。<br>3. <b>重要性：</b>V-는 게 중요하다 (做...這件事很重要)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "약속을", reading: "yaksok-eul", meaning: "約定", pos: "名詞+助詞" },
                        { word: "잊지 않도록", reading: "itji antorok", meaning: "為了不忘記", pos: "動詞片語" },
                        { word: "메모했어요.", reading: "memohaesseoyo", meaning: "做了筆記", pos: "動詞(過去)" },
                        { word: "잊지 않고", reading: "itji anko", meaning: "不忘記並", pos: "動詞+連接" },
                        { word: "연습하는 게", reading: "yeonseuphaneun ge", meaning: "練習這件事", pos: "動詞名詞化" },
                        { word: "중요해요.", reading: "jung-yohaeyo", meaning: "重要", pos: "形容詞" }
                    ]
                },
                {
                    id: 435,
                    targetText: "아이가 감기에 걸려서 병원에 데려왔어요. 아이를 데려와도 됩니다.",
                    sourceText: "孩子感冒了，所以帶過來醫院。可以把孩子帶過來。",
                    roman: "Ai-ga gamgi-e geollyeoseo byeongwon-e deryeowasseoyo. Ai-reul deryeo-wado doemnida.",
                    learningTarget: {
                        ko: "데려오다",
                        zh: "帶過來"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "데려오다 (帶過來)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>動作：</b>감기에 걸리다 (感冒)。<br>3. <b>許可：</b>V-아/어도 되다 (可以...)."
                    },
                    segments: [
                        { word: "아이가", reading: "ai-ga", meaning: "孩子", pos: "名詞+助詞" },
                        { word: "감기에", reading: "gamgi-e", meaning: "感冒", pos: "名詞+助詞" },
                        { word: "걸려서", reading: "geollyeoseo", meaning: "因為得了", pos: "動詞+連接" },
                        { word: "병원에", reading: "byeongwon-e", meaning: "到醫院", pos: "目的地" },
                        { word: "데려왔어요.", reading: "deryeowasseoyo", meaning: "帶過來了", pos: "動詞(過去)" },
                        { word: "아이를", reading: "ai-reul", meaning: "孩子", pos: "名詞+助詞" },
                        { word: "데려와도", reading: "deryeo-wado", meaning: "即使帶來", pos: "動詞+讓步" },
                        { word: "됩니다.", reading: "doemnida", meaning: "可以/允許", pos: "動詞" }
                    ]
                },
                {
                    id: 436,
                    targetText: "저는 내일 회사에 도시락을 가져갈 겁니다. 이거 제가 가져가도 돼요?",
                    sourceText: "我明天會帶便當去公司。這個我可以帶走嗎？",
                    roman: "Jeo-neun naeil hoesa-e dosirag-eul gajyeogal geomnida. Igeo je-ga gajyeogada doeyo?",
                    learningTarget: {
                        ko: "가져가다",
                        zh: "帶走"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "가져가다 (帶走)",
                        content: "1. <b>未來意志：</b>V-(으)ㄹ 겁니다 (將會...)。<br>2. <b>許可：</b>V-아/어도 되다 (可以...嗎？)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "회사에", reading: "hoesa-e", meaning: "去公司", pos: "目的地" },
                        { word: "도시락을", reading: "dosirag-eul", meaning: "便當", pos: "名詞+助詞" },
                        { word: "가져갈 겁니다.", reading: "gajyeogal geomnida", meaning: "將會帶去", pos: "未來式" },
                        { word: "이거", reading: "igeo", meaning: "這個", pos: "代名詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "가져가도 돼요?", reading: "gajyeogada doeyo", meaning: "可以帶走嗎", pos: "許可疑問句" }
                    ]
                },
                {
                    id: 437,
                    targetText: "날씨가 갑자기 추위로 바뀌었어요. 주변 건물들이 다 바뀌었습니다.",
                    sourceText: "天氣突然變冷了。周邊的建築物全都改變了。",
                    roman: "Nalssi-ga gapjagi chuwi-ro bakkwieosseoyo. Jubyeon geonmuldeur-i da bakkwieotseumnida.",
                    learningTarget: {
                        ko: "바뀌다",
                        zh: "被改變"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "바뀌다 (被改變)",
                        content: "1. <b>動詞：</b>바뀌다 (被動，常指客觀變化)。<br>2. <b>變化方向：</b>N(으)로 (變成 N)。<br>3. <b>副詞：</b>갑자기 (突然)；다 (都/全部)。"
                    },
                    segments: [
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "추위로", reading: "chuwi-ro", meaning: "變成寒冷", pos: "名詞+助詞" },
                        { word: "바뀌었어요.", reading: "bakkwieosseoyo", meaning: "改變了", pos: "動詞(過去)" },
                        { word: "주변", reading: "jubyeon", meaning: "周邊", pos: "名詞" },
                        { word: "건물들이", reading: "geonmuldeur-i", meaning: "建築物們", pos: "名詞+助詞" },
                        { word: "다", reading: "da", meaning: "都", pos: "副詞" },
                        { word: "바뀌었습니다.", reading: "bakkwieotseumnida", meaning: "改變了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 438,
                    targetText: "궁금한 것이 있으면 선생님께 물어보세요. 주문 방법을 물어보고 싶은데요.",
                    sourceText: "如果有好奇的事情，請詢問老師。我想問一下點餐方法。",
                    roman: "Gunggeumhan geosi isseumyeon seonsaengnim-kke mureoboseyo. Jumun bangbeob-eul mureobogo sipeundeyo.",
                    learningTarget: {
                        ko: "물어보다",
                        zh: "詢問"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "물어보다 (詢問)",
                        content: "1. <b>條件與請求：</b>V-(으)면 (如果...) + V-(으)세요 (請...)。<br>2. <b>對象敬語：</b>N께 (向 N - 敬語)。<br>3. <b>委婉語尾：</b>V-(으)ㄴ/는데요 (我想.../那個...)。"
                    },
                    segments: [
                        { word: "궁금한", reading: "gunggeumhan", meaning: "好奇的", pos: "形容詞修飾" },
                        { word: "것이", reading: "geosi", meaning: "事情", pos: "名詞+助詞" },
                        { word: "있으면", reading: "isseumyeon", meaning: "如果有", pos: "形容詞+條件" },
                        { word: "선생님께", reading: "seonsaengnim-kke", meaning: "向老師", pos: "名詞+敬語助詞" },
                        { word: "물어보세요.", reading: "mureoboseyo", meaning: "請詢問", pos: "請求句" },
                        { word: "주문", reading: "jumun", meaning: "點餐", pos: "名詞" },
                        { word: "방법을", reading: "bangbeob-eul", meaning: "方法", pos: "名詞+助詞" },
                        { word: "물어보고", reading: "mureobogo", meaning: "想問問看", pos: "動詞+連接" },
                        { word: "싶은데요.", reading: "sipeundeyo", meaning: "想...呢", pos: "動詞片語" }
                    ]
                },
                {
                    id: 439,
                    targetText: "축구 경기에서 져서 아쉬웠어요. 열심히 했지만 경기에서 졌어요.",
                    sourceText: "足球比賽輸了，很可惜。雖然很努力，但在比賽中輸了。",
                    roman: "Chuggu gyeonggi-eseo jyeoseo aswiwotseoyo. Yeolsimhi haetjiman gyeonggi-eseo jyeosseoyo.",
                    learningTarget: {
                        ko: "지다",
                        zh: "輸"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "지다 (輸)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>轉折：</b>V-지만 (雖然...但是...)。<br>3. <b>地點：</b>N에서 (在...比賽)。"
                    },
                    segments: [
                        { word: "축구", reading: "chuggu", meaning: "足球", pos: "名詞" },
                        { word: "경기에서", reading: "gyeonggi-eseo", meaning: "在比賽中", pos: "場所" },
                        { word: "져서", reading: "jyeoseo", meaning: "因為輸了", pos: "動詞+連接" },
                        { word: "아쉬웠어요.", reading: "aswiwotseoyo", meaning: "很可惜", pos: "形容詞(過去)" },
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "했지만", reading: "haetjiman", meaning: "雖然做了", pos: "動詞+連接" },
                        { word: "졌어요.", reading: "jyeosseoyo", meaning: "輸了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 440,
                    targetText: "지도를 보고 그 레스토랑을 찾아갔어요. 내일 선생님을 찾아가세요.",
                    sourceText: "看著地圖去找到了那間餐廳。明天去拜訪老師吧。",
                    roman: "Jido-reul bogo geu reseutorang-eul chajagasseoyo. Naeil seonsaengnim-eul chajagaseyo.",
                    learningTarget: {
                        ko: "찾아가다",
                        zh: "尋訪/探訪"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "찾아가다 (尋訪、探訪)",
                        content: "1. <b>順序：</b>V-고 (做了...然後...)。<br>2. <b>請求：</b>V-(으)세요 (請...)。<br>3. <b>複合動詞：</b>찾다 (找) + 가다 (去)。"
                    },
                    segments: [
                        { word: "지도를", reading: "jido-reul", meaning: "地圖", pos: "名詞+助詞" },
                        { word: "보고", reading: "bogo", meaning: "看了之後", pos: "動詞+連接" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "레스토랑을", reading: "reseutorang-eul", meaning: "餐廳", pos: "名詞+助詞" },
                        { word: "찾아갔어요.", reading: "chajagasseoyo", meaning: "找到了", pos: "動詞(過去)" },
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "時間詞" },
                        { word: "선생님을", reading: "seonsaengnim-eul", meaning: "老師", pos: "名詞+助詞" },
                        { word: "찾아가세요.", reading: "chajagaseyo", meaning: "請去拜訪", pos: "請求句" }
                    ]
                },
                {
                    id: 441,
                    targetText: "바람이 세니까 문을 닫고 나가세요. 기숙사를 나가야 합니다.",
                    sourceText: "因為風很大，請關門再出去。必須要離開宿舍。",
                    roman: "Baram-i senikka mun-eul datgo nagaseyo. Gisuksa-reul nagaya hamnida.",
                    learningTarget: {
                        ko: "나가다",
                        zh: "出去/離開"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나가다 (出去、離開)",
                        content: "1. <b>原因與順序：</b>V-(으)니까 (因為...) + V-고 (然後) + V-(으)세요 (請...)。<br>2. <b>義務：</b>V-아/어야 하다 (必須...)."
                    },
                    segments: [
                        { word: "바람이", reading: "baram-i", meaning: "風", pos: "名詞+助詞" },
                        { word: "세니까", reading: "senikka", meaning: "因為大/強", pos: "形容詞+連接" },
                        { word: "문을", reading: "mun-eul", meaning: "門", pos: "名詞+助詞" },
                        { word: "닫고", reading: "datgo", meaning: "關閉並", pos: "動詞+連接" },
                        { word: "나가세요.", reading: "nagaseyo", meaning: "請出去", pos: "請求句" },
                        { word: "기숙사를", reading: "gisuksa-reul", meaning: "宿舍", pos: "名詞+助詞" },
                        { word: "나가야 합니다.", reading: "nagaya hamnida", meaning: "必須離開", pos: "義務句" }
                    ]
                },
                {
                    id: 442,
                    targetText: "열심히 훈련해서 꼭 이길 겁니다. 우리 팀이 이겨서 기분이 좋았어요.",
                    sourceText: "會努力訓練，一定會贏的。我們隊伍贏了，心情很好。",
                    roman: "Yeolsimhi hunryeonhaeseo kkok igil geomnida. Uri tim-i igyeoseo gibun-i joasseoyo.",
                    learningTarget: {
                        ko: "이기다",
                        zh: "贏/戰勝"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "이기다 (贏、戰勝)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>未來意志：</b>V-(으)ㄹ 겁니다 (將會...)。<br>3. <b>副詞：</b>꼭 (一定/務必)。"
                    },
                    segments: [
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "훈련해서", reading: "hunryeonhaeseo", meaning: "因為訓練", pos: "動詞+連接" },
                        { word: "꼭", reading: "kkok", meaning: "一定", pos: "副詞" },
                        { word: "이길 겁니다.", reading: "igil geomnida", meaning: "將會贏", pos: "未來式" },
                        { word: "우리", reading: "uri", meaning: "我們", pos: "代名詞" },
                        { word: "팀이", reading: "tim-i", meaning: "隊伍", pos: "名詞+助詞" },
                        { word: "이겨서", reading: "igyeoseo", meaning: "因為贏了", pos: "動詞+連接" },
                        { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                        { word: "좋았어요.", reading: "joasseoyo", meaning: "很好", pos: "形容詞(過去)" }
                    ]
                },
                {
                    id: 443,
                    targetText: "이 노래를 들으니까 옛날 생각이 납니다. 친구들이 많이 생각났습니다.",
                    sourceText: "聽到這首歌，讓我想起以前。想起很多朋友。",
                    roman: "I norae-reul deureunikka yetnal saenggag-i namnida. Chingu-deul-i mani saenggannatseumnida.",
                    learningTarget: {
                        ko: "생각나다",
                        zh: "想起"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "생각나다 (想起)",
                        content: "1. <b>原因與發現：</b>V-(으)니까 (因為...所以發現)。<br>2. <b>慣用：</b>N이/가 나다 (N 出現/產生)。<br>3. <b>副詞：</b>많이 (很多)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "노래를", reading: "norae-reul", meaning: "歌", pos: "名詞+助詞" },
                        { word: "들으니까", reading: "deureunikka", meaning: "因為聽了", pos: "動詞+連接" },
                        { word: "옛날", reading: "yetnal", meaning: "以前", pos: "名詞" },
                        { word: "생각이", reading: "saenggag-i", meaning: "想法", pos: "名詞+助詞" },
                        { word: "납니다.", reading: "namnida", meaning: "出現", pos: "動詞" },
                        { word: "친구들이", reading: "chingu-deul-i", meaning: "朋友們", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "생각났습니다.", reading: "saenggannatseumnida", meaning: "想起了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 444,
                    targetText: "엘리베이터를 타고 5층으로 올라갔어요. 힘들지만 산에 올라가는 것을 좋아합니다.",
                    sourceText: "搭電梯上到五樓了。雖然很累，但我喜歡爬山。",
                    roman: "Ellibeiteo-reul tago o-cheung-euro ollagasseoyo. Himdeuljiman san-e ollaganeun geoseul joahamnida.",
                    learningTarget: {
                        ko: "올라가다",
                        zh: "上去"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "올라가다 (上去)",
                        content: "1. <b>順序與方向：</b>V-고 (然後)；N(으)로 (往 N)。<br>2. <b>轉折與名詞化：</b>V-지만 (雖然...)；V-는 것 (做...這件事)。"
                    },
                    segments: [
                        { word: "엘리베이터를", reading: "ellibeiteo-reul", meaning: "電梯", pos: "名詞+助詞" },
                        { word: "타고", reading: "tago", meaning: "搭乘後", pos: "動詞+連接" },
                        { word: "5층으로", reading: "o-cheung-euro", meaning: "往五樓", pos: "目的地" },
                        { word: "올라갔어요.", reading: "ollagasseoyo", meaning: "上去了", pos: "動詞(過去)" },
                        { word: "힘들지만", reading: "himdeuljiman", meaning: "雖然辛苦", pos: "形容詞+連接" },
                        { word: "산에", reading: "san-e", meaning: "去山", pos: "目的地" },
                        { word: "올라가는 것을", reading: "ollaganeun geoseul", meaning: "上去這件事", pos: "動詞名詞化" },
                        { word: "좋아합니다.", reading: "joahamnida", meaning: "喜歡", pos: "動詞" }
                    ]
                },
                {
                    id: 445,
                    targetText: "방에서 빨리 나오세요! 목소리가 잘 나와서 기쁩니다.",
                    sourceText: "請快點從房間出來！聲音很宏亮，很開心。",
                    roman: "Bang-eseo ppalli naoseyo! Moksori-ga jal nawa seo gippeumnida.",
                    learningTarget: {
                        ko: "나오다",
                        zh: "出來"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나오다 (出來)",
                        content: "1. <b>起點與請求：</b>N에서 (從 N)；V-(으)세요 (請...)。<br>2. <b>慣用與原因：</b>목소리가 잘 나오다 (聲音宏亮)；V-아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "방에서", reading: "bang-eseo", meaning: "從房間", pos: "場所" },
                        { word: "빨리", reading: "ppalli", meaning: "快點", pos: "副詞" },
                        { word: "나오세요!", reading: "naoseyo", meaning: "請出來", pos: "請求句" },
                        { word: "목소리가", reading: "moksori-ga", meaning: "聲音", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好", pos: "副詞" },
                        { word: "나와서", reading: "nawa seo", meaning: "因為出來/宏亮", pos: "動詞+連接" },
                        { word: "기쁩니다.", reading: "gippeumnida", meaning: "開心", pos: "形容詞" }
                    ]
                },
                {
                    id: 446,
                    targetText: "그 사람의 생각을 이해할 수 없어요. 멋진 하루가 될 것이라고 생각합니다.",
                    sourceText: "無法理解那個人的想法。我認為這將會是美好的一天。",
                    roman: "Geu saram-ui saenggag-eul ihaehal su eopseoyo. Meotjin haru-ga doel geos-irago saenggakhamnida.",
                    learningTarget: {
                        ko: "생각하다",
                        zh: "思考/認為"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "생각하다 (思考、認為)",
                        content: "1. <b>否定能力：</b>V-(으)ㄹ 수 없다 (無法...)。<br>2. <b>間接引用：</b>V-(으)ㄹ 것이라고 생각하다 (認為將會...)。"
                    },
                    segments: [
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "사람의", reading: "saram-ui", meaning: "人的", pos: "名詞+助詞" },
                        { word: "생각을", reading: "saenggag-eul", meaning: "想法", pos: "名詞+助詞" },
                        { word: "이해할 수 없어요.", reading: "ihaehal su eopseoyo", meaning: "無法理解", pos: "否定可能形" },
                        { word: "멋진", reading: "meotjin", meaning: "美好的", pos: "形容詞修飾" },
                        { word: "하루가", reading: "haru-ga", meaning: "一天", pos: "名詞+助詞" },
                        { word: "될 것이라고", reading: "doel geos-irago", meaning: "將會成為的事", pos: "動詞+引用" },
                        { word: "생각합니다.", reading: "saenggakhamnida", meaning: "認為", pos: "動詞" }
                    ]
                },
                {
                    id: 447,
                    targetText: "저는 머리 스타일을 짧게 바꿨어요. 다른 청바지로 바꾸려고 합니다.",
                    sourceText: "我把髮型換短了。我想要換成別的牛仔褲。",
                    roman: "Jeo-neun meori seutair-eul jjalge bakkwosseoyo. Dareun cheongbaji-ro bakkuryeogo hamnida.",
                    learningTarget: {
                        ko: "바꾸다",
                        zh: "更換/改變"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "바꾸다 (更換、改變)",
                        content: "1. <b>副詞化：</b>A-게 (A地)。<br>2. <b>意圖：</b>V-(으)려고 하다 (想要...)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "머리", reading: "meori", meaning: "頭/髮", pos: "名詞" },
                        { word: "스타일을", reading: "seutair-eul", meaning: "髮型", pos: "名詞+助詞" },
                        { word: "짧게", reading: "jjalge", meaning: "短地", pos: "副詞化" },
                        { word: "바꿨어요.", reading: "bakkwosseoyo", meaning: "換了", pos: "動詞(過去)" },
                        { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                        { word: "청바지로", reading: "cheongbaji-ro", meaning: "往牛仔褲", pos: "名詞+助詞" },
                        { word: "바꾸려고 합니다.", reading: "bakkuryeogo hamnida", meaning: "想要換成", pos: "意圖句型" }
                    ]
                },
                {
                    id: 448,
                    targetText: "중요한 서류를 잃어버려서 큰일 났어요. 공항에서 지갑을 잃어버렸습니다.",
                    sourceText: "弄丟了重要文件，出大事了。我在機場遺失了錢包。",
                    roman: "Jung-yohan seoryu-reul ireobeoryeoseo keun-il nasseoyo. Gonghang-eseo jigab-eul ireobeoryeotseumnida.",
                    learningTarget: {
                        ko: "잃어버리다",
                        zh: "遺失"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "잃어버리다 (遺失)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>地點：</b>N에서 (在...做動作)。<br>3. <b>慣用：</b>큰일 나다 (出大事)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "서류를", reading: "seoryu-reul", meaning: "文件", pos: "名詞+助詞" },
                        { word: "잃어버려서", reading: "ireobeoryeoseo", meaning: "因為遺失", pos: "動詞+連接" },
                        { word: "큰일 났어요.", reading: "keun-il nasseoyo", meaning: "出大事了", pos: "慣用句(過去)" },
                        { word: "공항에서", reading: "gonghang-eseo", meaning: "在機場", pos: "場所" },
                        { word: "지갑을", reading: "jigab-eul", meaning: "錢包", pos: "名詞+助詞" },
                        { word: "잃어버렸습니다.", reading: "ireobeoryeotseumnida", meaning: "遺失了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 449,
                    targetText: "절대로 친구와 싸우고 싶지 않아요. 친구와 싸운 후 화해를 못 했어요.",
                    sourceText: "絕對不想跟朋友吵架。和朋友吵架之後沒能和好。",
                    roman: "Jeoldae-ro chingu-wa ssa-ugo sipji anayo. Chingu-wa ssa-un hu hwahae-reul mot haesseoyo.",
                    learningTarget: {
                        ko: "싸우다",
                        zh: "吵架/打架"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "싸우다 (吵架、打架)",
                        content: "1. <b>否定願望：</b>V-고 싶지 않다 (不想做...)。<br>2. <b>順序與否定能力：</b>V-(으)ㄴ 후 (之後) + 못 V (無法做)。"
                    },
                    segments: [
                        { word: "절대로", reading: "jeoldae-ro", meaning: "絕對", pos: "副詞" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "싸우고 싶지 않아요.", reading: "ssa-ugo sipji anayo", meaning: "不想吵架", pos: "否定願望" },
                        { word: "싸운 후", reading: "ssa-un hu", meaning: "吵架後", pos: "動詞片語" },
                        { word: "화해를", reading: "hwahae-reul", meaning: "和好", pos: "名詞+助詞" },
                        { word: "못 했어요.", reading: "mot haesseoyo", meaning: "沒能做", pos: "否定動詞" }
                    ]
                },
                {
                    id: 450,
                    targetText: "계단으로 천천히 내려갔어요. 1층으로 내려가면 오른쪽에 화장실이 있어요.",
                    sourceText: "沿著樓梯慢慢下去了。如果下去一樓，右邊有洗手間。",
                    roman: "Gyedan-euro cheoncheonhi naeryeogasseoyo. Il-cheung-euro naeryeogamyeon oreuncog-e hwajangsil-i isseoyo.",
                    learningTarget: {
                        ko: "내려가다",
                        zh: "下去"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "내려가다 (下去)",
                        content: "1. <b>手段與方向：</b>N(으)로 (以/往 N)。<br>2. <b>條件：</b>V-(으)면 (如果...)。<br>3. <b>位置：</b>N에 있다 (在 N 有/在)。"
                    },
                    segments: [
                        { word: "계단으로", reading: "gyedan-euro", meaning: "沿著樓梯", pos: "名詞+助詞" },
                        { word: "천천히", reading: "cheoncheonhi", meaning: "慢慢地", pos: "副詞" },
                        { word: "내려갔어요.", reading: "naeryeogasseoyo", meaning: "下去了", pos: "動詞(過去)" },
                        { word: "1층으로", reading: "il-cheung-euro", meaning: "往一樓", pos: "目的地" },
                        { word: "내려가면", reading: "naeryeogamyeon", meaning: "如果下去", pos: "動詞+條件" },
                        { word: "오른쪽에", reading: "oreuncog-e", meaning: "在右邊", pos: "地點" },
                        { word: "화장실이", reading: "hwajangsil-i", meaning: "洗手間", pos: "名詞+助詞" },
                        { word: "있어요.", reading: "isseoyo", meaning: "有", pos: "形容詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "6. 抽象行為與人事物",
            sentences: [
                {
                    id: 451,
                    targetText: "저는 따뜻한 커피를 원합니다. 그녀는 항상 자유로운 생활을 원했어요.",
                    sourceText: "我想要一杯熱咖啡。她一直渴望自由的生活。",
                    roman: "Jeo-neun ttatteutan keopi-reul wonhamnida. Geunyeo-neun hangsang jayuroun saenghwar-eul wonhaesseoyo.",
                    learningTarget: {
                        ko: "원하다",
                        zh: "希望/想要"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "원하다 (希望、想要)",
                        content: "1. <b>修飾：</b>V-(으)ㄴ N (過去修飾：渴望過的生活)。<br>2. <b>副詞：</b>항상 (總是)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "따뜻한", reading: "ttatteutan", meaning: "溫暖的/熱的", pos: "形容詞修飾" },
                        { word: "커피를", reading: "keopi-reul", meaning: "咖啡", pos: "名詞+助詞" },
                        { word: "원합니다.", reading: "wonhamnida", meaning: "想要", pos: "動詞" },
                        { word: "그녀는", reading: "geunyeo-neun", meaning: "她", pos: "代名詞+助詞" },
                        { word: "항상", reading: "hangsang", meaning: "總是", pos: "副詞" },
                        { word: "자유로운", reading: "jayuroun", meaning: "自由的", pos: "形容詞修飾" },
                        { word: "생활을", reading: "saenghwar-eul", meaning: "生活", pos: "名詞+助詞" },
                        { word: "원했어요.", reading: "wonhaesseoyo", meaning: "渴望/想要了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 452,
                    targetText: "저는 친구의 말을 믿지 않아요. 부모님이 항상 저를 믿어 주세요.",
                    sourceText: "我不相信朋友說的話。父母親總是相信我。",
                    roman: "Jeo-neun chingu-ui mar-eul mitji anayo. Bumonim-i hangsang jeo-reul mideo juseyo.",
                    learningTarget: {
                        ko: "믿다",
                        zh: "相信"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "믿다 (相信)",
                        content: "1. <b>否定：</b>V-지 않다 (不.../沒...)。<br>2. <b>副詞：</b>항상 (總是)。<br>3. <b>請求：</b>V-아/어 주다 (請為我做/相信我)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "친구의", reading: "chingu-ui", meaning: "朋友的", pos: "名詞+助詞" },
                        { word: "말을", reading: "mar-eul", meaning: "話", pos: "名詞+助詞" },
                        { word: "믿지 않아요.", reading: "mitji anayo", meaning: "不相信", pos: "否定句" },
                        { word: "부모님이", reading: "bumonim-i", meaning: "父母親", pos: "名詞+助詞" },
                        { word: "항상", reading: "hangsang", meaning: "總是", pos: "副詞" },
                        { word: "저를", reading: "jeo-reul", meaning: "我", pos: "代名詞+助詞" },
                        { word: "믿어 주세요.", reading: "mideo juseyo", meaning: "請相信", pos: "請求句" }
                    ]
                },
                {
                    id: 453,
                    targetText: "시간이 너무 빨리 지나서 아쉬워요. 학원 앞을 지날 때 피아노 소리가 들렸어요.",
                    sourceText: "時間過得太快了，很可惜。經過補習班前面時聽到了鋼琴聲。",
                    roman: "Sigan-i neomu ppalli jinaseo aswiwoyo. Hagwon ap-eul jinal ttae piano sori-ga deullyeosseoyo.",
                    learningTarget: {
                        ko: "지나다",
                        zh: "經過"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "지나다 (經過)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>時間：</b>V-(으)ㄹ 때 (...的時候)。<br>3. <b>被動：</b>소리가 들리다 (聲音被聽到)。"
                    },
                    segments: [
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "빨리", reading: "ppalli", meaning: "快地", pos: "副詞" },
                        { word: "지나서", reading: "jinaseo", meaning: "因為經過", pos: "動詞+連接" },
                        { word: "아쉬워요.", reading: "aswiwoyo", meaning: "可惜", pos: "形容詞" },
                        { word: "학원", reading: "hagwon", meaning: "補習班", pos: "名詞" },
                        { word: "앞을", reading: "ap-eul", meaning: "前面", pos: "名詞+助詞" },
                        { word: "지날 때", reading: "jinal ttae", meaning: "經過的時候", pos: "動詞修飾" },
                        { word: "피아노", reading: "piano", meaning: "鋼琴", pos: "名詞" },
                        { word: "소리가", reading: "sori-ga", meaning: "聲音", pos: "名詞+助詞" },
                        { word: "들렸어요.", reading: "deullyeosseoyo", meaning: "被聽見了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 454,
                    targetText: "이 문장을 다 외우는 데 30분 걸렸어요. 단어만 외운다고 말만 잘하는 건 아닙니다.",
                    sourceText: "背誦完這句話花了30分鐘。並非只背誦單字就能說得好。",
                    roman: "I munjang-eul da oe-uneun de samsip-bun geollyeosseoyo. Dan-eo-man oe-undago mal-man jalhaneun geon animnida.",
                    learningTarget: {
                        ko: "외우다",
                        zh: "背誦"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "외우다 (背誦)",
                        content: "1. <b>時間花費：</b>V-는 데 걸리다 (做...花費時間)。<br>2. <b>否定：</b>N만 (只有 N) + V-(ㄴ/는)다고 (引用/條件) + V-는 건 아니다 (並非...)."
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "문장을", reading: "munjang-eul", meaning: "句子", pos: "名詞+助詞" },
                        { word: "다", reading: "da", meaning: "全部", pos: "副詞" },
                        { word: "외우는 데", reading: "oe-uneun de", meaning: "背誦的時候", pos: "動詞名詞化" },
                        { word: "30분", reading: "samsip-bun", meaning: "30分", pos: "數量詞" },
                        { word: "걸렸어요.", reading: "geollyeosseoyo", meaning: "花費了", pos: "動詞(過去)" },
                        { word: "단어만", reading: "dan-eo-man", meaning: "只有單字", pos: "名詞+助詞" },
                        { word: "외운다고", reading: "oe-undago", meaning: "說背誦的話", pos: "動詞+引用" },
                        { word: "말만", reading: "mal-man", meaning: "只有說話", pos: "名詞+助詞" },
                        { word: "잘하는 건", reading: "jalhaneun geon", meaning: "做得好的這件事", pos: "動詞名詞化" },
                        { word: "아닙니다.", reading: "animnida", meaning: "不是", pos: "形容詞" }
                    ]
                },
                {
                    id: 455,
                    targetText: "산에서 예쁜 꽃을 땄어요. 자격증을 따는 것을 목표로 하고 있습니다.",
                    sourceText: "在山上摘了美麗的花。以取得證照為目標。",
                    roman: "San-eseo yeppeun kkoch-eul ttasyeoyo. Jagyeokjeung-eul ttaneun geoseul mokpyo-ro hago itseumnida.",
                    learningTarget: {
                        ko: "따다",
                        zh: "摘取/取得"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "따다 (摘取、取得)",
                        content: "1. <b>場所：</b>N에서 (在...做動作)。<br>2. <b>目標：</b>N(으)로 하다 (以 N 為目標)。<br>3. <b>修飾與狀態：</b>V-는 N (正在做的 N) + V-고 있다 (正在持續...)."
                    },
                    segments: [
                        { word: "산에서", reading: "san-eseo", meaning: "在山上", pos: "場所" },
                        { word: "예쁜", reading: "yeppeun", meaning: "美麗的", pos: "形容詞修飾" },
                        { word: "꽃을", reading: "kkoch-eul", meaning: "花", pos: "名詞+助詞" },
                        { word: "땄어요.", reading: "ttasyeoyo", meaning: "摘了", pos: "動詞(過去)" },
                        { word: "자격증을", reading: "jagyeokjeung-eul", meaning: "證照", pos: "名詞+助詞" },
                        { word: "따는 것을", reading: "ttaneun geoseul", meaning: "取得這件事", pos: "動詞名詞化" },
                        { word: "목표로", reading: "mokpyo-ro", meaning: "作為目標", pos: "名詞+助詞" },
                        { word: "하고 있습니다.", reading: "hago itseumnida", meaning: "正在做", pos: "進行式" }
                    ]
                },
                {
                    id: 456,
                    targetText: "짐이 무거우니까 같이 들어 드릴게요. 돈이 많이 듭니다.",
                    sourceText: "行李很重，我幫您提。花了很多錢。",
                    roman: "Jim-i mugeounikka gachi deureo deurilgeyo. Don-i mani deumnida.",
                    learningTarget: {
                        ko: "들다",
                        zh: "花費/舉起"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "들다 (花費、舉起)",
                        content: "1. <b>原因與授受：</b>V-(으)니까 (因為...) + V-아/어 주다 (為我做...)。<br>2. <b>授受敬語：</b>들다 (提/舉) 的敬語是 들이다，這裡用 <b>들다</b> + 아/어 드리다 (為您做)。"
                    },
                    segments: [
                        { word: "짐이", reading: "jim-i", meaning: "行李", pos: "名詞+助詞" },
                        { word: "무거우니까", reading: "mugeounikka", meaning: "因為重", pos: "形容詞+連接" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "들어", reading: "deureo", meaning: "舉/提", pos: "動詞" },
                        { word: "드릴게요.", reading: "deurilgeyo", meaning: "會給您", pos: "授受敬語" },
                        { word: "돈이", reading: "don-i", meaning: "錢", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "듭니다.", reading: "deumnida", meaning: "花費", pos: "動詞" }
                    ]
                },
                {
                    id: 457,
                    targetText: "운동이 끝난 후에 옷을 갈아입었습니다. 잠옷으로 갈아입고 잘 준비를 합니다.",
                    sourceText: "運動結束後換了衣服。換上睡衣準備睡覺。",
                    roman: "Undong-i kkeutnan hu-e os-eul gara-ip-eotseumnida. Jamot-euro gara-ipgo jal junbi-reul hamnida.",
                    learningTarget: {
                        ko: "갈아입다",
                        zh: "換穿"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "갈아입다 (換穿)",
                        content: "1. <b>時間：</b>V-(으)ㄴ 후 (做了...之後)。<br>2. <b>順序與手段：</b>V-고 (然後)；N(으)로 (以/換成 N)。"
                    },
                    segments: [
                        { word: "운동이", reading: "undong-i", meaning: "運動", pos: "名詞+助詞" },
                        { word: "끝난 후에", reading: "kkeutnan hu-e", meaning: "結束之後", pos: "動詞片語" },
                        { word: "옷을", reading: "os-eul", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "갈아입었습니다.", reading: "gara-ip-eotseumnida", meaning: "換穿了", pos: "動詞(過去)" },
                        { word: "잠옷으로", reading: "jamot-euro", meaning: "換成睡衣", pos: "名詞+助詞" },
                        { word: "갈아입고", reading: "gara-ipgo", meaning: "換穿並", pos: "動詞+連接" },
                        { word: "잘", reading: "jal", meaning: "好好地", pos: "副詞" },
                        { word: "준비를", reading: "junbi-reul", meaning: "準備", pos: "名詞+助詞" },
                        { word: "합니다.", reading: "hamnida", meaning: "做", pos: "動詞" }
                    ]
                },
                {
                    id: 458,
                    targetText: "지하철이 고장나서 길이 막혔어요. 차가 많아서 길이 막혔습니다.",
                    sourceText: "地鐵故障，路堵塞了。因為車子很多，路堵塞了。",
                    roman: "Jihacheor-i gojang naseo gir-i makyeosseoyo. Cha-ga manaseo gir-i makyeotseumnida.",
                    learningTarget: {
                        ko: "막히다",
                        zh: "被堵住"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "막히다 (被堵住)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...)。<br>2. <b>動詞搭配：</b>고장 나다 (發生故障)；차가 많다 (車多)。<br>3. <b>被動：</b>막히다 (被堵住)。"
                    },
                    segments: [
                        { word: "지하철이", reading: "jihacheor-i", meaning: "地鐵", pos: "名詞+助詞" },
                        { word: "고장나서", reading: "gojang naseo", meaning: "因為故障", pos: "動詞+連接" },
                        { word: "길이", reading: "gir-i", meaning: "路", pos: "名詞+助詞" },
                        { word: "막혔어요.", reading: "makyeosseoyo", meaning: "堵塞了", pos: "動詞(過去)" },
                        { word: "차가", reading: "cha-ga", meaning: "車", pos: "名詞+助詞" },
                        { word: "많아서", reading: "manaseo", meaning: "因為多", pos: "形容詞+連接" },
                        { word: "막혔습니다.", reading: "makyeotseumnida", meaning: "堵塞了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 459,
                    targetText: "옛날 추억이 갑자기 기억났습니다. 초등학생 때 추억이 가끔 기억납니다.",
                    sourceText: "突然想起以前的回憶。小學時期的回憶偶爾會浮現。",
                    roman: "Yetnal chueog-i gapjagi gieongnatseumnida. Chodeunghaksaeng ttae chueog-i gakkeum gieongnamnida.",
                    learningTarget: {
                        ko: "기억나다",
                        zh: "想起/回憶起"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "기억나다 (想起、回憶起)",
                        content: "1. <b>副詞：</b>갑자기 (突然)；가끔 (偶爾)。<br>2. <b>時間：</b>N 때 (在...時候)。<br>3. <b>複合名詞：</b>초등학생 (小學生)。"
                    },
                    segments: [
                        { word: "옛날", reading: "yetnal", meaning: "以前", pos: "名詞" },
                        { word: "추억이", reading: "chueog-i", meaning: "回憶", pos: "名詞+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "기억났습니다.", reading: "gieongnatseumnida", meaning: "想起來了", pos: "動詞(過去)" },
                        { word: "초등학생", reading: "chodeunghaksaeng", meaning: "小學生", pos: "名詞" },
                        { word: "때", reading: "ttae", meaning: "時候", pos: "名詞" },
                        { word: "추억이", reading: "chueog-i", meaning: "回憶", pos: "名詞+助詞" },
                        { word: "가끔", reading: "gakkeum", meaning: "偶爾", pos: "副詞" },
                        { word: "기억납니다.", reading: "gieongnamnida", meaning: "想起來", pos: "動詞" }
                    ]
                },
                {
                    id: 460,
                    targetText: "성격은 엄마를, 얼굴은 아빠를 닮았습니다. 아빠를 닮아서 키가 큽니다.",
                    sourceText: "個性像媽媽，臉像爸爸。長得像爸爸，所以個子很高。",
                    roman: "Seonggyeog-eun eomma-reul, eolgur-eun appa-reul dalmatseumnida. Appa-reul dalmaseo ki-ga keumnida.",
                    learningTarget: {
                        ko: "닮다",
                        zh: "相像/相似"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "닮다 (相像、相似)",
                        content: "1. <b>動詞：</b>닮다 (像)。<br>2. <b>比較：</b>N을/를 닮다 (像 N)。<br>3. <b>原因：</b>V-아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "성격은", reading: "seonggyeog-eun", meaning: "個性", pos: "名詞+助詞" },
                        { word: "엄마를", reading: "eomma-reul", meaning: "媽媽", pos: "名詞+助詞" },
                        { word: "얼굴은", reading: "eolgur-eun", meaning: "臉", pos: "名詞+助詞" },
                        { word: "아빠를", reading: "appa-reul", meaning: "爸爸", pos: "名詞+助詞" },
                        { word: "닮았습니다.", reading: "dalmatseumnida", meaning: "相像了", pos: "動詞(過去)" },
                        { word: "닮아서", reading: "dalmaseo", meaning: "因為相像", pos: "動詞+連接" },
                        { word: "키가", reading: "ki-ga", meaning: "個子", pos: "名詞+助詞" },
                        { word: "큽니다.", reading: "keumnida", meaning: "高", pos: "形容詞" }
                    ]
                },
                {
                    id: 461,
                    targetText: "주말 저녁에는 치킨을 시켜 먹었어요. 엄마가 저에게 설거지를 시키셨어요.",
                    sourceText: "週末晚上叫了炸雞來吃。媽媽叫我去洗碗。",
                    roman: "Jumal jeonyeog-e-neun chikin-eul sikyeo meogeosseoyo. Eomma-ga jeo-ege seolgeo-ji-reul sikisyeosseoyo.",
                    learningTarget: {
                        ko: "시키다",
                        zh: "吩咐/點餐"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "시키다 (吩咐、點餐)",
                        content: "1. <b>使動：</b>시키다 (使...做/點餐)。<br>2. <b>複合動作：</b>시켜 먹다 (點了東西來吃)。<br>3. <b>對象與尊敬：</b>N에게 (給對象)；V-시 (尊敬)。"
                    },
                    segments: [
                        { word: "주말", reading: "jumal", meaning: "週末", pos: "名詞" },
                        { word: "저녁에는", reading: "jeonyeog-e-neun", meaning: "在晚上", pos: "時間+助詞" },
                        { word: "치킨을", reading: "chikin-eul", meaning: "炸雞", pos: "名詞+助詞" },
                        { word: "시켜", reading: "sikyeo", meaning: "吩咐/點", pos: "動詞" },
                        { word: "먹었어요.", reading: "meogeosseoyo", meaning: "吃了", pos: "動詞(過去)" },
                        { word: "엄마가", reading: "eomma-ga", meaning: "媽媽", pos: "名詞+助詞" },
                        { word: "저에게", reading: "jeo-ege", meaning: "給我", pos: "對象助詞" },
                        { word: "설거지를", reading: "seolgeo-ji-reul", meaning: "洗碗", pos: "名詞+助詞" },
                        { word: "시키셨어요.", reading: "sikisyeosseoyo", meaning: "吩咐了(尊敬)", pos: "動詞(過去敬語)" }
                    ]
                },
                {
                    id: 462,
                    targetText: "다음 역에서 기차로 갈아타야 합니다. 3호선으로 갈아타면 됩니다.",
                    sourceText: "下一站必須換乘火車。換乘 3 號線就可以了。",
                    roman: "Daeum yeog-eseo gicha-ro gara-taya hamnida. Sam-hoseon-euro gara-tamyeon doemnida.",
                    learningTarget: {
                        ko: "갈아타다",
                        zh: "換乘"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "갈아타다 (換乘)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須...).<br>2. <b>條件與允許：</b>V-(으)면 되다 (如果...就可以了)。<br>3. <b>手段：</b>N(으)로 (以 N 方式)。"
                    },
                    segments: [
                        { word: "다음", reading: "daeum", meaning: "下一", pos: "名詞" },
                        { word: "역에서", reading: "yeog-eseo", meaning: "在車站", pos: "場所" },
                        { word: "기차로", reading: "gicha-ro", meaning: "換成火車", pos: "名詞+助詞" },
                        { word: "갈아타야 합니다.", reading: "gara-taya hamnida", meaning: "必須換乘", pos: "義務句" },
                        { word: "3호선으로", reading: "sam-hoseon-euro", meaning: "換成 3 號線", pos: "名詞+助詞" },
                        { word: "갈아타면", reading: "gara-tamyeon", meaning: "如果換乘", pos: "動詞+條件" },
                        { word: "됩니다.", reading: "doemnida", meaning: "就可以了", pos: "動詞" }
                    ]
                },
                {
                    id: 463,
                    targetText: "요즘 가족들과 행복하게 지내고 있어요. 요즘 잘 지내요?",
                    sourceText: "最近和家人們幸福地生活著。最近過得好嗎？",
                    roman: "Yojeum gajokdeul-gwa haengbokhage jinaego isseoyo. Yojeum jal jinaeyo?",
                    learningTarget: {
                        ko: "지내다",
                        zh: "過/度過"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "지내다 (過、度過)",
                        content: "1. <b>狀態：</b>V-고 있다 (正在持續...)。<br>2. <b>副詞化：</b>A-게 (A地)。<br>3. <b>疑問句：</b>잘 지내다 (過得好)。"
                    },
                    segments: [
                        { word: "요즘", reading: "yojeum", meaning: "最近", pos: "時間詞" },
                        { word: "가족들과", reading: "gajokdeul-gwa", meaning: "和家人們", pos: "名詞+助詞" },
                        { word: "행복하게", reading: "haengbokhage", meaning: "幸福地", pos: "副詞化" },
                        { word: "지내고 있어요.", reading: "jinaego isseoyo", meaning: "正在生活", pos: "進行式" },
                        { word: "잘", reading: "jal", meaning: "好", pos: "副詞" },
                        { word: "지내요?", reading: "jinaeyo", meaning: "過得好嗎", pos: "疑問句" }
                    ]
                },
                {
                    id: 464,
                    targetText: "옷을 옷걸이에 걸어 두세요. 사진을 벽에 걸었습니다.",
                    sourceText: "請把衣服掛在衣架上。把照片掛在牆上。",
                    roman: "Os-eul otgeori-e georeo duseyo. Sajin-eul byeog-e georeotseumnida.",
                    learningTarget: {
                        ko: "걸다",
                        zh: "懸掛"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "걸다 (懸掛)",
                        content: "1. <b>狀態：</b>V-아/어 두다 (保持掛著的狀態)。<br>2. <b>請求與位置：</b>V-아/어 주세요 (請做...)；N에 (在 N)。"
                    },
                    segments: [
                        { word: "옷을", reading: "os-eul", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "옷걸이에", reading: "otgeori-e", meaning: "在衣架上", pos: "地點" },
                        { word: "걸어 두세요.", reading: "georeo duseyo", meaning: "請掛著", pos: "請求句" },
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "벽에", reading: "byeog-e", meaning: "在牆上", pos: "地點" },
                        { word: "걸었습니다.", reading: "georeotseumnida", meaning: "掛了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 465,
                    targetText: "아이를 꽉 안아 주었습니다. 매일 인형을 안고 잠을 잡니다.",
                    sourceText: "緊緊地抱住了孩子。每天抱著玩偶睡覺。",
                    roman: "Ai-reul kkwak ana jueotseumnida. Maeil inhyeong-eul ango jam-eul jamnida.",
                    learningTarget: {
                        ko: "안다",
                        zh: "抱"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "안다 (抱)",
                        content: "1. <b>授受：</b>V-아/어 주다 (為...做)。<br>2. <b>副詞：</b>꽉 (緊緊地)。<br>3. <b>順序：</b>V-고 (然後/並)；잠을 자다 (睡覺)。"
                    },
                    segments: [
                        { word: "아이를", reading: "ai-reul", meaning: "孩子", pos: "名詞+助詞" },
                        { word: "꽉", reading: "kkwak", meaning: "緊緊地", pos: "副詞" },
                        { word: "안아", reading: "ana", meaning: "抱", pos: "動詞" },
                        { word: "주었습니다.", reading: "jueotseumnida", meaning: "給了", pos: "動詞(過去)" },
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "인형을", reading: "inhyeong-eul", meaning: "玩偶", pos: "名詞+助詞" },
                        { word: "안고", reading: "ango", meaning: "抱著並", pos: "動詞+連接" },
                        { word: "잠을", reading: "jam-eul", meaning: "覺", pos: "名詞+助詞" },
                        { word: "잡니다.", reading: "jamnida", meaning: "睡", pos: "動詞" }
                    ]
                },
                {
                    id: 466,
                    targetText: "갑자기 급한 일이 생겼어요. 시간이 생겨서 새로운 것을 배웁니다.",
                    sourceText: "突然發生了急事。有了時間可以學習新的事物。",
                    roman: "Gapjagi geuphan ir-i saenggyeosseoyo. Sigan-i saenggyeoseo saeroun geoseul baeumnida.",
                    learningTarget: {
                        ko: "생기다",
                        zh: "產生/出現"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "생기다 (產生、出現)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>修飾：</b>V-(으)ㄴ N (過去修飾：發生的事情)；새로운 (新的)。"
                    },
                    segments: [
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "급한", reading: "geuphan", meaning: "急的", pos: "形容詞修飾" },
                        { word: "일이", reading: "ir-i", meaning: "事情", pos: "名詞+助詞" },
                        { word: "생겼어요.", reading: "saenggyeosseoyo", meaning: "發生了", pos: "動詞(過去)" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "생겨서", reading: "saenggyeoseo", meaning: "因為產生", pos: "動詞+連接" },
                        { word: "새로운", reading: "saeroun", meaning: "新的", pos: "形容詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "事物", pos: "名詞+助詞" },
                        { word: "배웁니다.", reading: "baeumnida", meaning: "學習", pos: "動詞" }
                    ]
                },
                {
                    id: 467,
                    targetText: "그는 가족들을 남겨두고 고향을 떠났습니다. 미영 씨가 떠나서 슬펐습니다.",
                    sourceText: "他留下家人，離開了故鄉。美英小姐離開了，我很傷心。",
                    roman: "Geu-neun gajokdeul-eul namgyeodugo gohyang-eul tteonatseumnida. Miyeong ssi-ga tteonaseo seulpeosseumnida.",
                    learningTarget: {
                        ko: "떠나다",
                        zh: "離開"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "떠나다 (離開)",
                        content: "1. <b>順序：</b>V-고 (做了...然後...)。<br>2. <b>原因：</b>V-아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { word: "그는", reading: "geu-neun", meaning: "他", pos: "代名詞+助詞" },
                        { word: "가족들을", reading: "gajokdeul-eul", meaning: "家人們", pos: "名詞+助詞" },
                        { word: "남겨두고", reading: "namgyeodugo", meaning: "留下並", pos: "動詞+連接" },
                        { word: "고향을", reading: "gohyang-eul", meaning: "故鄉", pos: "名詞+助詞" },
                        { word: "떠났습니다.", reading: "tteonatseumnida", meaning: "離開了", pos: "動詞(過去)" },
                        { word: "미영 씨가", reading: "miyeong ssi-ga", meaning: "美英小姐", pos: "名詞+助詞" },
                        { word: "떠나서", reading: "tteonaseo", meaning: "因為離開", pos: "動詞+連接" },
                        { word: "슬펐습니다.", reading: "seulpeosseumnida", meaning: "傷心", pos: "形容詞(過去)" }
                    ]
                },
                {
                    id: 468,
                    targetText: "아르바이트를 해서 용돈을 벌었습니다. 열심히 일해서 돈을 벌었어요.",
                    sourceText: "打工賺了零用錢。努力工作賺了錢。",
                    roman: "Areubaiteu-reul haeseo yongdon-eul beoreotseumnida. Yeolsimhi ilhaeseo don-eul beoreosseoyo.",
                    learningTarget: {
                        ko: "벌다",
                        zh: "賺錢"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "벌다 (賺錢)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>副詞：</b>열심히 (努力地)。<br>3. <b>複合名詞：</b>아르바이트 (打工)。"
                    },
                    segments: [
                        { word: "아르바이트를", reading: "areubaiteu-reul", meaning: "打工", pos: "名詞+助詞" },
                        { word: "해서", reading: "haeseo", meaning: "因為做", pos: "動詞+連接" },
                        { word: "용돈을", reading: "yongdon-eul", meaning: "零用錢", pos: "名詞+助詞" },
                        { word: "벌었습니다.", reading: "beoreotseumnida", meaning: "賺了", pos: "動詞(過去)" },
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "일해서", reading: "ilhaeseo", meaning: "因為工作", pos: "動詞+連接" },
                        { word: "돈을", reading: "don-eul", meaning: "錢", pos: "名詞+助詞" },
                        { word: "벌었어요.", reading: "beoreosseoyo", meaning: "賺了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 469,
                    targetText: "친구에게 편지와 함께 그림을 그려서 보냈어요. 언제부터 그림을 그렸어요?",
                    sourceText: "畫了圖畫和信一起寄給了朋友。你從什麼時候開始畫畫的？",
                    roman: "Chingu-ege pyeonji-wa hamkke geurim-eul geuryeoseo bonaesseoyo. Eonjebuteo geurim-eul geuryeosseoyo?",
                    learningTarget: {
                        ko: "그리다",
                        zh: "畫/描繪"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "그리다 (畫、描繪)",
                        content: "1. <b>共同：</b>N와/과 함께 (和 N 一起)。<br>2. <b>時間：</b>N부터 (從 N 開始)。<br>3. <b>順序：</b>V-아/어서 (做了...然後...)。"
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "편지와", reading: "pyeonji-wa", meaning: "和信", pos: "名詞+助詞" },
                        { word: "함께", reading: "hamkke", meaning: "一起", pos: "副詞" },
                        { word: "그림을", reading: "geurim-eul", meaning: "圖畫", pos: "名詞+助詞" },
                        { word: "그려서", reading: "geuryeoseo", meaning: "畫了後", pos: "動詞+連接" },
                        { word: "보냈어요.", reading: "bonaesseoyo", meaning: "寄了", pos: "動詞(過去)" },
                        { word: "언제부터", reading: "eonjebuteo", meaning: "從什麼時候", pos: "疑問詞+助詞" },
                        { word: "그렸어요?", reading: "geuryeosseoyo", meaning: "畫畫了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 470,
                    targetText: "벌금을 빨리 내야 합니다. 내일까지 숙제를 내세요.",
                    sourceText: "必須趕快繳罰款。請在明天之前交作業。",
                    roman: "Beolgeum-eul ppalli naeya hamnida. Naeil-kkaji sukje-reul naeseyo.",
                    learningTarget: {
                        ko: "내다",
                        zh: "交出/繳納"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "내다 (交出、繳納)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須做...)。<br>2. <b>期限：</b>N까지 (到 N 為止)。<br>3. <b>請求：</b>V-(으)세요 (請...)."
                    },
                    segments: [
                        { word: "벌금을", reading: "beolgeum-eul", meaning: "罰款", pos: "名詞+助詞" },
                        { word: "빨리", reading: "ppalli", meaning: "快點", pos: "副詞" },
                        { word: "내야 합니다.", reading: "naeya hamnida", meaning: "必須繳交", pos: "義務句" },
                        { word: "내일까지", reading: "naeil-kkaji", meaning: "到明天為止", pos: "時間+助詞" },
                        { word: "숙제를", reading: "sukje-reul", meaning: "作業", pos: "名詞+助詞" },
                        { word: "내세요.", reading: "naeseyo", meaning: "請繳交", pos: "請求句" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "7. 溝通、烹飪與物件管理",
            sentences: [
                {
                    id: 471,
                    targetText: "물건을 아무데나 두지 마세요. 책상 위에 놓고 항상 봐요.",
                    sourceText: "請不要隨便亂放東西。放在書桌上經常看。",
                    roman: "Mulgeon-eul amudena duji maseyo. Chaeksang wi-e nohgo hangsang bwayo.",
                    learningTarget: {
                        ko: "두다",
                        zh: "放/留下"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "두다 (放、留下)",
                        content: "1. <b>否定與禁止：</b>V-지 않다 (不...) + V-지 마세요 (請不要...)。<br>2. <b>地點與時間：</b>N 위에 (在 N 上面)；항상 (總是)。"
                    },
                    segments: [
                        { word: "물건을", reading: "mulgeon-eul", meaning: "東西", pos: "名詞+助詞" },
                        { word: "아무데나", reading: "amudena", meaning: "隨便哪裡", pos: "副詞" },
                        { word: "두지 마세요.", reading: "duji maseyo", meaning: "請不要放", pos: "禁止句" },
                        { word: "책상", reading: "chaeksang", meaning: "書桌", pos: "名詞" },
                        { word: "위에", reading: "wi-e", meaning: "上面", pos: "方位詞" },
                        { word: "놓고", reading: "nohgo", meaning: "放著並", pos: "動詞+連接" },
                        { word: "항상", reading: "hangsang", meaning: "總是", pos: "副詞" },
                        { word: "봐요.", reading: "bwayo", meaning: "看", pos: "動詞" }
                    ]
                },
                {
                    id: 472,
                    targetText: "여행 일정을 미리 정했습니다. 약속 날짜를 정하고 싶어요.",
                    sourceText: "事先決定了旅行的行程。想決定約會的日期。",
                    roman: "Yeohaeng iljeong-eul miri jeonghaetseumnida. Yaksok naljja-reul jeonghago sipeoyo.",
                    learningTarget: {
                        ko: "정하다",
                        zh: "決定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "정하다 (決定)",
                        content: "1. <b>副詞與時間：</b>미리 (事先)；N 날짜 (N 日期)。<br>2. <b>願望：</b>V-고 싶다 (想做...)。"
                    },
                    segments: [
                        { word: "여행", reading: "yeohaeng", meaning: "旅行", pos: "名詞" },
                        { word: "일정을", reading: "iljeong-eul", meaning: "行程", pos: "名詞+助詞" },
                        { word: "미리", reading: "miri", meaning: "事先", pos: "副詞" },
                        { word: "정했습니다.", reading: "jeonghaetseumnida", meaning: "決定了", pos: "動詞(過去)" },
                        { word: "약속", reading: "yaksok", meaning: "約會", pos: "名詞" },
                        { word: "날짜를", reading: "naljja-reul", meaning: "日期", pos: "名詞+助詞" },
                        { word: "정하고 싶어요.", reading: "jeonghago sipeoyo", meaning: "想決定", pos: "動詞片語" }
                    ]
                },
                {
                    id: 473,
                    targetText: "도서관에서는 크게 떠들면 안 돼요. 떠드는 소리에 잠이 깼어요.",
                    sourceText: "在圖書館裡不可以大聲吵鬧。被吵鬧的聲音吵醒了。",
                    roman: "Doseogwan-eseo-neun keuge tteodeulmyeon an dwaeyo. Tteodeuneun sori-e jam-i kkaesseoyo.",
                    learningTarget: {
                        ko: "떠들다",
                        zh: "吵鬧"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "떠들다 (吵鬧)",
                        content: "1. <b>禁止：</b>V-(으)면 안 되다 (不可以...)。<br>2. <b>原因：</b>N에 (因為 N)；V-는 N (正在做...的 N)。<br>3. <b>慣用：</b>잠이 깨다 (睡醒)。"
                    },
                    segments: [
                        { word: "도서관에서는", reading: "doseogwan-eseo-neun", meaning: "在圖書館裡", pos: "場所+助詞" },
                        { word: "크게", reading: "keuge", meaning: "大聲地", pos: "副詞" },
                        { word: "떠들면", reading: "tteodeulmyeon", meaning: "如果吵鬧", pos: "動詞+條件" },
                        { word: "안 돼요.", reading: "an dwaeyo", meaning: "不可以", pos: "否定動詞" },
                        { word: "떠드는", reading: "tteodeuneun", meaning: "吵鬧的", pos: "動詞修飾" },
                        { word: "소리에", reading: "sori-e", meaning: "在聲音中", pos: "名詞+助詞" },
                        { word: "잠이", reading: "jam-i", meaning: "覺", pos: "名詞+助詞" },
                        { word: "깼어요.", reading: "kkaesseoyo", meaning: "醒了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 474,
                    targetText: "식사 후에 식탁을 닦았습니다. 책상 위 물은 이걸로 닦으세요.",
                    sourceText: "飯後擦了餐桌。書桌上的水用這個擦掉吧。",
                    roman: "Siksa hu-e siktak-eul dakkatseumnida. Chaeksang wi mur-eun igeol-lo dakkuseyo.",
                    learningTarget: {
                        ko: "닦다",
                        zh: "擦拭"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "닦다 (擦拭)",
                        content: "1. <b>時間：</b>N 후에 (在 N 之後)。<br>2. <b>手段：</b>N(으)로 (用 N)。<br>3. <b>請求：</b>V-(으)세요 (請...)。"
                    },
                    segments: [
                        { word: "식사", reading: "siksa", meaning: "用餐", pos: "名詞" },
                        { word: "후에", reading: "hu-e", meaning: "之後", pos: "時間詞" },
                        { word: "식탁을", reading: "siktak-eul", meaning: "餐桌", pos: "名詞+助詞" },
                        { word: "닦았습니다.", reading: "dakkatseumnida", meaning: "擦了", pos: "動詞(過去)" },
                        { word: "책상", reading: "chaeksang", meaning: "書桌", pos: "名詞" },
                        { word: "위", reading: "wi", meaning: "上面", pos: "方位詞" },
                        { word: "물은", reading: "mur-eun", meaning: "水", pos: "名詞+助詞" },
                        { word: "이걸로", reading: "igeol-lo", meaning: "用這個", pos: "代名詞+助詞" },
                        { word: "닦으세요.", reading: "dakkuseyo", meaning: "請擦", pos: "請求句" }
                    ]
                },
                {
                    id: 475,
                    targetText: "이 넥타이는 정장에 잘 어울립니다. 그 원피스가 너무 잘 어울려요.",
                    sourceText: "這條領帶和正裝很相配。那件連身裙非常適合你。",
                    roman: "I nektain-eun jeongjang-e jal eoullimnida. Geu wonpiseu-ga neomu jal eoullyeoyo.",
                    learningTarget: {
                        ko: "어울리다",
                        zh: "適合/相配"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "어울리다 (適合、相配)",
                        content: "1. <b>動詞：</b>어울리다 (適合/相配)。<br>2. <b>副詞：</b>잘 (好地)；너무 (太)。<br>3. <b>對象：</b>N에 (和 N 相配)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "넥타이는", reading: "nektain-eun", meaning: "領帶", pos: "名詞+助詞" },
                        { word: "정장에", reading: "jeongjang-e", meaning: "和正裝", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好地", pos: "副詞" },
                        { word: "어울립니다.", reading: "eoullimnida", meaning: "相配", pos: "動詞" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "원피스가", reading: "wonpiseu-ga", meaning: "連身裙", pos: "名詞+助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "어울려요.", reading: "eoullyeoyo", meaning: "適合", pos: "動詞" }
                    ]
                },
                {
                    id: 476,
                    targetText: "친구에게 안부를 전해 주세요. 편지를 전해 달라고 부탁했어요.",
                    sourceText: "請向朋友傳達問候。拜託他幫忙傳達信件。",
                    roman: "Chingu-ege anbu-reul jeonhae juseyo. Pyeonji-reul jeonhae dallago butakhaesseoyo.",
                    learningTarget: {
                        ko: "전하다",
                        zh: "傳達"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "전하다 (傳達)",
                        content: "1. <b>請求：</b>V-아/어 주다 (請為我做...)。<br>2. <b>慣用：</b>안부를 전하다 (傳達問候)。<br>3. <b>間接請求：</b>V-아/어 달라고 하다 (拜託做...)."
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "向朋友", pos: "對象助詞" },
                        { word: "안부를", reading: "anbu-reul", meaning: "問候", pos: "名詞+助詞" },
                        { word: "전해 주세요.", reading: "jeonhae juseyo", meaning: "請傳達", pos: "請求句" },
                        { word: "편지를", reading: "pyeonji-reul", meaning: "信件", pos: "名詞+助詞" },
                        { word: "전해", reading: "jeonhae", meaning: "傳達", pos: "動詞" },
                        { word: "달라고", reading: "dallago", meaning: "請求給", pos: "動詞+連接" },
                        { word: "부탁했어요.", reading: "butakhaesseoyo", meaning: "拜託了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 477,
                    targetText: "라면을 끓일 때 계란을 하나 넣었습니다. 교환권을 넣어 줘서 좋았어요.",
                    sourceText: "煮拉麵時放了一個雞蛋。放了交換券進去，太好了。",
                    roman: "Ramyeon-eul kkeuril ttae gyeran-eul hana neoeotseumnida. Gyohwangwon-eul neoeo jwoseo joasseoyo.",
                    learningTarget: {
                        ko: "넣다",
                        zh: "放入"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "넣다 (放入)",
                        content: "1. <b>時間：</b>V-(으)ㄹ 때 (...的時候)。<br>2. <b>數量：</b>N을/를 하나 (一個)。<br>3. <b>原因：</b>V-아/어 줘서 (因為為我做...所以)。"
                    },
                    segments: [
                        { word: "라면을", reading: "ramyeon-eul", meaning: "拉麵", pos: "名詞+助詞" },
                        { word: "끓일 때", reading: "kkeuril ttae", meaning: "煮的時候", pos: "動詞片語" },
                        { word: "계란을", reading: "gyeran-eul", meaning: "雞蛋", pos: "名詞+助詞" },
                        { word: "하나", reading: "hana", meaning: "一個", pos: "數量詞" },
                        { word: "넣었습니다.", reading: "neoeotseumnida", meaning: "放入了", pos: "動詞(過去)" },
                        { word: "교환권을", reading: "gyohwangwon-eul", meaning: "交換券", pos: "名詞+助詞" },
                        { word: "넣어 줘서", reading: "neoeo jwoseo", meaning: "因為放入給我", pos: "動詞+連接" },
                        { word: "좋았어요.", reading: "joasseoyo", meaning: "太好了", pos: "形容詞(過去)" }
                    ]
                },
                {
                    id: 478,
                    targetText: "중요한 소식을 모두에게 알렸습니다. 문제가 생기면 저에게 알려 주세요.",
                    sourceText: "向所有人告知了重要消息。如果發生問題，請告訴我。",
                    roman: "Jung-yohan sosig-eul modu-ege allyeotseumnida. Munje-ga saenggimyeon jeo-ege allyeo juseyo.",
                    learningTarget: {
                        ko: "알리다",
                        zh: "告知"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "알리다 (告知)",
                        content: "1. <b>對象：</b>N에게 (給對象)。<br>2. <b>條件與請求：</b>V-(으)면 (如果...) + V-아/어 주다 (請為我做...)。"
                    },
                    segments: [
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "소식을", reading: "sosig-eul", meaning: "消息", pos: "名詞+助詞" },
                        { word: "모두에게", reading: "modu-ege", meaning: "給所有人", pos: "對象助詞" },
                        { word: "알렸습니다.", reading: "allyeotseumnida", meaning: "告知了", pos: "動詞(過去)" },
                        { word: "문제가", reading: "munje-ga", meaning: "問題", pos: "名詞+助詞" },
                        { word: "생기면", reading: "saenggimyeon", meaning: "如果發生", pos: "動詞+條件" },
                        { word: "저에게", reading: "jeo-ege", meaning: "給我", pos: "對象助詞" },
                        { word: "알려 주세요.", reading: "allyeo juseyo", meaning: "請告訴我", pos: "請求句" }
                    ]
                },
                {
                    id: 479,
                    targetText: "퇴근길에 잠깐 마트에 들렀어요. 서점에 들러서 새 책을 샀어요.",
                    sourceText: "下班路上順道去了超市一下。順道去書店買了新書。",
                    roman: "Toegeungir-e jamkkan mateu-e deulleosseoyo. Seojeom-e deulleoseo sae chaeg-eul sasseoyo.",
                    learningTarget: {
                        ko: "들르다",
                        zh: "順道拜訪"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "들르다 (順道拜訪)",
                        content: "1. <b>時間/地點：</b>N 길에 (在 N 路上)；N에 (到 N)。<br>2. <b>順序與原因：</b>V-아/어서 (做了...然後...)。<br>3. <b>副詞：</b>잠깐 (暫時)；새 (新)。"
                    },
                    segments: [
                        { word: "퇴근길에", reading: "toegeungir-e", meaning: "在下班路上", pos: "時間片語" },
                        { word: "잠깐", reading: "jamkkan", meaning: "暫時", pos: "副詞" },
                        { word: "마트에", reading: "mateu-e", meaning: "去超市", pos: "目的地" },
                        { word: "들렀어요.", reading: "deulleosseoyo", meaning: "順道去了", pos: "動詞(過去)" },
                        { word: "서점에", reading: "seojeom-e", meaning: "去書店", pos: "目的地" },
                        { word: "들러서", reading: "deulleoseo", meaning: "順道去了後", pos: "動詞+連接" },
                        { word: "새", reading: "sae", meaning: "新", pos: "冠形詞" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "샀어요.", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 480,
                    targetText: "배가 불러서 음식을 조금 남겼어요. 음식을 너무 많이 시켜서 조금 남겼어요.",
                    sourceText: "因為肚子飽了，所以剩下了一點食物。點了太多食物，剩下一點點。",
                    roman: "Bae-ga bulleoseo eumsig-eul jogeum namgyeosseoyo. Eumsig-eul neomu mani sikyeoseo jogeum namgyeosseoyo.",
                    learningTarget: {
                        ko: "남기다",
                        zh: "剩下"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "남기다 (剩下)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>副詞：</b>조금 (一點點)；너무 많이 (太多)。<br>3. <b>使動：</b>시키다 (使...做/點餐)。"
                    },
                    segments: [
                        { word: "배가", reading: "bae-ga", meaning: "肚子", pos: "名詞+助詞" },
                        { word: "불러서", reading: "bulleoseo", meaning: "因為飽", pos: "形容詞+連接" },
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "조금", reading: "jogeum", meaning: "一點", pos: "副詞" },
                        { word: "남겼어요.", reading: "namgyeosseoyo", meaning: "剩下了", pos: "動詞(過去)" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "많이", reading: "mani", meaning: "多", pos: "副詞" },
                        { word: "시켜서", reading: "sikyeoseo", meaning: "因為點了", pos: "動詞+連接" }
                    ]
                },
                {
                    id: 481,
                    targetText: "물이 끓기 시작하면 불을 줄이세요. 물이 끓은 후에 채소를 넣으세요.",
                    sourceText: "水開始沸騰時，請轉小火。水沸騰之後再放入蔬菜。",
                    roman: "Mur-i kkeutgi sijakhamyeon bur-eul juriseyo. Mur-i kkeureun hu-e chaeso-reul neoeuseyo.",
                    learningTarget: {
                        ko: "끓다",
                        zh: "沸騰"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "끓다 (沸騰)",
                        content: "1. <b>條件與請求：</b>V-(으)면 (如果...) + V-(으)세요 (請...)。<br>2. <b>時間：</b>V-(으)ㄴ 후 (做了...之後)。<br>3. <b>複合動詞：</b>불을 줄이다 (轉小火)。"
                    },
                    segments: [
                        { word: "물이", reading: "mur-i", meaning: "水", pos: "名詞+助詞" },
                        { word: "끓기", reading: "kkeutgi", meaning: "沸騰", pos: "動詞名詞化" },
                        { word: "시작하면", reading: "sijakhamyeon", meaning: "如果開始", pos: "動詞+條件" },
                        { word: "불을", reading: "bur-eul", meaning: "火", pos: "名詞+助詞" },
                        { word: "줄이세요.", reading: "juriseyo", meaning: "請減少", pos: "請求句" },
                        { word: "끓은", reading: "kkeureun", meaning: "沸騰的", pos: "動詞修飾" },
                        { word: "후에", reading: "hu-e", meaning: "之後", pos: "名詞" },
                        { word: "채소를", reading: "chaeso-reul", meaning: "蔬菜", pos: "名詞+助詞" },
                        { word: "넣으세요.", reading: "neoeuseyo", meaning: "請放入", pos: "請求句" }
                    ]
                },
                {
                    id: 482,
                    targetText: "질문에 큰 목소리로 답했어요. 다음 물음에 답하십시오.",
                    sourceText: "用宏亮的聲音回答了問題。請回答以下問題。",
                    roman: "Jilmun-e keun moksori-ro dabaesseoyo. Daeum mur-eum-e dabhasipsio.",
                    learningTarget: {
                        ko: "답하다",
                        zh: "回答"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "답하다 (回答)",
                        content: "1. <b>手段：</b>N(으)로 (以 N 方式)。<br>2. <b>對象：</b>N에 (對 N)。<br>3. <b>正式請求：</b>V-십시오 (請... - 格式體)。"
                    },
                    segments: [
                        { word: "질문에", reading: "jilmun-e", meaning: "對問題", pos: "名詞+助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "목소리로", reading: "moksori-ro", meaning: "以聲音", pos: "名詞+助詞" },
                        { word: "답했어요.", reading: "dabaesseoyo", meaning: "回答了", pos: "動詞(過去)" },
                        { word: "다음", reading: "daeum", meaning: "下一", pos: "名詞" },
                        { word: "물음에", reading: "mur-eum-e", meaning: "對提問", pos: "名詞+助詞" },
                        { word: "답하십시오.", reading: "dabhasipsio", meaning: "請回答", pos: "請求句" }
                    ]
                },
                {
                    id: 483,
                    targetText: "미안해요, 제가 잘못했어요. 하루에 잘못한 일을 써서 정리합니다.",
                    sourceText: "對不起，是我做錯了。寫下並整理一天做錯的事情。",
                    roman: "Mianhaeyo, je-ga jalmothaesseoyo. Haru-e jalmothan ir-eul sseoseo jeongnihamnida.",
                    learningTarget: {
                        ko: "잘못하다",
                        zh: "做錯"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "잘못하다 (做錯)",
                        content: "1. <b>動詞：</b>잘못하다 (做錯/錯誤地做)。<br>2. <b>修飾與順序：</b>V-(으)ㄴ N (過去修飾：做錯的事情)；V-아/어서 (然後)。"
                    },
                    segments: [
                        { word: "미안해요,", reading: "mianhaeyo", meaning: "對不起", pos: "動詞" },
                        { word: "제가", reading: "je-ga", meaning: "我", pos: "代名詞+助詞" },
                        { word: "잘못했어요.", reading: "jalmothaesseoyo", meaning: "做錯了", pos: "動詞(過去)" },
                        { word: "하루에", reading: "haru-e", meaning: "在一天", pos: "時間詞" },
                        { word: "잘못한", reading: "jalmothan", meaning: "做錯的", pos: "動詞修飾" },
                        { word: "일을", reading: "ir-eul", meaning: "事情", pos: "名詞+助詞" },
                        { word: "써서", reading: "sseoseo", meaning: "寫下後", pos: "動詞+連接" },
                        { word: "정리합니다.", reading: "jeongnihamnida", meaning: "整理", pos: "動詞" }
                    ]
                },
                {
                    id: 484,
                    targetText: "여행 가기 전에 날씨를 알아봐야 해요. 정보를 알아보고 가르쳐 주신대요.",
                    sourceText: "旅行前必須先查好天氣。聽說他會去打聽情報後告訴我。",
                    roman: "Yeohaeng gagi jeon-e nalssi-reul arabwaya haeyo. Jeongbo-reul arabogo gareuchyeo jusindaeyo.",
                    learningTarget: {
                        ko: "알아보다",
                        zh: "打聽/查證"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "알아보다 (打聽、查證)",
                        content: "1. <b>時間與義務：</b>V-기 전에 (在...之前) + V-아/어야 하다 (必須...)。<br>2. <b>間接引用：</b>V-(으)ㄴ/는대요 (聽說... - 縮略形)。<br>3. <b>授受：</b>V-아/어 주시다 (為我做 - 敬語)。"
                    },
                    segments: [
                        { word: "여행", reading: "yeohaeng", meaning: "旅行", pos: "名詞" },
                        { word: "가기 전에", reading: "gagi jeon-e", meaning: "在去之前", pos: "時間片語" },
                        { word: "날씨를", reading: "nalssi-reul", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "알아봐야 해요.", reading: "arabwaya haeyo", meaning: "必須打聽", pos: "義務句" },
                        { word: "정보를", reading: "jeongbo-reul", meaning: "情報", pos: "名詞+助詞" },
                        { word: "알아보고", reading: "arabogo", meaning: "打聽後", pos: "動詞+連接" },
                        { word: "가르쳐", reading: "gareuchyeo", meaning: "教導", pos: "動詞" },
                        { word: "주신대요.", reading: "jusindaeyo", meaning: "聽說會給予", pos: "間接引用縮略" }
                    ]
                },
                {
                    id: 485,
                    targetText: "야채를 볶아서 반찬을 만들었어요. 김치를 볶아서 먹었어요.",
                    sourceText: "炒了蔬菜做了小菜。炒了泡菜來吃。",
                    roman: "Yachae-reul bokkaseo banchan-eul mandeureosseoyo. Gimchi-reul bokkaseo meogeosseoyo.",
                    learningTarget: {
                        ko: "볶다",
                        zh: "炒"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "볶다 (炒)",
                        content: "1. <b>順序與原因：</b>V-아/어서 (做了...然後...)。<br>2. <b>複合動作：</b>볶아 먹다 (炒來吃)；반찬을 만들다 (做小菜)。"
                    },
                    segments: [
                        { word: "야채를", reading: "yachae-reul", meaning: "蔬菜", pos: "名詞+助詞" },
                        { word: "볶아서", reading: "bokkaseo", meaning: "炒了後", pos: "動詞+連接" },
                        { word: "반찬을", reading: "banchan-eul", meaning: "小菜", pos: "名詞+助詞" },
                        { word: "만들었어요.", reading: "mandeureosseoyo", meaning: "製作了", pos: "動詞(過去)" },
                        { word: "김치를", reading: "gimchi-reul", meaning: "泡菜", pos: "名詞+助詞" },
                        { word: "먹었어요.", reading: "meogeosseoyo", meaning: "吃了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 486,
                    targetText: "쓰레기는 땅에 버리지 말고 주우세요. 길에서 떨어진 동전을 주웠어요.",
                    sourceText: "請不要把垃圾扔在地上，要撿起來。撿起了掉在路上的硬幣。",
                    roman: "Sseuregi-neun ttang-e beoriji malgo juuseyo. Gir-eseo tteoreojin dongjeon-eul juwosseoyo.",
                    learningTarget: {
                        ko: "줍다",
                        zh: "撿"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "줍다 (撿)",
                        content: "1. <b>勸阻：</b>V-지 말고 (不要做...)。<br>2. <b>修飾：</b>V-(으)ㄴ N (過去修飾：掉落的硬幣)。<br>3. <b>不規則：</b>ㅂ不規則 (줍다 ➝ 주웠어요)。"
                    },
                    segments: [
                        { word: "쓰레기는", reading: "sseuregi-neun", meaning: "垃圾", pos: "名詞+助詞" },
                        { word: "땅에", reading: "ttang-e", meaning: "在地上", pos: "地點" },
                        { word: "버리지 말고", reading: "beoriji malgo", meaning: "不要丟棄", pos: "禁止連接" },
                        { word: "주우세요.", reading: "juuseyo", meaning: "請撿", pos: "請求句" },
                        { word: "길에서", reading: "gir-eseo", meaning: "在路上", pos: "場所" },
                        { word: "떨어진", reading: "tteoreojin", meaning: "掉落的", pos: "動詞修飾" },
                        { word: "동전을", reading: "dongjeon-eul", meaning: "硬幣", pos: "名詞+助詞" },
                        { word: "주웠어요.", reading: "juwosseoyo", meaning: "撿了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 487,
                    targetText: "실수로 유리컵이 깨졌습니다. 그릇이 깨지지 않도록 조심할게요.",
                    sourceText: "不小心把玻璃杯弄碎了。我會小心，避免碗碟碎掉。",
                    roman: "Silsuro yuri-keob-i kkaejyeotseumnida. Geureus-i kkaejiji antorok josimhalgeyo.",
                    learningTarget: {
                        ko: "깨지다",
                        zh: "碎掉/破碎"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "깨지다 (碎掉、破碎)",
                        content: "1. <b>被動：</b>깨지다 (碎掉 - 被動)。<br>2. <b>原因/手段：</b>N(으)로 (因為 N/以 N 方式)。<br>3. <b>目的與承諾：</b>V-지 않도록 (為了不要...) + V-(으)ㄹ게요 (我會...)。"
                    },
                    segments: [
                        { word: "실수로", reading: "silsuro", meaning: "不小心", pos: "名詞+助詞" },
                        { word: "유리컵이", reading: "yuri-keob-i", meaning: "玻璃杯", pos: "名詞+助詞" },
                        { word: "깨졌습니다.", reading: "kkaejyeotseumnida", meaning: "碎了", pos: "動詞(過去)" },
                        { word: "그릇이", reading: "geureus-i", meaning: "碗碟", pos: "名詞+助詞" },
                        { word: "깨지지 않도록", reading: "kkaejiji antorok", meaning: "為了不要碎掉", pos: "否定目的" },
                        { word: "조심할게요.", reading: "josimhalgeyo", meaning: "我會小心", pos: "承諾句" }
                    ]
                },
                {
                    id: 488,
                    targetText: "이번 사업은 분명 잘될 겁니다. 일이 잘돼서 모두에게 칭찬 받았어요.",
                    sourceText: "這次的事業一定會順利。因為工作順利，得到了大家的稱讚。",
                    roman: "Ibeon sa-eob-eun bunmyeong jal doel geomnida. Ir-i jal dwaeseo modu-ege chingchan badasseoyo.",
                    learningTarget: {
                        ko: "잘되다",
                        zh: "順利"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "잘되다 (順利)",
                        content: "1. <b>未來意志：</b>V-(으)ㄹ 겁니다 (將會...)。<br>2. <b>原因：</b>V-아/어서 (因為...所以...)。<br>3. <b>副詞與對象：</b>분명 (明確地)；N에게 (給對象)。"
                    },
                    segments: [
                        { word: "이번", reading: "ibeon", meaning: "這次", pos: "冠形詞" },
                        { word: "사업은", reading: "sa-eob-eun", meaning: "事業", pos: "名詞+助詞" },
                        { word: "분명", reading: "bunmyeong", meaning: "明確地", pos: "副詞" },
                        { word: "잘될 겁니다.", reading: "jal doel geomnida", meaning: "將會順利", pos: "未來式" },
                        { word: "일이", reading: "ir-i", meaning: "工作", pos: "名詞+助詞" },
                        { word: "잘돼서", reading: "jal dwaeseo", meaning: "因為順利", pos: "動詞+連接" },
                        { word: "모두에게", reading: "modu-ege", meaning: "給所有人", pos: "對象助詞" },
                        { word: "칭찬", reading: "chingchan", meaning: "稱讚", pos: "名詞" },
                        { word: "받았어요.", reading: "badatsseoyo", meaning: "收到了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 489,
                    targetText: "이 옷은 너무 오래돼서 버릴 거예요. 병을 안 버리고 필통으로 쓰고 있어요.",
                    sourceText: "這件衣服太舊了，我要丟掉。沒有丟掉瓶子，而是用來當筆袋。",
                    roman: "I os-eun neomu oraedwaeseo beoril geoyeyo. Byeong-eul an beorigo piltong-euro sseugo isseoyo.",
                    learningTarget: {
                        ko: "버리다",
                        zh: "丟棄"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "버리다 (丟棄)",
                        content: "1. <b>原因與未來：</b>V-아/어서 (因為...) + V-(으)ㄹ 거예요 (將會...)。<br>2. <b>否定與順序：</b>V-지 않고 (不...並...)；N(으)로 (作為 N)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "옷은", reading: "os-eun", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "오래돼서", reading: "oraedwaeseo", meaning: "因為舊了", pos: "形容詞+連接" },
                        { word: "버릴 거예요.", reading: "beoril geoyeyo", meaning: "將會丟掉", pos: "未來式" },
                        { word: "병을", reading: "byeong-eul", meaning: "瓶子", pos: "名詞+助詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "버리고", reading: "beorigo", meaning: "丟棄並", pos: "動詞+連接" },
                        { word: "필통으로", reading: "piltong-euro", meaning: "作為筆袋", pos: "名詞+助詞" },
                        { word: "쓰고 있어요.", reading: "sseugo isseoyo", meaning: "正在使用", pos: "狀態持續" }
                    ]
                },
                {
                    id: 490,
                    targetText: "주말에 친구들과 삼겹살을 구워 먹었습니다. 먼저 고기를 프라이팬에 굽습니다.",
                    sourceText: "週末和朋友們烤了三層肉來吃。首先把肉放在平底鍋上烤。",
                    roman: "Jumal-e chingu-deul-gwa samgyeopsar-eul guwo meogeotseumnida. Meonjeo gogi-reul peuraipaen-e gupseumnida.",
                    learningTarget: {
                        ko: "굽다",
                        zh: "烤"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "굽다 (烤)",
                        content: "1. <b>不規則：</b>ㅂ不規則 (굽다 ➝ 구워)。<br>2. <b>複合動作：</b>구워 먹다 (烤來吃)。<br>3. <b>地點與順序：</b>N에 (在 N)；먼저 (首先)。"
                    },
                    segments: [
                        { word: "주말에", reading: "jumal-e", meaning: "在週末", pos: "時間詞" },
                        { word: "친구들과", reading: "chingu-deul-gwa", meaning: "和朋友們", pos: "名詞+助詞" },
                        { word: "삼겹살을", reading: "samgyeopsar-eul", meaning: "三層肉", pos: "名詞+助詞" },
                        { word: "구워", reading: "guwo", meaning: "烤", pos: "動詞" },
                        { word: "먹었습니다.", reading: "meogeotseumnida", meaning: "吃了", pos: "動詞(過去)" },
                        { word: "먼저", reading: "meonjeo", meaning: "首先", pos: "副詞" },
                        { word: "고기를", reading: "gogi-reul", meaning: "肉", pos: "名詞+助詞" },
                        { word: "프라이팬에", reading: "peuraipaen-e", meaning: "在平底鍋", pos: "地點" },
                        { word: "굽습니다.", reading: "gupseumnida", meaning: "烤", pos: "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "8. 動作、感官與維護",
            sentences: [
                {
                    id: 491,
                    targetText: "손으로 만지면 그림이 손상될 수 있어요. 입구 앞에 있는 물건은 만지면 안 됩니다.",
                    sourceText: "用手觸摸的話，圖畫可能會受損。入口前的物品不能觸摸。",
                    roman: "Son-euro manjimyeon geurim-i sonsangdoel su isseoyo. Ip-gu ap-e inneun mulgeon-eun manjimyeon an doemnida.",
                    learningTarget: {
                        ko: "만지다",
                        zh: "觸摸"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "만지다 (觸摸)",
                        content: "1. <b>禁止：</b>V-(으)면 안 되다 (不可以...)。<br>2. <b>可能性：</b>V-(으)ㄹ 수 있다 (可能/能...)。<br>3. <b>修飾與手段：</b>V-는 N (正在做...的 N)；N(으)로 (用 N)。"
                    },
                    segments: [
                        { word: "손으로", reading: "son-euro", meaning: "用手", pos: "名詞+助詞" },
                        { word: "만지면", reading: "manjimyeon", meaning: "如果觸摸", pos: "動詞+條件" },
                        { word: "그림이", reading: "geurim-i", meaning: "圖畫", pos: "名詞+助詞" },
                        { word: "손상될 수 있어요.", reading: "sonsangdoel su isseoyo", meaning: "可能會受損", pos: "可能形" },
                        { word: "입구", reading: "ip-gu", meaning: "入口", pos: "名詞" },
                        { word: "앞에", reading: "ap-e", meaning: "在前面", pos: "方位詞" },
                        { word: "있는", reading: "inneun", meaning: "在的", pos: "形容詞修飾" },
                        { word: "물건은", reading: "mulgeon-eun", meaning: "物品", pos: "名詞+助詞" },
                        { word: "안 됩니다.", reading: "an doemnida", meaning: "不可以", pos: "否定動詞" }
                    ]
                },
                {
                    id: 492,
                    targetText: "배가 고파서 배달 음식을 불렀습니다. 친구를 불러서 같이 놀자고 했어요.",
                    sourceText: "因為肚子餓，叫了外送食物。叫了朋友一起去玩。",
                    roman: "Bae-ga gopaseo baedal eumsig-eul bulleotseumnida. Chingu-reul bulleoseo gachi noljago haesseoyo.",
                    learningTarget: {
                        ko: "부르다",
                        zh: "呼喚/叫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "부르다 (呼喚、叫)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>間接引用：</b>V-(으)ㄹ자고 하다 (提議...說)。<br>3. <b>不規則：</b>르不規則 (부르다 ➝ 불렀어요)."
                    },
                    segments: [
                        { word: "배가", reading: "bae-ga", meaning: "肚子", pos: "名詞+助詞" },
                        { word: "고파서", reading: "gopaseo", meaning: "因為餓", pos: "形容詞+連接" },
                        { word: "배달", reading: "baedal", meaning: "外送", pos: "名詞" },
                        { word: "음식을", reading: "eumsig-eul", meaning: "食物", pos: "名詞+助詞" },
                        { word: "불렀습니다.", reading: "bulleotseumnida", meaning: "叫了", pos: "動詞(過去)" },
                        { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "불러서", reading: "bulleoseo", meaning: "叫了後", pos: "動詞+連接" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "놀자고", reading: "noljago", meaning: "說要玩", pos: "間接引用" },
                        { word: "했어요.", reading: "haesseoyo", meaning: "說了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 493,
                    targetText: "계산이 틀린 것 같으니 다시 확인해 주세요. 틀린 것을 고르십시오.",
                    sourceText: "好像算錯了，請再次確認。請選出錯誤的選項。",
                    roman: "Gyesan-i teullin geot gateuni dasi hwaginhae juseyo. Teullin geoseul goreusipsio.",
                    learningTarget: {
                        ko: "틀리다",
                        zh: "錯誤/不對"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "틀리다 (錯誤、不對)",
                        content: "1. <b>推測與原因：</b>V-(으)ㄴ 것 같다 (好像...) + V-(으)니 (因為...)。<br>2. <b>請求：</b>V-(으)세요 (請...)；V-십시오 (請... - 格式體)。"
                    },
                    segments: [
                        { word: "계산이", reading: "gyesan-i", meaning: "計算", pos: "名詞+助詞" },
                        { word: "틀린", reading: "teullin", meaning: "錯誤的", pos: "動詞修飾" },
                        { word: "것", reading: "geot", meaning: "這件事", pos: "名詞" },
                        { word: "같으니", reading: "gateuni", meaning: "因為好像", pos: "形容詞+連接" },
                        { word: "다시", reading: "dasi", meaning: "再次", pos: "副詞" },
                        { word: "확인해", reading: "hwaginhae", meaning: "確認", pos: "動詞" },
                        { word: "주세요.", reading: "juseyo", meaning: "請給我", pos: "請求句" },
                        { word: "것을", reading: "geoseul", meaning: "事物", pos: "名詞+助詞" },
                        { word: "고르십시오.", reading: "goreusipsio", meaning: "請選擇", pos: "請求句" }
                    ]
                },
                {
                    id: 494,
                    targetText: "너무 어려워서 이 문제를 풀지 못했어요. 어려운 문제를 풀어서 기뻤어요.",
                    sourceText: "因為太難了，沒能解開這個問題。解開了困難的問題，很高興。",
                    roman: "Neomu eoryeowoseo i munje-reul pulji mothaesseoyo. Eoryeoun munje-reul pureoseo gippeosseoyo.",
                    learningTarget: {
                        ko: "풀다",
                        zh: "解開/解除"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "풀다 (解開、解除)",
                        content: "1. <b>原因與否定能力：</b>V-아/어서 (因為...) + V-지 못하다 (沒能做...)。<br>2. <b>不規則：</b>ㄹ不規則 (풀다 ➝ 풀어서)。"
                    },
                    segments: [
                        { word: "너무", reading: "neomu", meaning: "太", pos: "副詞" },
                        { word: "어려워서", reading: "eoryeowoseo", meaning: "因為困難", pos: "形容詞+連接" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "문제를", reading: "munje-reul", meaning: "問題", pos: "名詞+助詞" },
                        { word: "풀지 못했어요.", reading: "pulji mothaesseoyo", meaning: "沒能解開", pos: "否定能力" },
                        { word: "어려운", reading: "eoryeoun", meaning: "困難的", pos: "形容詞修飾" },
                        { word: "풀어서", reading: "pureoseo", meaning: "因為解開", pos: "動詞+連接" },
                        { word: "기뻤어요.", reading: "gippeosseoyo", meaning: "很高興", pos: "形容詞(過去)" }
                    ]
                },
                {
                    id: 495,
                    targetText: "마당에 예쁜 꽃을 기르고 싶어요. 이 아파트에서는 개를 기를 수 있어요.",
                    sourceText: "想在院子裡種美麗的花。這間公寓可以養狗。",
                    roman: "Madang-e yeppeun kkoch-eul gireugo sipeoyo. I apateu-eseo-neun gae-reul gireul su isseoyo.",
                    learningTarget: {
                        ko: "기르다",
                        zh: "飼養"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "기르다 (飼養)",
                        content: "1. <b>願望：</b>V-고 싶다 (想做...)。<br>2. <b>地點與能力：</b>N에서 (在 N) + V-(으)ㄹ 수 있다 (可以...)。"
                    },
                    segments: [
                        { word: "마당에", reading: "madang-e", meaning: "在院子裡", pos: "地點" },
                        { word: "예쁜", reading: "yeppeun", meaning: "美麗的", pos: "形容詞修飾" },
                        { word: "꽃을", reading: "kkoch-eul", meaning: "花", pos: "名詞+助詞" },
                        { word: "기르고 싶어요.", reading: "gireugo sipeoyo", meaning: "想種植", pos: "動詞片語" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "아파트에서는", reading: "apateu-eseo-neun", meaning: "在公寓裡", pos: "場所+助詞" },
                        { word: "개를", reading: "gae-reul", meaning: "狗", pos: "名詞+助詞" },
                        { word: "기를 수 있어요.", reading: "gireul su isseoyo", meaning: "可以養", pos: "可能形" }
                    ]
                },
                {
                    id: 496,
                    targetText: "시험 답은 모두 다 맞았습니다. 순서대로 맞는 것을 고르십시오.",
                    sourceText: "考試答案全都答對了。請按順序選出正確的選項。",
                    roman: "Siheom dab-eun modu da majatseumnida. Sunseo-daero manneun geoseul goreusipsio.",
                    learningTarget: {
                        ko: "맞다",
                        zh: "正確"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "맞다 (正確)",
                        content: "1. <b>副詞：</b>모두 다 (全都)；순서대로 (按順序)。<br>2. <b>請求與修飾：</b>V-십시오 (請... - 格式體)；V-는 N (正確的 N)。"
                    },
                    segments: [
                        { word: "시험", reading: "siheom", meaning: "考試", pos: "名詞" },
                        { word: "답은", reading: "dab-eun", meaning: "答案", pos: "名詞+助詞" },
                        { word: "모두", reading: "modu", meaning: "全都", pos: "副詞" },
                        { word: "다", reading: "da", meaning: "都", pos: "副詞" },
                        { word: "맞았습니다.", reading: "majatseumnida", meaning: "答對了", pos: "動詞(過去)" },
                        { word: "순서대로", reading: "sunseo-daero", meaning: "按順序", pos: "名詞+助詞" },
                        { word: "맞는", reading: "manneun", meaning: "正確的", pos: "動詞修飾" },
                        { word: "것을", reading: "geoseul", meaning: "事物", pos: "名詞+助詞" },
                        { word: "고르십시오.", reading: "goreusipsio", meaning: "請選擇", pos: "請求句" }
                    ]
                },
                {
                    id: 497,
                    targetText: "이 아이는 벌써 키가 많이 자랐어요. 시골에서 자랐습니다.",
                    sourceText: "這個孩子個子已經長高很多了。在鄉下長大。",
                    roman: "I ai-neun beolsseo ki-ga mani jarasseoyo. Sigol-eseo jaratseumnida.",
                    learningTarget: {
                        ko: "자라다",
                        zh: "成長"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "자라다 (成長)",
                        content: "1. <b>時間與副詞：</b>벌써 (已經)；많이 (很多)。<br>2. <b>地點：</b>N에서 (在 N)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "아이는", reading: "ai-neun", meaning: "孩子", pos: "名詞+助詞" },
                        { word: "벌써", reading: "beolsseo", meaning: "已經", pos: "副詞" },
                        { word: "키가", reading: "ki-ga", meaning: "個子", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "자랐어요.", reading: "jarasseoyo", meaning: "長大了", pos: "動詞(過去)" },
                        { word: "시골에서", reading: "sigol-eseo", meaning: "在鄉下", pos: "場所" },
                        { word: "자랐습니다.", reading: "jaratseumnida", meaning: "成長了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 498,
                    targetText: "친구의 중요한 가방을 잠깐 맡았습니다. 가방을 맡아 주는 곳도 있습니다.",
                    sourceText: "暫時保管了朋友的重要包包。也有可以幫忙保管包包的地方。",
                    roman: "Chingu-ui jung-yohan gabang-eul jamkkan matatseumnida. Gabang-eul mata juneun got-do itseumnida.",
                    learningTarget: {
                        ko: "맡다",
                        zh: "保管/承擔"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "맡다 (保管、承擔)",
                        content: "1. <b>修飾：</b>N의 N (N 的 N)；V-는 N (做...的 N)。<br>2. <b>授受：</b>V-아/어 주다 (為我做...)。<br>3. <b>副詞：</b>잠깐 (暫時)；~도 (也)。"
                    },
                    segments: [
                        { word: "친구의", reading: "chingu-ui", meaning: "朋友的", pos: "名詞+助詞" },
                        { word: "중요한", reading: "jung-yohan", meaning: "重要的", pos: "形容詞修飾" },
                        { word: "가방을", reading: "gabang-eul", meaning: "包包", pos: "名詞+助詞" },
                        { word: "잠깐", reading: "jamkkan", meaning: "暫時", pos: "副詞" },
                        { word: "맡았습니다.", reading: "matatseumnida", meaning: "保管了", pos: "動詞(過去)" },
                        { word: "가방을", reading: "gabang-eul", meaning: "包包", pos: "名詞+助詞" },
                        { word: "맡아", reading: "mata", meaning: "保管", pos: "動詞" },
                        { word: "주는", reading: "juneun", meaning: "給予的", pos: "動詞修飾" },
                        { word: "곳도", reading: "got-do", meaning: "地方也", pos: "名詞+助詞" },
                        { word: "있습니다.", reading: "itseumnida", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 499,
                    targetText: "우리는 기차역에서 잠시 헤어졌습니다. 친한 친구와 헤어지기 싫습니다.",
                    sourceText: "我們在火車站暫時分開了。不想和親密的朋友分開。",
                    roman: "Uri-neun gichayeog-eseo jamsi he-eojyeotseumnida. Chinhan chingu-wa he-eojigi silseumnida.",
                    learningTarget: {
                        ko: "헤어지다",
                        zh: "分手/離別"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "헤어지다 (分手、離別)",
                        content: "1. <b>場所與副詞：</b>N에서 (在 N)；잠시 (暫時)。<br>2. <b>情緒表達：</b>V-기 싫다 (不喜歡做...)."
                    },
                    segments: [
                        { word: "우리는", reading: "uri-neun", meaning: "我們", pos: "代名詞+助詞" },
                        { word: "기차역에서", reading: "gichayeog-eseo", meaning: "在火車站", pos: "場所" },
                        { word: "잠시", reading: "jamsi", meaning: "暫時", pos: "副詞" },
                        { word: "헤어졌습니다.", reading: "he-eojyeotseumnida", meaning: "分開了", pos: "動詞(過去)" },
                        { word: "친한", reading: "chinhan", meaning: "親密的", pos: "形容詞修飾" },
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "헤어지기", reading: "he-eojigi", meaning: "分開", pos: "動詞名詞化" },
                        { word: "싫습니다.", reading: "silseumnida", meaning: "不喜歡", pos: "形容詞" }
                    ]
                },
                {
                    id: 500,
                    targetText: "실수로 적은 글씨를 지우개로 지웠습니다. 지우개로 지울 수 없습니다.",
                    sourceText: "用橡皮擦擦掉了寫錯的字。無法用橡皮擦擦掉。",
                    roman: "Silsuro jeogeun geulsireul jiugae-ro jiwotseumnida. Jiugae-ro jiul su eopseumnida.",
                    learningTarget: {
                        ko: "지우다",
                        zh: "消除/擦掉"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "지우다 (消除、擦掉)",
                        content: "1. <b>手段：</b>N(으)로 (用 N)。<br>2. <b>修飾：</b>V-(으)ㄴ N (過去修飾：寫下的字)。<br>3. <b>能力否定：</b>V-(으)ㄹ 수 없다 (無法...)。"
                    },
                    segments: [
                        { word: "실수로", reading: "silsuro", meaning: "因為失誤", pos: "名詞+助詞" },
                        { word: "적은", reading: "jeogeun", meaning: "寫下的", pos: "動詞修飾" },
                        { word: "글씨를", reading: "geulsireul", meaning: "字", pos: "名詞+助詞" },
                        { word: "지우개로", reading: "jiugae-ro", meaning: "用橡皮擦", pos: "名詞+助詞" },
                        { word: "지웠습니다.", reading: "jiwotseumnida", meaning: "擦掉了", pos: "動詞(過去)" },
                        { word: "지울 수 없습니다.", reading: "jiul su eopseumnida", meaning: "無法擦掉", pos: "否定可能形" }
                    ]
                },
                {
                    id: 501,
                    targetText: "머리를 완전히 마른 후에 자르세요. 날씨가 좋아서 빨래가 잘 마르겠어요.",
                    sourceText: "等頭髮完全乾之後再剪。天氣很好，衣服應該會很快乾。",
                    roman: "Meori-reul wanjeonhi mareun hu-e jareuseyo. Nalssi-ga joaseo ppallae-ga jal mareugesseoyo.",
                    learningTarget: {
                        ko: "마르다",
                        zh: "乾燥"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마르다 (乾燥)",
                        content: "1. <b>時間與請求：</b>V-(으)ㄴ 후 (做了...之後) + V-(으)세요 (請...)。<br>2. <b>原因與推測：</b>V-아/어서 (因為...) + V-겠어요 (將會...)。<br>3. <b>副詞：</b>완전히 (完全地)；잘 (好好地)。"
                    },
                    segments: [
                        { word: "머리를", reading: "meori-reul", meaning: "頭髮", pos: "名詞+助詞" },
                        { word: "완전히", reading: "wanjeonhi", meaning: "完全地", pos: "副詞" },
                        { word: "마른", reading: "mareun", meaning: "乾的", pos: "動詞修飾" },
                        { word: "후에", reading: "hu-e", meaning: "之後", pos: "名詞" },
                        { word: "자르세요.", reading: "jareuseyo", meaning: "請剪", pos: "請求句" },
                        { word: "날씨가", reading: "nalssi-ga", meaning: "天氣", pos: "名詞+助詞" },
                        { word: "좋아서", reading: "joaseo", meaning: "因為好", pos: "形容詞+連接" },
                        { word: "빨래가", reading: "ppallae-ga", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好地", pos: "副詞" },
                        { word: "마르겠어요.", reading: "mareugesseoyo", meaning: "應該會乾", pos: "未來推測" }
                    ]
                },
                {
                    id: 502,
                    targetText: "비를 맞아서 옷이 젖은 채로 집에 왔어요. 물에 젖은 수건을 잘 말려 주세요.",
                    sourceText: "因為淋了雨，衣服濕透著回家了。請把被水弄濕的毛巾好好曬乾。",
                    roman: "Bi-reul majaseo os-i jeojeun chaero jib-e wasseoyo. Mur-e jeojeun sugeon-eul jal mallyeo juseyo.",
                    learningTarget: {
                        ko: "젖다",
                        zh: "淋濕"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "젖다 (淋濕)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>狀態：</b>V-(으)ㄴ 채로 (保持 N 狀態)。<br>3. <b>請求：</b>V-아/어 주다 (請幫我做...)。"
                    },
                    segments: [
                        { word: "비를", reading: "bi-reul", meaning: "雨", pos: "名詞+助詞" },
                        { word: "맞아서", reading: "majaseo", meaning: "因為淋了", pos: "動詞+連接" },
                        { word: "옷이", reading: "os-i", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "젖은", reading: "jeojeun", meaning: "濕的", pos: "動詞修飾" },
                        { word: "채로", reading: "chaero", meaning: "狀態", pos: "名詞+助詞" },
                        { word: "집에", reading: "jib-e", meaning: "家", pos: "目的地" },
                        { word: "왔어요.", reading: "wasseoyo", meaning: "來了", pos: "動詞(過去)" },
                        { word: "물에", reading: "mur-e", meaning: "在水裡", pos: "地點" },
                        { word: "수건을", reading: "sugeon-eul", meaning: "毛巾", pos: "名詞+助詞" },
                        { word: "잘", reading: "jal", meaning: "好地", pos: "副詞" },
                        { word: "말려 주세요.", reading: "mallyeo juseyo", meaning: "請曬乾", pos: "請求句" }
                    ]
                },
                {
                    id: 503,
                    targetText: "할머니가 텃밭에 채소를 키우십니다. 부모님은 정원을 가꾸며 꽃을 키워요.",
                    sourceText: "奶奶在菜園裡種蔬菜。父母親整理庭院並種花。",
                    roman: "Halmeoni-ga teotbad-e chaeso-reul ki-usimnida. Bumonim-eun jeongwon-eul gakkumyeo kkoch-eul ki-ugoyo.",
                    learningTarget: {
                        ko: "키우다",
                        zh: "養育/種植"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "키우다 (養育、種植)",
                        content: "1. <b>地點與尊敬：</b>N에 (在 N) + V-시 (尊敬)。<br>2. <b>同時動作：</b>V-(으)며 (一邊...一邊.../並)。"
                    },
                    segments: [
                        { word: "할머니가", reading: "halmeoni-ga", meaning: "奶奶", pos: "名詞+助詞" },
                        { word: "텃밭에", reading: "teotbad-e", meaning: "在菜園裡", pos: "地點" },
                        { word: "채소를", reading: "chaeso-reul", meaning: "蔬菜", pos: "名詞+助詞" },
                        { word: "키우십니다.", reading: "ki-usimnida", meaning: "種植(尊敬)", pos: "動詞" },
                        { word: "부모님은", reading: "bumonim-eun", meaning: "父母親", pos: "名詞+助詞" },
                        { word: "정원을", reading: "jeongwon-eul", meaning: "庭院", pos: "名詞+助詞" },
                        { word: "가꾸며", reading: "gakkumyeo", meaning: "整理並", pos: "動詞+連接" },
                        { word: "꽃을", reading: "kkoch-eul", meaning: "花", pos: "名詞+助詞" },
                        { word: "키워요.", reading: "ki-ugoyo", meaning: "種植", pos: "動詞" }
                    ]
                },
                {
                    id: 504,
                    targetText: "월급이 줄어서 생활비가 부족해요. 운동을 열심히 해서 체중이 줄었어요.",
                    sourceText: "因為薪水減少，生活費不足。努力運動後體重減少了。",
                    roman: "Wolgeub-i jureoseo saenghwalbi-ga bujokhaeyo. Undong-eul yeolsimhi haeseo chejung-i jureosseoyo.",
                    learningTarget: {
                        ko: "줄다",
                        zh: "減少"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "줄다 (減少)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>副詞：</b>열심히 (努力地)。<br>3. <b>複合名詞：</b>생활비 (生活費)；체중 (體重)。"
                    },
                    segments: [
                        { word: "월급이", reading: "wolgeub-i", meaning: "薪水", pos: "名詞+助詞" },
                        { word: "줄어서", reading: "jureoseo", meaning: "因為減少", pos: "動詞+連接" },
                        { word: "생활비가", reading: "saenghwalbi-ga", meaning: "生活費", pos: "名詞+助詞" },
                        { word: "부족해요.", reading: "bujokhaeyo", meaning: "不足", pos: "形容詞" },
                        { word: "운동을", reading: "undong-eul", meaning: "運動", pos: "名詞+助詞" },
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "해서", reading: "haeseo", meaning: "因為做了", pos: "動詞+連接" },
                        { word: "체중이", reading: "chejung-i", meaning: "體重", pos: "名詞+助詞" },
                        { word: "줄었어요.", reading: "jureosseoyo", meaning: "減少了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 505,
                    targetText: "밖에서 이상한 소리가 들려서 나가 봤어요. 소리가 잘 안 들려요.",
                    sourceText: "聽到外面傳來奇怪的聲音，所以出去了。聽不太清楚聲音。",
                    roman: "Bakk-eseo isanghan sori-ga deullyeoseo naga bwasseoyo. Sori-ga jal an deullyeoyo.",
                    learningTarget: {
                        ko: "들리다",
                        zh: "聽見"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "들리다 (聽見)",
                        content: "1. <b>原因與嘗試：</b>V-아/어서 (因為...) + V-아/어 보다 (嘗試...)。<br>2. <b>否定：</b>안 V (不.../沒...)。<br>3. <b>修飾：</b>V-는 N (奇怪的聲音)。"
                    },
                    segments: [
                        { word: "밖에서", reading: "bakk-eseo", meaning: "從外面", pos: "場所" },
                        { word: "이상한", reading: "isanghan", meaning: "奇怪的", pos: "形容詞修飾" },
                        { word: "소리가", reading: "sori-ga", meaning: "聲音", pos: "名詞+助詞" },
                        { word: "들려서", reading: "deullyeoseo", meaning: "因為聽見", pos: "動詞+連接" },
                        { word: "나가", reading: "naga", meaning: "出去", pos: "動詞" },
                        { word: "봤어요.", reading: "bwasseoyo", meaning: "看了", pos: "動詞(過去)" },
                        { word: "잘", reading: "jal", meaning: "好地", pos: "副詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "들려요.", reading: "deullyeoyo", meaning: "聽見", pos: "動詞" }
                    ]
                },
                {
                    id: 506,
                    targetText: "비둘기가 갑자기 하늘로 날아갔습니다. 새가 날고 있어요.",
                    sourceText: "鴿子突然飛向了天空。鳥兒正在飛。",
                    roman: "Bidulgi-ga gapjagi haneul-lo naragasseumnida. Sae-ga nalgo isseoyo.",
                    learningTarget: {
                        ko: "날다",
                        zh: "飛"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "날다 (飛)",
                        content: "1. <b>狀態持續：</b>V-고 있다 (正在...)。<br>2. <b>副詞與方向：</b>갑자기 (突然) + N(으)로 (往 N)。"
                    },
                    segments: [
                        { word: "비둘기가", reading: "bidulgi-ga", meaning: "鴿子", pos: "名詞+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "하늘로", reading: "haneul-lo", meaning: "往天空", pos: "名詞+助詞" },
                        { word: "날아갔습니다.", reading: "naragasseumnida", meaning: "飛走了", pos: "動詞(過去)" },
                        { word: "새가", reading: "sae-ga", meaning: "鳥兒", pos: "名詞+助詞" },
                        { word: "날고 있어요.", reading: "nalgo isseoyo", meaning: "正在飛", pos: "進行式" }
                    ]
                },
                {
                    id: 507,
                    targetText: "법을 지키는 것은 당연한 일입니다. 건강을 지키려면 어떻게 하면 될까요?",
                    sourceText: "遵守法律是理所當然的事。為了保持健康，該怎麼做呢？",
                    roman: "Beob-eul jikineun geoseun dangyeonhan ir-imnida. Geongang-eul jikil-yeomyeon eotteohke hamyeon doel kkayo?",
                    learningTarget: {
                        ko: "지키다",
                        zh: "遵守/保護"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "지키다 (遵守、保護)",
                        content: "1. <b>名詞化：</b>V-는 것 (做...這件事)。<br>2. <b>意圖與疑問：</b>V-(으)려면 (如果想要...) + V-(으)면 되다 (怎麼做可以呢)。"
                    },
                    segments: [
                        { word: "법을", reading: "beob-eul", meaning: "法律", pos: "名詞+助詞" },
                        { word: "지키는", reading: "jikineun", meaning: "遵守的", pos: "動詞修飾" },
                        { word: "것은", reading: "geoseun", meaning: "這件事", pos: "名詞+助詞" },
                        { word: "당연한", reading: "dangyeonhan", meaning: "理所當然的", pos: "形容詞修飾" },
                        { word: "일입니다.", reading: "ir-imnida", meaning: "是事情", pos: "名詞+語尾" },
                        { word: "건강을", reading: "geongang-eul", meaning: "健康", pos: "名詞+助詞" },
                        { word: "지키려면", reading: "jikil-yeomyeon", meaning: "如果想保持", pos: "意圖條件" },
                        { word: "어떻게", reading: "eotteohke", meaning: "如何", pos: "副詞" },
                        { word: "하면 될까요?", reading: "hamyeon doel kkayo", meaning: "做可以嗎", pos: "疑問句" }
                    ]
                },
                {
                    id: 508,
                    targetText: "봉투에 우표를 붙여서 편지를 보냈습니다. 풀로 붙이는 것이 좋아요.",
                    sourceText: "在信封上貼了郵票寄了信。最好是用漿糊黏貼。",
                    roman: "Bongtu-e upyo-reul butyeoseo pyeonji-reul bonaetseumnida. Pul-lo butineun geosi joayo.",
                    learningTarget: {
                        ko: "붙이다",
                        zh: "貼上"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "붙이다 (貼上)",
                        content: "1. <b>地點與順序：</b>N에 (在 N) + V-아/어서 (然後)。<br>2. <b>手段與建議：</b>N(으)로 (用 N) + V-는 것이 좋다 (最好是...)。"
                    },
                    segments: [
                        { word: "봉투에", reading: "bongtu-e", meaning: "在信封上", pos: "地點" },
                        { word: "우표를", reading: "upyo-reul", meaning: "郵票", pos: "名詞+助詞" },
                        { word: "붙여서", reading: "butyeoseo", meaning: "貼了後", pos: "動詞+連接" },
                        { word: "편지를", reading: "pyeonji-reul", meaning: "信", pos: "名詞+助詞" },
                        { word: "보냈습니다.", reading: "bonaetseumnida", meaning: "寄了", pos: "動詞(過去)" },
                        { word: "풀로", reading: "pul-lo", meaning: "用漿糊", pos: "名詞+助詞" },
                        { word: "붙이는 것이", reading: "butineun geosi", meaning: "黏貼這件事", pos: "動詞名詞化" },
                        { word: "좋아요.", reading: "joayo", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 509,
                    targetText: "환율이 갑자기 크게 올랐어요. 낮에는 기온이 점차 오르겠습니다.",
                    sourceText: "匯率突然大幅上升了。白天的氣溫將會逐漸上升。",
                    roman: "Hwanyur-i gapjagi keuge ollasseoyo. Naj-e-neun gi-on-i jeomcha oreugesseumnida.",
                    learningTarget: {
                        ko: "오르다",
                        zh: "上升"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "오르다 (上升)",
                        content: "1. <b>副詞：</b>갑자기 (突然)；크게 (大地/大幅地)；점차 (逐漸)。<br>2. <b>未來推測：</b>V-겠어요 (將會...)。"
                    },
                    segments: [
                        { word: "환율이", reading: "hwanyur-i", meaning: "匯率", pos: "名詞+助詞" },
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "크게", reading: "keuge", meaning: "大地/大幅地", pos: "副詞化" },
                        { word: "올랐어요.", reading: "ollasseoyo", meaning: "上升了", pos: "動詞(過去)" },
                        { word: "낮에는", reading: "naj-e-neun", meaning: "在白天", pos: "時間+助詞" },
                        { word: "기온이", reading: "gi-on-i", meaning: "氣溫", pos: "名詞+助詞" },
                        { word: "점차", reading: "jeomcha", meaning: "逐漸", pos: "副詞" },
                        { word: "오르겠습니다.", reading: "oreugesseumnida", meaning: "將會上升", pos: "未來推測" }
                    ]
                },
                {
                    id: 510,
                    targetText: "가위로 종이를 반으로 잘랐습니다. 머리를 짧게 잘라 주세요.",
                    sourceText: "用剪刀把紙剪成兩半。請幫我把頭髮剪短。",
                    roman: "Gawi-ro jongi-reul ban-euro jallatseumnida. Meori-reul jjalge jalla juseyo.",
                    learningTarget: {
                        ko: "자르다",
                        zh: "剪/切"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "자르다 (剪、切)",
                        content: "1. <b>手段：</b>N(으)로 (用 N)。<br>2. <b>副詞與請求：</b>A-게 (A地) + V-아/어 주다 (請幫我做...)。"
                    },
                    segments: [
                        { word: "가위로", reading: "gawi-ro", meaning: "用剪刀", pos: "名詞+助詞" },
                        { word: "종이를", reading: "jongi-reul", meaning: "紙", pos: "名詞+助詞" },
                        { word: "반으로", reading: "ban-euro", meaning: "成兩半", pos: "名詞+助詞" },
                        { word: "잘랐습니다.", reading: "jallatseumnida", meaning: "剪了", pos: "動詞(過去)" },
                        { word: "머리를", reading: "meori-reul", meaning: "頭髮", pos: "名詞+助詞" },
                        { word: "짧게", reading: "jjalge", meaning: "短地", pos: "副詞化" },
                        { word: "잘라 주세요.", reading: "jalla juseyo", meaning: "請剪", pos: "請求句" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "9. 自然、控制與情緒",
            sentences: [
                {
                    id: 511,
                    targetText: "봄에 꽃씨를 화분에 심었어요. 나무를 심고 정원을 가꿔요.",
                    sourceText: "春天在花盆裡種了花籽。種樹並打理庭院。",
                    roman: "Bom-e kkoch-ssi-reul hwabun-e sim-eosseoyo. Namu-reul simgo jeongwon-eul gakkwoyo.",
                    learningTarget: {
                        ko: "심다",
                        zh: "種植"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "심다 (種植)",
                        content: "1. <b>時間與地點：</b>N에 (在 N)；N에서 (在 N)。<br>2. <b>順序：</b>V-고 (做了...然後...)。"
                    },
                    segments: [
                        { word: "봄에", reading: "bom-e", meaning: "在春天", pos: "時間詞" },
                        { word: "꽃씨를", reading: "kkoch-ssi-reul", meaning: "花籽", pos: "名詞+助詞" },
                        { word: "화분에", reading: "hwabun-e", meaning: "在花盆裡", pos: "地點" },
                        { word: "심었어요.", reading: "sim-eosseoyo", meaning: "種植了", pos: "動詞(過去)" },
                        { word: "나무를", reading: "namu-reul", meaning: "樹", pos: "名詞+助詞" },
                        { word: "심고", reading: "simgo", meaning: "種植並", pos: "動詞+連接" },
                        { word: "정원을", reading: "jeongwon-eul", meaning: "庭院", pos: "名詞+助詞" },
                        { word: "가꿔요.", reading: "gakkwoyo", meaning: "打理", pos: "動詞" }
                    ]
                },
                {
                    id: 512,
                    targetText: "엘리베이터 버튼을 눌러 주세요. 버튼을 누르면 시작됩니다.",
                    sourceText: "請幫我按電梯按鈕。按下按鈕就會開始。",
                    roman: "Ellibeiteo beoteun-eul nulleo juseyo. Beoteun-eul nureumyeon sijakdoemnida.",
                    learningTarget: {
                        ko: "누르다",
                        zh: "按"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "누르다 (按)",
                        content: "1. <b>請求：</b>V-아/어 주다 (請幫我做...)。<br>2. <b>條件：</b>V-(으)면 (如果...)。"
                    },
                    segments: [
                        { word: "엘리베이터", reading: "ellibeiteo", meaning: "電梯", pos: "名詞" },
                        { word: "버튼을", reading: "beoteun-eul", meaning: "按鈕", pos: "名詞+助詞" },
                        { word: "눌러 주세요.", reading: "nulleo juseyo", meaning: "請按", pos: "請求句" },
                        { word: "버튼을", reading: "beoteun-eul", meaning: "按鈕", pos: "名詞+助詞" },
                        { word: "누르면", reading: "nureumyeon", meaning: "如果按", pos: "動詞+條件" },
                        { word: "시작됩니다.", reading: "sijakdoemnida", meaning: "開始", pos: "動詞" }
                    ]
                },
                {
                    id: 513,
                    targetText: "감기에 걸려서 몸을 움직이기 힘들어요. 몸을 움직이지 말고 가만히 있어 주세요.",
                    sourceText: "因為感冒，身體很難動。請不要亂動，安靜地待著。",
                    roman: "Gamgi-e geollyeoseo mom-eul umjigigi himdeureoyo. Mom-eul umjigiji malgo gamanhi isseojuseyo.",
                    learningTarget: {
                        ko: "움직이다",
                        zh: "動"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "움직이다 (動)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>名詞化：</b>V-기 힘들다 (做...很困難)。<br>3. <b>勸阻與狀態：</b>V-지 말고 (不要做...)；V-아/어 있다 (待著)。"
                    },
                    segments: [
                        { word: "감기에", reading: "gamgi-e", meaning: "感冒", pos: "名詞+助詞" },
                        { word: "걸려서", reading: "geollyeoseo", meaning: "因為得了", pos: "動詞+連接" },
                        { word: "몸을", reading: "mom-eul", meaning: "身體", pos: "名詞+助詞" },
                        { word: "움직이기", reading: "umjigigi", meaning: "動", pos: "動詞名詞化" },
                        { word: "힘들어요.", reading: "himdeureoyo", meaning: "辛苦/困難", pos: "形容詞" },
                        { word: "움직이지", reading: "umjigiji", meaning: "動", pos: "動詞" },
                        { word: "말고", reading: "malgo", meaning: "不要", pos: "禁止連接" },
                        { word: "가만히", reading: "gamanhi", meaning: "安靜地", pos: "副詞" },
                        { word: "있어 주세요.", reading: "isseojuseyo", meaning: "請待著", pos: "請求句" }
                    ]
                },
                {
                    id: 514,
                    targetText: "위험하니까 달리기를 멈추세요. 화면을 멈추고 밖을 보는 게 어때요?",
                    sourceText: "因為危險，請停止跑步。暫停畫面看看外面如何？",
                    roman: "Wiheomhanikka dalligi-reul meomchusyeoyo. Hwamyeon-eul meomchugo bakk-eul boneun ge eottaeyo?",
                    learningTarget: {
                        ko: "멈추다",
                        zh: "停止"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "멈추다 (停止)",
                        content: "1. <b>原因與請求：</b>V-(으)니까 (因為...) + V-(으)세요 (請...)。<br>2. <b>建議：</b>V-는 게 어때요? (做...如何？)。<br>3. <b>名詞化：</b>달리기 (跑步)。"
                    },
                    segments: [
                        { word: "위험하니까", reading: "wiheomhanikka", meaning: "因為危險", pos: "形容詞+連接" },
                        { word: "달리기를", reading: "dalligi-reul", meaning: "跑步", pos: "名詞+助詞" },
                        { word: "멈추세요.", reading: "meomchusyeoyo", meaning: "請停止", pos: "請求句" },
                        { word: "화면을", reading: "hwamyeon-eul", meaning: "畫面", pos: "名詞+助詞" },
                        { word: "멈추고", reading: "meomchugo", meaning: "停止後", pos: "動詞+連接" },
                        { word: "밖을", reading: "bakk-eul", meaning: "外面", pos: "名詞+助詞" },
                        { word: "보는 게", reading: "boneun ge", meaning: "看這件事", pos: "動詞名詞化" },
                        { word: "어때요?", reading: "eottaeyo", meaning: "如何", pos: "疑問句" }
                    ]
                },
                {
                    id: 515,
                    targetText: "요즘 친구가 게임에 푹 빠졌어요. 강에 빠져서 죽을 뻔 한 적이 있습니다.",
                    sourceText: "最近朋友沉迷於遊戲。有一次差點掉進江裡淹死。",
                    roman: "Yojeum chingu-ga geim-e puk ppajyeosseoyo. Gang-e ppajyeoseo jugeul ppeon han jeog-i itseumnida.",
                    learningTarget: {
                        ko: "빠지다",
                        zh: "沉迷/掉進"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "빠지다 (沉迷、掉進)",
                        content: "1. <b>狀態變化：</b>V-아/어지다 (變得...)。<br>2. <b>原因：</b>V-아/어서 (因為...所以...)。<br>3. <b>慣用：</b>~ㄹ 뻔 하다 (差點...的經驗)。"
                    },
                    segments: [
                        { word: "요즘", reading: "yojeum", meaning: "最近", pos: "時間詞" },
                        { word: "친구가", reading: "chingu-ga", meaning: "朋友", pos: "名詞+助詞" },
                        { word: "게임에", reading: "geim-e", meaning: "在遊戲裡", pos: "地點" },
                        { word: "푹", reading: "puk", meaning: "深深地", pos: "副詞" },
                        { word: "빠졌어요.", reading: "ppajyeosseoyo", meaning: "沉迷了", pos: "動詞(過去)" },
                        { word: "강에", reading: "gang-e", meaning: "在江裡", pos: "地點" },
                        { word: "빠져서", reading: "ppajyeoseo", meaning: "因為掉進", pos: "動詞+連接" },
                        { word: "죽을 뻔 한", reading: "jugeul ppeon han", meaning: "差點死的", pos: "慣用修飾" },
                        { word: "적이", reading: "jeog-i", meaning: "經驗", pos: "名詞+助詞" },
                        { word: "있습니다.", reading: "itseumnida", meaning: "有", pos: "形容詞" }
                    ]
                },
                {
                    id: 516,
                    targetText: "겨울에 눈사람을 만들려고 눈을 쌓았습니다. 많은 경험을 쌓는 것이 좋습니다.",
                    sourceText: "為了堆雪人堆積了雪。累積很多經驗是很好的。",
                    roman: "Gyeour-e nunsaram-eul mandeul-lyeogo nun-eul ssahatseumnida. Maneun gyeongheom-eul ssahneun geosi josseumnida.",
                    learningTarget: {
                        ko: "쌓다",
                        zh: "堆積"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "쌓다 (堆積)",
                        content: "1. <b>意圖：</b>V-(으)려고 (為了...)。<br>2. <b>建議：</b>V-는 것이 좋다 (做...這件事是好的)。<br>3. <b>修飾：</b>V-는 N (正在做...的 N)。"
                    },
                    segments: [
                        { word: "겨울에", reading: "gyeour-e", meaning: "在冬天", pos: "時間詞" },
                        { word: "눈사람을", reading: "nunsaram-eul", meaning: "雪人", pos: "名詞+助詞" },
                        { word: "만들려고", reading: "mandeul-lyeogo", meaning: "為了製作", pos: "動詞+連接" },
                        { word: "눈을", reading: "nun-eul", meaning: "雪", pos: "名詞+助詞" },
                        { word: "쌓았습니다.", reading: "ssahatseumnida", meaning: "堆積了", pos: "動詞(過去)" },
                        { word: "많은", reading: "maneun", meaning: "很多的", pos: "形容詞修飾" },
                        { word: "경험을", reading: "gyeongheom-eul", meaning: "經驗", pos: "名詞+助詞" },
                        { word: "쌓는 것이", reading: "ssahneun geosi", meaning: "堆積這件事", pos: "動詞名詞化" },
                        { word: "좋습니다.", reading: "josseumnida", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 517,
                    targetText: "맛있는 케이크를 같이 나눠 먹었어요. 시간이 있을 때마다 나눠서 정리해요.",
                    sourceText: "一起分著吃了美味的蛋糕。有時間的時候會分開整理。",
                    roman: "Masinneun keikeu-reul gachi nanwo meogeosseoyo. Sigan-i isseul ttaemada nanwoseo jeongrihaeyo.",
                    learningTarget: {
                        ko: "나누다",
                        zh: "分開/分享"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나누다 (分開、分享)",
                        content: "1. <b>同時動作：</b>나눠 먹다 (分著吃)。<br>2. <b>頻率：</b>V-(으)ㄹ 때마다 (每當...時候)。<br>3. <b>順序：</b>V-아/어서 (做了...然後...)."
                    },
                    segments: [
                        { word: "맛있는", reading: "masinneun", meaning: "美味的", pos: "形容詞修飾" },
                        { word: "케이크를", reading: "keikeu-reul", meaning: "蛋糕", pos: "名詞+助詞" },
                        { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                        { word: "나눠", reading: "nanwo", meaning: "分開", pos: "動詞" },
                        { word: "먹었어요.", reading: "meogeosseoyo", meaning: "吃了", pos: "動詞(過去)" },
                        { word: "시간이", reading: "sigan-i", meaning: "時間", pos: "名詞+助詞" },
                        { word: "있을 때마다", reading: "isseul ttaemada", meaning: "每當有時候", pos: "時間片語" },
                        { word: "나눠서", reading: "nanwoseo", meaning: "分開後", pos: "動詞+連接" },
                        { word: "정리해요.", reading: "jeongrihaeyo", meaning: "整理", pos: "動詞" }
                    ]
                },
                {
                    id: 518,
                    targetText: "벚꽃이 예쁘게 핀 것을 보러 갔어요. 화분에 꽃이 피었습니다.",
                    sourceText: "去看了櫻花美麗盛開的樣子。花盆裡開花了。",
                    roman: "Beotkkoch-i yeppeuge pin geoseul boreo gasseoyo. Hwabun-e kkoch-i pieotseumnida.",
                    learningTarget: {
                        ko: "피다",
                        zh: "開花"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "피다 (開花)",
                        content: "1. <b>副詞化：</b>A-게 (A地)。<br>2. <b>目的：</b>V-러 가다 (為了...去)。<br>3. <b>修飾：</b>V-(으)ㄴ 것 (過去做...的這件事)。"
                    },
                    segments: [
                        { word: "벚꽃이", reading: "beotkkoch-i", meaning: "櫻花", pos: "名詞+助詞" },
                        { word: "예쁘게", reading: "yeppeuge", meaning: "美麗地", pos: "副詞化" },
                        { word: "핀 것을", reading: "pin geoseul", meaning: "盛開的這件事", pos: "動詞名詞化" },
                        { word: "보러", reading: "boreo", meaning: "為了看", pos: "目的連接" },
                        { word: "갔어요.", reading: "gasseoyo", meaning: "去了", pos: "動詞(過去)" },
                        { word: "화분에", reading: "hwabun-e", meaning: "在花盆裡", pos: "地點" },
                        { word: "꽃이", reading: "kkoch-i", meaning: "花", pos: "名詞+助詞" },
                        { word: "피었습니다.", reading: "pieotseumnida", meaning: "開了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 519,
                    targetText: "바람이 세게 불어서 창문이 흔들렸어요. 바람이 많이 불어요.",
                    sourceText: "風吹得很大，窗戶搖晃了。風吹得很大。",
                    roman: "Baram-i sege bureoseo changmun-i heundeullyeosseoyo. Baram-i mani bureoyo.",
                    learningTarget: {
                        ko: "불다",
                        zh: "吹"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "불다 (吹)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>副詞：</b>많이 (很多)；세게 (猛烈地)。<br>3. <b>不規則：</b>ㄹ不規則 (불다 ➝ 불어요)。"
                    },
                    segments: [
                        { word: "바람이", reading: "baram-i", meaning: "風", pos: "名詞+助詞" },
                        { word: "세게", reading: "sege", meaning: "猛烈地/大地", pos: "副詞化" },
                        { word: "불어서", reading: "bureoseo", meaning: "因為吹", pos: "動詞+連接" },
                        { word: "창문이", reading: "changmun-i", meaning: "窗戶", pos: "名詞+助詞" },
                        { word: "흔들렸어요.", reading: "heundeullyeosseoyo", meaning: "搖晃了", pos: "動詞(過去)" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "불어요.", reading: "bureoyo", meaning: "吹", pos: "動詞" }
                    ]
                },
                {
                    id: 520,
                    targetText: "친구와 여행을 갈 생각에 신났어요. 좋아하는 가수가 공연을 해서 신났어요.",
                    sourceText: "想到要和朋友去旅行就興奮。喜歡的歌手舉辦了公演，很興奮。",
                    roman: "Chingu-wa yeohaeng-eul gal saenggag-e sinnasseoyo. Joahaneun gasu-ga gongyeon-eul haeseo sinnasseoyo.",
                    learningTarget: {
                        ko: "신나다",
                        zh: "興奮"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "신나다 (興奮)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>修飾：</b>V-(으)ㄹ N (將會做...的 N)；V-는 N (正在做...的 N)。<br>3. <b>慣用：</b>N에 신나다 (對 N 感到興奮)。"
                    },
                    segments: [
                        { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "갈", reading: "gal", meaning: "將去的", pos: "動詞修飾" },
                        { word: "생각에", reading: "saenggag-e", meaning: "在想法上", pos: "名詞+助詞" },
                        { word: "신났어요.", reading: "sinnasseoyo", meaning: "興奮了", pos: "動詞(過去)" },
                        { word: "좋아하는", reading: "joahaneun", meaning: "喜歡的", pos: "動詞修飾" },
                        { word: "가수가", reading: "gasu-ga", meaning: "歌手", pos: "名詞+助詞" },
                        { word: "공연을", reading: "gongyeon-eul", meaning: "公演", pos: "名詞+助詞" },
                        { word: "해서", reading: "haeseo", meaning: "因為做了", pos: "動詞+連接" }
                    ]
                },
                {
                    id: 521,
                    targetText: "침대에 편안하게 누워서 책을 읽었습니다. 바닥에 누워서 혼자 영화를 봅니다.",
                    sourceText: "舒服地躺在床上看書。躺在地板上獨自看電影。",
                    roman: "Chimdae-e pyeonanhi nuwoseo chaeg-eul ilgeotseumnida. Badag-e nuwoseo honja yeonghwa-reul bomnida.",
                    learningTarget: {
                        ko: "눕다",
                        zh: "躺"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "눕다 (躺)",
                        content: "1. <b>場所：</b>N에/N에서 (在 N)。<br>2. <b>順序：</b>V-아/어서 (做了...然後...)。<br>3. <b>副詞：</b>편안하게 (舒服地)；혼자 (獨自)。"
                    },
                    segments: [
                        { word: "침대에", reading: "chimdae-e", meaning: "在床上", pos: "地點" },
                        { word: "편안하게", reading: "pyeonanhi", meaning: "舒服地", pos: "副詞化" },
                        { word: "누워서", reading: "nuwoseo", meaning: "躺著然後", pos: "動詞+連接" },
                        { word: "책을", reading: "chaeg-eul", meaning: "書", pos: "名詞+助詞" },
                        { word: "읽었습니다.", reading: "ilgeotseumnida", meaning: "讀了", pos: "動詞(過去)" },
                        { word: "바닥에", reading: "badag-e", meaning: "在地板上", pos: "地點" },
                        { word: "혼자", reading: "honja", meaning: "獨自", pos: "副詞" },
                        { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                        { word: "봅니다.", reading: "bomnida", meaning: "看", pos: "動詞" }
                    ]
                },
                {
                    id: 522,
                    targetText: "저는 혼자 여행하는 것을 즐깁니다. 다양한 문화를 즐길 수 있습니다.",
                    sourceText: "我享受一個人旅行。可以享受多種文化。",
                    roman: "Jeo-neun honja yeohaenghaneun geoseul jeulgimnida. Dayanghan munhwa-reul jeulgil su itseumnida.",
                    learningTarget: {
                        ko: "즐기다",
                        zh: "享受"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "즐기다 (享受)",
                        content: "1. <b>名詞化：</b>V-는 것 (做...這件事)。<br>2. <b>能力：</b>V-(으)ㄹ 수 있다 (可以...)。<br>3. <b>副詞：</b>혼자 (獨自)；다양한 (多樣的)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "혼자", reading: "honja", meaning: "獨自", pos: "副詞" },
                        { word: "여행하는 것을", reading: "yeohaenghaneun geoseul", meaning: "旅行這件事", pos: "動詞名詞化" },
                        { word: "즐깁니다.", reading: "jeulgimnida", meaning: "享受", pos: "動詞" },
                        { word: "다양한", reading: "dayanghan", meaning: "多樣的", pos: "形容詞修飾" },
                        { word: "문화를", reading: "munhwa-reul", meaning: "文化", pos: "名詞+助詞" },
                        { word: "즐길 수 있습니다.", reading: "jeulgil su itseumnida", meaning: "可以享受", pos: "可能形" }
                    ]
                },
                {
                    id: 523,
                    targetText: "열심히 공부한 만큼 성적이 많이 늘었어요. 노력 덕분에 실력이 많이 늘었어요.",
                    sourceText: "因為努力學習，成績進步了很多。多虧了努力，實力增長了很多。",
                    roman: "Yeolsimhi gongbuhan mankeum seongjeog-i mani neureosseoyo. Noryeok deokbun-e silryeog-i mani neureosseoyo.",
                    learningTarget: {
                        ko: "늘다",
                        zh: "增加/增長"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "늘다 (增加、增長)",
                        content: "1. <b>原因：</b>V-(으)ㄴ 만큼 (像...一樣多)；N 덕분에 (多虧 N)。<br>2. <b>副詞：</b>많이 (很多)；열심히 (努力地)。<br>3. <b>動詞：</b>실력이 늘다 (實力增長)。"
                    },
                    segments: [
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "공부한", reading: "gongbuhan", meaning: "學習過的", pos: "動詞修飾" },
                        { word: "만큼", reading: "mankeum", meaning: "像...一樣多", pos: "名詞" },
                        { word: "성적이", reading: "seongjeog-i", meaning: "成績", pos: "名詞+助詞" },
                        { word: "많이", reading: "mani", meaning: "很多", pos: "副詞" },
                        { word: "늘었어요.", reading: "neureosseoyo", meaning: "增長了", pos: "動詞(過去)" },
                        { word: "노력", reading: "noryeok", meaning: "努力", pos: "名詞" },
                        { word: "덕분에", reading: "deokbun-e", meaning: "多虧", pos: "文法助詞" },
                        { word: "실력이", reading: "silryeog-i", meaning: "實力", pos: "名詞+助詞" }
                    ]
                },
                {
                    id: 524,
                    targetText: "내일은 늦잠 자지 말고 일찍 일어나야 해요. 빨리 나으려면 푹 쉬세요.",
                    sourceText: "明天必須早起，不要睡懶覺。如果想快點好起來，就好好休息吧。",
                    roman: "Naeil-eun neutjam jaji malgo iljjik ireonaya haeyo. Ppalli naeur-yeomyeon puk swiseyo.",
                    learningTarget: {
                        ko: "늦다",
                        zh: "遲"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "늦다 (遲)",
                        content: "1. <b>義務與勸阻：</b>V-아/어야 하다 (必須...)；V-지 말고 (不要做...)。<br>2. <b>意圖與請求：</b>V-(으)려면 (如果想要...) + V-(으)세요 (請...)。<br>3. <b>副詞：</b>일찍 (早)；푹 (好好地)。"
                    },
                    segments: [
                        { word: "내일은", reading: "naeil-eun", meaning: "明天", pos: "時間詞+助詞" },
                        { word: "늦잠", reading: "neutjam", meaning: "懶覺", pos: "名詞" },
                        { word: "자지 말고", reading: "jaji malgo", meaning: "不要睡覺", pos: "禁止連接" },
                        { word: "일찍", reading: "iljjik", meaning: "早地", pos: "副詞" },
                        { word: "일어나야 해요.", reading: "ireonaya haeyo", meaning: "必須起床", pos: "義務句" },
                        { word: "빨리", reading: "ppalli", meaning: "快點", pos: "副詞" },
                        { word: "나으려면", reading: "naeur-yeomyeon", meaning: "如果想好起來", pos: "意圖條件" },
                        { word: "푹", reading: "puk", meaning: "好好地", pos: "副詞" },
                        { word: "쉬세요.", reading: "swiseyo", meaning: "請休息", pos: "請求句" }
                    ]
                },
                {
                    id: 525,
                    targetText: "사진에서 배경을 깨끗하게 뺐습니다. 살을 빼기 위해서 운동을 해요.",
                    sourceText: "將照片中的背景乾淨地去除了。為了減肥而運動。",
                    roman: "Sajin-eseo baegyeong-eul kkaekkeuthage ppaetseumnida. Sar-eul ppaegi wihaeseo undong-eul haeyo.",
                    learningTarget: {
                        ko: "빼다",
                        zh: "減去/抽出"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "빼다 (減去、抽出)",
                        content: "1. <b>副詞化：</b>A-게 (A地)。<br>2. <b>地點：</b>N에서 (從 N)。<br>3. <b>目的：</b>V-기 위해서 (為了做...)。"
                    },
                    segments: [
                        { word: "사진에서", reading: "sajin-eseo", meaning: "從照片中", pos: "場所" },
                        { word: "배경을", reading: "baegyeong-eul", meaning: "背景", pos: "名詞+助詞" },
                        { word: "깨끗하게", reading: "kkaekkeuthage", meaning: "乾淨地", pos: "副詞化" },
                        { word: "뺐습니다.", reading: "ppaetseumnida", meaning: "去除了", pos: "動詞(過去)" },
                        { word: "살을", reading: "sar-eul", meaning: "肉/體重", pos: "名詞+助詞" },
                        { word: "빼기 위해서", reading: "ppaegi wihaeseo", meaning: "為了減去", pos: "動詞片語" },
                        { word: "운동을", reading: "undong-eul", meaning: "運動", pos: "名詞+助詞" },
                        { word: "해요.", reading: "haeyo", pos: "動詞" }
                    ]
                },
                {
                    id: 526,
                    targetText: "머리를 감고 바로 잤습니다. 눈을 감고 쉬는 게 제일 좋습니다.",
                    sourceText: "洗了頭後馬上睡了。閉著眼睛休息是最好的。",
                    roman: "Meori-reul gamgo baro jatseumnida. Nun-eul gamgo swi-neun ge jeil josseumnida.",
                    learningTarget: {
                        ko: "감다",
                        zh: "閉、捲"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "감다 (閉、捲)",
                        content: "1. <b>順序：</b>V-고 (做了...然後...)。<br>2. <b>名詞化與建議：</b>V-는 게 좋다 (做...是最好的)。<br>3. <b>副詞：</b>바로 (馬上)；제일 (最)。"
                    },
                    segments: [
                        { word: "머리를", reading: "meori-reul", meaning: "頭髮", pos: "名詞+助詞" },
                        { word: "감고", reading: "gamgo", meaning: "洗了並", pos: "動詞+連接" },
                        { word: "바로", reading: "baro", meaning: "馬上", pos: "副詞" },
                        { word: "잤습니다.", reading: "jatseumnida", meaning: "睡了", pos: "動詞(過去)" },
                        { word: "눈을", reading: "nun-eul", meaning: "眼睛", pos: "名詞+助詞" },
                        { word: "감고", reading: "gamgo", meaning: "閉著並", pos: "動詞+連接" },
                        { word: "쉬는 게", reading: "swi-neun ge", meaning: "休息這件事", pos: "動詞名詞化" },
                        { word: "제일", reading: "jeil", meaning: "最", pos: "副詞" },
                        { word: "좋습니다.", reading: "josseumnida", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 527,
                    targetText: "나무에서 단풍잎이 떨어집니다. 떨어지지 않도록 잘 잡아 주세요.",
                    sourceText: "紅葉從樹上掉下來。請抓好，以免掉落。",
                    roman: "Namu-eseo danpung-ip-i tteoreojimnida. Tteoreojiji antorok jal jaba juseyo.",
                    learningTarget: {
                        ko: "떨어지다",
                        zh: "掉落"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "떨어지다 (掉落)",
                        content: "1. <b>起點：</b>N에서 (從 N)。<br>2. <b>目的與請求：</b>V-지 않도록 (以免/為了不要...) + V-아/어 주다 (請幫我做...)。"
                    },
                    segments: [
                        { word: "나무에서", reading: "namu-eseo", meaning: "從樹上", pos: "場所" },
                        { word: "단풍잎이", reading: "danpung-ip-i", meaning: "紅葉", pos: "名詞+助詞" },
                        { word: "떨어집니다.", reading: "tteoreojimnida", meaning: "掉落", pos: "動詞" },
                        { word: "떨어지지", reading: "tteoreojiji", meaning: "掉落", pos: "動詞" },
                        { word: "않도록", reading: "antorok", meaning: "以免", pos: "否定目的" },
                        { word: "잘", reading: "jal", meaning: "好地", pos: "副詞" },
                        { word: "잡아 주세요.", reading: "jaba juseyo", meaning: "請抓住", pos: "請求句" }
                    ]
                },
                {
                    id: 528,
                    targetText: "갑자기 눈앞에 그 사람이 나타났습니다. 아직 강아지 주인이 나타나지 않았습니다.",
                    sourceText: "那個人突然出現在眼前。小狗的主人還沒有出現。",
                    roman: "Gapjagi nunap-e geu saram-i natanatseumnida. Ajik gangaji juin-i natanaji anasseumnida.",
                    learningTarget: {
                        ko: "나타나다",
                        zh: "出現"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "나타나다 (出現)",
                        content: "1. <b>地點與時間：</b>N 앞에 (在 N 面前)；아직 (還沒...)。<br>2. <b>否定：</b>V-지 않다 (不.../沒...)."
                    },
                    segments: [
                        { word: "갑자기", reading: "gapjagi", meaning: "突然", pos: "副詞" },
                        { word: "눈앞에", reading: "nunap-e", meaning: "在眼前", pos: "地點" },
                        { word: "그", reading: "geu", meaning: "那", pos: "冠形詞" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "나타났습니다.", reading: "natanatseumnida", meaning: "出現了", pos: "動詞(過去)" },
                        { word: "아직", reading: "ajik", meaning: "還沒有", pos: "副詞" },
                        { word: "강아지", reading: "gangaji", meaning: "小狗", pos: "名詞" },
                        { word: "주인이", reading: "juin-i", meaning: "主人", pos: "名詞+助詞" },
                        { word: "나타나지 않았습니다.", reading: "natanaji anasseumnida", meaning: "沒有出現", pos: "否定句" }
                    ]
                },
                {
                    id: 529,
                    targetText: "지갑에서 카드를 꺼내서 계산했어요. 가방에서 꺼낸 다음에 선생님께 드렸어요.",
                    sourceText: "從錢包裡拿出卡片結帳了。從包包裡拿出來之後交給了老師。",
                    roman: "Jigab-eseo kadeu-reul kkeonaeseo gyesanhaesseoyo. Gabang-eseo kkeonaen daeum-e seonsaengnim-kke deuryeosseoyo.",
                    learningTarget: {
                        ko: "꺼내다",
                        zh: "取出"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "꺼내다 (取出)",
                        content: "1. <b>順序：</b>V-아/어서 (做了...然後...)。<br>2. <b>時間：</b>V-(으)ㄴ 다음 (在做...之後)。<br>3. <b>授受敬語：</b>N께 드리다 (給 N - 敬語)。"
                    },
                    segments: [
                        { word: "지갑에서", reading: "jigab-eseo", meaning: "從錢包裡", pos: "場所" },
                        { word: "카드를", reading: "kadeu-reul", meaning: "卡片", pos: "名詞+助詞" },
                        { word: "꺼내서", reading: "kkeonaeseo", meaning: "拿出來後", pos: "動詞+連接" },
                        { word: "계산했어요.", reading: "gyesanhaesseoyo", meaning: "結帳了", pos: "動詞(過去)" },
                        { word: "가방에서", reading: "gabang-eseo", meaning: "從包包裡", pos: "場所" },
                        { word: "꺼낸 다음에", reading: "kkeonaen daeum-e", meaning: "拿出來之後", pos: "時間片語" },
                        { word: "선생님께", reading: "seonsaengnim-kke", meaning: "給老師", pos: "名詞+助詞(敬語)" },
                        { word: "드렸어요.", reading: "deuryeosseoyo", meaning: "給予了", pos: "動詞(過去敬語)" }
                    ]
                },
                {
                    id: 530,
                    targetText: "소나기가 곧 그칠 거라고 합니다. 비가 그친 후부터 맑겠습니다.",
                    sourceText: "聽說陣雨很快就會停。雨停之後就會放晴。",
                    roman: "Sonagi-ga got geuchil georago hamnida. Bi-ga geuchin hu-buteo malg-getseumnida.",
                    learningTarget: {
                        ko: "그치다",
                        zh: "停止"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "그치다 (停止)",
                        content: "1. <b>間接引用：</b>V-(으)ㄹ 거라고 하다 (聽說將會...)。<br>2. <b>時間：</b>V-(으)ㄴ 후부터 (從...之後開始)。<br>3. <b>未來推測：</b>V-겠어요 (將會...)."
                    },
                    segments: [
                        { word: "소나기가", reading: "sonagi-ga", meaning: "陣雨", pos: "名詞+助詞" },
                        { word: "곧", reading: "got", meaning: "馬上", pos: "副詞" },
                        { word: "그칠 거라고", reading: "geuchil georago", meaning: "將會停", pos: "未來引用" },
                        { word: "합니다.", reading: "hamnida", meaning: "說", pos: "動詞" },
                        { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                        { word: "그친 후부터", reading: "geuchin hu-buteo", meaning: "從停之後開始", pos: "時間片語" },
                        { word: "맑겠습니다.", reading: "malg-getseumnida", meaning: "將會晴朗", pos: "形容詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "動詞",
    units: [
        {
            title: "10. 意外、整理與互動",
            sentences: [
                {
                    id: 531,
                    targetText: "어려운 일이 있을 때 친구에게 도움을 구했어요. 새로운 일자리를 구하고 있어요.",
                    sourceText: "遇到困難時向朋友尋求了幫助。正在尋找新的工作。",
                    roman: "Eoryeoun ir-i isseul ttae chingu-ege doum-eul guhaesseoyo. Saeroun iljjari-reul guhago isseoyo.",
                    learningTarget: {
                        ko: "구하다",
                        zh: "尋求/尋找"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "구하다 (尋求、尋找)",
                        content: "1. <b>時間：</b>V-(으)ㄹ 때 (...的時候)。<br>2. <b>對象：</b>N에게 (向對象)。<br>3. <b>狀態：</b>V-고 있다 (正在持續...)。"
                    },
                    segments: [
                        { word: "어려운", reading: "eoryeoun", meaning: "困難的", pos: "形容詞修飾" },
                        { word: "일이", reading: "ir-i", meaning: "事情", pos: "名詞+助詞" },
                        { word: "있을 때", reading: "isseul ttae", meaning: "有的時候", pos: "動詞片語" },
                        { word: "친구에게", reading: "chingu-ege", meaning: "向朋友", pos: "對象助詞" },
                        { word: "도움을", reading: "doum-eul", meaning: "幫助", pos: "名詞+助詞" },
                        { word: "구했어요.", reading: "guhaesseoyo", meaning: "尋求了", pos: "動詞(過去)" },
                        { word: "새로운", reading: "saeroun", meaning: "新的", pos: "形容詞修飾" },
                        { word: "일자리를", reading: "iljjari-reul", meaning: "工作", pos: "名詞+助詞" },
                        { word: "구하고 있어요.", reading: "guhago isseoyo", meaning: "正在尋找", pos: "進行式" }
                    ]
                },
                {
                    id: 532,
                    targetText: "약속 장소에 사람들이 모두 모였습니다. 사람들이 다 모이면 시작합시다.",
                    sourceText: "約會地點所有人都聚集了。等所有人都聚集後就開始吧。",
                    roman: "Yaksok jangso-e saramdeur-i modu mo-yeotseumnida. Saramdeur-i da moimyeon sijakhapsida.",
                    learningTarget: {
                        ko: "모이다",
                        zh: "聚集"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "모이다 (聚集)",
                        content: "1. <b>地點與副詞：</b>N에 (在 N)；모두 (全部)。<br>2. <b>條件與勸誘：</b>V-(으)면 (如果...的話) + V-(으)ㅂ시다 (一起...吧)。"
                    },
                    segments: [
                        { word: "약속", reading: "yaksok", meaning: "約會", pos: "名詞" },
                        { word: "장소에", reading: "jangso-e", meaning: "在地點", pos: "地點" },
                        { word: "사람들이", reading: "saramdeur-i", meaning: "人們", pos: "名詞+助詞" },
                        { word: "모두", reading: "modu", meaning: "全部", pos: "副詞" },
                        { word: "모였습니다.", reading: "mo-yeotseumnida", meaning: "聚集了", pos: "動詞(過去)" },
                        { word: "다", reading: "da", meaning: "都", pos: "副詞" },
                        { word: "모이면", reading: "moimyeon", meaning: "如果聚集", pos: "動詞+條件" },
                        { word: "시작합시다.", reading: "sijakhapsida", meaning: "開始吧", pos: "勸誘句" }
                    ]
                },
                {
                    id: 533,
                    targetText: "피아노를 칠 줄 아는 사람이 있나요? 사물놀이에서 북을 쳤어요.",
                    sourceText: "有人會彈鋼琴嗎？在四物農樂中打了鼓。",
                    roman: "Piano-reul chil jul aneun saram-i innayo? Samullori-eseo bug-eul chyeosseoyo.",
                    learningTarget: {
                        ko: "치다",
                        zh: "打/彈奏"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "치다 (打、彈奏)",
                        content: "1. <b>能力：</b>V-(으)ㄹ 줄 알다 (會做某事)。<br>2. <b>地點與疑問：</b>N에서 (在 N)；V-나요 (溫柔疑問)。"
                    },
                    segments: [
                        { word: "피아노를", reading: "piano-reul", meaning: "鋼琴", pos: "名詞+助詞" },
                        { word: "칠 줄 아는", reading: "chil jul aneun", meaning: "會彈的", pos: "動詞片語修飾" },
                        { word: "사람이", reading: "saram-i", meaning: "人", pos: "名詞+助詞" },
                        { word: "있나요?", reading: "innayo", meaning: "有嗎", pos: "形容詞疑問" },
                        { word: "사물놀이에서", reading: "samullori-eseo", meaning: "在四物農樂中", pos: "場所" },
                        { word: "북을", reading: "bug-eul", meaning: "鼓", pos: "名詞+助詞" },
                        { word: "쳤어요.", reading: "chyeosseoyo", meaning: "打了/彈奏了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 534,
                    targetText: "친구에게 선물을 사 줘서 칭찬했어요. 선생님께서 칭찬해 주셔서 기뻤어요.",
                    sourceText: "因為買了禮物給朋友而稱讚他。老師稱讚了我，讓我很開心。",
                    roman: "Chingu-ege seonmur-eul sa jwoseo chingchanhaesseoyo. Seonsaengnim-kkeseo chingchanhae jusyeoseo gippeosseoyo.",
                    learningTarget: {
                        ko: "칭찬하다",
                        zh: "稱讚"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "칭찬하다 (稱讚)",
                        content: "1. <b>原因：</b>V-아/어서 (因為...所以...)。<br>2. <b>授受：</b>V-아/어 주다 (為我做...)。<br>3. <b>敬語：</b>N께서 (主詞敬語)；V-아/어 주시다 (授受敬語)。"
                    },
                    segments: [
                        { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                        { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                        { word: "사 줘서", reading: "sa jwoseo", meaning: "因為買給予", pos: "動詞+連接" },
                        { word: "칭찬했어요.", reading: "chingchanhaesseoyo", meaning: "稱讚了", pos: "動詞(過去)" },
                        { word: "선생님께서", reading: "seonsaengnim-kkeseo", meaning: "老師", pos: "名詞+助詞(敬語)" },
                        { word: "칭찬해", reading: "chingchanhae", meaning: "稱讚", pos: "動詞" },
                        { word: "주셔서", reading: "jusyeoseo", meaning: "因為給予(敬語)", pos: "動詞+連接" },
                        { word: "기뻤어요.", reading: "gippeosseoyo", meaning: "開心", pos: "形容詞(過去)" }
                    ]
                },
                {
                    id: 535,
                    targetText: "반지를 손가락에 끼고 다닙니다. 장갑을 끼고 가는 것이 좋습니다.",
                    sourceText: "戴著戒指在手指上。戴上手套去比較好。",
                    roman: "Banji-reul songgarag-e kkigo danimnida. Jang-gab-eul kkigo ganeun geosi josseumnida.",
                    learningTarget: {
                        ko: "끼다",
                        zh: "戴上"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "끼다 (戴上)",
                        content: "1. <b>狀態與順序：</b>V-고 다니다 (戴著/做著...走動)；V-고 가다 (戴著...去)。<br>2. <b>建議：</b>V-는 것이 좋다 (做...這件事是好的)。"
                    },
                    segments: [
                        { word: "반지를", reading: "banji-reul", meaning: "戒指", pos: "名詞+助詞" },
                        { word: "손가락에", reading: "songgarag-e", meaning: "在手指上", pos: "地點" },
                        { word: "끼고", reading: "kkigo", meaning: "戴著並", pos: "動詞+連接" },
                        { word: "다닙니다.", reading: "danimnida", meaning: "走動", pos: "動詞" },
                        { word: "장갑을", reading: "jang-gab-eul", meaning: "手套", pos: "名詞+助詞" },
                        { word: "가는 것이", reading: "ganeun geosi", meaning: "去這件事", pos: "動詞名詞化" },
                        { word: "좋습니다.", reading: "josseumnida", meaning: "好", pos: "形容詞" }
                    ]
                },
                {
                    id: 536,
                    targetText: "화가 났지만 참고 아무 말도 안 했습니다. 기침을 참기 어려워요.",
                    sourceText: "雖然生氣但忍住了，什麼話都沒說。很難忍住咳嗽。",
                    roman: "Hwa-ga natjiman chamgo amu mal-do an haetseumnida. Gichim-eul chamgi eoryeowoyo.",
                    learningTarget: {
                        ko: "참다",
                        zh: "忍耐"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "참다 (忍耐)",
                        content: "1. <b>轉折與順序：</b>V-지만 (雖然...) + V-고 (然後)。<br>2. <b>否定：</b>V-지 않다 (不...)。<br>3. <b>名詞化：</b>V-기 어렵다 (做...很困難)。"
                    },
                    segments: [
                        { word: "화가", reading: "hwa-ga", meaning: "火/怒氣", pos: "名詞+助詞" },
                        { word: "났지만", reading: "natjiman", meaning: "雖然發生了", pos: "動詞+連接" },
                        { word: "참고", reading: "chamgo", meaning: "忍住了並", pos: "動詞+連接" },
                        { word: "아무", reading: "amu", meaning: "任何", pos: "代名詞" },
                        { word: "말도", reading: "mal-do", meaning: "話也", pos: "名詞+助詞" },
                        { word: "안", reading: "an", meaning: "不", pos: "否定副詞" },
                        { word: "했습니다.", reading: "haetseumnida", meaning: "做了", pos: "動詞(過去)" },
                        { word: "기침을", reading: "gichim-eul", meaning: "咳嗽", pos: "名詞+助詞" },
                        { word: "참기", reading: "chamgi", meaning: "忍耐", pos: "動詞名詞化" },
                        { word: "어려워요.", reading: "eoryeowoyo", meaning: "困難", pos: "形容詞" }
                    ]
                },
                {
                    id: 537,
                    targetText: "커피에 설탕을 넣고 섞어 주세요. 채소를 큰 그릇에 넣어서 섞어 주세요.",
                    sourceText: "請在咖啡裡放糖並混合。請把蔬菜放進大碗裡混合。",
                    roman: "Keopi-e seoltang-eul neohgo seokkeo juseyo. Chaeso-reul keun geureus-e neoeoseo seokkeo juseyo.",
                    learningTarget: {
                        ko: "섞다",
                        zh: "混合"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "섞다 (混合)",
                        content: "1. <b>順序與請求：</b>V-고 (然後) + V-아/어 주다 (請幫我做...)。<br>2. <b>容器：</b>N에 (在 N 裡)。"
                    },
                    segments: [
                        { word: "커피에", reading: "keopi-e", meaning: "在咖啡裡", pos: "地點" },
                        { word: "설탕을", reading: "seoltang-eul", meaning: "糖", pos: "名詞+助詞" },
                        { word: "넣고", reading: "neohgo", meaning: "放入並", pos: "動詞+連接" },
                        { word: "섞어 주세요.", reading: "seokkeo juseyo", meaning: "請混合", pos: "請求句" },
                        { word: "채소를", reading: "chaeso-reul", meaning: "蔬菜", pos: "名詞+助詞" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "그릇에", reading: "geureus-e", meaning: "在碗裡", pos: "地點" },
                        { word: "넣어서", reading: "neoeoseo", meaning: "放入後", pos: "動詞+連接" }
                    ]
                },
                {
                    id: 538,
                    targetText: "식사가 끝난 후 그릇을 치우세요. 이 접시 좀 치워 주시겠어요?",
                    sourceText: "飯後請收拾碗碟。可以幫我把這個盤子收走嗎？",
                    roman: "Siksa-ga kkeutnan hu geureus-eul chiuseyo. I jeobsi jom chiwo jusigesseoyo?",
                    learningTarget: {
                        ko: "치우다",
                        zh: "整理/收拾"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "치우다 (整理、收拾)",
                        content: "1. <b>時間與請求：</b>V-(으)ㄴ 후 (做了...之後) + V-(으)세요 (請...)。<br>2. <b>委婉請求：</b>V-아/어 주시겠어요? (能幫我...嗎？)。"
                    },
                    segments: [
                        { word: "식사가", reading: "siksa-ga", meaning: "用餐", pos: "名詞+助詞" },
                        { word: "끝난 후", reading: "kkeutnan hu", meaning: "結束之後", pos: "動詞片語" },
                        { word: "그릇을", reading: "geureus-eul", meaning: "碗碟", pos: "名詞+助詞" },
                        { word: "치우세요.", reading: "chiuseyo", meaning: "請收拾", pos: "請求句" },
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "접시", reading: "jeobsi", meaning: "盤子", pos: "名詞" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "치워", reading: "chiwo", meaning: "收拾", pos: "動詞" },
                        { word: "주시겠어요?", reading: "jusigesseoyo", meaning: "能幫我嗎", pos: "委婉請求" }
                    ]
                },
                {
                    id: 539,
                    targetText: "눈 때문에 조심하지 않으면 넘어지기 쉬워요. 계단에서 넘어져서 무릎을 다쳤어요.",
                    sourceText: "因為下雪，不小心就會容易跌倒。在樓梯跌倒，弄傷了膝蓋。",
                    roman: "Nun ttaemune josimhaji aneumyeon neomeojigi swiwoyo. Gyedan-eseo neomeojyeoseo mureup-eul dachyeosseoyo.",
                    learningTarget: {
                        ko: "넘어지다",
                        zh: "跌倒"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "넘어지다 (跌倒)",
                        content: "1. <b>原因：</b>N 때문에 (因為 N)；V-아/어서 (因為...所以...)。<br>2. <b>假設與難易：</b>V-지 않으면 (如果不...)；V-기 쉽다 (容易做...)。"
                    },
                    segments: [
                        { word: "눈", reading: "nun", meaning: "雪", pos: "名詞" },
                        { word: "때문에", reading: "ttaemune", meaning: "因為", pos: "文法助詞" },
                        { word: "조심하지", reading: "josimhaji", meaning: "小心", pos: "動詞" },
                        { word: "않으면", reading: "aneumyeon", meaning: "如果沒有", pos: "否定+條件" },
                        { word: "넘어지기", reading: "neomeojigi", meaning: "跌倒", pos: "動詞名詞化" },
                        { word: "쉬워요.", reading: "swiwoyo", meaning: "容易", pos: "形容詞" },
                        { word: "계단에서", reading: "gyedan-eseo", meaning: "在樓梯", pos: "場所" },
                        { word: "넘어져서", reading: "neomeojyeoseo", meaning: "因為跌倒", pos: "動詞+連接" },
                        { word: "무릎을", reading: "mureup-eul", meaning: "膝蓋", pos: "名詞+助詞" },
                        { word: "다쳤어요.", reading: "dachyeosseoyo", meaning: "弄傷了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 540,
                    targetText: "이 컴퓨터를 인터넷에 연결할 수 있나요? 지금 바로 연결해 드리겠습니다.",
                    sourceText: "這台電腦可以連上網路嗎？現在馬上為您接通。",
                    roman: "I keompyuteo-reul inteones-e yeongyeolhal su innayo? Jigeum baro yeongyeolhae deurigetseumnida.",
                    learningTarget: {
                        ko: "연결하다",
                        zh: "連接"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "연결하다 (連接)",
                        content: "1. <b>地點與能力：</b>N에 (在 N) + V-(으)ㄹ 수 있다 (可以...)。<br>2. <b>未來與授受敬語：</b>V-겠어요 (將會...) + V-아/어 드리다 (為您做...)。"
                    },
                    segments: [
                        { word: "이", reading: "i", meaning: "這", pos: "冠形詞" },
                        { word: "컴퓨터를", reading: "keompyuteo-reul", meaning: "電腦", pos: "名詞+助詞" },
                        { word: "인터넷에", reading: "inteones-e", meaning: "到網路", pos: "地點" },
                        { word: "연결할 수 있나요?", reading: "yeongyeolhal su innayo", meaning: "可以連接嗎", pos: "可能疑問句" },
                        { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                        { word: "바로", reading: "baro", meaning: "馬上", pos: "副詞" },
                        { word: "연결해", reading: "yeongyeolhae", meaning: "連接", pos: "動詞" },
                        { word: "드리겠습니다.", reading: "deurigetseumnida", meaning: "將會給予(接通)", pos: "授受敬語" }
                    ]
                },
                {
                    id: 541,
                    targetText: "저는 집 짓는 일을 배우고 싶습니다. 집을 지어서 부모님과 함께 살고 싶습니다.",
                    sourceText: "我想學習蓋房子的工作。我想蓋房子和父母親一起住。",
                    roman: "Jeo-neun jib jitneun ir-eul baeugo sipseumnida. Jib-eul jieoseo bumonim-gwa hamkke salgo sipseumnida.",
                    learningTarget: {
                        ko: "짓다",
                        zh: "蓋/建造"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "짓다 (蓋、建造)",
                        content: "1. <b>名詞化：</b>V-는 N (做...的 N)。<br>2. <b>願望：</b>V-고 싶다 (想做...)。<br>3. <b>不規則：</b>ㅅ不規則 (짓다 ➝ 지어서)。"
                    },
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "집 짓는", reading: "jib jitneun", meaning: "蓋房子的", pos: "動詞修飾" },
                        { word: "일을", reading: "ir-eul", meaning: "事情", pos: "名詞+助詞" },
                        { word: "배우고 싶습니다.", reading: "baeugo sipseumnida", meaning: "想學習", pos: "動詞片語" },
                        { word: "집을", reading: "jib-eul", meaning: "房子", pos: "名詞+助詞" },
                        { word: "지어서", reading: "jieoseo", meaning: "蓋了並", pos: "動詞+連接" },
                        { word: "부모님과", reading: "bumonim-gwa", meaning: "和父母親", pos: "名詞+助詞" },
                        { word: "함께", reading: "hamkke", meaning: "一起", pos: "副詞" },
                        { word: "살고 싶습니다.", reading: "salgo sipseumnida", meaning: "想住", pos: "動詞片語" }
                    ]
                },
                {
                    id: 542,
                    targetText: "바닥이 미끄러우니 천천히 걸으세요. 오는 길에 눈길에 미끄러졌어요.",
                    sourceText: "地板很滑，請慢慢走。來的路上在雪地滑倒了。",
                    roman: "Badag-i mikkeureounikka cheoncheonhi georeuseyo. Oneun gir-e nugir-e mikkeureojyeosseoyo.",
                    learningTarget: {
                        ko: "미끄러지다",
                        zh: "滑倒"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "미끄러지다 (滑倒)",
                        content: "1. <b>原因與請求：</b>V-(으)니(까) (因為...所以...) + V-(으)세요 (請...)。<br>2. <b>時間與地點：</b>V-는 길에 (在做...的路上)；N에 (在 N)。"
                    },
                    segments: [
                        { word: "바닥이", reading: "badag-i", meaning: "地板", pos: "名詞+助詞" },
                        { word: "미끄러우니", reading: "mikkeureounikka", meaning: "因為滑", pos: "形容詞+連接" },
                        { word: "천천히", reading: "cheoncheonhi", meaning: "慢慢地", pos: "副詞" },
                        { word: "걸으세요.", reading: "georeuseyo", meaning: "請走", pos: "請求句" },
                        { word: "오는 길에", reading: "oneun gir-e", meaning: "在來的路上", pos: "動詞片語" },
                        { word: "눈길에", reading: "nugir-e", meaning: "在雪路上", pos: "地點" },
                        { word: "미끄러졌어요.", reading: "mikkeureojyeosseoyo", meaning: "滑倒了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 543,
                    targetText: "기차역에서 손님을 마중해야 합니다. 마중하러 공항으로 나갔습니다.",
                    sourceText: "必須在火車站迎接客人。出去機場迎接了。",
                    roman: "Gichayeog-eseo sonnim-eul majunghaeya hamnida. Majunghareo gonghang-euro nagatseumnida.",
                    learningTarget: {
                        ko: "마중하다",
                        zh: "迎接"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "마중하다 (迎接)",
                        content: "1. <b>義務：</b>V-아/어야 하다 (必須做...)。<br>2. <b>目的：</b>V-러 가다 (為了...去)。<br>3. <b>地點：</b>N에서 (在 N)；N(으)로 (往 N)。"
                    },
                    segments: [
                        { word: "기차역에서", reading: "gichayeog-eseo", meaning: "在火車站", pos: "場所" },
                        { word: "손님을", reading: "sonnim-eul", meaning: "客人", pos: "名詞+助詞" },
                        { word: "마중해야 합니다.", reading: "majunghaeya hamnida", meaning: "必須迎接", pos: "義務句" },
                        { word: "마중하러", reading: "majunghareo", meaning: "為了迎接", pos: "目的連接" },
                        { word: "공항으로", reading: "gonghang-euro", meaning: "往機場", pos: "目的地" },
                        { word: "나갔습니다.", reading: "nagatseumnida", meaning: "出去了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 544,
                    targetText: "여행을 가기 위해서 돈을 모으는 중이에요. 몇 년 전부터 모으고 있어요.",
                    sourceText: "為了去旅行，正在存錢中。從幾年前就開始收集了。",
                    roman: "Yeohaeng-eul gagi wihaeseo don-eul mo-euneun jung-ieyo. Myeot nyeon jeonbuteo mo-ugo isseoyo.",
                    learningTarget: {
                        ko: "모으다",
                        zh: "收集/聚集"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "모으다 (收集、聚集)",
                        content: "1. <b>目的：</b>V-기 위해서 (為了做...)。<br>2. <b>時間：</b>N 전부터 (從 N 以前開始)。<br>3. <b>狀態：</b>V-고 있다 (正在持續...)。"
                    },
                    segments: [
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "가기 위해서", reading: "gagi wihaeseo", meaning: "為了去", pos: "動詞片語" },
                        { word: "돈을", reading: "don-eul", meaning: "錢", pos: "名詞+助詞" },
                        { word: "모으는", reading: "mo-euneun", meaning: "收集的", pos: "動詞修飾" },
                        { word: "중이에요.", reading: "jung-ieyo", meaning: "正在中", pos: "名詞+語尾" },
                        { word: "몇 년", reading: "myeot nyeon", meaning: "幾年", pos: "時間詞" },
                        { word: "전부터", reading: "jeonbuteo", meaning: "以前開始", pos: "時間詞" },
                        { word: "모으고 있어요.", reading: "mo-ugo isseoyo", meaning: "正在收集", pos: "進行式" }
                    ]
                },
                {
                    id: 545,
                    targetText: "혼자서 고민하는 모습이 안쓰러웠어요. 혼자서 고민하지 말고 상담해 주세요.",
                    sourceText: "看到獨自煩惱的樣子讓人心疼。不要獨自煩惱，請向我諮詢。",
                    roman: "Honja-seogominhaneun moseub-i ansseureowosseoyo. Honja-seogominhaji malgo sangdamhae juseyo.",
                    learningTarget: {
                        ko: "고민하다",
                        zh: "煩惱/苦惱"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "고민하다 (煩惱、苦惱)",
                        content: "1. <b>名詞化：</b>V-는 N (做...的樣子)。<br>2. <b>否定與勸阻：</b>V-지 말고 (不要做...)。<br>3. <b>請求：</b>V-아/어 주다 (請為我做...)。"
                    },
                    segments: [
                        { word: "혼자서", reading: "honja-seogominhaneun", meaning: "獨自", pos: "副詞" },
                        { word: "고민하는", reading: "gominhaneun", meaning: "煩惱的", pos: "動詞修飾" },
                        { word: "모습이", reading: "moseub-i", meaning: "樣子", pos: "名詞+助詞" },
                        { word: "안쓰러웠어요.", reading: "ansseureowosseoyo", meaning: "讓人心疼", pos: "形容詞(過去)" },
                        { word: "고민하지", reading: "gominhaji", meaning: "煩惱", pos: "動詞" },
                        { word: "말고", reading: "malgo", meaning: "不要", pos: "禁止連接" },
                        { word: "상담해 주세요.", reading: "sangdamhae juseyo", meaning: "請諮詢", pos: "請求句" }
                    ]
                },
                {
                    id: 546,
                    targetText: "수도꼭지를 잠그지 않아서 물이 계속 흘렀어요. 땀이 흘러서 옷이 다 젖었습니다.",
                    sourceText: "因為沒關水龍頭，水一直流。汗水流下來，把衣服都弄濕了。",
                    roman: "Sudokkobji-reul jamgeuji anaseo mur-i gyesok heulleosseoyo. Ttam-i heulleoseo os-i da jeotseumnida.",
                    learningTarget: {
                        ko: "흐르다",
                        zh: "流"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "흐르다 (流)",
                        content: "1. <b>原因：</b>V-지 않아서 (因為沒做...)；V-아/어서 (因為...所以...)。<br>2. <b>副詞：</b>계속 (一直)；다 (都/全部)。<br>3. <b>不規則：</b>르不規則 (흐르다 ➝ 흘러서)。"
                    },
                    segments: [
                        { word: "수도꼭지를", reading: "sudokkobji-reul", meaning: "水龍頭", pos: "名詞+助詞" },
                        { word: "잠그지 않아서", reading: "jamgeuji anaseo", meaning: "因為沒有關", pos: "否定連接" },
                        { word: "물이", reading: "mur-i", meaning: "水", pos: "名詞+助詞" },
                        { word: "계속", reading: "gyesok", meaning: "一直", pos: "副詞" },
                        { word: "흘렀어요.", reading: "heulleosseoyo", meaning: "流了", pos: "動詞(過去)" },
                        { word: "땀이", reading: "ttam-i", meaning: "汗水", pos: "名詞+助詞" },
                        { word: "흘러서", reading: "heulleoseo", meaning: "因為流", pos: "動詞+連接" },
                        { word: "옷이", reading: "os-i", meaning: "衣服", pos: "名詞+助詞" },
                        { word: "다", reading: "da", meaning: "全部", pos: "副詞" },
                        { word: "젖었습니다.", reading: "jeotseumnida", meaning: "濕了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 547,
                    targetText: "목표를 세우고 열심히 공부했습니다. 계획을 세우고 여행을 가는 게 좋습니다.",
                    sourceText: "設定了目標並努力學習。最好是制定計畫再去旅行。",
                    roman: "Mokpyo-reul seugo yeolsimhi gongbuhaetseumnida. Gyehoeg-eul se-ugo yeohaeng-eul ganeun ge josseumnida.",
                    learningTarget: {
                        ko: "세우다",
                        zh: "立起/建立"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "세우다 (立起、建立)",
                        content: "1. <b>順序：</b>V-고 (做了...然後...)。<br>2. <b>建議：</b>V-는 게 좋다 (做...是好的)。<br>3. <b>副詞：</b>열심히 (努力地)。"
                    },
                    segments: [
                        { word: "목표를", reading: "mokpyo-reul", meaning: "目標", pos: "名詞+助詞" },
                        { word: "세우고", reading: "seugo", meaning: "建立了並", pos: "動詞+連接" },
                        { word: "열심히", reading: "yeolsimhi", meaning: "努力地", pos: "副詞" },
                        { word: "공부했습니다.", reading: "gongbuhaetseumnida", meaning: "學習了", pos: "動詞(過去)" },
                        { word: "계획을", reading: "gyehoeg-eul", meaning: "計畫", pos: "名詞+助詞" },
                        { word: "세우고", reading: "se-ugo", meaning: "制定了並", pos: "動詞+連接" },
                        { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                        { word: "가는 게", reading: "ganeun ge", meaning: "去這件事", pos: "動詞名詞化" },
                        { word: "좋습니다.", reading: "josseumnida", pos: "形容詞" }
                    ]
                },
                {
                    id: 548,
                    targetText: "방이 좁아서 큰 책상을 옮기기 힘들어요. 기숙사에서 살다가 하숙집으로 옮겼어요.",
                    sourceText: "房間很窄，很難搬動大書桌。本來住在宿舍，後來搬到了寄宿家庭。",
                    roman: "Bang-i jobaseo keun chaeksang-eul omgigi himdeureoyo. Gisuksa-eseo saldaga hasukjib-euro omgyeosseoyo.",
                    learningTarget: {
                        ko: "옮기다",
                        zh: "搬/移動"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "옮기다 (搬、移動)",
                        content: "1. <b>原因與難易：</b>V-아/어서 (因為...) + V-기 힘들다 (做...很難)。<br>2. <b>順序與地點：</b>V-다가 (做了...之後)；N(으)로 (往 N)。"
                    },
                    segments: [
                        { word: "방이", reading: "bang-i", meaning: "房間", pos: "名詞+助詞" },
                        { word: "좁아서", reading: "jobaseo", meaning: "因為窄", pos: "形容詞+連接" },
                        { word: "큰", reading: "keun", meaning: "大的", pos: "形容詞修飾" },
                        { word: "책상을", reading: "chaeksang-eul", meaning: "書桌", pos: "名詞+助詞" },
                        { word: "옮기기", reading: "omgigi", meaning: "搬動", pos: "動詞名詞化" },
                        { word: "힘들어요.", reading: "himdeureoyo", meaning: "困難", pos: "形容詞" },
                        { word: "기숙사에서", reading: "gisuksa-eseo", meaning: "在宿舍", pos: "場所" },
                        { word: "살다가", reading: "saldaga", meaning: "住著然後", pos: "動詞+連接" },
                        { word: "하숙집으로", reading: "hasukjib-euro", meaning: "往寄宿家庭", pos: "目的地" },
                        { word: "옮겼어요.", reading: "omgyeosseoyo", meaning: "搬了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 549,
                    targetText: "강아지에게 공을 던져 주었습니다. 매일 공을 던지는 연습을 했습니다.",
                    sourceText: "扔球給小狗。每天練習丟球。",
                    roman: "Gangaji-ege gong-eul deonjyeo jueotseumnida. Maeil gong-eul deonjineun yeonseub-eul haetseumnida.",
                    learningTarget: {
                        ko: "던지다",
                        zh: "投/扔"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "던지다 (投、扔)",
                        content: "1. <b>授受：</b>V-아/어 주다 (為我做...)。<br>2. <b>對象：</b>N에게 (給對象)。<br>3. <b>名詞化：</b>V-는 N (做...的 N)。"
                    },
                    segments: [
                        { word: "강아지에게", reading: "gangaji-ege", meaning: "給小狗", pos: "對象助詞" },
                        { word: "공을", reading: "gong-eul", meaning: "球", pos: "名詞+助詞" },
                        { word: "던져", reading: "deonjyeo", meaning: "扔", pos: "動詞" },
                        { word: "주었습니다.", reading: "jueotseumnida", meaning: "給了", pos: "動詞(過去)" },
                        { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                        { word: "던지는", reading: "deonjineun", meaning: "丟的", pos: "動詞修飾" },
                        { word: "연습을", reading: "yeonseub-eul", meaning: "練習", pos: "名詞+助詞" },
                        { word: "했습니다.", reading: "haetseumnida", meaning: "做了", pos: "動詞(過去)" }
                    ]
                },
                {
                    id: 550,
                    targetText: "공을 꽉 쥐고 던지세요. 제 손을 잡고 놓지 않았어요.",
                    sourceText: "請緊握球再扔出去。他緊緊握住我的手沒有放開。",
                    roman: "Gong-eul kkwak jwigo deonjiseyo. Je son-eul jabgo nohji anasseoyo.",
                    learningTarget: {
                        ko: "쥐다",
                        zh: "握緊"
                    },
                    imageUrl: "",
                    grammarNote: {
                        title: "쥐다 (握緊)",
                        content: "1. <b>順序與請求：</b>V-고 (然後) + V-(으)세요 (請...)。<br>2. <b>否定：</b>V-지 않다 (不.../沒...)。<br>3. <b>副詞：</b>꽉 (緊緊地)。"
                    },
                    segments: [
                        { word: "공을", reading: "gong-eul", meaning: "球", pos: "名詞+助詞" },
                        { word: "꽉", reading: "kkwak", meaning: "緊緊地", pos: "副詞" },
                        { word: "쥐고", reading: "jwigo", meaning: "握緊並", pos: "動詞+連接" },
                        { word: "던지세요.", reading: "deonjiseyo", meaning: "請扔", pos: "請求句" },
                        { word: "제", reading: "je", meaning: "我的", pos: "代名詞" },
                        { word: "손을", reading: "son-eul", meaning: "手", pos: "名詞+助詞" },
                        { word: "잡고", reading: "jabgo", meaning: "握住並", pos: "動詞+連接" },
                        { word: "놓지 않았어요.", reading: "nohji anasseoyo", meaning: "沒有放開", pos: "否定句" }
                    ]
                }
            ]
        }
    ]
});

// #endregion Verb