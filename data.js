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
//
/* Append Mode: Adding Noun Sentences */
// #region Noun


// #endregion