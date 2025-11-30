/*
 * ----------------------------------------------------------------------
 * CORE DATA STRUCTURE LingoVibe (FINAL SPEC)
 * ----------------------------------------------------------------------
 *
 * This data file utilizes the Append Mode (courseData.push()) and is designed
 * for Target Language (Korean) vs. Source Language (Traditional Chinese).
 *
 * --- SENTENCE OBJECT FIELDS ---
 * 1. id (Number): Unique ID (Vocab: 1-999; Grammar: 1001-1097).
 * 2. targetText (String): Target Language Sentence (Korean).
 * 3. sourceText (String): Source Language Sentence (Traditional Chinese).
 * 4. roman (String): Romanization (RETAINED).
 * 5. learningTarget (Object): Core subject for filtering/card display.
 * - ko (String): Korean keyword/pattern (e.g., '집' or 'N-입니다').
 * - zh (String): Chinese translation of the pattern.
 * 6. imageUrl (String): Visualization URL. (CURRENTLY: Use "" only).
 * 7. grammarNote (Object): Detailed linguistic explanation (title/content).
 * 8. segments (Array): Word-level breakdown (Punctuation must be in 'word' field).
 */

const courseData = [];

/* Append Mode: Grammar Section */
// #region Grammar

















courseData.push({
    category: "文法 - 基礎篇",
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
                        "ko": "N-입니다",
                        "zh": "是... (格式體)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N-입니다 (格式體)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N-입니다</span> (是...)。<br>2. <b>說明：</b>這是最正式的介紹語氣。無論名詞是否有尾音，都接 <span class='hl'>입니다</span>。<br>3. <b>發音：</b>입니다 讀作 [임니다]。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "한국 사람입니다.", "reading": "han-guk saram-imnida", "meaning": "是韓國人", "pos": "名詞+語尾" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "학생입니다.", "reading": "haksaeng-imnida", "meaning": "是學生", "pos": "名詞+語尾" },
                        { "word": "여기는", "reading": "yeogi-neun", "meaning": "這裡是", "pos": "代名詞+助詞" },
                        { "word": "서울입니다.", "reading": "seour-imnida", "meaning": "是首爾", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 1002,
                    targetText: "지금 학교에 가요. 거기서 친구를 만나요. 기분이 좋아요.",
                    sourceText: "現在去學校。在那裡見朋友。心情很好。",
                    roman: "Jigeum hakgyo-e gayo. Geogiseo chingu-reul mannayo. Gibun-i joayo.",
                    learningTarget: {
                        "ko": "A/V-아/어요",
                        "zh": "現在式 (非格式體)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-아/어요 (非格式體)",
                        "content": "1. <b>文法重點：</b><span class='hl'>A/V-아/어요</span> (現在式)。<br>2. <b>母音調和：</b>語幹母音為 <span class='hl'>ㅏ, ㅗ</span> 時，接 <span class='hl'>아요</span>；其他接 <span class='hl'>어요</span>。<br>3. <b>使用情境：</b>日常生活最常用的親切敬語。"
                    },
                    segments: [
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "地點" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "거기서", "reading": "geogiseo", "meaning": "在那裡", "pos": "代名詞" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만나요.", "reading": "mannayo", "meaning": "見面", "pos": "動詞" },
                        { "word": "기분이", "reading": "gibun-i", "meaning": "心情", "pos": "名詞+助詞" },
                        { "word": "좋아요.", "reading": "joayo", "meaning": "好", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1003,
                    targetText: "어제 친구를 만났어요. 우리는 밥을 먹었어요. 정말 재미있었어요.",
                    sourceText: "昨天見了朋友。我們吃了飯。真的很有趣。",
                    roman: "Eoje chingu-reul mannasseoyo. Uri-neun bab-eul meogeosseoyo. Jeongmal jaemiisseosseoyo.",
                    learningTarget: {
                        "ko": "A/V-았/었어요",
                        "zh": "過去式"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-았/었어요 (過去式)",
                        "content": "1. <b>文法重點：</b><span class='hl'>A/V-았/었어요</span> (做了.../曾經...)。<br>2. <b>變化規則：</b>依母音調和規則接 <span class='hl'>았어요</span> 或 <span class='hl'>었어요</span>。<br>3. <b>縮寫：</b>만나다 + 았어요 ➝ <span class='hl'>만났어요</span>。"
                    },
                    segments: [
                        { "word": "어제", "reading": "eoje", "meaning": "昨天", "pos": "時間詞" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만났어요.", "reading": "mannasseoyo", "meaning": "見了", "pos": "動詞(過去)" },
                        { "word": "우리는", "reading": "uri-neun", "meaning": "我們", "pos": "代名詞+助詞" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹었어요.", "reading": "meogeosseoyo", "meaning": "吃了", "pos": "動詞(過去)" },
                        { "word": "정말", "reading": "jeongmal", "meaning": "真的", "pos": "副詞" },
                        { "word": "재미있었어요.", "reading": "jaemiisseosseoyo", "meaning": "有趣", "pos": "形容詞(過去)" }
                    ]
                },
                {
                    id: 1004,
                    targetText: "주말에 여행을 갈 거예요. 부산에 갈 거예요. 거기서 사진을 찍을 거예요.",
                    sourceText: "週末打算去旅行。會去釜山。會在那裡拍照。",
                    roman: "Jumal-e yeohaeng-eul gal geoyeyo. Busan-e gal geoyeyo. Geogiseo sajin-eul jjigeul geoyeyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ 거예요",
                        "zh": "未來式/計畫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ 거예요 (未來式/計畫)",
                        "content": "1. <b>文法重點：</b>表達未來的計畫、意志或推測。<br>2. <b>接續規則：</b>無尾音接 <span class='hl'>ㄹ 거예요</span>；有尾音接 <span class='hl'>을 거예요</span>。<br>3. <b>語氣：</b>表達未來的計畫或推測。"
                    },
                    segments: [
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間" },
                        { "word": "여행을", "reading": "yeohaeng-eul", "meaning": "旅行", "pos": "名詞+助詞" },
                        { "word": "갈 거예요.", "reading": "gal geoyeyo", "meaning": "打算去", "pos": "未來式" },
                        { "word": "부산에", "reading": "busan-e", "meaning": "去釜山", "pos": "目的地" },
                        { "word": "갈 거예요.", "reading": "gal geoyeyo", "meaning": "會去", "pos": "未來式" },
                        { "word": "거기서", "reading": "geogiseo", "meaning": "在那裡", "pos": "代名詞" },
                        { "word": "사진을", "reading": "sajin-eul", "meaning": "照片", "pos": "名詞+助詞" },
                        { "word": "찍을 거예요.", "reading": "jjigeul geoyeyo", "meaning": "會拍", "pos": "未來式" }
                    ]
                },
                {
                    id: 1005,
                    targetText: "지금 음악을 듣고 있어요. 밖에 비가 오고 있어요. 친구를 기다리고 있어요.",
                    sourceText: "現在正在聽音樂。外面正在下雨。正在等朋友。",
                    roman: "Jigeum eumag-eul deutgo isseoyo. Bakke bi-ga ogo isseoyo. Chingu-reul gidarigo isseoyo.",
                    learningTarget: {
                        "ko": "V-고 있다",
                        "zh": "現在進行式"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 있다 (現在進行式)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-고 있다</span> (正在做...)。<br>2. <b>接續規則：</b>不論動詞是否有尾音，直接接 <span class='hl'>-고 있다</span>。<br>3. <b>特例：</b>듣다 (聽) 遇到 -고 不變化，維持 <span class='hl'>듣고</span>。"
                    },
                    segments: [
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "음악을", "reading": "eumag-eul", "meaning": "音樂", "pos": "名詞+助詞" },
                        { "word": "듣고 있어요.", "reading": "deutgo isseoyo", "meaning": "正在聽", "pos": "進行式" },
                        { "word": "밖에", "reading": "bakke", "meaning": "外面", "pos": "地點" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오고 있어요.", "reading": "ogo isseoyo", "meaning": "正在下", "pos": "進行式" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "기다리고 있어요.", "reading": "gidarigo isseoyo", "meaning": "正在等", "pos": "進行式" }
                    ]
                }
            ]
        },
        {
            title: "2. 否定形態",
            sentences: [
                {
                    id: 1006,
                    targetText: "저는 학생이 아닙니다, 회사원입니다. 이것은 제 책이 아닙니다.",
                    sourceText: "我不是學生，是職員。這不是我的書。",
                    roman: "Jeo-neun haksaeng-i animnida, hoesawon-imnida. Igeos-eun je chaeg-i animnida.",
                    learningTarget: {
                        "ko": "N이/가 아니다",
                        "zh": "名詞否定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N이/가 아니다 (名詞否定)",
                        "content": "1. <b>文法重點：</b>表示「不是...」。<br>2. <b>接續規則：</b>有尾音 ➝ 接 <span class='hl'>이 아니다</span>；無尾音 ➝ 接 <span class='hl'>가 아니다</span>。<br>3. <b>語體：</b>正式場合用 <span class='hl'>아닙니다</span>，口語用 <span class='hl'>아니에요</span>。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "학생이", "reading": "haksaeng-i", "meaning": "學生", "pos": "名詞+助詞" },
                        { "word": "아닙니다,", "reading": "animnida", "meaning": "不是", "pos": "形容詞" },
                        { "word": "회사원입니다.", "reading": "hoesawon-imnida", "meaning": "是公司職員", "pos": "名詞+語尾" },
                        { "word": "이것은", "reading": "igeos-eun", "meaning": "這個", "pos": "代名詞+助詞" },
                        { "word": "제 책이", "reading": "je chaeg-i", "meaning": "我的書", "pos": "複合名詞+助詞" },
                        { "word": "아닙니다.", "reading": "animnida", "meaning": "不是", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1007,
                    targetText: "저는 커피를 안 마셔요. 오늘 학교에 안 가요. 기분이 안 좋아요.",
                    sourceText: "我不喝咖啡。今天不去學校。心情不好。",
                    roman: "Jeo-neun keopi-reul an masyeoyo. Oneul hakgyo-e an gayo. Gibun-i an joayo.",
                    learningTarget: {
                        "ko": "안 V/A",
                        "zh": "短否定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "안 A/V (短否定)",
                        "content": "1. <b>文法重點：</b><span class='hl'>안 V/A</span> 置於動詞或形容詞「前面」，表示否定。<br>2. <b>語義：</b>表達主觀意願「不想做」或單純事實。<br>3. <b>注意：</b>「名詞+하다」的動詞，<span class='hl'>안</span> 要放在名詞和하다中間。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "안", "reading": "an", "meaning": "不", "pos": "否定副詞" },
                        { "word": "마셔요.", "reading": "masyeoyo", "meaning": "喝", "pos": "動詞" },
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "地點" },
                        { "word": "안", "reading": "an", "meaning": "不", "pos": "否定副詞" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "기분이", "reading": "gibun-i", "meaning": "心情", "pos": "名詞+助詞" },
                        { "word": "안", "reading": "an", "meaning": "不", "pos": "否定副詞" },
                        { "word": "좋아요.", "reading": "joayo", "meaning": "好", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1008,
                    targetText: "오늘은 덥지 않아요. 이 옷은 비싸지 않아요. 저는 김치를 먹지 않아요.",
                    sourceText: "今天不熱。這衣服不貴。我不吃泡菜。",
                    roman: "Oneur-eun deopji anayo. I os-eun bissaji anayo. Jeo-neun gimchi-reul meokji anayo.",
                    learningTarget: {
                        "ko": "A/V-지 않다",
                        "zh": "長否定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-지 않다 (長否定)",
                        "content": "1. <b>文法重點：</b>接在語幹「後面」，表示否定。<br>2. <b>比較：</b>比「안」正式，書面語常用。<br>3. <b>接續：</b>直接接在語幹後，不論有無尾音。"
                    },
                    segments: [
                        { "word": "오늘은", "reading": "oneur-eun", "meaning": "今天", "pos": "時間詞" },
                        { "word": "덥지 않아요.", "reading": "deopji anayo", "meaning": "不熱", "pos": "形容詞+否定" },
                        { "word": "이 옷은", "reading": "i os-eun", "meaning": "這衣服", "pos": "名詞+助詞" },
                        { "word": "비싸지 않아요.", "reading": "bissaji anayo", "meaning": "不貴", "pos": "形容詞+否定" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "김치를", "reading": "gimchi-reul", "meaning": "泡菜", "pos": "名詞+助詞" },
                        { "word": "먹지 않아요.", "reading": "meokji anayo", "meaning": "不吃", "pos": "動詞+否定" }
                    ]
                },
                {
                    id: 1009,
                    targetText: "저는 요리를 잘 못해요. 팔이 아파서 요리를 못 해요. 바빠서 못 갔어요.",
                    sourceText: "我不太會做料理(不擅長)。因為手受傷，無法做料理。太忙了沒能去。",
                    roman: "Jeo-neun yori-reul jal mothaeyo. Par-i apaseo yori-reul mot haeyo. Bappaseo mot gasseoyo.",
                    learningTarget: {
                        "ko": "못 V",
                        "zh": "能力否定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "못 V (能力否定)",
                        "content": "1. <b>文法重點：</b><span class='hl'>못 V</span> 表示「無法做/不能做」。<br>2. <b>重要區別(空格)：</b><br>• <span class='hl'>못하다</span> (黏在一起)：能力不足、<b>不擅長</b>。<br>• <span class='hl'>못 하다</span> (分開寫)：受外在條件限制、<b>無法做</b>。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "요리를", "reading": "yori-reul", "meaning": "料理", "pos": "名詞+助詞" },
                        { "word": "잘 못해요.", "reading": "jal mothaeyo", "meaning": "不太會/不擅長", "pos": "副詞+形容詞" },
                        { "word": "팔이", "reading": "par-i", "meaning": "手臂", "pos": "名詞+助詞" },
                        { "word": "아파서", "reading": "apaseo", "meaning": "因為痛", "pos": "形容詞+連接" },
                        { "word": "요리를", "reading": "yori-reul", "meaning": "料理", "pos": "名詞+助詞" },
                        { "word": "못", "reading": "mot", "meaning": "無法", "pos": "否定副詞" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "做", "pos": "動詞" },
                        { "word": "바빠서", "reading": "bappaseo", "meaning": "因為忙", "pos": "形容詞+連接" },
                        { "word": "못", "reading": "mot", "meaning": "無法", "pos": "否定副詞" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去(過去式)", "pos": "動詞" }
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
                        "ko": "N이/가",
                        "zh": "主格助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N이/가 (主格助詞)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N이/가</span> 標示句子的主詞。<br>2. <b>接續：</b>無尾音接 <span class='hl'>가</span> (비가)，有尾音接 <span class='hl'>이</span> (동생이)。<br>3. <b>功能：</b>通常用於描述新訊息或強調「誰/什麼」。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "와요.", "reading": "wayo", "meaning": "下/來", "pos": "動詞" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "좋아요.", "reading": "joayo", "meaning": "好", "pos": "形容詞" },
                        { "word": "동생이", "reading": "dongsaeng-i", "meaning": "弟妹", "pos": "名詞+助詞" },
                        { "word": "있어요.", "reading": "isseoyo", "meaning": "有", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1011,
                    targetText: "저는 학생입니다. 이것은 사과예요. 내일은 제 생일이에요.",
                    sourceText: "我是學生。這是蘋果。明天是我的生日。",
                    roman: "Jeo-neun haksaeng-imnida. Igeos-eun sagwa-yeyo. Naeir-eun je saengir-ieyo.",
                    learningTarget: {
                        "ko": "N은/는",
                        "zh": "主題助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N은/는 (主題助詞)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N은/는</span> 標示句子的主題或進行對比。<br>2. <b>接續：</b>無尾音接 <span class='hl'>는</span> (저는)，有尾音接 <span class='hl'>은</span> (내일은)。<br>3. <b>功能：</b>強調後面的敘述內容（關於...）。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "학생입니다.", "reading": "haksaeng-imnida", "meaning": "是學生", "pos": "名詞+語尾" },
                        { "word": "이것은", "reading": "igeos-eun", "meaning": "這個", "pos": "代名詞+助詞" },
                        { "word": "사과예요.", "reading": "sagwa-yeyo", "meaning": "是蘋果", "pos": "名詞+語尾" },
                        { "word": "내일은", "reading": "naeir-eun", "meaning": "明天", "pos": "時間詞+助詞" },
                        { "word": "제 생일이에요.", "reading": "je saengir-ieyo", "meaning": "是我的生日", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 1012,
                    targetText: "밥을 먹어요. 커피를 마셔요. 영화를 좋아해요.",
                    sourceText: "我吃飯。喝咖啡。喜歡電影。",
                    roman: "Bab-eul meogeoyo. Keopi-reul masyeoyo. Yeonghwa-reul joahaeyo.",
                    learningTarget: {
                        "ko": "N을/를",
                        "zh": "受格助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N을/를 (受格助詞)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N을/를</span> 標示動作的受詞。<br>2. <b>接續：</b>有尾音接 <span class='hl'>을</span> (밥을)，無尾音接 <span class='hl'>를</span> (커피를)。<br>3. <b>功能：</b>標示動作的接受者（受詞）。"
                    },
                    segments: [
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹어요.", "reading": "meogeoyo", "meaning": "吃", "pos": "動詞" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마셔요.", "reading": "masyeoyo", "meaning": "喝", "pos": "動詞" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" }
                    ]
                },
                {
                    id: 1013,
                    targetText: "빵과 우유를 샀어요. 친구랑 같이 갔어요. 딸기하고 바나나를 좋아해요.",
                    sourceText: "買了麵包和牛奶。跟朋友一起去。喜歡草莓和香蕉。",
                    roman: "Ppang-gwa uyu-reul sasseoyo. Chingu-rang gachi gasseoyo. Ttalgi-hago banana-reul joahaeyo.",
                    learningTarget: {
                        "ko": "N와/과, 하고, (이)랑",
                        "zh": "和/跟"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N와/과, 하고, (이)랑 (和/跟)",
                        "content": "1. <b>文法重點：</b>連接兩個名詞，表示並列或同伴。<br>2. <b>書面語 (와/과)：</b>無尾音接 <span class='hl'>와</span>，有尾音接 <span class='hl'>과</span>。<br>3. <b>口語 ((이)랑/하고)：</b><span class='hl'>하고</span> 通用；<span class='hl'>(이)랑</span> 接續：有尾音接 <span class='hl'>이랑</span>，無尾音接 <span class='hl'>랑</span>。"
                    },
                    segments: [
                        { "word": "빵과", "reading": "ppang-gwa", "meaning": "麵包和", "pos": "名詞+助詞" },
                        { "word": "우유를", "reading": "uyu-reul", "meaning": "牛奶", "pos": "名詞+助詞" },
                        { "word": "샀어요.", "reading": "sasseoyo", "meaning": "買了", "pos": "動詞(過去)" },
                        { "word": "친구랑", "reading": "chingu-rang", "meaning": "跟朋友", "pos": "名詞+助詞" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去了", "pos": "動詞(過去)" },
                        { "word": "딸기하고", "reading": "ttalgi-hago", "meaning": "草莓和", "pos": "名詞+助詞" },
                        { "word": "바나나를", "reading": "banana-reul", "meaning": "香蕉", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" }
                    ]
                },
                {
                    id: 1014,
                    targetText: "이것은 저의 가방이에요. 저것은 선생님의 책이에요. 마리 씨의 사진을 봤어요?",
                    sourceText: "這是我的包包。那是老師的書。看過瑪麗的照片嗎？",
                    roman: "Igeos-eun jeo-ui gabang-ieyo. Jeogeos-eun seonsaengnim-ui chaeg-ieyo. Mari ssi-ui sajin-eul bwasseoyo?",
                    learningTarget: {
                        "ko": "N의",
                        "zh": "所有格"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N의 (所有格)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N의</span> 表示「...的」。<br>2. <b>發音特例：</b>作為助詞時，의 通常發音為 <span class='hl'>[에]</span>。<br>3. <b>縮寫：</b>저의 ➝ <span class='hl'>제</span> (我的)，나의 ➝ <span class='hl'>내</span> (我的-非敬語)。"
                    },
                    segments: [
                        { "word": "이것은", "reading": "igeos-eun", "meaning": "這個", "pos": "代名詞+助詞" },
                        { "word": "저의", "reading": "jeo-ui", "meaning": "我的", "pos": "代名詞+助詞" },
                        { "word": "가방이에요.", "reading": "gabang-ieyo", "meaning": "是包包", "pos": "名詞+語尾" },
                        { "word": "저것은", "reading": "jeogeos-eun", "meaning": "那個", "pos": "代名詞+助詞" },
                        { "word": "선생님의", "reading": "seonsaengnim-ui", "meaning": "老師的", "pos": "名詞+助詞" },
                        { "word": "책이에요.", "reading": "chaeg-ieyo", "meaning": "是書", "pos": "名詞+語尾" },
                        { "word": "마리 씨의", "reading": "mari ssi-ui", "meaning": "瑪麗的", "pos": "名詞+助詞" },
                        { "word": "사진을", "reading": "sajin-eul", "meaning": "照片", "pos": "名詞+助詞" },
                        { "word": "봤어요?", "reading": "bwasseoyo", "meaning": "看過嗎", "pos": "動詞(過去)" }
                    ]
                },
                {
                    id: 1015,
                    targetText: "책상 위에 책이 있어요. 9시에 학교에 가요. 주말에 등산을 가요.",
                    sourceText: "書桌上有書。9點去學校。週末去登山。",
                    roman: "Chaeksang wi-e chaeg-i isseoyo. Ahop-si-e hakgyo-e gayo. Jumal-e deungsan-eul gayo.",
                    learningTarget: {
                        "ko": "N에",
                        "zh": "地點/時間助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N에 (地點/時間/方向)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N에</span> 表示存在的地點 (接있다)、移動的目的地 (接가다)、或發生的時間點。<br>2. <b>注意：</b>「昨天、今天、明天」等時間詞不加 에。"
                    },
                    segments: [
                        { "word": "책상", "reading": "chaeksang", "meaning": "書桌", "pos": "名詞" },
                        { "word": "위에", "reading": "wi-e", "meaning": "上面", "pos": "方位詞" },
                        { "word": "책이", "reading": "chaeg-i", "meaning": "書", "pos": "名詞+助詞" },
                        { "word": "있어요.", "reading": "isseoyo", "meaning": "有/在", "pos": "形容詞" },
                        { "word": "9시에", "reading": "ahop-si-e", "meaning": "在9點", "pos": "時間詞" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "目的地" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "등산을", "reading": "deungsan-eul", "meaning": "登山", "pos": "名詞+助詞" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" }
                    ]
                },
                {
                    id: 1016,
                    targetText: "도서관에서 공부해요. 카페에서 친구를 만났어요. 집에서 일해요.",
                    sourceText: "在圖書館唸書。在咖啡廳見了朋友。在家工作。",
                    roman: "Doseogwan-eseo gongbuhaeyo. Kape-eseo chingu-reul mannasseoyo. Jib-eseo ilhaeyo.",
                    learningTarget: {
                        "ko": "N에서",
                        "zh": "動作場所助詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N에서 (動作場所)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N에서</span> 表示進行某個「動作」的場所。<br>2. <b>區別：</b><br>• <span class='hl'>에</span>：靜態存在 (家裡有狗)。<br>• <span class='hl'>에서</span>：動態行為 (在家裡吃飯)。"
                    },
                    segments: [
                        { "word": "도서관에서", "reading": "doseogwan-eseo", "meaning": "在圖書館", "pos": "場所" },
                        { "word": "공부해요.", "reading": "gongbuhaeyo", "meaning": "唸書", "pos": "動詞" },
                        { "word": "카페에서", "reading": "kape-eseo", "meaning": "在咖啡廳", "pos": "場所" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만났어요.", "reading": "mannasseoyo", "meaning": "見了", "pos": "動詞(過去)" },
                        { "word": "집에서", "reading": "jib-eseo", "meaning": "在家", "pos": "場所" },
                        { "word": "일해요.", "reading": "ilhaeyo", "meaning": "工作", "pos": "動詞" }
                    ]
                },
                {
                    id: 1017,
                    targetText: "집에서 학교까지 걸었어요. 점심시간은 1시부터 2시까지예요. 여기서 저기까지 읽으세요.",
                    sourceText: "從家走到學校。午餐時間是從1點到2點。請從這裡讀到那裡。",
                    roman: "Jib-eseo hakgyo-kkaji georeosseoyo. Jeomsimsigan-eun hansi-buteo dusi-kkaji-yeyo. Yeogiseo jeogi-kkaji ilgeuseyo.",
                    learningTarget: {
                        "ko": "N에서/부터 N까지",
                        "zh": "從...到..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N에서/부터 N까지 (起點與終點)",
                        "content": "1. <b>文法重點：</b><span class='hl'>~에서/부터 ~까지</span> 表示範圍。<br>2. <b>用法：</b>地點起點用 <span class='hl'>에서</span>，時間起點用 <span class='hl'>부터</span>。終點都用 <span class='hl'>까지</span>。"
                    },
                    segments: [
                        { "word": "집에서", "reading": "jib-eseo", "meaning": "從家", "pos": "起點" },
                        { "word": "학교까지", "reading": "hakgyo-kkaji", "meaning": "到學校", "pos": "終點" },
                        { "word": "걸었어요.", "reading": "georeosseoyo", "meaning": "走路", "pos": "動詞(過去)" },
                        { "word": "점심시간은", "reading": "jeomsimsigan-eun", "meaning": "午餐時間", "pos": "名詞+助詞" },
                        { "word": "1시부터", "reading": "hansi-buteo", "meaning": "從1點", "pos": "時間起點" },
                        { "word": "2시까지예요.", "reading": "dusi-kkaji-yeyo", "meaning": "到2點", "pos": "時間終點" },
                        { "word": "여기서", "reading": "yeogiseo", "meaning": "從這裡", "pos": "起點" },
                        { "word": "저기까지", "reading": "jeogi-kkaji", "meaning": "到那裡", "pos": "終點" },
                        { "word": "읽으세요.", "reading": "ilgeuseyo", "meaning": "請讀", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1018,
                    targetText: "친구에게 선물을 주었어요. 선생님께 전화를 했어요. 동생한테 편지를 보냈어요.",
                    sourceText: "給朋友禮物。打電話給老師。寄信給弟弟。",
                    roman: "Chingu-ege seonmur-eul jueosseoyo. Seonsaengnim-kke jeonhwa-reul haesseoyo. Dongsaeng-hante pyeonji-reul bonaesseoyo.",
                    learningTarget: {
                        "ko": "N에게/한테/께",
                        "zh": "對象/給"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N에게/한테/께 (對象/給)",
                        "content": "1. <b>文法重點：</b><span class='hl'>N에게/한테/께</span> 表示動作的接受者（給...）。<br>2. <b>區別：</b><br>• <span class='hl'>에게</span>：書面/一般。<br>• <span class='hl'>한테</span>：口語/朋友。<br>• <span class='hl'>께</span>：敬語 (對長輩)。"
                    },
                    segments: [
                        { "word": "친구에게", "reading": "chingu-ege", "meaning": "給朋友", "pos": "對象助詞" },
                        { "word": "선물을", "reading": "seonmur-eul", "meaning": "禮物", "pos": "名詞+助詞" },
                        { "word": "주었어요.", "reading": "jueosseoyo", "meaning": "給了", "pos": "動詞(過去)" },
                        { "word": "선생님께", "reading": "seonsaengnim-kke", "meaning": "給老師(敬語)", "pos": "對象助詞" },
                        { "word": "전화를", "reading": "jeonhwa-reul", "meaning": "電話", "pos": "名詞+助詞" },
                        { "word": "했어요.", "reading": "haesseoyo", "meaning": "打了/做了", "pos": "動詞(過去)" },
                        { "word": "동생한테", "reading": "dongsaeng-hante", "meaning": "給弟弟", "pos": "對象助詞" },
                        { "word": "편지를", "reading": "pyeonji-reul", "meaning": "信", "pos": "名詞+助詞" },
                        { "word": "보냈어요.", "reading": "bonaesseoyo", "meaning": "寄了", "pos": "動詞(過去)" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "4. 連結語尾",
            sentences: [
                {
                    id: 1019,
                    targetText: "커피를 마시고 밥을 먹었어요. 아침에 일어나고 학교에 갔어요.",
                    sourceText: "喝了咖啡，然後吃飯了。早上起床後就去學校了。",
                    roman: "Keopi-reul masigo bab-eul meogeosseoyo. Achim-e ireonago hakgyo-e gasseoyo.",
                    learningTarget: {
                        "ko": "V-고",
                        "zh": "然後 / 又 / 且"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 (動作順序、並列)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-고</span>，表示動作的順序或並列。<br>2. <b>順序：</b>先做 V1，<span class='hl'>然後</span>做 V2。<br>3. <b>並列：</b>同時具有 V1 <span class='hl'>且</span> V2 的性質 (用於形容詞)。"
                    },
                    segments: [
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마시고", "reading": "masigo", "meaning": "喝了且", "pos": "動詞+連接" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹었어요.", "reading": "meogeosseoyo", "meaning": "吃了", "pos": "動詞(過去)" },
                        { "word": "아침에", "reading": "achim-e", "meaning": "在早上", "pos": "時間詞" },
                        { "word": "일어나고", "reading": "ireonago", "meaning": "起床且", "pos": "動詞+連接" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "目的地" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去了", "pos": "動詞(過去)" }
                    ]
                },
                {
                    id: 1020,
                    targetText: "주말에 집에서 쉬거나 영화를 봐요. 저는 커피를 마시거나 물을 마셔요.",
                    sourceText: "週末在家休息或看電影。我喝咖啡或喝水。",
                    roman: "Jumar-e jib-eseo swigeona yeonghwa-reul bwayo. Jeo-neun keopi-reul masigeona mur-eul masyeoyo.",
                    learningTarget: {
                        "ko": "V-거나",
                        "zh": "或 / 或是"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-거나 (動作的選擇)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-거나</span>，表示動作或狀態的 <span class='hl'>選擇</span> (A或B)。<br>2. <b>接續：</b>直接接在動詞或形容詞語幹後。"
                    },
                    segments: [
                        { "word": "주말에", "reading": "jumar-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "집에서", "reading": "jib-eseo", "meaning": "在家", "pos": "場所" },
                        { "word": "쉬거나", "reading": "swigeona", "meaning": "休息或", "pos": "動詞+連接" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "봐요.", "reading": "bwayo", "meaning": "看", "pos": "動詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마시거나", "reading": "masigeona", "meaning": "喝或", "pos": "動詞+連接" },
                        { "word": "물을", "reading": "mur-eul", "meaning": "水", "pos": "名詞+助詞" },
                        { "word": "마셔요.", "reading": "masyeoyo", "meaning": "喝", "pos": "動詞" }
                    ]
                },
                {
                    id: 1021,
                    targetText: "음악을 들으면서 공부했어요. 운전하면서 전화하지 마세요. 저는 요리사이면서 가수예요.",
                    sourceText: "邊聽音樂邊唸書。請不要邊開車邊講電話。我是廚師也是歌手。",
                    roman: "Eumag-eul deureumyeonseo gongbuhaesseoyo. Unjeonhamyeonseo jeonhwahaji maseyo. Jeo-neun yorisa-imyeonseo gasuye-yo.",
                    learningTarget: {
                        "ko": "V-(으)면서",
                        "zh": "一邊...一邊... / 同時"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)면서 (同時動作)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)면서</span>，表示兩個動作或狀態 <span class='hl'>同時</span> 發生。<br>2. <b>接續：</b>無尾音接 <span class='hl'>면서</span>，有尾音接 <span class='hl'>으면서</span>。<br>3. <b>特例：</b>用於名詞時，接 <span class='hl'>(이)면서</span> (是...且...)"
                    },
                    segments: [
                        { "word": "음악을", "reading": "eumag-eul", "meaning": "音樂", "pos": "名詞+助詞" },
                        { "word": "들으면서", "reading": "deureumyeonseo", "meaning": "邊聽且", "pos": "動詞+連接" },
                        { "word": "공부했어요.", "reading": "gongbuhaesseoyo", "meaning": "唸書了", "pos": "動詞(過去)" },
                        { "word": "운전하면서", "reading": "unjeonhamyeonseo", "meaning": "邊開車且", "pos": "動詞+連接" },
                        { "word": "전화하지", "reading": "jeonhwahaji", "meaning": "講電話", "pos": "動詞" },
                        { "word": "마세요.", "reading": "maseyo", "meaning": "請不要", "pos": "禁止句型" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "요리사이면서", "reading": "yorisa-imyeonseo", "meaning": "是廚師且", "pos": "名詞+連接" },
                        { "word": "가수예요.", "reading": "gasuye-yo", "meaning": "是歌手", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 1022,
                    targetText: "한국어는 어렵지만 재미있어요. 그 가게는 비싸지만 맛있어요. 저는 갔지만 친구는 안 갔어요.",
                    sourceText: "韓文很難，但很有趣。那家店很貴，但很好吃。我去了，但朋友沒去。",
                    roman: "Han-gugeo-neun eoryeopjiman jaemiisseoyo. Geu gage-neun bissajiman masisseoyo. Jeo-neun gatjiman chingu-neun an gasseoyo.",
                    learningTarget: {
                        "ko": "A/V-지만",
                        "zh": "但是 / 儘管"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-지만 (轉折/對比)",
                        "content": "1. <b>文法重點：</b><span class='hl'>A/V-지만</span>，表示 <span class='hl'>轉折或對比</span> (A，但是B)。<br>2. <b>接續：</b>直接接在動詞或形容詞語幹後，不論有無尾音。"
                    },
                    segments: [
                        { "word": "한국어는", "reading": "han-gugeo-neun", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "어렵지만", "reading": "eoryeopjiman", "meaning": "難但", "pos": "形容詞+連接" },
                        { "word": "재미있어요.", "reading": "jaemiisseoyo", "meaning": "有趣", "pos": "形容詞" },
                        { "word": "그 가게는", "reading": "geu gage-neun", "meaning": "那家店", "pos": "名詞+助詞" },
                        { "word": "비싸지만", "reading": "bissajiman", "meaning": "貴但", "pos": "形容詞+連接" },
                        { "word": "맛있어요.", "reading": "masisseoyo", "meaning": "好吃", "pos": "形容詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "갔지만", "reading": "gatjiman", "meaning": "去了但", "pos": "動詞+連接" },
                        { "word": "친구는", "reading": "chingu-neun", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "안 갔어요.", "reading": "an gasseoyo", "meaning": "沒去", "pos": "否定句" }
                    ]
                },
                {
                    id: 1023,
                    targetText: "지금 비가 오는데 우산을 가져왔어요? 날씨가 좋은데 같이 산책 갈까요? ",
                    sourceText: "現在正在下雨，所以帶傘了嗎？天氣很好，要一起去散步嗎？",
                    roman: "Jigeum bi-ga oneunde usan-eul gajyeowasseoyo? Nalssi-ga joeunde gachi sanchae-k galkkayo?",
                    learningTarget: {
                        "ko": "A/V-(으)ㄴ/는데",
                        "zh": "背景/轉折/提問"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)ㄴ/는데 (背景說明)",
                        "content": "1. <b>文法重點：</b>給予 <span class='hl'>背景資訊</span>，接著引導提問、建議或轉折。<br>2. <b>接續：</b>動詞接 <span class='hl'>는데</span>；形容詞：無尾音接 <span class='hl'>ㄴ데</span>，有尾音接 <span class='hl'>은데</span>。"
                    },
                    segments: [
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는데", "reading": "oneunde", "meaning": "正在下但", "pos": "動詞+連接" },
                        { "word": "우산을", "reading": "usan-eul", "meaning": "雨傘", "pos": "名詞+助詞" },
                        { "word": "가져왔어요?", "reading": "gajyeowasseoyo", "meaning": "帶來了嗎", "pos": "動詞(過去)" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "좋은데", "reading": "joeunde", "meaning": "好但", "pos": "形容詞+連接" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "산책", "reading": "sanchae-k", "meaning": "散步", "pos": "名詞" },
                        { "word": "갈까요?", "reading": "galkkayo", "meaning": "要不要去", "pos": "提議" }
                    ]
                },
                {
                    id: 1024,
                    targetText: "바빠서 못 갔어요. 아침을 먹어서 배가 불러요. 책을 펴서 읽으세요.",
                    sourceText: "因為太忙所以沒能去。因為吃了早餐，肚子很飽。請打開書來讀。",
                    roman: "Bappaseo mot gasseoyo. Achim-eul meogeoseo bae-ga bulleoyo. Chaeg-eul pyeoseo ilgeuseyo.",
                    learningTarget: {
                        "ko": "V/A-아/어서",
                        "zh": "因為...所以... / 接著"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-아/어서 (原因/順序)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-아/어서</span>，表示前後句的 <span class='hl'>原因或連續動作</span>。<br>2. <b>原因：</b>第一句是原因，第二句是結果。<br>3. <b>順序：</b>先做 V1，<span class='hl'>接著</span> 做 V2 (兩個動作不可換順序)。"
                    },
                    segments: [
                        { "word": "바빠서", "reading": "bappaseo", "meaning": "因為忙", "pos": "形容詞+連接" },
                        { "word": "못", "reading": "mot", "meaning": "無法", "pos": "否定副詞" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去了", "pos": "動詞(過去)" },
                        { "word": "아침을", "reading": "achim-eul", "meaning": "早餐", "pos": "名詞+助詞" },
                        { "word": "먹어서", "reading": "meogeoseo", "meaning": "因為吃了", "pos": "動詞+連接" },
                        { "word": "배가", "reading": "bae-ga", "meaning": "肚子", "pos": "名詞+助詞" },
                        { "word": "불러요.", "reading": "bulleoyo", "meaning": "飽", "pos": "形容詞" },
                        { "word": "책을", "reading": "chaeg-eul", "meaning": "書", "pos": "名詞+助詞" },
                        { "word": "펴서", "reading": "pyeoseo", "meaning": "打開且", "pos": "動詞+連接" },
                        { "word": "읽으세요.", "reading": "ilgeuseyo", "meaning": "請讀", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1025,
                    targetText: "시간이 없으니까 빨리 가세요. 늦었으니까 택시를 탑시다. 배가 고프니까 밥을 먹어요.",
                    sourceText: "因為沒時間了，請快點走。因為遲到了，我們搭計程車吧。因為肚子餓了，所以吃飯。",
                    roman: "Sigan-i eopseunikka ppalli gaseyo. Neujeosseunikka taeksi-reul tapsida. Bae-ga gopeunikka bab-eul meogeoyo.",
                    learningTarget: {
                        "ko": "V/A-(으)니까",
                        "zh": "因為...所以... (命令/提議)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)니까 (原因/根據)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-(으)니까</span>，表示 <span class='hl'>原因</span>，特別用於結尾是命令句或提議句。<br>2. <b>接續：</b>無尾音接 <span class='hl'>니까</span>，有尾音接 <span class='hl'>으니까</span>。"
                    },
                    segments: [
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "없으니까", "reading": "eopseunikka", "meaning": "因為沒有", "pos": "形容詞+連接" },
                        { "word": "빨리", "reading": "ppalli", "meaning": "快點", "pos": "副詞" },
                        { "word": "가세요.", "reading": "gaseyo", "meaning": "請去", "pos": "請求句型" },
                        { "word": "늦었으니까", "reading": "neujeosseunikka", "meaning": "因為遲到了", "pos": "動詞+連接" },
                        { "word": "택시를", "reading": "taeksi-reul", "meaning": "計程車", "pos": "名詞+助詞" },
                        { "word": "탑시다.", "reading": "tapsida", "meaning": "搭乘吧", "pos": "提議句型" },
                        { "word": "배가", "reading": "bae-ga", "meaning": "肚子", "pos": "名詞+助詞" },
                        { "word": "고프니까", "reading": "gopeunikka", "meaning": "因為餓了", "pos": "形容詞+連接" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹어요.", "pos": "動詞" }
                    ]
                },
                {
                    id: 1026,
                    targetText: "비가 오면 실내에서 놀 거예요. 돈이 많으면 행복할까요? 시간이 있으면 저에게 전화하세요.",
                    sourceText: "如果下雨，我會在室內玩。如果錢很多，會幸福嗎？如果有時間，請打電話給我。",
                    roman: "Bi-ga omyeon silnae-eseo nol geoyeyo. Don-i manheumyeon haengbokhal-kkayo? Sigan-i isseumyeon jeo-ege jeonhwahaseyo.",
                    learningTarget: {
                        "ko": "V/A-(으)면",
                        "zh": "如果 / 假設"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)면 (條件/假設)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-(으)면</span>，表示 <span class='hl'>條件或假設</span> (如果A，則B)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>면</span>，有尾音接 <span class='hl'>으면</span>。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오면", "reading": "omyeon", "meaning": "如果下", "pos": "動詞+條件" },
                        { "word": "실내에서", "reading": "silnae-eseo", "meaning": "在室內", "pos": "場所" },
                        { "word": "놀 거예요.", "reading": "nol geoyeyo", "meaning": "會玩", "pos": "未來式" },
                        { "word": "돈이", "reading": "don-i", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "많으면", "reading": "manheumyeon", "meaning": "如果多", "pos": "形容詞+條件" },
                        { "word": "행복할까요?", "reading": "haengbokhal-kkayo", "meaning": "會幸福嗎", "pos": "未來式+疑問" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "있으면", "reading": "isseumyeon", "meaning": "如果有的話", "pos": "形容詞+條件" },
                        { "word": "저에게", "reading": "jeo-ege", "meaning": "給我", "pos": "對象助詞" },
                        { "word": "전화하세요.", "reading": "jeonhwahaseyo", "meaning": "請打電話", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1027,
                    targetText: "바빠도 꼭 숙제를 하세요. 비가 와도 갈 거예요. 힘들어도 포기하지 마세요.",
                    sourceText: "即使再忙，也請務必寫作業。即使下雨，我也會去。即使辛苦，也請不要放棄。",
                    roman: "Bappado kkok sukje-reul haseyo. Bi-ga wado gal geoyeyo. Himdeureodo pogihaji maseyo.",
                    learningTarget: {
                        "ko": "V/A-아/어도",
                        "zh": "即使...也..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-아/어도 (讓步)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-아/어도</span>，表示 <span class='hl'>讓步</span> (即使A，也B)。<br>2. <b>接續：</b>依母音調和規則接 <span class='hl'>아도</span> 或 <span class='hl'>어도</span>。"
                    },
                    segments: [
                        { "word": "바빠도", "reading": "bappado", "meaning": "即使忙", "pos": "形容詞+連接" },
                        { "word": "꼭", "reading": "kkok", "meaning": "一定/務必", "pos": "副詞" },
                        { "word": "숙제를", "reading": "sukje-reul", "meaning": "作業", "pos": "名詞+助詞" },
                        { "word": "하세요.", "reading": "haseyo", "meaning": "請做", "pos": "請求句型" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "와도", "reading": "wado", "meaning": "即使下", "pos": "動詞+連接" },
                        { "word": "갈 거예요.", "reading": "gal geoyeyo", "meaning": "會去", "pos": "未來式" },
                        { "word": "힘들어도", "reading": "himdeureodo", "meaning": "即使辛苦", "pos": "形容詞+連接" },
                        { "word": "포기하지", "reading": "pogihaji", "meaning": "放棄", "pos": "動詞" },
                        { "word": "마세요.", "reading": "maseyo", "meaning": "請不要", "pos": "禁止句型" }
                    ]
                }
            ]
        },
        {
            title: "5. 慣用句型",
            sentences: [
                {
                    id: 1028,
                    targetText: "내일 제가 전화할게요. 제가 청소할게요. 제가 도와 드릴게요.",
                    sourceText: "我明天會打電話。我來打掃。我會幫您。",
                    roman: "Naeir-e je-ga jeonhwahal-geyo. Je-ga cheongsohal-geyo. Je-ga dowajul-geyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ게요",
                        "zh": "我會 (承諾/意願)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ게요 (承諾/意願)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ게요</span>，表示說話者對聽者的 <span class='hl'>承諾或意願</span>。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄹ게요</span>，有尾音接 <span class='hl'>을게요</span>。<br>3. <b>限制：</b>主語只能是 <span class='hl'>我 (저/나)</span>。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "전화할게요.", "reading": "jeonhwahal-geyo", "meaning": "我會打電話", "pos": "承諾句型" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "청소할게요.", "reading": "cheongsohal-geyo", "meaning": "我來打掃", "pos": "承諾句型" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "도와 드릴게요.", "reading": "dowajul-geyo", "meaning": "我會幫您", "pos": "承諾句型" }
                    ]
                },
                {
                    id: 1029,
                    targetText: "같이 밥을 먹읍시다. 지금부터 열심히 공부합시다. 이제 집에 갑시다.",
                    sourceText: "我們一起吃飯吧。現在開始努力唸書吧。現在回家吧。",
                    roman: "Gachi bab-eul meogeupsida. Jigeumbuteo yeolsimhi gongbuhapsida. Ije jib-e gapsida.",
                    learningTarget: {
                        "ko": "V-(으)ㅂ시다",
                        "zh": "我們...吧 (提議)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㅂ시다 (正式提議)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)ㅂ시다</span>，表示 <span class='hl'>提議</span> (我們...吧)，是正式體。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㅂ시다</span>，有尾音接 <span class='hl'>읍시다</span>。<br>3. <b>口語用法：</b>口語中多使用 <span class='hl'>V-아/어요</span> (ex: 가요)。"
                    },
                    segments: [
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹읍시다.", "reading": "meogeupsida", "meaning": "吃吧", "pos": "提議句型" },
                        { "word": "지금부터", "reading": "jigeumbuteo", "meaning": "從現在開始", "pos": "時間詞" },
                        { "word": "열심히", "reading": "yeolsimhi", "meaning": "努力地", "pos": "副詞" },
                        { "word": "공부합시다.", "reading": "gongbuhapsida", "meaning": "唸書吧", "pos": "提議句型" },
                        { "word": "이제", "reading": "ije", "meaning": "現在/從現在起", "pos": "副詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "去家", "pos": "目的地" },
                        { "word": "갑시다.", "reading": "gapsida", "meaning": "走吧", "pos": "提議句型" }
                    ]
                },
                {
                    id: 1030,
                    targetText: "내일 영화를 볼까요? 어디에서 만날까요? 커피를 마실까요, 아니면 주스를 마실까요?",
                    sourceText: "明天看電影好嗎？我們在哪裡見面好呢？喝咖啡好呢，還是喝果汁好呢？",
                    roman: "Naeir-e yeonghwa-reul bolkkayo? Eodieseo mannalkkayo? Keopi-reul masilkkayo, animyeon juseu-reul masilkkayo?",
                    learningTarget: {
                        "ko": "V-(으)ㄹ까요",
                        "zh": "要不要 / 意見如何 (提議/疑問)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ까요 (提議/疑問)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ까요</span>，詢問 <span class='hl'>聽者的意向</span> (A好嗎?) 或對未來的 <span class='hl'>推測疑問</span> (會是A嗎?)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "볼까요?", "reading": "bolkkayo", "meaning": "看好嗎", "pos": "提議/疑問" },
                        { "word": "어디에서", "reading": "eodieseo", "meaning": "在哪裡", "pos": "場所" },
                        { "word": "만날까요?", "reading": "mannalkkayo", "meaning": "見面好嗎", "pos": "提議/疑問" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마실까요,", "reading": "masilkkayo", "meaning": "喝好嗎", "pos": "提議/疑問" },
                        { "word": "아니면", "reading": "animyeon", "meaning": "不然的話", "pos": "連接詞" },
                        { "word": "주스를", "reading": "juseu-reul", "meaning": "果汁", "pos": "名詞+助詞" },
                        { "word": "마실까요?", "reading": "masilkkayo", "meaning": "喝好嗎", "pos": "提議/疑問" }
                    ]
                },
                {
                    id: 1031,
                    targetText: "조용히 하세요. 여기에 앉으세요. 한국어로 말하세요. ",
                    sourceText: "請安靜。請坐在這裡。請用韓文說。",
                    roman: "Joyonghi haseyo. Yeogi-e anjeuseyo. Han-gugeo-ro marhaseyo.",
                    learningTarget: {
                        "ko": "V-(으)세요",
                        "zh": "請... (請求/命令)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)세요 (尊敬請求/命令)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)세요</span>，表示對 <span class='hl'>聽者的尊敬請求或命令</span>。<br>2. <b>接續：</b>無尾音接 <span class='hl'>세요</span>，有尾音接 <span class='hl'>으세요</span>。<br>3. <b>特例：</b>用於 <span class='hl'>있다/없다</span> 時，用 <span class='hl'>계세요/없으세요</span>。"
                    },
                    segments: [
                        { "word": "조용히", "reading": "joyonghi", "meaning": "安靜地", "pos": "副詞" },
                        { "word": "하세요.", "reading": "haseyo", "meaning": "請做", "pos": "請求句型" },
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "앉으세요.", "reading": "anjeuseyo", "meaning": "請坐", "pos": "請求句型" },
                        { "word": "한국어로", "reading": "han-gugeo-ro", "meaning": "用韓文", "pos": "手段助詞" },
                        { "word": "말하세요.", "reading": "marhaseyo", "meaning": "請說", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1032,
                    targetText: "한국어를 말할 수 있어요. 오늘 시간이 없어서 갈 수 없어요. 저는 운전할 수 없어요.",
                    sourceText: "我會說韓文。今天沒時間，所以不能去。我不會開車。",
                    roman: "Han-gugeo-reul marhal su isseoyo. Oneul sigan-i eopseoseo gal su eopseoyo. Jeo-neun unjeonhal su eopseoyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ 수 있다/없다",
                        "zh": "能/不能"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ 수 있다/없다 (能力/可能性)",
                        "content": "1. <b>文法重點：</b>表示 <span class='hl'>能力或可能性</span>。<br>2. <b>接續：</b>動詞語幹後，無尾音接 <span class='hl'>ㄹ 수 있다</span>，有尾音接 <span class='hl'>을 수 있다</span>。<br>3. <b>能力否定：</b>與 <span class='hl'>못 V</span> 意思相似，但此句型更正式。"
                    },
                    segments: [
                        { "word": "한국어를", "reading": "han-gugeo-reul", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "말할 수", "reading": "marhal su", "meaning": "能說", "pos": "能力句型" },
                        { "word": "있어요.", "reading": "isseoyo", "meaning": "有", "pos": "形容詞" },
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "없어서", "reading": "eopseoseo", "meaning": "因為沒有", "pos": "形容詞+連接" },
                        { "word": "갈 수", "reading": "gal su", "meaning": "能去", "pos": "能力句型" },
                        { "word": "없어요.", "reading": "eopseoyo", "meaning": "沒有", "pos": "形容詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "운전할 수", "reading": "unjeonhal su", "meaning": "能開車", "pos": "能力句型" },
                        { "word": "없어요.", "reading": "eopseoyo", "meaning": "沒有", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1033,
                    targetText: "저는 한국에 가고 싶어요. 피자를 먹고 싶어요. 보고 싶어요.",
                    sourceText: "我想去韓國。我想吃披薩。我想你。",
                    roman: "Jeo-neun Han-guk-e gago sipeoyo. Pija-reul meokgo sipeoyo. Bogo sipeoyo.",
                    learningTarget: {
                        "ko": "V-고 싶다",
                        "zh": "想做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 싶다 (願望)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-고 싶다</span>，表示 <span class='hl'>說話者的願望</span> (想做某事)。<br>2. <b>接續：</b>直接接在動詞語幹後。<br>3. <b>詢問對方：</b>用 <span class='hl'>V-고 싶어요?</span>。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "한국에", "reading": "han-guk-e", "meaning": "去韓國", "pos": "目的地" },
                        { "word": "가고 싶어요.", "reading": "gago sipeoyo", "meaning": "想去", "pos": "願望句型" },
                        { "word": "피자를", "reading": "pija-reul", "meaning": "披薩", "pos": "名詞+助詞" },
                        { "word": "먹고 싶어요.", "reading": "meokgo sipeoyo", "meaning": "想吃", "pos": "願望句型" },
                        { "word": "보고 싶어요.", "reading": "bogo sipeoyo", "meaning": "想見", "pos": "願望句型" }
                    ]
                },
                {
                    id: 1034,
                    targetText: "비 때문에 약속을 취소했어요. 숙제가 많기 때문에 밤에 잠을 못 자요. ",
                    sourceText: "因為下雨所以取消約會了。因為作業很多，所以晚上無法睡覺。",
                    roman: "Bi ttaemun-e yaksok-eul chwisohesseoyo. Sukje-ga manki ttaemun-e bam-e jam-eul mot jayo.",
                    learningTarget: {
                        "ko": "N 때문에 / V-기 때문에",
                        "zh": "因為"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N 때문에 / V-기 때문에 (原因)",
                        "content": "1. <b>文法重點：</b>表示 <span class='hl'>原因或理由</span>。<br>2. <b>名詞：</b>名詞直接接 <span class='hl'>때문(에)</span>。<br>3. <b>動詞/形容詞：</b>語幹先名詞化接 <span class='hl'>기 때문(에)</span>。"
                    },
                    segments: [
                        { "word": "비", "reading": "bi", "meaning": "雨", "pos": "名詞" },
                        { "word": "때문에", "reading": "ttaemun-e", "meaning": "因為", "pos": "助詞" },
                        { "word": "약속을", "reading": "yaksok-eul", "meaning": "約會", "pos": "名詞+助詞" },
                        { "word": "취소했어요.", "reading": "chwisohesseoyo", "meaning": "取消了", "pos": "動詞(過去)" },
                        { "word": "숙제가", "reading": "sukje-ga", "meaning": "作業", "pos": "名詞+助詞" },
                        { "word": "많기", "reading": "manki", "meaning": "多", "pos": "形容詞+名詞化" },
                        { "word": "때문에", "reading": "ttaemun-e", "meaning": "因為", "pos": "助詞" },
                        { "word": "밤에", "reading": "bam-e", "meaning": "在晚上", "pos": "時間詞" },
                        { "word": "잠을", "reading": "jam-eul", "meaning": "覺", "pos": "名詞+助詞" },
                        { "word": "못 자요.", "reading": "mot jayo", "meaning": "無法睡", "pos": "能力否定" }
                    ]
                },
                {
                    id: 1035,
                    targetText: "내일 시험이 있어서 공부해야 해요. 일찍 일어나야 해요. 약속 시간에 늦지 않아야 해요.",
                    sourceText: "因為明天有考試，所以必須唸書。必須早點起床。約定時間不能遲到。",
                    roman: "Naeir-e siheom-i isseoseo gongbuhaeya haeyo. Iljjik ireonaya haeyo. Yaksok sigan-e neutji anhaya haeyo.",
                    learningTarget: {
                        "ko": "V-아/어야 하다",
                        "zh": "必須/應該"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어야 하다 (義務/必要)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-아/어야 하다</span>，表示 <span class='hl'>義務或必要性</span> (必須/應該做某事)。<br>2. <b>接續：</b>依母音調和規則接 <span class='hl'>아야 하다</span> 或 <span class='hl'>어야 하다</span>。<br>3. <b>否定：</b><span class='hl'>V-지 않아야 하다</span> (必須不做...)"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞" },
                        { "word": "시험이", "reading": "siheom-i", "meaning": "考試", "pos": "名詞+助詞" },
                        { "word": "있어서", "reading": "isseoseo", "meaning": "因為有", "pos": "形容詞+連接" },
                        { "word": "공부해야 해요.", "reading": "gongbuhaeya haeyo", "meaning": "必須唸書", "pos": "義務句型" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早/提早", "pos": "副詞" },
                        { "word": "일어나야 해요.", "reading": "ireonaya haeyo", "meaning": "必須起床", "pos": "義務句型" },
                        { "word": "약속", "reading": "yaksok", "meaning": "約定", "pos": "名詞" },
                        { "word": "시간에", "reading": "sigan-e", "meaning": "在時間", "pos": "名詞+助詞" },
                        { "word": "늦지 않아야 해요.", "reading": "neutji anhaya haeyo", "meaning": "必須不遲到", "pos": "義務句型" }
                    ]
                },
                {
                    id: 1036,
                    targetText: "마리 씨는 모델같이 키가 커요. 비가 오는 것 같아요. 친구가 간 것 같아요.",
                    sourceText: "瑪麗小姐像模特兒一樣高。好像下雨了。朋友好像走了。",
                    roman: "Mari ssi-neun model-gachi ki-ga keoyo. Bi-ga oneun geot gatayo. Chingu-ga gan geot gatayo.",
                    learningTarget: {
                        "ko": "N 같이 / V-(으)ㄴ/는 것 같다",
                        "zh": "像...一樣 / 好像"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N 같이 / V-는 것 같다 (比喻/推測)",
                        "content": "1. <b>文法重點：</b><span class='hl'>같이</span> 表示 <span class='hl'>比喻</span> (像...一樣)。<br>2. <b>推測：</b><span class='hl'>V-는 것 같다</span> 表示 <span class='hl'>現在推測</span>；<span class='hl'>V-(으)ㄴ 것 같다</span> 表示 <span class='hl'>過去推測</span>。"
                    },
                    segments: [
                        { "word": "마리 씨는", "reading": "mari ssi-neun", "meaning": "瑪麗小姐", "pos": "名詞+助詞" },
                        { "word": "모델같이", "reading": "model-gachi", "meaning": "像模特兒一樣", "pos": "名詞+助詞" },
                        { "word": "키가", "reading": "ki-ga", "meaning": "身高", "pos": "名詞+助詞" },
                        { "word": "커요.", "reading": "keoyo", "meaning": "高", "pos": "形容詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는 것", "reading": "oneun geot", "meaning": "下雨的事情", "pos": "動詞+名詞化" },
                        { "word": "같아요.", "reading": "gatayo", "meaning": "好像", "pos": "形容詞" },
                        { "word": "친구가", "reading": "chingu-ga", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "간 것", "reading": "gan geot", "meaning": "去的事情", "pos": "動詞(過去)+名詞化" },
                        { "word": "같아요.", "reading": "gatayo", "meaning": "好像", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1037,
                    targetText: "책을 빌리러 도서관에 가요. 밥을 먹으러 식당에 왔어요. 저는 쇼핑하러 백화점에 가요.",
                    sourceText: "我去圖書館借書。我來餐廳吃飯。我去百貨公司購物。",
                    roman: "Chaeg-eul billireo doseogwan-e gayo. Bab-eul meogeureo sikdang-e wasseoyo. Jeo-neun syopinghareo baekhwajeom-e gayo.",
                    learningTarget: {
                        "ko": "V-(으)러 가다/오다",
                        "zh": "去/來做某事 (目的)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)러 가다/오다 (目的)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)러 가다/오다</span>，表示移動的 <span class='hl'>目的</span> (去/來做某事)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>러</span>，有尾音接 <span class='hl'>으러</span>。<br>3. <b>限制：</b>後面的動詞必須是 <span class='hl'>移動動詞</span> (가다, 오다, 다니다...)"
                    },
                    segments: [
                        { "word": "책을", "reading": "chaeg-eul", "meaning": "書", "pos": "名詞+助詞" },
                        { "word": "빌리러", "reading": "billireo", "meaning": "去借", "pos": "動詞+目的" },
                        { "word": "도서관에", "reading": "doseogwan-e", "meaning": "去圖書館", "pos": "目的地" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹으러", "reading": "meogeureo", "meaning": "來吃", "pos": "動詞+目的" },
                        { "word": "식당에", "reading": "sikdang-e", "meaning": "去餐廳", "pos": "目的地" },
                        { "word": "왔어요.", "reading": "wasseoyo", "meaning": "來了", "pos": "動詞(過去)" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "쇼핑하러", "reading": "syopinghareo", "meaning": "去購物", "pos": "動詞+目的" },
                        { "word": "백화점에", "reading": "baekhwajeom-e", "meaning": "去百貨公司", "pos": "目的地" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" }
                    ]
                },
                {
                    id: 1038,
                    targetText: "영화를 보려고 표를 샀어요. 한국어를 배우려고 한국에 왔어요. 일찍 일어나려고 노력해요.",
                    sourceText: "為了看電影買了票。為了學韓文來到韓國。為了早起而努力。",
                    roman: "Yeonghwa-reul boryeogo pyo-reul sasseoyo. Han-gugeo-reul baeuryeogo Han-guk-e wasseoyo. Iljjik ireonaryeogo noryeokhaeyo.",
                    learningTarget: {
                        "ko": "V-(으)려고",
                        "zh": "為了 / 打算做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)려고 (意圖/目的)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)려고</span>，表示 <span class='hl'>意圖或目的</span> (為了做某事)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>려고</span>，有尾音接 <span class='hl'>으려고</span>。<br>3. <b>限制：</b>主語必須一致；後句不能是 <span class='hl'>命令或提議</span>。"
                    },
                    segments: [
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "보려고", "reading": "boryeogo", "meaning": "為了看", "pos": "動詞+意圖" },
                        { "word": "표를", "reading": "pyo-reul", "meaning": "票", "pos": "名詞+助詞" },
                        { "word": "샀어요.", "reading": "sasseoyo", "meaning": "買了", "pos": "動詞(過去)" },
                        { "word": "한국어를", "reading": "han-gugeo-reul", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "배우려고", "reading": "baeuryeogo", "meaning": "為了學", "pos": "動詞+意圖" },
                        { "word": "한국에", "reading": "han-guk-e", "meaning": "去韓國", "pos": "目的地" },
                        { "word": "왔어요.", "reading": "wasseoyo", "meaning": "來了", "pos": "動詞(過去)" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早/提早", "pos": "副詞" },
                        { "word": "일어나려고", "reading": "ireonaryeogo", "meaning": "為了起床", "pos": "動詞+意圖" },
                        { "word": "노력해요.", "reading": "noryeokhaeyo", "meaning": "努力", "pos": "動詞" }
                    ]
                },
                {
                    id: 1039,
                    targetText: "공부하는 것이 재미있어요. 친구를 만나는 것이 좋아요. 노래를 부르는 것을 좋아해요.",
                    sourceText: "唸書這件事很有趣。見朋友這件事很好。喜歡唱歌這件事。",
                    roman: "Gongbuhaneun geos-i jaemiisseoyo. Chingu-reul mannaneun geos-i joayo. Norae-reul bureuneun geos-eul joahaeyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄴ/는 것",
                        "zh": "動詞名詞化 (V-ing)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄴ/는 것 (名詞化)",
                        "content": "1. <b>文法重點：</b>將動詞轉變為 <span class='hl'>名詞形式</span> (V-ing)。<br>2. <b>現在式：</b>動詞語幹接 <span class='hl'>는 것</span>。<br>3. <b>過去式：</b>動詞語幹無尾音接 <span class='hl'>ㄴ 것</span>，有尾音接 <span class='hl'>은 것</span>。"
                    },
                    segments: [
                        { "word": "공부하는", "reading": "gongbuhaneun", "meaning": "唸書的", "pos": "動詞修飾" },
                        { "word": "것이", "reading": "geos-i", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "재미있어요.", "reading": "jaemiisseoyo", "meaning": "有趣", "pos": "形容詞" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만나는", "reading": "mannaneun", "meaning": "見面的", "pos": "動詞修飾" },
                        { "word": "것이", "reading": "geos-i", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "좋아요.", "reading": "joayo", "meaning": "好", "pos": "形容詞" },
                        { "word": "노래를", "reading": "norae-reul", "meaning": "歌曲", "pos": "名詞+助詞" },
                        { "word": "부르는", "reading": "bureuneun", "meaning": "唱的", "pos": "動詞修飾" },
                        { "word": "것을", "reading": "geos-eul", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "4. 連結語尾",
            sentences: [
                {
                    id: 1019,
                    targetText: "커피를 마시고 밥을 먹었어요. 아침에 일어나고 학교에 갔어요.",
                    sourceText: "喝了咖啡，然後吃飯了。早上起床後就去學校了。",
                    roman: "Keopi-reul masigo bab-eul meogeosseoyo. Achim-e ireonago hakgyo-e gasseoyo.",
                    learningTarget: {
                        "ko": "V-고",
                        "zh": "然後 / 又 / 且"
                    },
                    imageUrl: "", // 已修正為空字串
                    grammarNote: {
                        "title": "V-고 (動作順序、並列)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-고</span>，表示動作的順序或並列。<br>2. <b>順序：</b>先做 V1，<span class='hl'>然後</span>做 V2。<br>3. <b>並列：</b>同時具有 V1 <span class='hl'>且</span> V2 的性質 (用於形容詞)。"
                    },
                    segments: [
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마시고", "reading": "masigo", "meaning": "喝了且", "pos": "動詞+連接" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹었어요.", "reading": "meogeosseoyo", "meaning": "吃了", "pos": "動詞(過去)" },
                        { "word": "아침에", "reading": "achim-e", "meaning": "在早上", "pos": "時間詞" },
                        { "word": "일어나고", "reading": "ireonago", "meaning": "起床且", "pos": "動詞+連接" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "目的地" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去了", "pos": "動詞(過去)" }
                    ]
                },
                {
                    id: 1020,
                    targetText: "주말에 집에서 쉬거나 영화를 봐요. 저는 커피를 마시거나 물을 마셔요。",
                    sourceText: "週末在家休息或看電影。我喝咖啡或喝水。",
                    roman: "Jumar-e jib-eseo swigeona yeonghwa-reul bwayo. Jeo-neun keopi-reul masigeona mur-eul masyeoyo.",
                    learningTarget: {
                        "ko": "V-거나",
                        "zh": "或 / 或是"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-거나 (動作的選擇)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-거나</span>，表示動作或狀態的 <span class='hl'>選擇</span> (A或B)。<br>2. <b>接續：</b>直接接在動詞或形容詞語幹後。"
                    },
                    segments: [
                        { "word": "주말에", "reading": "jumar-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "집에서", "reading": "jib-eseo", "meaning": "在家", "pos": "場所" },
                        { "word": "쉬거나", "reading": "swigeona", "meaning": "休息或", "pos": "動詞+連接" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "봐요.", "reading": "bwayo", "meaning": "看", "pos": "動詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마시거나", "reading": "masigeona", "meaning": "喝或", "pos": "動詞+連接" },
                        { "word": "물을", "reading": "mur-eul", "meaning": "水", "pos": "名詞+助詞" },
                        { "word": "마셔요.", "reading": "masyeoyo", "meaning": "喝", "pos": "動詞" }
                    ]
                },
                {
                    id: 1021,
                    targetText: "음악을 들으면서 공부했어요. 운전하면서 전화하지 마세요. 저는 요리사이면서 가수예요。",
                    sourceText: "邊聽音樂邊唸書。請不要邊開車邊講電話。我是廚師也是歌手。",
                    roman: "Eumag-eul deureumyeonseo gongbuhaesseoyo. Unjeonhamyeonseo jeonhwahaji maseyo. Jeo-neun yorisa-imyeonseo gasuye-yo.",
                    learningTarget: {
                        "ko": "V-(으)면서",
                        "zh": "一邊...一邊... / 同時"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)면서 (同時動作)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)면서</span>，表示兩個動作或狀態 <span class='hl'>同時</span> 發生。<br>2. <b>接續：</b>無尾音接 <span class='hl'>면서</span>，有尾音接 <span class='hl'>으면서</span>。<br>3. <b>特例：</b>用於名詞時，接 <span class='hl'>(이)면서</span> (是...且...)"
                    },
                    segments: [
                        { "word": "음악을", "reading": "eumag-eul", "meaning": "音樂", "pos": "名詞+助詞" },
                        { "word": "들으면서", "reading": "deureumyeonseo", "meaning": "邊聽且", "pos": "動詞+連接" },
                        { "word": "공부했어요.", "reading": "gongbuhaesseoyo", "meaning": "唸書了", "pos": "動詞(過去)" },
                        { "word": "운전하면서", "reading": "unjeonhamyeonseo", "meaning": "邊開車且", "pos": "動詞+連接" },
                        { "word": "전화하지", "reading": "jeonhwahaji", "meaning": "講電話", "pos": "動詞" },
                        { "word": "마세요.", "reading": "maseyo", "meaning": "請不要", "pos": "禁止句型" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "요리사이면서", "reading": "yorisa-imyeonseo", "meaning": "是廚師且", "pos": "名詞+連接" },
                        { "word": "가수예요.", "reading": "gasuye-yo", "meaning": "是歌手", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 1022,
                    targetText: "한국어는 어렵지만 재미있어요. 그 가게는 비싸지만 맛있어요. 저는 갔지만 친구는 안 갔어요。",
                    sourceText: "韓文很難，但很有趣。那家店很貴，但很好吃。我去了，但朋友沒去。",
                    roman: "Han-gugeo-neun eoryeopjiman jaemiisseoyo. Geu gage-neun bissajiman masisseoyo. Jeo-neun gatjiman chingu-neun an gasseoyo.",
                    learningTarget: {
                        "ko": "A/V-지만",
                        "zh": "但是 / 儘管"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-지만 (轉折/對比)",
                        "content": "1. <b>文法重點：</b><span class='hl'>A/V-지만</span>，表示 <span class='hl'>轉折或對比</span> (A，但是B)。<br>2. <b>接續：</b>直接接在動詞或形容詞語幹後，不論有無尾音。"
                    },
                    segments: [
                        { "word": "한국어는", "reading": "han-gugeo-neun", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "어렵지만", "reading": "eoryeopjiman", "meaning": "難但", "pos": "形容詞+連接" },
                        { "word": "재미있어요.", "reading": "jaemiisseoyo", "meaning": "有趣", "pos": "形容詞" },
                        { "word": "그 가게는", "reading": "geu gage-neun", "meaning": "那家店", "pos": "名詞+助詞" },
                        { "word": "비싸지만", "reading": "bissajiman", "meaning": "貴但", "pos": "形容詞+連接" },
                        { "word": "맛있어요.", "reading": "masisseoyo", "meaning": "好吃", "pos": "形容詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "갔지만", "reading": "gatjiman", "meaning": "去了但", "pos": "動詞+連接" },
                        { "word": "친구는", "reading": "chingu-neun", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "안 갔어요.", "reading": "an gasseoyo", "meaning": "沒去", "pos": "否定句" }
                    ]
                },
                {
                    id: 1023,
                    targetText: "지금 비가 오는데 우산을 가져왔어요? 날씨가 좋은데 같이 산책 갈까요？",
                    sourceText: "現在正在下雨，所以帶傘了嗎？天氣很好，要一起去散步嗎？",
                    roman: "Jigeum bi-ga oneunde usan-eul gajyeowasseoyo? Nalssi-ga joeunde gachi sanchae-k galkkayo?",
                    learningTarget: {
                        "ko": "A/V-(으)ㄴ/는데",
                        "zh": "背景/轉折/提問"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)ㄴ/는데 (背景說明)",
                        "content": "1. <b>文法重點：</b>給予 <span class='hl'>背景資訊</span>，接著引導提問、建議或轉折。<br>2. <b>接續：</b>動詞接 <span class='hl'>는데</span>；形容詞：無尾音接 <span class='hl'>ㄴ데</span>，有尾音接 <span class='hl'>은데</span>。"
                    },
                    segments: [
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는데", "reading": "oneunde", "meaning": "正在下但", "pos": "動詞+連接" },
                        { "word": "우산을", "reading": "usan-eul", "meaning": "雨傘", "pos": "名詞+助詞" },
                        { "word": "가져왔어요?", "reading": "gajyeowasseoyo", "meaning": "帶來了嗎", "pos": "動詞(過去)" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "좋은데", "reading": "joeunde", "meaning": "好但", "pos": "形容詞+連接" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "산책", "reading": "sanchae-k", "meaning": "散步", "pos": "名詞" },
                        { "word": "갈까요?", "reading": "galkkayo", "meaning": "要不要去", "pos": "提議" }
                    ]
                },
                {
                    id: 1024,
                    targetText: "바빠서 못 갔어요. 아침을 먹어서 배가 불러요. 책을 펴서 읽으세요。",
                    sourceText: "因為太忙所以沒能去。因為吃了早餐，肚子很飽。請打開書來讀。",
                    roman: "Bappaseo mot gasseoyo. Achim-eul meogeoseo bae-ga bulleoyo. Chaeg-eul pyeoseo ilgeuseyo.",
                    learningTarget: {
                        "ko": "V/A-아/어서",
                        "zh": "因為...所以... / 接著"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-아/어서 (原因/順序)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-아/어서</span>，表示前後句的 <span class='hl'>原因或連續動作</span>。<br>2. <b>原因：</b>第一句是原因，第二句是結果。<br>3. <b>順序：</b>先做 V1，<span class='hl'>接著</span> 做 V2 (兩個動作不可換順序)。"
                    },
                    segments: [
                        { "word": "바빠서", "reading": "bappaseo", "meaning": "因為忙", "pos": "形容詞+連接" },
                        { "word": "못", "reading": "mot", "meaning": "無法", "pos": "否定副詞" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去了", "pos": "動詞(過去)" },
                        { "word": "아침을", "reading": "achim-eul", "meaning": "早餐", "pos": "名詞+助詞" },
                        { "word": "먹어서", "reading": "meogeoseo", "meaning": "因為吃了", "pos": "動詞+連接" },
                        { "word": "배가", "reading": "bae-ga", "meaning": "肚子", "pos": "名詞+助詞" },
                        { "word": "불러요.", "reading": "bulleoyo", "meaning": "飽", "pos": "形容詞" },
                        { "word": "책을", "reading": "chaeg-eul", "meaning": "書", "pos": "名詞+助詞" },
                        { "word": "펴서", "reading": "pyeoseo", "meaning": "打開且", "pos": "動詞+連接" },
                        { "word": "읽으세요.", "reading": "ilgeuseyo", "meaning": "請讀", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1025,
                    targetText: "시간이 없으니까 빨리 가세요. 늦었으니까 택시를 탑시다. 배가 고프니까 밥을 먹어요。",
                    sourceText: "因為沒時間了，請快點走。因為遲到了，我們搭計程車吧。因為肚子餓了，所以吃飯。",
                    roman: "Sigan-i eopseunikka ppalli gaseyo. Neujeosseunikka taeksi-reul tapsida. Bae-ga gopeunikka bab-eul meogeoyo.",
                    learningTarget: {
                        "ko": "V/A-(으)니까",
                        "zh": "因為...所以... (命令/提議)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)니까 (原因/根據)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-(으)니까</span>，表示 <span class='hl'>原因</span>，特別用於結尾是命令句或提議句。<br>2. <b>接續：</b>無尾音接 <span class='hl'>니까</span>，有尾音接 <span class='hl'>으니까</span>。"
                    },
                    segments: [
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "없으니까", "reading": "eopseunikka", "meaning": "因為沒有", "pos": "形容詞+連接" },
                        { "word": "빨리", "reading": "ppalli", "meaning": "快點", "pos": "副詞" },
                        { "word": "가세요.", "reading": "gaseyo", "meaning": "請去", "pos": "請求句型" },
                        { "word": "늦었으니까", "reading": "neujeosseunikka", "meaning": "因為遲到了", "pos": "動詞+連接" },
                        { "word": "택시를", "reading": "taeksi-reul", "meaning": "計程車", "pos": "名詞+助詞" },
                        { "word": "탑시다.", "reading": "tapsida", "meaning": "搭乘吧", "pos": "提議句型" },
                        { "word": "배가", "reading": "bae-ga", "meaning": "肚子", "pos": "名詞+助詞" },
                        { "word": "고프니까", "reading": "gopeunikka", "meaning": "因為餓了", "pos": "形容詞+連接" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹어요.", "pos": "動詞" }
                    ]
                },
                {
                    id: 1026,
                    targetText: "비가 오면 실내에서 놀 거예요. 돈이 많으면 행복할까요? 시간이 있으면 저에게 전화하세요。",
                    sourceText: "如果下雨，我會在室內玩。如果錢很多，會幸福嗎？如果有時間，請打電話給我。",
                    roman: "Bi-ga omyeon silnae-eseo nol geoyeyo. Don-i manheumyeon haengbokhal-kkayo? Sigan-i isseumyeon jeo-ege jeonhwahaseyo.",
                    learningTarget: {
                        "ko": "V/A-(으)면",
                        "zh": "如果 / 假設"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)면 (條件/假設)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-(으)면</span>，表示 <span class='hl'>條件或假設</span> (如果A，則B)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>면</span>，有尾音接 <span class='hl'>으면</span>。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오면", "reading": "omyeon", "meaning": "如果下", "pos": "動詞+條件" },
                        { "word": "실내에서", "reading": "silnae-eseo", "meaning": "在室內", "pos": "場所" },
                        { "word": "놀 거예요.", "reading": "nol geoyeyo", "meaning": "會玩", "pos": "未來式" },
                        { "word": "돈이", "reading": "don-i", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "많으면", "reading": "manheumyeon", "meaning": "如果多", "pos": "形容詞+條件" },
                        { "word": "행복할까요?", "reading": "haengbokhal-kkayo", "meaning": "會幸福嗎", "pos": "未來式+疑問" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "있으면", "reading": "isseumyeon", "meaning": "如果有的話", "pos": "形容詞+條件" },
                        { "word": "저에게", "reading": "jeo-ege", "meaning": "給我", "pos": "對象助詞" },
                        { "word": "전화하세요.", "reading": "jeonhwahaseyo", "meaning": "請打電話", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1027,
                    targetText: "바빠도 꼭 숙제를 하세요. 비가 와도 갈 거예요. 힘들어도 포기하지 마세요。",
                    sourceText: "即使再忙，也請務必寫作業。即使下雨，我也會去。即使辛苦，也請不要放棄。",
                    roman: "Bappado kkok sukje-reul haseyo. Bi-ga wado gal geoyeyo. Himdeureodo pogihaji maseyo.",
                    learningTarget: {
                        "ko": "V/A-아/어도",
                        "zh": "即使...也..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-아/어도 (讓步)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V/A-아/어도</span>，表示 <span class='hl'>讓步</span> (即使A，也B)。<br>2. <b>接續：</b>依母音調和規則接 <span class='hl'>아도</span> 或 <span class='hl'>어도</span>。"
                    },
                    segments: [
                        { "word": "바빠도", "reading": "bappado", "meaning": "即使忙", "pos": "形容詞+連接" },
                        { "word": "꼭", "reading": "kkok", "meaning": "一定/務必", "pos": "副詞" },
                        { "word": "숙제를", "reading": "sukje-reul", "meaning": "作業", "pos": "名詞+助詞" },
                        { "word": "하세요.", "reading": "haseyo", "meaning": "請做", "pos": "請求句型" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "와도", "reading": "wado", "meaning": "即使下", "pos": "動詞+連接" },
                        { "word": "갈 거예요.", "reading": "gal geoyeyo", "meaning": "會去", "pos": "未來式" },
                        { "word": "힘들어도", "reading": "himdeureodo", "meaning": "即使辛苦", "pos": "形容詞+連接" },
                        { "word": "포기하지", "reading": "pogihaji", "meaning": "放棄", "pos": "動詞" },
                        { "word": "마세요.", "reading": "maseyo", "meaning": "請不要", "pos": "禁止句型" }
                    ]
                }
            ]
        },
        {
            title: "5. 慣用句型",
            sentences: [
                {
                    id: 1028,
                    targetText: "내일 제가 전화할게요. 제가 청소할게요. 제가 도와 드릴게요。",
                    sourceText: "我明天會打電話。我來打掃。我會幫您。",
                    roman: "Naeir-e je-ga jeonhwahal-geyo. Je-ga cheongsohal-geyo. Je-ga dowajul-geyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ게요",
                        "zh": "我會 (承諾/意願)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ게요 (承諾/意願)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ게요</span>，表示說話者對聽者的 <span class='hl'>承諾或意願</span>。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄹ게요</span>，有尾音接 <span class='hl'>을게요</span>。<br>3. <b>限制：</b>主語只能是 <span class='hl'>我 (저/나)</span>。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "전화할게요.", "reading": "jeonhwahal-geyo", "meaning": "我會打電話", "pos": "承諾句型" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "청소할게요.", "reading": "cheongsohal-geyo", "meaning": "我來打掃", "pos": "承諾句型" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "도와 드릴게요.", "reading": "dowajul-geyo", "meaning": "我會幫您", "pos": "承諾句型" }
                    ]
                },
                {
                    id: 1029,
                    targetText: "같이 밥을 먹읍시다. 지금부터 열심히 공부합시다. 이제 집에 갑시다。",
                    sourceText: "我們一起吃飯吧。現在開始努力唸書吧。現在回家吧。",
                    roman: "Gachi bab-eul meogeupsida. Jigeumbuteo yeolsimhi gongbuhapsida. Ije jib-e gapsida.",
                    learningTarget: {
                        "ko": "V-(으)ㅂ시다",
                        "zh": "我們...吧 (提議)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㅂ시다 (正式提議)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)ㅂ시다</span>，表示 <span class='hl'>提議</span> (我們...吧)，是正式體。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㅂ시다</span>，有尾音接 <span class='hl'>읍시다</span>。<br>3. <b>口語用法：</b>口語中多使用 <span class='hl'>V-아/어요</span> (ex: 가요)。"
                    },
                    segments: [
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹읍시다.", "reading": "meogeupsida", "meaning": "吃吧", "pos": "提議句型" },
                        { "word": "지금부터", "reading": "jigeumbuteo", "meaning": "從現在開始", "pos": "時間詞" },
                        { "word": "열심히", "reading": "yeolsimhi", "meaning": "努力地", "pos": "副詞" },
                        { "word": "공부합시다.", "reading": "gongbuhapsida", "meaning": "唸書吧", "pos": "提議句型" },
                        { "word": "이제", "reading": "ije", "meaning": "現在/從現在起", "pos": "副詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "去家", "pos": "目的地" },
                        { "word": "갑시다.", "reading": "gapsida", "meaning": "走吧", "pos": "提議句型" }
                    ]
                },
                {
                    id: 1030,
                    targetText: "내일 영화를 볼까요? 어디에서 만날까요? 커피를 마실까요, 아니면 주스를 마실까요？",
                    sourceText: "明天看電影好嗎？我們在哪裡見面好呢？喝咖啡好呢，還是喝果汁好呢？",
                    roman: "Naeir-e yeonghwa-reul bolkkayo? Eodieseo mannalkkayo? Keopi-reul masilkkayo, animyeon juseu-reul masilkkayo?",
                    learningTarget: {
                        "ko": "V-(으)ㄹ까요",
                        "zh": "要不要 / 意見如何 (提議/疑問)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ까요 (提議/疑問)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ까요</span>，詢問 <span class='hl'>聽者的意向</span> (A好嗎?) 或對未來的 <span class='hl'>推測疑問</span> (會是A嗎?)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "볼까요?", "reading": "bolkkayo", "meaning": "看好嗎", "pos": "提議/疑問" },
                        { "word": "어디에서", "reading": "eodieseo", "meaning": "在哪裡", "pos": "場所" },
                        { "word": "만날까요?", "reading": "mannalkkayo", "meaning": "見面好嗎", "pos": "提議/疑問" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마실까요,", "reading": "masilkkayo", "meaning": "喝好嗎", "pos": "提議/疑問" },
                        { "word": "아니면", "reading": "animyeon", "meaning": "不然的話", "pos": "連接詞" },
                        { "word": "주스를", "reading": "juseu-reul", "meaning": "果汁", "pos": "名詞+助詞" },
                        { "word": "마실까요?", "reading": "masilkkayo", "meaning": "喝好嗎", "pos": "提議/疑問" }
                    ]
                },
                {
                    id: 1031,
                    targetText: "조용히 하세요. 여기에 앉으세요. 한국어로 말하세요。",
                    sourceText: "請安靜。請坐在這裡。請用韓文說。",
                    roman: "Joyonghi haseyo. Yeogi-e anjeuseyo. Han-gugeo-ro marhaseyo.",
                    learningTarget: {
                        "ko": "V-(으)세요",
                        "zh": "請... (請求/命令)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)세요 (尊敬請求/命令)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)세요</span>，表示對 <span class='hl'>聽者的尊敬請求或命令</span>。<br>2. <b>接續：</b>無尾音接 <span class='hl'>세요</span>，有尾音接 <span class='hl'>으세요</span>。<br>3. <b>特例：</b>用於 <span class='hl'>있다/없다</span> 時，用 <span class='hl'>계세요/없으세요</span>。"
                    },
                    segments: [
                        { "word": "조용히", "reading": "joyonghi", "meaning": "安靜地", "pos": "副詞" },
                        { "word": "하세요.", "reading": "haseyo", "meaning": "請做", "pos": "請求句型" },
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "앉으세요.", "reading": "anjeuseyo", "meaning": "請坐", "pos": "請求句型" },
                        { "word": "한국어로", "reading": "han-gugeo-ro", "meaning": "用韓文", "pos": "手段助詞" },
                        { "word": "말하세요.", "reading": "marhaseyo", "meaning": "請說", "pos": "請求句型" }
                    ]
                },
                {
                    id: 1032,
                    targetText: "한국어를 말할 수 있어요. 오늘 시간이 없어서 갈 수 없어요. 저는 운전할 수 없어요。",
                    sourceText: "我會說韓文。今天沒時間，所以不能去。我不會開車。",
                    roman: "Han-gugeo-reul marhal su isseoyo. Oneul sigan-i eopseoseo gal su eopseoyo. Jeo-neun unjeonhal su eopseoyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ 수 있다/없다",
                        "zh": "能/不能"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ 수 있다/없다 (能力/可能性)",
                        "content": "1. <b>文法重點：</b>表示 <span class='hl'>能力或可能性</span>。<br>2. <b>接續：</b>動詞語幹後，無尾音接 <span class='hl'>ㄹ 수 있다</span>，有尾音接 <span class='hl'>을 수 있다</span>。<br>3. <b>能力否定：</b>與 <span class='hl'>못 V</span> 意思相似，但此句型更正式。"
                    },
                    segments: [
                        { "word": "한국어를", "reading": "han-gugeo-reul", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "말할 수", "reading": "marhal su", "meaning": "能說", "pos": "能力句型" },
                        { "word": "있어요.", "reading": "isseoyo", "meaning": "有", "pos": "形容詞" },
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "없어서", "reading": "eopseoseo", "meaning": "因為沒有", "pos": "形容詞+連接" },
                        { "word": "갈 수", "reading": "gal su", "meaning": "能去", "pos": "能力句型" },
                        { "word": "없어요.", "reading": "eopseoyo", "meaning": "沒有", "pos": "形容詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "운전할 수", "reading": "unjeonhal su", "meaning": "能開車", "pos": "能力句型" },
                        { "word": "없어요.", "reading": "eopseoyo", "meaning": "沒有", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1033,
                    targetText: "저는 한국에 가고 싶어요. 피자를 먹고 싶어요. 보고 싶어요。",
                    sourceText: "我想去韓國。我想吃披薩。我想你。",
                    roman: "Jeo-neun Han-guk-e gago sipeoyo. Pija-reul meokgo sipeoyo. Bogo sipeoyo.",
                    learningTarget: {
                        "ko": "V-고 싶다",
                        "zh": "想做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 싶다 (願望)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-고 싶다</span>，表示 <span class='hl'>說話者的願望</span> (想做某事)。<br>2. <b>接續：</b>直接接在動詞語幹後。<br>3. <b>詢問對方：</b>用 <span class='hl'>V-고 싶어요?</span>。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "한국에", "reading": "han-guk-e", "meaning": "去韓國", "pos": "目的地" },
                        { "word": "가고 싶어요.", "reading": "gago sipeoyo", "meaning": "想去", "pos": "願望句型" },
                        { "word": "피자를", "reading": "pija-reul", "meaning": "披薩", "pos": "名詞+助詞" },
                        { "word": "먹고 싶어요.", "reading": "meokgo sipeoyo", "meaning": "想吃", "pos": "願望句型" },
                        { "word": "보고 싶어요.", "reading": "bogo sipeoyo", "meaning": "想見", "pos": "願望句型" }
                    ]
                },
                {
                    id: 1034,
                    targetText: "비 때문에 약속을 취소했어요. 숙제가 많기 때문에 밤에 잠을 못 자요。",
                    sourceText: "因為下雨所以取消約會了。因為作業很多，所以晚上無法睡覺。",
                    roman: "Bi ttaemun-e yaksok-eul chwisohesseoyo. Sukje-ga manki ttaemun-e bam-e jam-eul mot jayo.",
                    learningTarget: {
                        "ko": "N 때문에 / V-기 때문에",
                        "zh": "因為"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N 때문에 / V-기 때문에 (原因)",
                        "content": "1. <b>文法重點：</b>表示 <span class='hl'>原因或理由</span>。<br>2. <b>名詞：</b>名詞直接接 <span class='hl'>때문(에)</span>。<br>3. <b>動詞/形容詞：</b>語幹先名詞化接 <span class='hl'>기 때문(에)</span>。"
                    },
                    segments: [
                        { "word": "비", "reading": "bi", "meaning": "雨", "pos": "名詞" },
                        { "word": "때문에", "reading": "ttaemun-e", "meaning": "因為", "pos": "助詞" },
                        { "word": "약속을", "reading": "yaksok-eul", "meaning": "約會", "pos": "名詞+助詞" },
                        { "word": "취소했어요.", "reading": "chwisohesseoyo", "meaning": "取消了", "pos": "動詞(過去)" },
                        { "word": "숙제가", "reading": "sukje-ga", "meaning": "作業", "pos": "名詞+助詞" },
                        { "word": "많기", "reading": "manki", "meaning": "多", "pos": "形容詞+名詞化" },
                        { "word": "때문에", "reading": "ttaemun-e", "meaning": "因為", "pos": "助詞" },
                        { "word": "밤에", "reading": "bam-e", "meaning": "在晚上", "pos": "時間詞" },
                        { "word": "잠을", "reading": "jam-eul", "meaning": "覺", "pos": "名詞+助詞" },
                        { "word": "못 자요.", "reading": "mot jayo", "meaning": "無法睡", "pos": "能力否定" }
                    ]
                },
                {
                    id: 1035,
                    targetText: "내일 시험이 있어서 공부해야 해요. 일찍 일어나야 해요. 약속 시간에 늦지 않아야 해요。",
                    sourceText: "因為明天有考試，所以必須唸書。必須早點起床。約定時間不能遲到。",
                    roman: "Naeir-e siheom-i isseoseo gongbuhaeya haeyo. Iljjik ireonaya haeyo. Yaksok sigan-e neutji anhaya haeyo.",
                    learningTarget: {
                        "ko": "V-아/어야 하다",
                        "zh": "必須/應該"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어야 하다 (義務/必要)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-아/어야 하다</span>，表示 <span class='hl'>義務或必要性</span> (必須/應該做某事)。<br>2. <b>接續：</b>依母音調和規則接 <span class='hl'>아야 하다</span> 或 <span class='hl'>어야 하다</span>。<br>3. <b>否定：</b><span class='hl'>V-지 않아야 하다</span> (必須不做...)"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞" },
                        { "word": "시험이", "reading": "siheom-i", "meaning": "考試", "pos": "名詞+助詞" },
                        { "word": "있어서", "reading": "isseoseo", "meaning": "因為有", "pos": "形容詞+連接" },
                        { "word": "공부해야 해요.", "reading": "gongbuhaeya haeyo", "meaning": "必須唸書", "pos": "義務句型" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早/提早", "pos": "副詞" },
                        { "word": "일어나야 해요.", "reading": "ireonaya haeyo", "meaning": "必須起床", "pos": "義務句型" },
                        { "word": "약속", "reading": "yaksok", "meaning": "約定", "pos": "名詞" },
                        { "word": "시간에", "reading": "sigan-e", "meaning": "在時間", "pos": "名詞+助詞" },
                        { "word": "늦지 않아야 해요.", "reading": "neutji anhaya haeyo", "meaning": "必須不遲到", "pos": "義務句型" }
                    ]
                },
                {
                    id: 1036,
                    targetText: "마리 씨는 모델같이 키가 커요. 비가 오는 것 같아요. 친구가 간 것 같아요。",
                    sourceText: "瑪麗小姐像模特兒一樣高。好像下雨了。朋友好像走了。",
                    roman: "Mari ssi-neun model-gachi ki-ga keoyo. Bi-ga oneun geot gatayo. Chingu-ga gan geot gatayo.",
                    learningTarget: {
                        "ko": "N 같이 / V-(으)ㄴ/는 것 같다",
                        "zh": "像...一樣 / 好像"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N 같이 / V-는 것 같다 (比喻/推測)",
                        "content": "1. <b>文法重點：</b><span class='hl'>같이</span> 表示 <span class='hl'>比喻</span> (像...一樣)。<br>2. <b>推測：</b><span class='hl'>V-는 것 같다</span> 表示 <span class='hl'>現在推測</span>；<span class='hl'>V-(으)ㄴ 것 같다</span> 表示 <span class='hl'>過去推測</span>。"
                    },
                    segments: [
                        { "word": "마리 씨는", "reading": "mari ssi-neun", "meaning": "瑪麗小姐", "pos": "名詞+助詞" },
                        { "word": "모델같이", "reading": "model-gachi", "meaning": "像模特兒一樣", "pos": "名詞+助詞" },
                        { "word": "키가", "reading": "ki-ga", "meaning": "身高", "pos": "名詞+助詞" },
                        { "word": "커요.", "reading": "keoyo", "meaning": "高", "pos": "形容詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는 것", "reading": "oneun geot", "meaning": "下雨的事情", "pos": "動詞+名詞化" },
                        { "word": "같아요.", "reading": "gatayo", "meaning": "好像", "pos": "形容詞" },
                        { "word": "친구가", "reading": "chingu-ga", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "간 것", "reading": "gan geot", "meaning": "去的事情", "pos": "動詞(過去)+名詞化" },
                        { "word": "같아요.", "reading": "gatayo", "meaning": "好像", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1037,
                    targetText: "책을 빌리러 도서관에 가요. 밥을 먹으러 식당에 왔어요. 저는 쇼핑하러 백화점에 가요。",
                    sourceText: "我去圖書館借書。我來餐廳吃飯。我去百貨公司購物。",
                    roman: "Chaeg-eul billireo doseogwan-e gayo. Bab-eul meogeureo sikdang-e wasseoyo. Jeo-neun syopinghareo baekhwajeom-e gayo.",
                    learningTarget: {
                        "ko": "V-(으)러 가다/오다",
                        "zh": "去/來做某事 (目的)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)러 가다/오다 (目的)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)러 가다/오다</span>，表示移動的 <span class='hl'>目的</span> (去/來做某事)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>러</span>，有尾音接 <span class='hl'>으러</span>。<br>3. <b>限制：</b>後面的動詞必須是 <span class='hl'>移動動詞</span> (가다, 오다, 다니다...)"
                    },
                    segments: [
                        { "word": "책을", "reading": "chaeg-eul", "meaning": "書", "pos": "名詞+助詞" },
                        { "word": "빌리러", "reading": "billireo", "meaning": "去借", "pos": "動詞+目的" },
                        { "word": "도서관에", "reading": "doseogwan-e", "meaning": "去圖書館", "pos": "目的地" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹으러", "reading": "meogeureo", "meaning": "來吃", "pos": "動詞+目的" },
                        { "word": "식당에", "reading": "sikdang-e", "meaning": "去餐廳", "pos": "目的地" },
                        { "word": "왔어요.", "reading": "wasseoyo", "meaning": "來了", "pos": "動詞(過去)" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "쇼핑하러", "reading": "syopinghareo", "meaning": "去購物", "pos": "動詞+目的" },
                        { "word": "백화점에", "reading": "baekhwajeom-e", "meaning": "去百貨公司", "pos": "目的地" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" }
                    ]
                },
                {
                    id: 1038,
                    targetText: "영화를 보려고 표를 샀어요. 한국어를 배우려고 한국에 왔어요. 일찍 일어나려고 노력해요。",
                    sourceText: "為了看電影買了票。為了學韓文來到韓國。為了早起而努力。",
                    roman: "Yeonghwa-reul boryeogo pyo-reul sasseoyo. Han-gugeo-reul baeuryeogo Han-guk-e wasseoyo. Iljjik ireonaryeogo noryeokhaeyo.",
                    learningTarget: {
                        "ko": "V-(으)려고",
                        "zh": "為了 / 打算做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)려고 (意圖/目的)",
                        "content": "1. <b>文法重點：</b><span class='hl'>V-(으)려고</span>，表示 <span class='hl'>意圖或目的</span> (為了做某事)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>려고</span>，有尾音接 <span class='hl'>으려고</span>。<br>3. <b>限制：</b>主語必須一致；後句不能是 <span class='hl'>命令或提議</span>。"
                    },
                    segments: [
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "보려고", "reading": "boryeogo", "meaning": "為了看", "pos": "動詞+意圖" },
                        { "word": "표를", "reading": "pyo-reul", "meaning": "票", "pos": "名詞+助詞" },
                        { "word": "샀어요.", "reading": "sasseoyo", "meaning": "買了", "pos": "動詞(過去)" },
                        { "word": "한국어를", "reading": "han-gugeo-reul", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "배우려고", "reading": "baeuryeogo", "meaning": "為了學", "pos": "動詞+意圖" },
                        { "word": "한국에", "reading": "han-guk-e", "meaning": "去韓國", "pos": "目的地" },
                        { "word": "왔어요.", "reading": "wasseoyo", "meaning": "來了", "pos": "動詞(過去)" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早/提早", "pos": "副詞" },
                        { "word": "일어나려고", "reading": "ireonaryeogo", "meaning": "為了起床", "pos": "動詞+意圖" },
                        { "word": "노력해요.", "reading": "noryeokhaeyo", "meaning": "努力", "pos": "動詞" }
                    ]
                },
                {
                    id: 1039,
                    targetText: "공부하는 것이 재미있어요. 친구를 만나는 것이 좋아요. 노래를 부르는 것을 좋아해요。",
                    sourceText: "唸書這件事很有趣。見朋友這件事很好。喜歡唱歌這件事。",
                    roman: "Gongbuhaneun geos-i jaemiisseoyo. Chingu-reul mannaneun geos-i joayo. Norae-reul bureuneun geos-eul joahaeyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄴ/는 것",
                        "zh": "動詞名詞化 (V-ing)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄴ/는 것 (名詞化)",
                        "content": "1. <b>文法重點：</b>將動詞轉變為 <span class='hl'>名詞形式</span> (V-ing)。<br>2. <b>現在式：</b>動詞語幹接 <span class='hl'>는 것</span>。<br>3. <b>過去式：</b>動詞語幹無尾音接 <span class='hl'>ㄴ 것</span>，有尾音接 <span class='hl'>은 것</span>。"
                    },
                    segments: [
                        { "word": "공부하는", "reading": "gongbuhaneun", "meaning": "唸書的", "pos": "動詞修飾" },
                        { "word": "것이", "reading": "geos-i", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "재미있어요.", "reading": "jaemiisseoyo", "meaning": "有趣", "pos": "形容詞" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만나는", "reading": "mannaneun", "meaning": "見面的", "pos": "動詞修饰" },
                        { "word": "것이", "reading": "geos-i", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "좋아요.", "reading": "joayo", "meaning": "好", "pos": "形容詞" },
                        { "word": "노래를", "reading": "norae-reul", "meaning": "歌曲", "pos": "名詞+助詞" },
                        { "word": "부르는", "reading": "bureuneun", "meaning": "唱的", "pos": "動詞修飾" },
                        { "word": "것을", "reading": "geos-eul", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "6. 能力與可能性",
            sentences: [
                {
                    id: 1040,
                    targetText: "저는 수영을 할 수 있어요. 내일 만날 수 있어요? 매운 음식을 먹을 수 없어요.",
                    sourceText: "我會游泳。明天能見面嗎？不能吃辣的食物。",
                    roman: "Jeo-neun suyeong-eul hal su isseoyo. Naeil mannal su isseoyo? Maeun eumsig-eul meogeul su eopseoyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ 수 있다/없다",
                        "zh": "能/不能"
                    },
                    imageUrl: "", // 已修正為空字串
                    grammarNote: {
                        "title": "V-(으)ㄹ 수 있다/없다 (能/不能)",
                        "content": "1. <b>文法重點：</b>表示擁有的「能力」或情境上的「可能性」。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄹ 수 있다</span>，有尾音接 <span class='hl'>을 수 있다</span>。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "수영을", "reading": "suyeong-eul", "meaning": "游泳", "pos": "名詞+助詞" },
                        { "word": "할 수 있어요.", "reading": "hal su isseoyo", "meaning": "能做/會", "pos": "文法慣用型" },
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "만날 수 있어요?", "reading": "mannal su isseoyo", "meaning": "能見面嗎", "pos": "文法慣用型" },
                        { "word": "매운", "reading": "maeun", "meaning": "辣的", "pos": "形容詞修飾" },
                        { "word": "음식을", "reading": "eumsig-eul", "meaning": "食物", "pos": "名詞+助詞" },
                        { "word": "먹을 수 없어요.", "reading": "meogeul su eopseoyo", "meaning": "不能吃", "pos": "文法慣用型" }
                    ]
                },
                {
                    id: 1041,
                    targetText: "운전할 줄 알아요? 자전거를 탈 줄 몰라요. 한글을 읽을 줄 알아요。",
                    sourceText: "你會開車嗎？我不會騎腳踏車。我會讀韓文。",
                    roman: "Unjeonhal jul arayo? Jajeongeo-reul tal jul mollayo. Hangeur-eul ilgeul jul arayo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ 줄 알다/모르다",
                        "zh": "知不知道方法/技能"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ 줄 알다/모르다 (技巧)",
                        "content": "1. <b>文法重點：</b>專指是否知道做某事的「方法」或具備該「技能」。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄹ 줄 알다</span>，有尾音接 <span class='hl'>을 줄 알다</span>。<br>3. <b>區別：</b>比 `(으)ㄹ 수 있다` 更強調「技巧性」。"
                    },
                    segments: [
                        { "word": "운전할 줄 알아요?", "reading": "unjeonhal jul arayo", "meaning": "會開車嗎", "pos": "文法慣用型" },
                        { "word": "자전거를", "reading": "jajeongeo-reul", "meaning": "腳踏車", "pos": "名詞+助詞" },
                        { "word": "탈 줄 몰라요.", "reading": "tal jul mollayo", "meaning": "不會騎", "pos": "文法慣用型" },
                        { "word": "한글을", "reading": "hangeur-eul", "meaning": "韓文", "pos": "名詞+助詞" },
                        { "word": "읽을 줄 알아요.", "reading": "ilgeul jul arayo", "meaning": "會讀", "pos": "文法慣用型" }
                    ]
                }
            ]
        },
        {
            title: "7. 要求與義務, 允許與禁止",
            sentences: [
                {
                    id: 1042,
                    targetText: "여기에 앉으세요. 이 책을 읽으세요. 조용히 하세요。",
                    sourceText: "請坐在這裡。請讀這本書。請安靜一點。",
                    roman: "Yeogi-e anjeuseyo. I chaeg-eul ilgeuseyo. Joyonghi haseyo.",
                    learningTarget: {
                        "ko": "V-(으)세요",
                        "zh": "請... (請求)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)세요 (尊敬請求)",
                        "content": "1. <b>文法重點：</b>表示委婉的命令或請求。<br>2. <b>接續：</b>無尾音接 <span class='hl'>세요</span>，有尾音接 <span class='hl'>으세요</span>。<br>3. <b>特例：</b>ㄹ尾音脫落加 <span class='hl'>세요</span> (사세요)。"
                    },
                    segments: [
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "앉으세요.", "reading": "anjeuseyo", "meaning": "請坐", "pos": "請求句" },
                        { "word": "이 책을", "reading": "i chaeg-eul", "meaning": "這本書", "pos": "名詞+助詞" },
                        { "word": "읽으세요.", "reading": "ilgeuseyo", "meaning": "請讀", "pos": "請求句" },
                        { "word": "조용히", "reading": "joyonghi", "meaning": "安靜地", "pos": "副詞" },
                        { "word": "하세요.", "reading": "haseyo", "meaning": "請做", "pos": "請求句" }
                    ]
                },
                {
                    id: 1043,
                    targetText: "사진을 찍지 마세요. 들어가지 마세요. 걱정하지 마세요。",
                    sourceText: "請不要拍照。請不要進入。請不要擔心。",
                    roman: "Sajin-eul jjikji maseyo. Deureogaji maseyo. Geokjeonghaji maseyo.",
                    learningTarget: {
                        "ko": "V-지 마세요",
                        "zh": "請不要 (禁止)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-지 마세요 (禁止)",
                        "content": "1. <b>文法重點：</b>表示禁止或勸阻 (請不要...)。<br>2. <b>接續：</b>直接接在動詞語幹後，不論有無尾音。<br>3. <b>來源：</b>原形是 말다 (停止)，加上 (으)세요 變成 마세요。"
                    },
                    segments: [
                        { "word": "사진을", "reading": "sajin-eul", "meaning": "照片", "pos": "名詞+助詞" },
                        { "word": "찍지 마세요.", "reading": "jjikji maseyo", "meaning": "請不要拍", "pos": "禁止句" },
                        { "word": "들어가지 마세요.", "reading": "deureogaji maseyo", "meaning": "請不要進去", "pos": "禁止句" },
                        { "word": "걱정하지 마세요.", "reading": "geokjeonghaji maseyo", "meaning": "請不要擔心", "pos": "禁止句" }
                    ]
                },
                {
                    id: 1044,
                    targetText: "지금 집에 가야 해요. 내일 일찍 일어나야 해요. 표를 사야 해요。",
                    sourceText: "現在必須回家。明天必須早起。必須買票。",
                    roman: "Jigeum jib-e gaya haeyo. Naeil iljjik ireonaya haeyo. Pyo-reul saya haeyo.",
                    learningTarget: {
                        "ko": "A/V-아/어야 되다/하다",
                        "zh": "必須 (義務)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-아/어야 되다/하다 (義務)",
                        "content": "1. <b>文法重點：</b>表示義務或必要性 (必須...)。<br>2. <b>用法：</b><span class='hl'>하다</span> 和 <span class='hl'>되다</span> 通用 (가야 해요 = 가야 돼요)。<br>3. <b>接續：</b>依照母音規則 (ㅏ,ㅗ接아야 / 其他接어야)。"
                    },
                    segments: [
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "回家", "pos": "目的地" },
                        { "word": "가야 해요.", "reading": "gaya haeyo", "meaning": "必須去", "pos": "義務句" },
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早", "pos": "副詞" },
                        { "word": "일어나야 해요.", "reading": "ireonaya haeyo", "meaning": "必須起床", "pos": "義務句" },
                        { "word": "표를", "reading": "pyo-reul", "meaning": "票", "pos": "名詞+助詞" },
                        { "word": "사야 해요.", "reading": "saya haeyo", "meaning": "必須買", "pos": "義務句" }
                    ]
                },
                {
                    id: 1045,
                    targetText: "여기서 사진을 찍어도 돼요? 여기에 앉아도 돼요. 집에 가도 돼요。",
                    sourceText: "可以在這裡拍照嗎？可以坐這。可以回家了。",
                    roman: "Yeogiseo sajin-eul jjigeodo doeyo? Yeogi-e anjado doeyo. Jib-e gado doeyo.",
                    learningTarget: {
                        "ko": "A/V-아/어도 되다",
                        "zh": "可以 (允許)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-아/어도 되다 (許可)",
                        "content": "1. <b>文法重點：</b>表示 <span class='hl'>許可</span>。用在疑問句是請求許可，陳述句是給予許可。<br>2. <b>接續：</b>依照母音規則 (ㅏ,ㅗ接아도 / 其他接어도)。<br>3. <b>發音：</b>돼요 發音為 [돼요]。"
                    },
                    segments: [
                        { "word": "여기서", "reading": "yeogiseo", "meaning": "在這裡", "pos": "地點" },
                        { "word": "사진을", "reading": "sajin-eul", "meaning": "照片", "pos": "名詞+助詞" },
                        { "word": "찍어도 돼요?", "reading": "jjigeodo doeyo", "meaning": "可以拍嗎", "pos": "許可疑問句" },
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "앉아도 돼요.", "reading": "anjado doeyo", "meaning": "可以坐", "pos": "許可句" },
                        { "word": "집에", "reading": "jib-e", "meaning": "回家", "pos": "目的地" },
                        { "word": "가도 돼요.", "reading": "gado doeyo", "meaning": "可以去", "pos": "許可句" }
                    ]
                },
                {
                    id: 1046,
                    targetText: "여기서 담배를 피우면 안 돼요. 주차하면 안 돼요. 지각하면 안 돼요。",
                    sourceText: "這裡不能吸菸。不能停車。不能遲到。",
                    roman: "Yeogiseo dambae-reul piumyeon an doeyo. Juchahamyeon an doeyo. Jigakhamyeon an doeyo.",
                    learningTarget: {
                        "ko": "A/V-(으)면 안 되다",
                        "zh": "不可以 (禁止)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)면 안 되다 (禁止)",
                        "content": "1. <b>文法重點：</b>表示違反規則或社會規範的禁止。<br>2. <b>比較：</b>比 <span class='hl'>지 마세요</span> (請勿) 更強調「規定上不行」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>면 안 되다</span>，有尾音接 <span class='hl'>으면 안 되다</span>。"
                    },
                    segments: [
                        { "word": "여기서", "reading": "yeogiseo", "meaning": "在這裡", "pos": "地點" },
                        { "word": "담배를", "reading": "dambae-reul", "meaning": "菸", "pos": "名詞+助詞" },
                        { "word": "피우면 안 돼요.", "reading": "piumyeon an doeyo", "meaning": "不可以抽", "pos": "禁止句" },
                        { "word": "주차하면", "reading": "juchahamyeon", "meaning": "如果停車", "pos": "條件" },
                        { "word": "안 돼요.", "reading": "an doeyo", "meaning": "不行", "pos": "禁止" },
                        { "word": "지각하면", "reading": "jigakhamyeon", "meaning": "如果遲到", "pos": "條件" },
                        { "word": "안 돼요.", "reading": "an doeyo", "meaning": "不行", "pos": "禁止" }
                    ]
                },
                {
                    id: 1047,
                    targetText: "내일 안 와도 돼요. 다 먹지 않아도 돼요. 걱정하지 않아도 돼요。",
                    sourceText: "明天不來也可以。不用全部吃完。不用擔心。",
                    roman: "Naeil an wado doeyo. Da meokji anado doeyo. Geokjeonghaji anado doeyo.",
                    learningTarget: {
                        "ko": "A/V-지 않아도 되다",
                        "zh": "不用 (非義務)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-지 않아도 되다 (非義務)",
                        "content": "1. <b>文法重點：</b>表示沒有義務，做不做都可以 (不用...)。<br>2. <b>同義：</b>也可以用 <span class='hl'>안 A/V-아/어도 되다</span> (例如：안 와도 돼요)。<br>3. <b>接續：</b>直接接在語幹後。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "안 와도 돼요.", "reading": "an wado doeyo", "meaning": "不來也可以", "pos": "非義務句" },
                        { "word": "다", "reading": "da", "meaning": "全部", "pos": "副詞" },
                        { "word": "먹지 않아도 돼요.", "reading": "meokji anado doeyo", "meaning": "不用吃(完)", "pos": "非義務句" },
                        { "word": "걱정하지 않아도 돼요.", "reading": "geokjeonghaji anado doeyo", "meaning": "不用擔心", "pos": "非義務句" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "8. 希望的表達",
            sentences: [
                {
                    id: 1048,
                    targetText: "한국으로 여행을 가고 싶어요. 점심에 피자를 먹고 싶어요. 새 휴대폰을 사고 싶어요。",
                    sourceText: "我想去韓國旅遊。午餐想吃披薩。想買新手機。",
                    roman: "Hangug-euro yeohaeng-eul gago sipeoyo. Jeomsim-e pija-reul meokgo sipeoyo. Sae hyudaepon-eul sago sipeoyo.",
                    learningTarget: {
                        "ko": "V-고 싶다",
                        "zh": "想做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 싶다 (想做...)",
                        "content": "1. <b>文法重點：</b>表達說話者（第一人稱）的願望。<br>2. <b>接續：</b>直接接在動詞語幹後。<br>3. <b>注意：</b>主詞通常是「我」，如果是疑問句則詢問聽話者「你」。"
                    },
                    segments: [
                        { "word": "한국으로", "reading": "hangug-euro", "meaning": "去韓國", "pos": "地點" },
                        { "word": "여행을", "reading": "yeohaeng-eul", "meaning": "旅行", "pos": "名詞+助詞" },
                        { "word": "가고 싶어요.", "reading": "gago sipeoyo", "meaning": "想去", "pos": "文法慣用型" },
                        { "word": "점심에", "reading": "jeomsim-e", "meaning": "午餐時", "pos": "時間詞" },
                        { "word": "피자를", "reading": "pija-reul", "meaning": "披薩", "pos": "名詞+助詞" },
                        { "word": "먹고 싶어요.", "reading": "meokgo sipeoyo", "meaning": "想吃", "pos": "文法慣用型" },
                        { "word": "새", "reading": "sae", "meaning": "新", "pos": "冠形詞" },
                        { "word": "휴대폰을", "reading": "hyudaepon-eul", "meaning": "手機", "pos": "名詞+助詞" },
                        { "word": "사고 싶어요.", "reading": "sago sipeoyo", "meaning": "想買", "pos": "文法慣用型" }
                    ]
                },
                {
                    id: 1049,
                    targetText: "동생은 아이스크림을 먹고 싶어 해요. 제 친구는 집에 가고 싶어 해요. 아이가 엄마를 보고 싶어 해요。",
                    sourceText: "弟弟想吃冰淇淋。朋友想回家。孩子想見媽媽。",
                    roman: "Dongsaeng-eun aiseukeurim-eul meokgo sipeo haeyo. Je chingu-neun jib-e gago sipeo haeyo. Ai-ga eomma-reul bogo sipeo haeyo.",
                    learningTarget: {
                        "ko": "V-고 싶어 하다",
                        "zh": "他/她想做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 싶어 하다 (第三人稱願望)",
                        "content": "1. <b>文法重點：</b>表達 <span class='hl'>第三人稱</span> 的願望。<br>2. <b>變化：</b>將形容詞 <span class='hl'>싶다</span> 變為動詞 <span class='hl'>싶어 하다</span>。<br>3. <b>助詞：</b>因為變成動詞，前面的受詞助詞用 <span class='hl'>을/를</span>。"
                    },
                    segments: [
                        { "word": "동생은", "reading": "dongsaeng-eun", "meaning": "弟弟/妹妹", "pos": "名詞+助詞" },
                        { "word": "아이스크림을", "reading": "aiseukeurim-eul", "meaning": "冰淇淋", "pos": "名詞+助詞" },
                        { "word": "먹고 싶어 해요.", "reading": "meokgo sipeo haeyo", "meaning": "想要吃", "pos": "文法慣用型" },
                        { "word": "제 친구는", "reading": "je chingu-neun", "meaning": "我朋友", "pos": "名詞+助詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "回家", "pos": "目的地" },
                        { "word": "가고 싶어 해요.", "reading": "gago sipeo haeyo", "meaning": "想要去", "pos": "文法慣用型" },
                        { "word": "아이가", "reading": "ai-ga", "meaning": "孩子", "pos": "名詞+助詞" },
                        { "word": "엄마를", "reading": "eomma-reul", "meaning": "媽媽", "pos": "名詞+助詞" },
                        { "word": "보고 싶어 해요.", "reading": "bogo sipeo haeyo", "meaning": "想見/想念", "pos": "文法慣用型" }
                    ]
                },
                {
                    id: 1050,
                    targetText: "비가 왔으면 좋겠어요. 돈이 많았으면 좋겠어요. 시험이 빨리 끝났으면 좋겠어요。",
                    sourceText: "如果下雨就好了。希望能有很多錢。希望考試快點結束。",
                    roman: "Bi-ga wasseumyeon jokesseoyo. Don-i manasseumyeon jokesseoyo. Siheom-i ppalli kkeunnasseumyeon jokesseoyo.",
                    learningTarget: {
                        "ko": "A/V-았/었으면 좋겠다",
                        "zh": "希望能.../如果...就好了"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-았/었으면 좋겠다 (願望/假設)",
                        "content": "1. <b>文法重點：</b>表達強烈的願望或與現實相反的期待。<br>2. <b>結構：</b>習慣用過去式詞幹 <span class='hl'>았/었</span> 來強調假設語氣。<br>3. <b>直譯：</b>如果（發生某事）的話，那就太好了。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "왔으면 좋겠어요.", "reading": "wasseumyeon jokesseoyo", "meaning": "希望能下/如果下就好了", "pos": "文法慣用型" },
                        { "word": "돈이", "reading": "don-i", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "많았으면 좋겠어요.", "reading": "manasseumyeon jokesseoyo", "meaning": "希望能有很多", "pos": "文法慣用型" },
                        { "word": "시험이", "reading": "siheom-i", "meaning": "考試", "pos": "名詞+助詞" },
                        { "word": "빨리", "reading": "ppalli", "meaning": "快點", "pos": "副詞" },
                        { "word": "끝났으면 좋겠어요.", "reading": "kkeunnasseumyeon jokesseoyo", "meaning": "希望能結束", "pos": "文法慣用型" }
                    ]
                }
            ]
        },
        {
            title: "9. 理由與原因",
            sentences: [
                {
                    id: 1051,
                    targetText: "배가 아파서 병원에 갔어요. 비가 와서 등산을 안 갔어요. 길이 막혀서 늦었어요。",
                    sourceText: "因為肚子痛去了醫院。因為下雨沒去登山。因為塞車所以遲到了。",
                    roman: "Bae-ga apaseo byeongwon-e gasseoyo. Bi-ga waseo deungsan-eul an gasseoyo. Gir-i makyeoseo neujeosseoyo.",
                    learningTarget: {
                        "ko": "A/V-아/어서",
                        "zh": "因為...所以..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-아/어서 (一般原因)",
                        "content": "1. <b>文法重點：</b>表示一般性的理由或因果關係。<br>2. <b>限制：</b>前面不能加過去式，後面不能接命令句或共動句。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아서 / 其他接어서)。"
                    },
                    segments: [
                        { "word": "배가", "reading": "bae-ga", "meaning": "肚子", "pos": "名詞+助詞" },
                        { "word": "아파서", "reading": "apaseo", "meaning": "因為痛", "pos": "形容詞+連接" },
                        { "word": "병원에", "reading": "byeongwon-e", "meaning": "去醫院", "pos": "目的地" },
                        { "word": "갔어요.", "reading": "gasseoyo", "meaning": "去了", "pos": "動詞(過去)" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "와서", "reading": "waseo", "meaning": "因為下(雨)", "pos": "動詞+連接" },
                        { "word": "등산을", "reading": "deungsan-eul", "meaning": "登山", "pos": "名詞+助詞" },
                        { "word": "안 갔어요.", "reading": "an gasseoyo", "meaning": "沒去", "pos": "否定+動詞" },
                        { "word": "길이", "reading": "gir-i", "meaning": "路", "pos": "名詞+助詞" },
                        { "word": "막혀서", "reading": "makyeoseo", "meaning": "因為堵塞", "pos": "動詞+連接" },
                        { "word": "늦었어요.", "reading": "neujeosseoyo", "meaning": "遲到了", "pos": "動詞(過去)" }
                    ]
                },
                {
                    id: 1052,
                    targetText: "날씨가 좋으니까 산책해요. 추우니까 창문을 닫으세요. 지금 바쁘니까 나중에 전화할게요。",
                    sourceText: "因為天氣好，去散步吧。因為很冷，請關窗戶。因為現在很忙，晚點再打電話。",
                    roman: "Nalssi-ga joeunikka sanchaekaeyo. Chuunikka changmun-eul dadeuseyo. Jigeum bappeunikka najung-e jeonhwahalgeyo.",
                    learningTarget: {
                        "ko": "A/V-(으)니까",
                        "zh": "因為...所以... (命令/提議)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)니까 (主觀原因)",
                        "content": "1. <b>文法重點：</b>表示主觀的理由，常用於建議、命令或個人想法。<br>2. <b>優點：</b>後面<span class='hl'>可以</span>接命令句 (請...) 或共動句 (吧...)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>니까</span>，有尾音接 <span class='hl'>으니까</span>。"
                    },
                    segments: [
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "좋으니까", "reading": "joeunikka", "meaning": "因為好", "pos": "形容詞+連接" },
                        { "word": "산책해요.", "reading": "sanchaekaeyo", "meaning": "散步吧", "pos": "動詞" },
                        { "word": "추우니까", "reading": "chuunikka", "meaning": "因為冷", "pos": "形容詞+連接" },
                        { "word": "창문을", "reading": "changmun-eul", "meaning": "窗戶", "pos": "名詞+助詞" },
                        { "word": "닫으세요.", "reading": "dadeuseyo", "meaning": "請關", "pos": "請求句" },
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "바쁘니까", "reading": "bappeunikka", "meaning": "因為忙", "pos": "形容詞+連接" },
                        { "word": "나중에", "reading": "najung-e", "meaning": "之後", "pos": "時間詞" },
                        { "word": "전화할게요.", "reading": "jeonhwahalgeyo", "meaning": "會打電話", "pos": "動詞" }
                    ]
                },
                {
                    id: 1053,
                    targetText: "감기 때문에 학교에 못 갔어요. 비 때문에 길이 미끄러워요. 외국인이기 때문에 한국어가 서툴러요。",
                    sourceText: "因為感冒沒能去學校。因為下雨路很滑。因為是外國人，韓語說得不好。",
                    roman: "Gamgi ttaemune hakgyo-e mot gasseoyo. Bi ttaemune gir-i mikkeureowoyo. Oegugin-igi ttaemune hangugeo-reul jal mothaeyo.",
                    learningTarget: {
                        "ko": "N 때문에 / V-기 때문에",
                        "zh": "因為 (明確原因)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "N 때문에 / V-기 때문에 (明確原因)",
                        "content": "1. <b>文法重點：</b>表示明確、強烈的原因。<br>2. <b>接續：</b>名詞 ➝ 直接接 <span class='hl'>때문에</span>；動詞/形容詞 ➝ 接 <span class='hl'>기 때문에</span>。<br>3. <b>語氣：</b>比 `아/어서` 更正式或強調理由的必然性。"
                    },
                    segments: [
                        { "word": "감기", "reading": "gamgi", "meaning": "感冒", "pos": "名詞" },
                        { "word": "때문에", "reading": "ttaemune", "meaning": "因為", "pos": "文法助詞" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "目的地" },
                        { "word": "못 갔어요.", "reading": "mot gasseoyo", "meaning": "沒能去", "pos": "否定+動詞" },
                        { "word": "비", "reading": "bi", "meaning": "雨", "pos": "名詞" },
                        { "word": "때문에", "reading": "ttaemune", "meaning": "因為", "pos": "文法助詞" },
                        { "word": "길이", "reading": "gir-i", "meaning": "路", "pos": "名詞+助詞" },
                        { "word": "미끄러워요.", "reading": "mikkeureowoyo", "pos": "形容詞" },
                        { "word": "외국인이기", "reading": "oegugin-igi", "meaning": "是外國人", "pos": "名詞+詞尾" },
                        { "word": "때문에", "reading": "ttaemune", "meaning": "因為", "pos": "文法助詞" },
                        { "word": "한국어를", "reading": "hangugeo-reul", "meaning": "韓語", "pos": "名詞+助詞" },
                        { "word": "잘 못해요.", "reading": "jal mothaeyo", "meaning": "不太會", "pos": "副詞+動詞" }
                    ]
                }
            ]
        },
        {
            title: "10. 請求與協助",
            sentences: [
                {
                    id: 1054,
                    targetText: "창문을 열어 주세요. 저를 좀 도와주세요. 사진을 좀 찍어 주시겠어요？",
                    sourceText: "請幫我開窗戶。請幫幫我。能幫我拍張照嗎？",
                    roman: "Changmun-eul yeoreo juseyo. Jeo-reul jom dowajuseyo. Sajin-eul jom jjigeo jusigesseoyo?",
                    learningTarget: {
                        "ko": "V-아/어 주세요",
                        "zh": "請幫我做..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어 주세요 (請求)",
                        "content": "1. <b>文法重點：</b>請求對方為自己做某事。<br>2. <b>更委婉：</b><span class='hl'>V-아/어 주시겠어요?</span> (能幫我...嗎？) 比 `주세요` 更客氣、更有禮貌。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아 / 其他接어 / 하다接해)。"
                    },
                    segments: [
                        { "word": "창문을", "reading": "changmun-eul", "meaning": "窗戶", "pos": "名詞+助詞" },
                        { "word": "열어 주세요.", "reading": "yeoreo juseyo", "meaning": "請幫我開", "pos": "請求句" },
                        { "word": "저를", "reading": "jeo-reul", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "좀", "reading": "jom", "meaning": "稍微(語氣軟化)", "pos": "副詞" },
                        { "word": "도와주세요.", "reading": "dowajuseyo", "meaning": "請幫忙", "pos": "請求句" },
                        { "word": "사진을", "reading": "sajin-eul", "meaning": "照片", "pos": "名詞+助詞" },
                        { "word": "좀", "reading": "jom", "meaning": "稍微", "pos": "副詞" },
                        { "word": "찍어 주시겠어요?", "reading": "jjigeo jusigesseoyo", "meaning": "能幫我拍嗎", "pos": "委婉請求" }
                    ]
                },
                {
                    id: 1055,
                    targetText: "제가 도와줄게요. 커피를 사 줄게요. 문을 열어 줄까요？",
                    sourceText: "我來幫你吧。我買咖啡請你喝。要幫你開門嗎？",
                    roman: "Je-ga dowajulgeyo. Keopi-reul sa julgeyo. Mun-eul yeoreo julkkayo?",
                    learningTarget: {
                        "ko": "V-아/어 줄게요",
                        "zh": "我幫你做... (提供協助)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어 줄게요 (提供協助)",
                        "content": "1. <b>文法重點：</b>主動表達願意為對方做某事。<br>2. <b>疑問句：</b><span class='hl'>V-아/어 줄까요?</span> 用於詢問對方的意願。<br>3. <b>對象：</b>對長輩要用敬語 <span class='hl'>드리다</span> (例如：도와 드릴게요)。"
                    },
                    segments: [
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "도와줄게요.", "reading": "dowajulgeyo", "meaning": "我來幫你", "pos": "意志句" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "사 줄게요.", "reading": "sa julgeyo", "meaning": "買給你", "pos": "意志句" },
                        { "word": "문을", "reading": "mun-eul", "meaning": "門", "pos": "名詞+助詞" },
                        { "word": "열어 줄까요?", "reading": "yeoreo julkkayo", "meaning": "要幫你開嗎", "pos": "提議疑問句" }
                    ]
                }
            ]
        },
        {
            title: "11. 嘗試新事物與經驗",
            sentences: [
                {
                    id: 1056,
                    targetText: "제주도에 가 봤어요? 불고기를 먹어 봤어요. 한복은 안 입어 봤어요。",
                    sourceText: "你去過濟州島嗎？我吃過韓式烤肉。我沒穿過韓服。",
                    roman: "Jejudo-e ga bwasseoyo? Bulgogi-reul meogeo bwasseoyo. Hanbog-eun an ibeobwasseoyo.",
                    learningTarget: {
                        "ko": "V-아/어 보다",
                        "zh": "經驗：...過"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어 보다 (經驗)",
                        "content": "1. <b>文法重點：</b>使用過去式 <span class='hl'>-아/어 봤어요</span> 表示曾經有過的經驗。<br>2. <b>否定：</b><span class='hl'>안 -아/어 봤어요</span> (沒做過)。<br>3. <b>接續：</b>依母音規則 (가다 ➝ 가 봤어요)。"
                    },
                    segments: [
                        { "word": "제주도에", "reading": "jejudo-e", "meaning": "去濟州島", "pos": "目的地" },
                        { "word": "가", "reading": "ga", "meaning": "去", "pos": "動詞" },
                        { "word": "봤어요?", "reading": "bwasseoyo", "meaning": "試過嗎/有過嗎", "pos": "輔助動詞(過去)" },
                        { "word": "불고기를", "reading": "bulgogi-reul", "meaning": "韓式烤肉", "pos": "名詞+助詞" },
                        { "word": "먹어", "reading": "meogeo", "meaning": "吃", "pos": "動詞" },
                        { "word": "봤어요.", "reading": "bwasseoyo", "meaning": "試過了/有過", "pos": "輔助動詞(過去)" },
                        { "word": "한복은", "reading": "hanbog-eun", "meaning": "韓服", "pos": "名詞+助詞" },
                        { "word": "안", "reading": "an", "meaning": "沒", "pos": "否定副詞" },
                        { "word": "입어", "reading": "ibeo", "meaning": "穿", "pos": "動詞" },
                        { "word": "봤어요.", "reading": "bwasseoyo", "meaning": "試過", "pos": "輔助動詞(過去)" }
                    ]
                },
                {
                    id: 1057,
                    targetText: "이 옷을 입어 보세요. 이 김치를 먹어 보세요. 저기에 가 보세요。",
                    sourceText: "請試穿這件衣服。請嚐嚐看這個泡菜。去那裡看看吧。",
                    roman: "I os-eul ibeo boseyo. I gimchi-reul meogeo boseyo. Jeogi-e ga boseyo.",
                    learningTarget: {
                        "ko": "V-아/어 보다",
                        "zh": "嘗試：試試看"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어 보다 (嘗試)",
                        "content": "1. <b>文法重點：</b>表示嘗試做某事，或建議別人做做看。<br>2. <b>常用搭配：</b><span class='hl'>-아/어 보세요</span> (請試著...)，語氣柔和。<br>3. <b>接續：</b>依母音規則 (입다 ➝ 입어 보세요)。"
                    },
                    segments: [
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "옷을", "reading": "os-eul", "meaning": "衣服", "pos": "名詞+助詞" },
                        { "word": "입어", "reading": "ibeo", "meaning": "穿", "pos": "動詞" },
                        { "word": "보세요.", "reading": "boseyo", "meaning": "請試試", "pos": "輔助動詞(請求)" },
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "김치를", "reading": "gimchi-reul", "meaning": "泡菜", "pos": "名詞+助詞" },
                        { "word": "먹어", "reading": "meogeo", "meaning": "吃", "pos": "動詞" },
                        { "word": "보세요.", "reading": "boseyo", "meaning": "請試試", "pos": "輔助動詞(請求)" },
                        { "word": "저기에", "reading": "jeogi-e", "meaning": "去那裡", "pos": "地點" },
                        { "word": "가", "reading": "ga", "meaning": "去", "pos": "動詞" },
                        { "word": "보세요.", "reading": "boseyo", "meaning": "請試試", "pos": "輔助動詞(請求)" }
                    ]
                }
            ]
        },
        {
            title: "12. 詢問意見與給予建議",
            sentences: [
                {
                    id: 1058,
                    targetText: "내일 같이 영화를 볼까요? 점심에 무엇을 먹을까요? 제가 도와 드릴까요？",
                    sourceText: "我們明天一起去看電影好嗎？午餐要吃什麼呢？我有什麼可以幫您的嗎？",
                    roman: "Naeil gachi yeonghwa-reul bolkkayo? Jeomsim-e mueos-eul meogeulkkayo? Je-ga dowa deurilkkayo?",
                    learningTarget: {
                        "ko": "V-(으)ㄹ까요",
                        "zh": "要不要 / 提議"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ까요? (提議/疑問)",
                        "content": "1. <b>文法重點：</b>詢問對方的意見或提議一起做某事 (Shall we/I?)。<br>2. <b>用法：</b>主詞是「我們」時，是提議；主詞是「我」時，是詢問對方意見。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "볼까요?", "reading": "bolkkayo", "meaning": "要看嗎", "pos": "提議疑問句" },
                        { "word": "점심에", "reading": "jeomsim-e", "meaning": "午餐", "pos": "時間詞" },
                        { "word": "무엇을", "reading": "mueos-eul", "meaning": "什麼", "pos": "疑問詞" },
                        { "word": "먹을까요?", "reading": "meogeulkkayo", "meaning": "要吃嗎", "pos": "提議疑問句" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "도와 드릴까요?", "reading": "dowa deurilkkayo", "meaning": "要幫您嗎(敬語)", "pos": "提議疑問句" }
                    ]
                },
                {
                    id: 1059,
                    targetText: "좀 쉽시다. 우리 같이 갑시다. 여기서 만납시다。",
                    sourceText: "稍微休息一下吧。我們一起去吧。在這裡見面吧。",
                    roman: "Jom swipsida. Uri gachi gapsida. Yeogiseo mannapsida.",
                    learningTarget: {
                        "ko": "V-(으)ㅂ시다",
                        "zh": "我們...吧 (提議)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㅂ시다 (正式提議)",
                        "content": "1. <b>文法重點：</b>表示正式的勸誘句 (Let's...)。<br>2. <b>用法：</b>通常在正式場合或對平輩/晚輩使用。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㅂ시다</span>，有尾音接 <span class='hl'>읍시다</span>。"
                    },
                    segments: [
                        { "word": "좀", "reading": "jom", "meaning": "稍微", "pos": "副詞" },
                        { "word": "쉽시다.", "reading": "swipsida", "meaning": "休息吧", "pos": "勸誘句" },
                        { "word": "우리", "reading": "uri", "meaning": "我們", "pos": "代名詞" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "갑시다.", "reading": "gapsida", "meaning": "去吧", "pos": "勸誘句" },
                        { "word": "여기서", "reading": "yeogiseo", "meaning": "在這裡", "pos": "地點" },
                        { "word": "만납시다.", "reading": "mannapsida", "meaning": "見面吧", "pos": "勸誘句" }
                    ]
                },
                {
                    id: 1060,
                    targetText: "커피 한잔할래요? 주말에 같이 등산 갈래요? 저는 집에서 쉴래요。",
                    sourceText: "要喝杯咖啡嗎？週末要一起去登山嗎？我想在家休息。",
                    roman: "Keopi hanjan hallae-yo? Jumal-e gachi deungsan gallae-yo? Jeo-neun jib-eseo swillae-yo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ래요",
                        "zh": "要不要 / 意願"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ래요 (意願/選擇)",
                        "content": "1. <b>文法重點：</b>詢問對方意願或表達自己意願。<br>2. <b>語氣：</b>比 `(으)ㅂ시다` 柔和且親切，朋友或熟人之間常用。<br>3. <b>答句：</b>表達「我想要做...」的意志。"
                    },
                    segments: [
                        { "word": "커피", "reading": "keopi", "meaning": "咖啡", "pos": "名詞" },
                        { "word": "한잔할래요?", "reading": "hanjan hallae-yo", "meaning": "要喝一杯嗎", "pos": "意願疑問句" },
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "등산", "reading": "deungsan", "meaning": "登山", "pos": "名詞" },
                        { "word": "갈래요?", "reading": "gallae-yo", "meaning": "要去嗎", "pos": "意願疑問句" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "집에서", "reading": "jib-eseo", "meaning": "在家", "pos": "地點" },
                        { "word": "쉴래요.", "reading": "swillae-yo", "meaning": "想要休息", "pos": "意志句" }
                    ]
                },
                {
                    id: 1061,
                    targetText: "주문하시겠어요? 커피를 더 드시겠어요? 같이 가시겠어요?",
                    sourceText: "要點餐嗎？要再來點咖啡嗎？要一起去嗎？",
                    roman: "Jumun hasigesseoyo? Keopi-reul deo deusigesseoyo? Gachi gasigesseoyo?",
                    learningTarget: {
                        "ko": "V-(으)시겠어요",
                        "zh": "您要...嗎？(禮貌詢問)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)시겠어요? (禮貌詢問)",
                        "content": "1. <b>文法重點：</b>極度禮貌地詢問對方意願。<br>2. <b>結構：</b><span class='hl'>시</span> (敬語) + <span class='hl'>겠</span> (意志) + <span class='hl'>어요</span>。<br>3. <b>情境：</b>服務業對客人，或對長輩使用。"
                    },
                    segments: [
                        { "word": "주문", "reading": "jumun", "meaning": "點餐", "pos": "名詞" },
                        { "word": "하시겠어요?", "reading": "hasigesseoyo", "meaning": "您要...嗎", "pos": "敬語疑問句" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "더", "reading": "deo", "meaning": "再/更", "pos": "副詞" },
                        { "word": "드시겠어요?", "reading": "deusigesseoyo", "meaning": "您要喝嗎", "pos": "敬語疑問句" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "가시겠어요?", "reading": "gasigesseoyo", "meaning": "您要去嗎", "pos": "敬語疑問句" }
                    ]
                }
            ]
        },
        {
            title: "13. 意圖與計畫",
            sentences: [
                {
                    id: 1062,
                    targetText: "열심히 공부하겠어요. 제가 먼저 가겠습니다. 잘 먹겠습니다。",
                    sourceText: "我會努力唸書的。我要先走了。我會開動的(會好好吃的)。",
                    roman: "Yeolsimhi gongbuhagesseoyo. Je-ga meonjeo gagesseumnida. Jal meokgesseumnida.",
                    learningTarget: {
                        "ko": "V-겠어요",
                        "zh": "我要/會... (意志)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-겠어요 (意志/決心)",
                        "content": "1. <b>文法重點：</b>表達說話者強烈的意志或決心。<br>2. <b>語氣：</b>比 `(으)ㄹ게요` 更正式、堅定。<br>3. <b>慣用：</b><span class='hl'>잘 먹겠습니다</span> (我要開動了) 是常見的慣用表達。"
                    },
                    segments: [
                        { "word": "열심히", "reading": "yeolsimhi", "meaning": "努力地", "pos": "副詞" },
                        { "word": "공부하겠어요.", "reading": "gongbuhagesseoyo", "meaning": "會唸書", "pos": "意志句" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "먼저", "reading": "meonjeo", "meaning": "先", "pos": "副詞" },
                        { "word": "가겠습니다.", "reading": "gagesseumnida", "meaning": "要走了", "pos": "意志句(格式體)" },
                        { "word": "잘", "reading": "jal", "meaning": "好好的", "pos": "副詞" },
                        { "word": "먹겠습니다.", "reading": "meokgesseumnida", "meaning": "會吃(開動了)", "pos": "意志句(格式體)" }
                    ]
                },
                {
                    id: 1063,
                    targetText: "나중에 전화할게요. 제가 도와줄게요. 기다릴게요。",
                    sourceText: "晚點再打電話給你。我來幫你。我會等你的。",
                    roman: "Najung-e jeonhwahalgeyo. Je-ga dowajulgeyo. Gidarilgeyo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ게요",
                        "zh": "我會 (承諾/意願)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ게요 (承諾/意願)",
                        "content": "1. <b>文法重點：</b>表達對聽話者的承諾，或當下的決定。<br>2. <b>限制：</b>主詞必須是 <span class='hl'>我 (저/나)</span>。<br>3. <b>區別：</b>強調「約定」或「這件事與你有關」。"
                    },
                    segments: [
                        { "word": "나중에", "reading": "najung-e", "meaning": "之後/晚點", "pos": "時間詞" },
                        { "word": "전화할게요.", "reading": "jeonhwahalgeyo", "meaning": "會打電話", "pos": "承諾句" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "도와줄게요.", "reading": "dowajulgeyo", "meaning": "會幫你", "pos": "承諾句" },
                        { "word": "기다릴게요.", "reading": "gidarilgeyo", "meaning": "會等你", "pos": "承諾句" }
                    ]
                },
                {
                    id: 1064,
                    targetText: "저는 커피를 마실래요. 오늘 안 나갈래요. 여기에 앉을래요。",
                    sourceText: "我要喝咖啡。我今天不出門。我要坐這。",
                    roman: "Jeo-neun keopi-reul masillae-yo. Oneul an nagallae-yo. Yeogi-e anjeullae-yo.",
                    learningTarget: {
                        "ko": "V-(으)ㄹ래요",
                        "zh": "我要... (個人選擇)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)ㄹ래요 (個人選擇)",
                        "content": "1. <b>文法重點：</b>表達個人的 <span class='hl'>選擇或意願</span>。<br>2. <b>語氣：</b>比較隨意、親切，用於口語中表達「我想選這個」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ래요</span>，有尾音接 <span class='hl'>을래요</span>。"
                    },
                    segments: [
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "커피를", "reading": "keopi-reul", "meaning": "咖啡", "pos": "名詞+助詞" },
                        { "word": "마실래요.", "reading": "masillae-yo", "meaning": "要喝", "pos": "意志句" },
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "안", "reading": "an", "meaning": "不", "pos": "否定副詞" },
                        { "word": "나갈래요.", "reading": "nagallae-yo", "meaning": "要出去", "pos": "意志句" },
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "앉을래요.", "reading": "anjeullae-yo", "meaning": "要坐", "pos": "意志句" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "14. 背景知識與說明",
            sentences: [
                {
                    id: 1065,
                    targetText: "시장에 가는데 뭐 필요한 거 있어요? 날씨가 좋은데 산책할까요? 질문이 있는데 물어봐도 돼요?",
                    sourceText: "我要去市場，有需要什麼嗎？天氣很好，要不要去散步？我有問題，可以問嗎？",
                    roman: "Sijang-e ganeunde mwo piryohan geo isseoyo? Nalssi-ga joeunde sanchaekalkkayo? Jilmun-i inneunde mureobwado doeyo?",
                    learningTarget: {
                        "ko": "A/V-(으)ㄴ/는데",
                        "zh": "背景說明"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)ㄴ/는데 (背景說明)",
                        "content": "1. <b>文法重點：</b>先說明背景情況，再提出建議、請求或問題。<br>2. <b>語氣：</b>這是一種委婉的開場白。<br>3. <b>接續：</b>動詞接 <span class='hl'>는데</span>；形容詞接 <span class='hl'>(으)ㄴ데</span>。"
                    },
                    segments: [
                        { "word": "시장에", "reading": "sijang-e", "meaning": "去市場", "pos": "目的地" },
                        { "word": "가는데", "reading": "ganeunde", "meaning": "要去...(背景)", "pos": "動詞+連接" },
                        { "word": "뭐", "reading": "mwo", "meaning": "什麼", "pos": "疑問詞" },
                        { "word": "필요한 거", "reading": "piryohan geo", "meaning": "需要的東西", "pos": "名詞片語" },
                        { "word": "있어요?", "reading": "isseoyo", "pos": "形容詞" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "좋은데", "reading": "joeunde", "meaning": "很好...(背景)", "pos": "形容詞+連接" },
                        { "word": "산책할까요?", "reading": "sanchaekalkkayo", "meaning": "要散步嗎", "pos": "提議疑問句" },
                        { "word": "질문이", "reading": "jilmun-i", "meaning": "問題", "pos": "名詞+助詞" },
                        { "word": "있는데", "reading": "inneunde", "meaning": "有...(背景)", "pos": "形容詞+連接" },
                        { "word": "물어봐도 돼요?", "reading": "mureobwado doeyo", "meaning": "可以問嗎", "pos": "許可疑問句" }
                    ]
                },
                {
                    id: 1066,
                    targetText: "집에 가니까 아무도 없었어요. 일어나니까 9시였어요. 학교에 가니까 문이 닫혀 있었어요。",
                    sourceText: "回到家一看，一個人都沒有。起床一看，已經9點了。去學校一看，門關著。",
                    roman: "Jib-e ganikka amudo eopseosseoyo. Ireonanikka ahopsiyeosseoyo. Hakgyo-e ganikka mun-i dachyeo isseosseoyo.",
                    learningTarget: {
                        "ko": "V-(으)니까",
                        "zh": "發現/結果"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)니까 (發現/結果)",
                        "content": "1. <b>文法重點：</b>表示做完前一個動作後，<span class='hl'>發現</span>了後面的事實。<br>2. <b>語義：</b>「我做了A，結果發現B」。表示「發現的契機」。<br>3. <b>時態：</b>前面的動詞通常用現在式，後面的發現用過去式。"
                    },
                    segments: [
                        { "word": "집에", "reading": "jib-e", "meaning": "回家", "pos": "目的地" },
                        { "word": "가니까", "reading": "ganikka", "meaning": "去了一看(發現)", "pos": "動詞+連接" },
                        { "word": "아무도", "reading": "amudo", "meaning": "誰都/任何人", "pos": "代名詞" },
                        { "word": "없었어요.", "reading": "eopseosseoyo", "meaning": "沒有/不在", "pos": "形容詞(過去)" },
                        { "word": "일어나니까", "reading": "ireonanikka", "meaning": "起床一看(發現)", "pos": "動詞+連接" },
                        { "word": "9시였어요.", "reading": "ahopsiyeosseoyo", "meaning": "是9點了", "pos": "名詞+過去語尾" },
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "目的地" },
                        { "word": "가니까", "reading": "ganikka", "meaning": "去了一看(發現)", "pos": "動詞+連接" },
                        { "word": "문이", "reading": "mun-i", "meaning": "門", "pos": "名詞+助詞" },
                        { "word": "닫혀 있었어요.", "reading": "dachyeo isseosseoyo", "meaning": "關著", "pos": "被動狀態" }
                    ]
                }
            ]
        },
        {
            title: "16. 條件與假設",
            sentences: [
                {
                    id: 1067,
                    targetText: "비가 오면 집에 있어요. 시간이 있으면 놀러 오세요. 너무 매우면 먹지 마세요。",
                    sourceText: "如果下雨，我就在家。如果有時間，請來玩。如果太辣，請不要吃。",
                    roman: "Bi-ga omyeon jib-e isseoyo. Sigan-i isseumyeon nolleo oseyo. Neomu maeumyeon meokji maseyo.",
                    learningTarget: {
                        "ko": "A/V-(으)면",
                        "zh": "如果 / 假設"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)면 (如果...)",
                        "content": "1. <b>文法重點：</b>表示條件或假設的情況。<br>2. <b>用法：</b>既可以表示「如果（假設）」，也可以表示「當...的時候（習慣性條件）」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>면</span>，有尾音接 <span class='hl'>으면</span>。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오면", "reading": "omyeon", "meaning": "如果下(雨)", "pos": "動詞+條件" },
                        { "word": "집에", "reading": "jib-e", "meaning": "在家", "pos": "地點" },
                        { "word": "있어요.", "reading": "isseoyo", "meaning": "在", "pos": "形容詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "있으면", "reading": "isseumyeon", "meaning": "如果有", "pos": "形容詞+條件" },
                        { "word": "놀러 오세요.", "reading": "nolleo oseyo", "meaning": "請來玩", "pos": "動詞片語" },
                        { "word": "너무", "reading": "neomu", "meaning": "太", "pos": "副詞" },
                        { "word": "매우면", "reading": "maeumyeon", "meaning": "如果辣", "pos": "形容詞+條件" },
                        { "word": "먹지 마세요.", "reading": "meokji maseyo", "meaning": "請不要吃", "pos": "禁止句" }
                    ]
                },
                {
                    id: 1068,
                    targetText: "한국에 가려면 돈을 모으세요. 살을 빼려면 운동해야 해요. 친구를 만나려면 카페에 가세요。",
                    sourceText: "如果想去韓國，請存錢。如果想減肥，必須運動。如果想見朋友，請去咖啡廳。",
                    roman: "Hangug-e garyeomyeon don-eul moeuseyo. Sar-eul ppaeryeomyeon undonghaeya haeyo. Chingu-reul mannaryeomyeon kape-e gaseyo.",
                    learningTarget: {
                        "ko": "V-(으)려면",
                        "zh": "如果想要..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-(으)려면 (意圖假設)",
                        "content": "1. <b>文法重點：</b>表示「如果意圖做某事...」。<br>2. <b>來源：</b>它是 `(으)려고 하면` 的縮略形。<br>3. <b>搭配：</b>後句常接建議 (하세요) 或義務 (아야 해요)。"
                    },
                    segments: [
                        { "word": "한국에", "reading": "hangug-e", "meaning": "去韓國", "pos": "目的地" },
                        { "word": "가려면", "reading": "garyeomyeon", "meaning": "如果想去", "pos": "意圖假設" },
                        { "word": "돈을", "reading": "don-eul", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "모으세요.", "reading": "moeuseyo", "meaning": "請存/收集", "pos": "請求句" },
                        { "word": "살을", "reading": "sar-eul", "meaning": "體重/肉", "pos": "名詞+助詞" },
                        { "word": "빼려면", "reading": "ppaeryeomyeon", "meaning": "如果想減", "pos": "意圖假設" },
                        { "word": "운동해야 해요.", "reading": "undonghaeya haeyo", "meaning": "必須運動", "pos": "義務句" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만나려면", "reading": "mannaryeomyeon", "meaning": "如果想見", "pos": "意圖假設" },
                        { "word": "카페에", "reading": "kape-e", "meaning": "去咖啡廳", "pos": "目的地" },
                        { "word": "가세요.", "reading": "gaseyo", "meaning": "請去", "pos": "請求句" }
                    ]
                },
                {
                    id: 1069,
                    targetText: "비가 와도 등산을 갈 거예요. 바빠도 밥은 먹어야 해요. 배워도 어려워요。",
                    sourceText: "即使下雨也要去登山。即使忙也要吃飯。即使學了也很難。",
                    roman: "Bi-ga wado deungsan-eul gal geoyeyo. Bappado bab-eun meogeoya haeyo. Baewodo eoryeowoyo.",
                    learningTarget: {
                        "ko": "A/V-아/어도",
                        "zh": "即使...也..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-아/어도 (讓步假設)",
                        "content": "1. <b>文法重點：</b>表示讓步，即使前面的情況發生，後面的結果也不會改變。<br>2. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아도 / 其他接어도 / 하다接해도)。<br>3. <b>語氣：</b>強調意志堅定或情況無奈。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "와도", "reading": "wado", "meaning": "即使下", "pos": "動詞+讓步" },
                        { "word": "등산을", "reading": "deungsan-eul", "meaning": "登山", "pos": "名詞+助詞" },
                        { "word": "갈 거예요.", "reading": "gal geoyeyo", "meaning": "會去", "pos": "未來式" },
                        { "word": "바빠도", "reading": "bappado", "meaning": "即使忙", "pos": "形容詞+讓步" },
                        { "word": "밥은", "reading": "bab-eun", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹어야 해요.", "reading": "meogeoya haeyo", "meaning": "必須吃", "pos": "義務句" },
                        { "word": "배워도", "reading": "baewodo", "meaning": "即使學了", "pos": "動詞+讓步" },
                        { "word": "어려워요.", "reading": "eoryeowoyo", "meaning": "難", "pos": "形容詞" }
                    ]
                }
            ]
        },
        {
            title: "17. 推測",
            sentences: [
                {
                    id: 1070,
                    targetText: "피곤하겠어요. 그 영화는 재미있겠어요. 선물을 받아서 좋겠어요。",
                    sourceText: "你看起來很累(一定很累吧)。那部電影應該很有趣。收到禮物一定很開心。",
                    roman: "Pigonhagesseoyo. Geu yeonghwa-neun jaemiitgesseoyo. Seonmur-eul badaseo jokenneoyo.",
                    learningTarget: {
                        "ko": "V/A-겠어요",
                        "zh": "一定/應該 (主觀推測)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-겠어요 (推測)",
                        "content": "1. <b>文法重點：</b>表示說話者看到當下情況後的「主觀推測」或「情感共鳴」。<br>2. <b>語氣：</b>常用於同理對方的心情（例如：你一定很累吧）。<br>3. <b>接續：</b>直接接在語幹後。"
                    },
                    segments: [
                        { "word": "피곤하겠어요.", "reading": "pigonhagesseoyo", "meaning": "一定很累吧", "pos": "形容詞+推測" },
                        { "word": "그", "reading": "geu", "meaning": "那", "pos": "冠形詞" },
                        { "word": "영화는", "reading": "yeonghwa-neun", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "재미있겠어요.", "reading": "jaemiitgesseoyo", "meaning": "應該很有趣", "pos": "形容詞+推測" },
                        { "word": "선물을", "reading": "seonmur-eul", "meaning": "禮物", "pos": "名詞+助詞" },
                        { "word": "받아서", "reading": "badaseo", "meaning": "因為收到", "pos": "動詞+連接" },
                        { "word": "좋겠어요.", "reading": "jokenneoyo", "meaning": "一定很開心吧", "pos": "形容詞+推測" }
                    ]
                },
                {
                    id: 1071,
                    targetText: "내일은 비가 올 거예요. 친구는 지금 집에 있을 거예요. 이 옷이 비쌀 거예요。",
                    sourceText: "明天可能會下雨。朋友現在可能在家。這件衣服可能會貴。",
                    roman: "Naeir-eun bi-ga ol geoyeyo. Chingu-neun jigeum jib-e isseul geoyeyo. I os-i bissal geoyeyo.",
                    learningTarget: {
                        "ko": "V/A-(으)ㄹ 거예요",
                        "zh": "可能/應該會 (機率推測)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)ㄹ 거예요 (推測)",
                        "content": "1. <b>文法重點：</b>表示基於知識或經驗的「機率性推測」。<br>2. <b>區別：</b>當主詞是第三人稱或事物時，表示推測，而非未來計畫。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ 거예요</span>，有尾音接 <span class='hl'>을 거예요</span>。"
                    },
                    segments: [
                        { "word": "내일은", "reading": "naeir-e", "meaning": "明天", "pos": "時間詞+助詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "올 거예요.", "reading": "ol geoyeyo", "meaning": "可能會下", "pos": "推測" },
                        { "word": "친구는", "reading": "chingu-neun", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "在家", "pos": "地點" },
                        { "word": "있을 거예요.", "reading": "isseul geoyeyo", "meaning": "應該在", "pos": "推測" },
                        { "word": "이 옷이", "reading": "i os-i", "meaning": "這件衣服", "pos": "名詞+助詞" },
                        { "word": "비쌀 거예요.", "reading": "bissal geoyeyo", "meaning": "可能會貴", "pos": "推測" }
                    ]
                },
                {
                    id: 1072,
                    targetText: "내일 비가 올까요? 그 사람이 올까요? 이 김치가 매울까요?",
                    sourceText: "明天會下雨嗎？那個人會來嗎？這個泡菜會辣嗎？",
                    roman: "Naeil bi-ga olkkayo? Geu saram-i olkkayo? I gimchi-ga maeulkkayo?",
                    learningTarget: {
                        "ko": "V/A-(으)ㄹ까요",
                        "zh": "你覺得...嗎？(推測疑問)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)ㄹ까요? (推測疑問)",
                        "content": "1. <b>文法重點：</b>詢問對方對於某件事的推測或看法 (Do you think...?)。<br>2. <b>用法：</b>與「提議」不同，這裡主詞通常是第三人稱或事物。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。"
                    },
                    segments: [
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "올까요?", "reading": "olkkayo", "meaning": "會下嗎", "pos": "推測疑問句" },
                        { "word": "그 사람이", "reading": "geu saram-i", "meaning": "那個人", "pos": "名詞+助詞" },
                        { "word": "올까요?", "reading": "olkkayo", "meaning": "會來嗎", "pos": "推測疑問句" },
                        { "word": "이 김치가", "reading": "i gimchi-ga", "meaning": "這個泡菜", "pos": "名詞+助詞" },
                        { "word": "매울까요?", "reading": "maeulkkayo", "meaning": "會辣嗎", "pos": "推測疑問句" }
                    ]
                },
                {
                    id: 1073,
                    targetText: "비가 오는 것 같아요. 저 사람은 착한 것 같아요. 벌써 집에 간 것 같아요。",
                    sourceText: "好像在下雨。那個人好像很善良。好像已經回家了。",
                    roman: "Bi-ga oneun geot gatayo. Jeo saram-eun chakan geot gatayo. Beolsseo jib-e gan geot gatayo.",
                    learningTarget: {
                        "ko": "V/A-(으)ㄴ/는/(으)ㄹ 것 같다",
                        "zh": "好像 / 似乎"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-(으)ㄴ/는/(으)ㄹ 것 같다 (推測)",
                        "content": "1. <b>文法重點：</b>表示不確定的推測或委婉的意見。<br>2. <b>接續(重要)：</b><br>• 動詞(現在)：接 <span class='hl'>는 것 같다</span> (오는 것 같아요)。<br>• 動詞(過去)：接 <span class='hl'>(으)ㄴ 것 같다</span> (간 것 같아요)。<br>• 形容詞(現在)：接 <span class='hl'>(으)ㄴ 것 같다</span> (착한 것 같아요)。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는 것 같아요.", "reading": "oneun geot gatayo", "meaning": "好像在下", "pos": "推測(動詞現在)" },
                        { "word": "저 사람은", "reading": "jeo saram-eun", "meaning": "那個人", "pos": "名詞+助詞" },
                        { "word": "착한 것 같아요.", "reading": "chakan geot gatayo", "meaning": "好像很善良", "pos": "推測(形容詞)" },
                        { "word": "벌써", "reading": "beolsseo", "meaning": "已經", "pos": "副詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "回家", "pos": "目的地" },
                        { "word": "간 것 같아요.", "reading": "gan geot gatayo", "meaning": "好像去了", "pos": "推測(動詞過去)" }
                    ]
                }
            ]
        },
        {
            title: "18. 句子中詞語形態的轉變",
            sentences: [
                {
                    id: 1074,
                    targetText: "이것은 어제 읽은 책이에요. 저분은 지금 노래하는 사람이에요. 내일 할 일이 많아요。",
                    sourceText: "這是昨天讀的書。那位是現在正在唱歌的人。有很多明天要做的事。",
                    roman: "Igeos-eun eoje ilgeun chaeg-ieyo. Jeobun-eun jigeum noraehaneun saram-ieyo. Naeil hal ir-i manayo.",
                    learningTarget: {
                        "ko": "V-(으)ㄴ/는/(으)ㄹ N",
                        "zh": "動詞修飾名詞 (時態)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "冠形詞形 (動詞修飾名詞)",
                        "content": "1. <b>文法重點：</b>將動詞轉變為修飾名詞的形態 (做...的N)。<br>2. <b>時態變化：</b><br>• <b>過去：</b>V-<span class='hl'>(으)ㄴ</span> (읽은 책)。<br>• <b>現在：</b>V-<span class='hl'>는</span> (노래하는 사람)。<br>• <b>未來：</b>V-<span class='hl'>(으)ㄹ</span> (할 일)。"
                    },
                    segments: [
                        { "word": "이것은", "reading": "igeos-eun", "meaning": "這個", "pos": "代名詞+助詞" },
                        { "word": "어제", "reading": "eoje", "meaning": "昨天", "pos": "時間詞" },
                        { "word": "읽은", "reading": "ilgeun", "meaning": "讀過的", "pos": "動詞修飾形" },
                        { "word": "책이에요.", "reading": "chaeg-ieyo", "meaning": "是書", "pos": "名詞+語尾" },
                        { "word": "저분은", "reading": "jeobun-eun", "meaning": "那位", "pos": "代名詞+助詞" },
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "노래하는", "reading": "noraehaneun", "meaning": "唱歌的", "pos": "動詞修飾形" },
                        { "word": "사람이에요.", "reading": "saram-ieyo", "meaning": "是人", "pos": "名詞+語尾" },
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "할", "reading": "hal", "meaning": "要做的", "pos": "動詞修飾形" },
                        { "word": "일이", "reading": "ir-i", "meaning": "事情", "pos": "名詞+助詞" },
                        { "word": "많아요.", "reading": "manayo", "meaning": "很多", "pos": "形容詞" }
                    ]
                },
                {
                    id: 1075,
                    targetText: "오늘 날씨가 추워요. 저 꽃이 예뻐요. 맛있는 음식을 먹어요。",
                    sourceText: "今天天氣很冷。那朵花很漂亮。吃好吃的食物。",
                    roman: "Oneul nalssi-ga chuwoyo. Jeo kkoch-i yeppeoyo. Masinneun eumsig-eul meogeoyo.",
                    learningTarget: {
                        "ko": "A-(으)ㄴ N / A-는 N",
                        "zh": "形容詞修飾名詞"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "形容詞修飾名詞",
                        "content": "1. <b>文法重點：</b>形容詞修飾名詞時 (漂亮的、冷的)，需改變形態。<br>2. <b>接續：</b>無尾音接 <span class='hl'>ㄴ</span> (예쁜)，有尾音接 <span class='hl'>은</span> (작은)。<br>3. <b>例外：</b><span class='hl'>있다/없다</span> 系列形容詞接 <span class='hl'>는</span> (맛있는)。"
                    },
                    segments: [
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "추워요.", "reading": "chuwoyo", "meaning": "冷", "pos": "形容詞" },
                        { "word": "저", "reading": "jeo", "meaning": "那", "pos": "冠形詞" },
                        { "word": "꽃이", "reading": "kkochi", "meaning": "花", "pos": "名詞+助詞" },
                        { "word": "예뻐요.", "reading": "yeppeoyo", "meaning": "漂亮", "pos": "形容詞" },
                        { "word": "맛있는", "reading": "masinneun", "meaning": "好吃的", "pos": "形容詞修飾形" },
                        { "word": "음식을", "reading": "eumsig-eul", "meaning": "食物", "pos": "名詞+助詞" },
                        { "word": "먹어요.", "reading": "meogeoyo", "meaning": "吃", "pos": "動詞" }
                    ]
                },
                {
                    id: 1076,
                    targetText: "한국어를 공부하기가 재미있어요. 일찍 일어나기가 힘들어요. 제 취미는 음악 듣기예요。",
                    sourceText: "學韓語很有趣。早起很累。我的興趣是聽音樂。",
                    roman: "Hangugeo-reul gongbuhagi-ga jaemiisseoyo. Iljjik ireonagi-ga himdeureoyo. Je chwimi-neun eumak deutgi-yeyo.",
                    learningTarget: {
                        "ko": "V-기",
                        "zh": "動詞名詞化"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-기 (動詞名詞化)",
                        "content": "1. <b>文法重點：</b>將動詞轉變為名詞 (<span class='hl'>做...這件事</span>)。<br>2. <b>用法：</b>常當作句子的主詞，搭配形容詞 (如：...很難、...很有趣)。<br>3. <b>接續：</b>直接接在語幹後 (공부하다 ➝ 공부하기)。"
                    },
                    segments: [
                        { "word": "한국어를", "reading": "hangugeo-reul", "meaning": "韓語", "pos": "名詞+助詞" },
                        { "word": "공부하기가", "reading": "gongbuhagi-ga", "meaning": "唸書這件事", "pos": "名詞化+助詞" },
                        { "word": "재미있어요.", "reading": "jaemiisseoyo", "meaning": "有趣", "pos": "形容詞" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早", "pos": "副詞" },
                        { "word": "일어나기가", "reading": "ireonagi-ga", "meaning": "起床這件事", "pos": "名詞化+助詞" },
                        { "word": "힘들어요.", "reading": "himdeureoyo", "meaning": "累/辛苦", "pos": "形容詞" },
                        { "word": "제", "reading": "je", "meaning": "我的", "pos": "代名詞" },
                        { "word": "취미는", "reading": "chwimi-neun", "meaning": "興趣", "pos": "名詞+助詞" },
                        { "word": "음악", "reading": "eumak", "meaning": "音樂", "pos": "名詞" },
                        { "word": "듣기예요.", "reading": "deutgi-yeyo", "meaning": "是聽", "pos": "名詞化+語尾" }
                    ]
                },
                {
                    id: 1077,
                    targetText: "머리를 짧게 잘라 주세요. 아이들이 즐겁게 놀아요. 크게 말해 주세요。",
                    sourceText: "請把頭髮剪短。孩子們開心地玩耍。請大聲點說。",
                    roman: "Meori-reul jjalge jalla juseyo. Aideur-i jeulgeopge norayo. Keuge malhae juseyo.",
                    learningTarget: {
                        "ko": "A-게",
                        "zh": "副詞化 (...地)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A-게 (副詞化)",
                        "content": "1. <b>文法重點：</b>將形容詞變為副詞，用來修飾後面的動詞 (剪得短、玩得開心)。<br>2. <b>接續：</b>直接接在形容詞語幹後 (짧다 ➝ 짧게)。"
                    },
                    segments: [
                        { "word": "머리를", "reading": "meori-reul", "meaning": "頭髮", "pos": "名詞+助詞" },
                        { "word": "짧게", "reading": "jjalge", "meaning": "短地", "pos": "副詞化" },
                        { "word": "잘라 주세요.", "reading": "jalla juseyo", "meaning": "請剪", "pos": "請求句" },
                        { "word": "아이들이", "reading": "aideur-i", "meaning": "孩子們", "pos": "名詞+助詞" },
                        { "word": "즐겁게", "reading": "jeulgeopge", "meaning": "開心地/快樂地", "pos": "副詞化" },
                        { "word": "놀아요.", "reading": "norayo", "meaning": "玩", "pos": "動詞" },
                        { "word": "크게", "reading": "keuge", "meaning": "大聲地", "pos": "副詞化" },
                        { "word": "말해 주세요.", "reading": "malhae juseyo", "meaning": "請說", "pos": "請求句" }
                    ]
                }
            ]
        },
        {
            title: "19. 狀態表達",
            sentences: [
                {
                    id: 1078,
                    targetText: "아이들은 사탕을 좋아해요. 친구가 성적이 안 좋아서 슬퍼해요. 무서워하지 마세요。",
                    sourceText: "孩子們喜歡糖果。朋友因為成績不好而難過。請不要害怕。",
                    roman: "Aideur-eun satang-eul joahaeyo. Chingu-ga seongjeog-i an joaseo seulpeohaeyo. Museowohaji maseyo.",
                    learningTarget: {
                        "ko": "A-아/어하다",
                        "zh": "心情動詞化"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A-아/어하다 (心情動詞化)",
                        "content": "1. <b>文法重點：</b>將表達心情的「形容詞」變成「動詞」。<br>2. <b>用法：</b><br>• 形容詞 (슬프다)：主詞通常是「我」。<br>• 動詞化 (슬퍼하다)：主詞通常是 <span class='hl'>第三人稱</span> (他/朋友)，且可以接受詞。"
                    },
                    segments: [
                        { "word": "아이들은", "reading": "aideur-eun", "meaning": "孩子們", "pos": "名詞+助詞" },
                        { "word": "사탕을", "reading": "satang-eul", "meaning": "糖果", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" },
                        { "word": "친구가", "reading": "chingu-ga", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "성적이", "reading": "seongjeog-i", "meaning": "成績", "pos": "名詞+助詞" },
                        { "word": "안 좋아서", "reading": "an joaseo", "meaning": "因為不好", "pos": "形容詞+連接" },
                        { "word": "슬퍼해요.", "reading": "seulpeohaeyo", "meaning": "感到傷心", "pos": "動詞" },
                        { "word": "무서워하지 마세요.", "reading": "museowohaji maseyo", "meaning": "請不要害怕", "pos": "禁止句" }
                    ]
                },
                {
                    id: 1079,
                    targetText: "저 여자는 치마를 입고 있어요. 안경을 쓰고 있어요. 구두를 신고 있어요。",
                    sourceText: "那個女生穿著裙子。戴著眼鏡。穿著皮鞋。",
                    roman: "Jeo yeoja-neun chima-reul ipgo isseoyo. Angyeong-eul sseugo isseoyo. Gudu-reul singo isseoyo.",
                    learningTarget: {
                        "ko": "V-고 있다",
                        "zh": "狀態持續 (穿戴)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-고 있다 (狀態持續)",
                        "content": "1. <b>文法重點：</b>表示動作完成後，<span class='hl'>結果狀態</span> 的持續。<br>2. <b>用法：</b>專用於「穿戴」類動詞 (입다, 쓰다, 신다, 타다)。<br>3. <b>區別：</b>強調的是「身上穿著的狀態」。"
                    },
                    segments: [
                        { "word": "저", "reading": "jeo", "meaning": "那", "pos": "冠形詞" },
                        { "word": "여자는", "reading": "yeoja-neun", "meaning": "女生", "pos": "名詞+助詞" },
                        { "word": "치마를", "reading": "chima-reul", "meaning": "裙子", "pos": "名詞+助詞" },
                        { "word": "입고 있어요.", "reading": "ipgo isseoyo", "meaning": "穿著", "pos": "狀態持續" },
                        { "word": "안경을", "reading": "angyeong-eul", "meaning": "眼鏡", "pos": "名詞+助詞" },
                        { "word": "쓰고 있어요.", "reading": "sseugo isseoyo", "meaning": "戴著", "pos": "狀態持續" },
                        { "word": "구두를", "reading": "gudu-reul", "meaning": "皮鞋", "pos": "名詞+助詞" },
                        { "word": "신고 있어요.", "reading": "singo isseoyo", "meaning": "穿著(鞋)", "pos": "狀態持續" }
                    ]
                },
                {
                    id: 1080,
                    targetText: "학생들이 앉아 있어요. 문이 열려 있어요. 꽃이 피어 있어요。",
                    sourceText: "學生們坐著。門開著。花開著。",
                    roman: "Haksaengdeur-i anja isseoyo. Mun-i yeollyeo isseoyo. Kkoch-i pieo isseoyo.",
                    learningTarget: {
                        "ko": "V-아/어 있다",
                        "zh": "狀態持續 (靜止)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-아/어 있다 (狀態持續)",
                        "content": "1. <b>文法重點：</b>表示動作已經結束，但其 <span class='hl'>靜止狀態</span> 仍保留下來。<br>2. <b>限制：</b>只能用於自動詞 (如 앉다, 서다, 피다)。<br>3. <b>比較：</b>`고 있다` 是動作進行中，`아/어 있다` 是動作結束後的靜止狀態。"
                    },
                    segments: [
                        { "word": "학생들이", "reading": "haksaengdeur-i", "meaning": "學生們", "pos": "名詞+助詞" },
                        { "word": "앉아 있어요.", "reading": "anja isseoyo", "meaning": "坐著", "pos": "狀態持續" },
                        { "word": "문이", "reading": "mun-i", "meaning": "門", "pos": "名詞+助詞" },
                        { "word": "열려 있어요.", "reading": "yeollyeo isseoyo", "meaning": "開著", "pos": "狀態持續" },
                        { "word": "꽃이", "reading": "kkochi", "meaning": "花", "pos": "名詞+助詞" },
                        { "word": "피어 있어요.", "reading": "pieo isseoyo", "meaning": "開著", "pos": "狀態持續" }
                    ]
                },
                {
                    id: 1081,
                    targetText: "날씨가 추워졌어요. 얼굴이 빨개졌어요. 청소를 해서 깨끗해졌어요。",
                    sourceText: "天氣變冷了。臉變紅了。打掃之後變得乾淨了。",
                    roman: "Nalssi-ga chuwojyeosseoyo. Eolgur-i ppalgaejyeosseoyo. Cheongso-reul haeseo kkaekkeuthaejyeosseoyo.",
                    learningTarget: {
                        "ko": "A-아/어지다",
                        "zh": "狀態變化 (變得...)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A-아/어지다 (狀態變化)",
                        "content": "1. <b>文法重點：</b>表示狀態的變化過程。<br>2. <b>接續：</b>接在形容詞後 (춥다 ➝ 추워지다)。<br>3. <b>時態：</b>因為變化通常已經發生，所以常用過去式 <span class='hl'>-아/어졌어요</span>。"
                    },
                    segments: [
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "추워졌어요.", "reading": "chuwojyeosseoyo", "meaning": "變冷了", "pos": "形容詞+變化" },
                        { "word": "얼굴이", "reading": "eolgur-i", "meaning": "臉", "pos": "名詞+助詞" },
                        { "word": "빨개졌어요.", "reading": "ppalgaejyeosseoyo", "meaning": "變紅了", "pos": "形容詞+變化" },
                        { "word": "청소를", "reading": "cheongso-reul", "meaning": "打掃", "pos": "名詞+助詞" },
                        { "word": "해서", "reading": "haeseo", "meaning": "因為做", "pos": "動詞+連接" },
                        { "word": "깨끗해졌어요.", "reading": "kkaekkeuthaejyeosseoyo", "meaning": "變乾淨了", "pos": "形容詞+變化" }
                    ]
                },
                {
                    id: 1082,
                    targetText: "김치를 좋아하게 되었어요. 한국으로 출장을 가게 되었어요. 회의 시간이 바뀌게 되었어요。",
                    sourceText: "變得喜歡泡菜了。要去韓國出差(變得要去了)。會議時間變更了。",
                    roman: "Gimchi-reul joahage doeeosseoyo. Hangug-euro chuljang-eul gage doeeosseoyo. Hoeui sigan-ibakkwige doeeosseoyo.",
                    learningTarget: {
                        "ko": "V-게 되다",
                        "zh": "情況改變 (變成...)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-게 되다 (情況變化)",
                        "content": "1. <b>文法重點：</b>表示由於外部原因或時間經過，導致 <span class='hl'>情況發生變化</span>。<br>2. <b>語氣：</b>強調「結果」，帶有「自然而然變成這樣」的意味。<br>3. <b>接續：</b>直接接在動詞語幹後。"
                    },
                    segments: [
                        { "word": "김치를", "reading": "gimchi-reul", "meaning": "泡菜", "pos": "名詞+助詞" },
                        { "word": "좋아하게 되었어요.", "reading": "joahage doeeosseoyo", "meaning": "變得喜歡了", "pos": "動詞+變化" },
                        { "word": "한국으로", "reading": "hangug-euro", "meaning": "去韓國", "pos": "地點" },
                        { "word": "출장을", "reading": "chuljang-eul", "meaning": "出差", "pos": "名詞+助詞" },
                        { "word": "가게 되었어요.", "reading": "gage doeeosseoyo", "meaning": "變得要去了", "pos": "動詞+變化" },
                        { "word": "회의", "reading": "hoeui", "meaning": "會議", "pos": "名詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "바뀌게 되었어요.", "reading": "bakkwige doeeosseoyo", "meaning": "被變更了", "pos": "動詞+變化" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "20. 確認訊息",
            sentences: [
                {
                    id: 1083,
                    targetText: "학교에 가는 데 30분 걸려요. 이 요리를 하는 데 1시간 걸렸어요. 집을 고치는 데 돈이 많이 들어요。",
                    sourceText: "去學校要花30分鐘。做這道料理花了一小時。修理房子花了很多錢。",
                    roman: "Hakgyo-e ganeun de samsip-bun geollyeoyo. I yori-reul haneun de han-sigan geollyeosseoyo. Jib-eul gochineun de don-i mani deureoyo.",
                    learningTarget: {
                        "ko": "V-는 데 걸리다/들다",
                        "zh": "做...花費..."
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V-는 데 걸리다/들다 (花費)",
                        "content": "1. <b>文法重點：</b>表達做某動作所需的資源。<br>2. <b>搭配：</b>時間 ➝ <span class='hl'>걸리다</span> (花時間)；金錢/力氣 ➝ <span class='hl'>들다</span> (花錢/費力)。<br>3. <b>注意：</b><span class='hl'>는 데</span> 這裡表示「情況/事情」，前面要有空格。"
                    },
                    segments: [
                        { "word": "학교에", "reading": "hakgyo-e", "meaning": "去學校", "pos": "目的地" },
                        { "word": "가는 데", "reading": "ganeun de", "meaning": "去的時候(花費)", "pos": "動詞片語" },
                        { "word": "30분", "reading": "samsip-bun", "meaning": "30分", "pos": "時間" },
                        { "word": "걸려요.", "reading": "geollyeoyo", "meaning": "花費(時間)", "pos": "動詞" },
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "요리를", "reading": "yori-reul", "meaning": "料理", "pos": "名詞+助詞" },
                        { "word": "하는 데", "reading": "haneun de", "meaning": "做的時候(花費)", "pos": "動詞片語" },
                        { "word": "1시간", "reading": "han-sigan", "meaning": "1小時", "pos": "時間" },
                        { "word": "걸렸어요.", "reading": "geollyeosseoyo", "meaning": "花了(過去)", "pos": "動詞" },
                        { "word": "집을", "reading": "jib-eul", "meaning": "房子", "pos": "名詞+助詞" },
                        { "word": "고치는 데", "reading": "gochineun de", "meaning": "修理的時候(花費)", "pos": "動詞片語" },
                        { "word": "돈이", "reading": "don-i", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "많이", "reading": "mani", "meaning": "很多", "pos": "副詞" },
                        { "word": "들어요.", "reading": "deureoyo", "meaning": "花費(錢)", "pos": "動詞" }
                    ]
                },
                {
                    id: 1084,
                    targetText: "저 사람이 누구인지 아세요? 이 옷이 얼마인지 모르겠어요. 내일 시간이 있는지 물어보세요。",
                    sourceText: "您知道那個人是誰嗎？不知道這件衣服多少錢。請問問看明天有沒有時間。",
                    roman: "Jeo saram-i nugu-inji aseyo? I os-i eolma-inji moreugesseoyo. Naeil sigan-i inneunji mureoboseyo.",
                    learningTarget: {
                        "ko": "A/V-(으)ㄴ/는지",
                        "zh": "間接疑問"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)ㄴ/는지 (間接疑問)",
                        "content": "1. <b>文法重點：</b>將疑問詞句轉為名詞子句，接「知道/不知道/問」等動詞。<br>2. <b>接續：</b>動詞接 <span class='hl'>는지</span>；形容詞接 <span class='hl'>(으)ㄴ지</span>；名詞接 <span class='hl'>(이)ᆫ지</span>。<br>3. <b>功能：</b>表達不確定或詢問信息。"
                    },
                    segments: [
                        { "word": "저", "reading": "jeo", "meaning": "那", "pos": "冠形詞" },
                        { "word": "사람이", "reading": "saram-i", "meaning": "人", "pos": "名詞+助詞" },
                        { "word": "누구인지", "reading": "nugu-inji", "meaning": "是誰", "pos": "名詞+連接" },
                        { "word": "아세요?", "reading": "aseyo", "meaning": "知道嗎", "pos": "動詞" },
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "옷이", "reading": "os-i", "meaning": "衣服", "pos": "名詞+助詞" },
                        { "word": "얼마인지", "reading": "eolma-inji", "meaning": "是多少錢", "pos": "名詞+連接" },
                        { "word": "모르겠어요.", "reading": "moreugesseoyo", "meaning": "不知道", "pos": "動詞" },
                        { "word": "내일", "reading": "naeil", "meaning": "明天", "pos": "時間詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "있는지", "reading": "inneunji", "meaning": "有沒有", "pos": "形容詞+連接" },
                        { "word": "물어보세요.", "reading": "mureoboseyo", "meaning": "請問問看", "pos": "動詞" }
                    ]
                },
                {
                    id: 1085,
                    targetText: "오늘 날씨가 춥지요? 한국 음식을 좋아하지요? 그 사람은 학생이지요?",
                    sourceText: "今天天氣很冷吧？你喜歡韓式料理吧？那個人是學生對吧？",
                    roman: "Oneul nalssi-ga chupjiyo? Hangug-eumsig-eul joahajiyo? Geu saram-eun haksaeng-ijiyo?",
                    learningTarget: {
                        "ko": "V/A-지요?",
                        "zh": "是...吧？(確認)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "V/A-지요? (確認)",
                        "content": "1. <b>文法重點：</b>向對方確認自己已經知道，或認為對方也知道的事。<br>2. <b>縮寫：</b>口語中常縮略為 <span class='hl'>-죠?</span>。<br>3. <b>接續：</b>直接接在語幹後，不論有無尾音。"
                    },
                    segments: [
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "춥지요?", "reading": "chupjiyo", "meaning": "冷吧", "pos": "確認疑問句" },
                        { "word": "한국", "reading": "han-guk", "meaning": "韓國", "pos": "名詞" },
                        { "word": "음식을", "reading": "eumsig-eul", "meaning": "食物", "pos": "名詞+助詞" },
                        { "word": "좋아하지요?", "reading": "joahajiyo", "meaning": "喜歡吧", "pos": "確認疑問句" },
                        { "word": "그", "reading": "geu", "meaning": "那", "pos": "冠形詞" },
                        { "word": "사람은", "reading": "saram-eun", "meaning": "人", "pos": "名詞+助詞" },
                        { "word": "학생이지요?", "reading": "haksaeng-ijiyo", "meaning": "是學生吧", "pos": "確認疑問句" }
                    ]
                }
            ]
        },
        {
            title: "21. 發現與驚訝",
            sentences: [
                {
                    id: 1086,
                    targetText: "비가 오는군요! 한국말을 정말 잘하는군요! 저게 김치군요!",
                    sourceText: "原來在下雨啊！原來你韓語說得這麼好啊！原來那是泡菜啊！",
                    roman: "Bi-ga oneungunyo! Hangungmareul jeongmal jalhaneungunyo! Jeoge gimchigunyo!",
                    learningTarget: {
                        "ko": "A/V-군요/는군요",
                        "zh": "原來是...啊！(感嘆)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-군요/는군요 (感嘆)",
                        "content": "1. <b>文法重點：</b>對新得知的消息或親眼確認的事實表達感嘆。<br>2. <b>接續：</b>動詞 ➝ <span class='hl'>는군요</span>；形容詞 ➝ <span class='hl'>군요</span>；名詞 ➝ <span class='hl'>이군요/군요</span>。"
                    },
                    segments: [
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는군요!", "reading": "oneungunyo", "meaning": "原來在下啊", "pos": "感嘆句" },
                        { "word": "한국말을", "reading": "hangungmareul", "meaning": "韓語", "pos": "名詞+助詞" },
                        { "word": "정말", "reading": "jeongmal", "meaning": "真的", "pos": "副詞" },
                        { "word": "잘하는군요!", "reading": "jalhaneungunyo", "meaning": "原來說得這麼好", "pos": "感嘆句" },
                        { "word": "저게", "reading": "jeoge", "meaning": "那個", "pos": "代名詞" },
                        { "word": "김치군요!", "reading": "gimchigunyo", "meaning": "原來是泡菜啊", "pos": "名詞感嘆" }
                    ]
                },
                {
                    id: 1087,
                    targetText: "옷이 정말 예쁘네요. 시간이 참 빠르네요. 노래를 정말 잘하시네요。",
                    sourceText: "衣服真漂亮啊。時間過得真快啊。你唱歌真好聽。",
                    roman: "Os-i jeongmal yeppeuneyo. Sigan-i cham ppareuneyo. Norae-reul jeongmal jalhasineyo.",
                    learningTarget: {
                        "ko": "A/V-네요",
                        "zh": "真是...啊 (同感/讚嘆)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-네요 (讚嘆/同感)",
                        "content": "1. <b>文法重點：</b>對當下的經驗或感受表達驚訝、讚嘆或同感。<br>2. <b>比較：</b>比 <span class='hl'>군요</span> 更口語、柔和，常用於對話中尋求對方的共鳴。<br>3. <b>接續：</b>直接接在語幹後。"
                    },
                    segments: [
                        { "word": "옷이", "reading": "os-i", "meaning": "衣服", "pos": "名詞+助詞" },
                        { "word": "정말", "reading": "jeongmal", "meaning": "真的", "pos": "副詞" },
                        { "word": "예쁘네요.", "reading": "yeppeuneyo", "meaning": "真漂亮啊", "pos": "感嘆句" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "참", "reading": "cham", "meaning": "真/很", "pos": "副詞" },
                        { "word": "빠르네요.", "reading": "ppareuneyo", "meaning": "真快啊", "pos": "感嘆句" },
                        { "word": "노래를", "reading": "norae-reul", "meaning": "歌", "pos": "名詞+助詞" },
                        { "word": "정말", "reading": "jeongmal", "meaning": "真的", "pos": "副詞" },
                        { "word": "잘하시네요.", "reading": "jalhasineyo", "meaning": "唱得真好(敬語)", "pos": "感嘆句" }
                    ]
                }
            ]
        },
        {
            title: "22. 附加語尾",
            sentences: [
                {
                    id: 1088,
                    targetText: "요즘 바쁜가요? 주말에 시간이 있나요? 그 영화가 재미있나요?",
                    sourceText: "最近很忙嗎？週末有時間嗎？那部電影有趣嗎？",
                    roman: "Yojeum bappeungayo? Jumal-e sigan-i innayo? Geu yeonghwa-ga jaemiinnayo?",
                    learningTarget: {
                        "ko": "A-(으)ㄴ가요? / V-나요?",
                        "zh": "溫柔疑問"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A-(으)ㄴ가요? / V-나요? (溫柔疑問)",
                        "content": "1. <b>文法重點：</b>比一般的 `아/어요` 更親切、溫柔的疑問句。<br>2. <b>接續：</b>形容詞接 <span class='hl'>(으)ㄴ가요</span> (바쁜가요)；動詞接 <span class='hl'>나요</span> (있나요)。<br>3. <b>注意：</b> Verbs/있다/없다 接 <span class='hl'>나요</span>。"
                    },
                    segments: [
                        { "word": "요즘", "reading": "yojeum", "meaning": "最近", "pos": "時間詞" },
                        { "word": "바쁜가요?", "reading": "bappeungayo", "meaning": "忙嗎", "pos": "形容詞疑問" },
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "있나요?", "reading": "innayo", "meaning": "有嗎", "pos": "形容詞(存在)疑問" },
                        { "word": "그", "reading": "geu", "meaning": "那", "pos": "冠形詞" },
                        { "word": "영화가", "reading": "yeonghwa-ga", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "재미있나요?", "reading": "jaemiinnayo", "meaning": "有趣嗎", "pos": "形容詞疑問" }
                    ]
                },
                {
                    id: 1089,
                    targetText: "제가 지금 밥을 먹는데요. 이 옷은 너무 큰데요. 비가 오는데요!",
                    sourceText: "我現在正在吃飯(婉轉說明)。這件衣服太大了(我覺得)。下雨了耶(驚訝)！",
                    roman: "Je-ga jigeum bab-eul meongneundeyo. I os-eun neomu keundeyo. Bi-ga oneundeyo!",
                    learningTarget: {
                        "ko": "A/V-(으)ㄴ/는데요",
                        "zh": "婉轉說明/感嘆"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "A/V-(으)ㄴ/는데요 (句尾)",
                        "content": "1. <b>文法重點：</b>表示留有餘地，等待對方反應的句尾。<br>2. <b>語氣功能：</b>婉轉拒絕、說明背景、或表達輕微感嘆。<br>3. <b>接續：</b>動詞接 <span class='hl'>는데요</span>，形容詞接 <span class='hl'>(으)ㄴ데요</span>。"
                    },
                    segments: [
                        { "word": "제가", "reading": "je-ga", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹는데요.", "reading": "meongneundeyo", "meaning": "正在吃...(婉轉)", "pos": "動詞句尾" },
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "옷은", "reading": "os-eun", "meaning": "衣服", "pos": "名詞+助詞" },
                        { "word": "너무", "reading": "neomu", "meaning": "太", "pos": "副詞" },
                        { "word": "큰데요.", "reading": "keundeyo", "meaning": "大...(意見)", "pos": "形容詞句尾" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "오는데요!", "reading": "oneundeyo", "meaning": "下...耶(驚訝)", "pos": "動詞句尾" }
                    ]
                }
            ]
        },
        {
            title: "23. 引用句",
            sentences: [
                {
                    id: 1090,
                    targetText: "친구가 \"내일 만나요\"라고 했어요. 여기에 \"입구\"라고 쓰여 있어요. 사람들은 저를 \"천재\"라고 불러요。",
                    sourceText: "朋友說：「明天見」。這上面寫著「入口」。大家叫我「天才」。",
                    roman: "Chingu-ga 'naeil mannayo'-rago haesseoyo. Yeogi-e 'ipgu'-rago sseuyeo isseoyo. Saramdeur-eun jeo-reul 'cheonjae'-rago bulleoyo.",
                    learningTarget: {
                        "ko": "\"...\"(이)라고 하다",
                        "zh": "直接引用"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "直接引用 ( \"...\"(이)라고 하다 )",
                        "content": "1. <b>文法重點：</b>原封不動地引用別人的話或文章內容。<br>2. <b>標點：</b>引用內容通常放在引號 <span class='hl'>\" \"</span> 中。<br>3. <b>接續：</b>引用內容結尾無尾音接 <span class='hl'>라고</span>，有尾音接 <span class='hl'>이라고</span>。"
                    },
                    segments: [
                        { "word": "친구가", "reading": "chingu-ga", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "\"내일 만나요\"라고", "reading": "naeil mannayo-rago", "meaning": "說「明天見」", "pos": "引用句" },
                        { "word": "했어요.", "reading": "haesseoyo", "meaning": "說了", "pos": "動詞(過去)" },
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "\"입구\"라고", "reading": "ipgu-rago", "meaning": "是「入口」", "pos": "引用句" },
                        { "word": "쓰여 있어요.", "reading": "sseuyeo isseoyo", "meaning": "寫著", "pos": "被動狀態" },
                        { "word": "사람들은", "reading": "saramdeur-eun", "meaning": "人們", "pos": "名詞+助詞" },
                        { "word": "저를", "reading": "jeo-reul", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "\"천재\"라고", "reading": "cheonjae-rago", "meaning": "叫「天才」", "pos": "引用句" },
                        { "word": "불러요.", "reading": "bulleoyo", "meaning": "叫/稱呼", "pos": "動詞" }
                    ]
                },
                {
                    id: 1091,
                    targetText: "친구가 여행을 간다고 해요. 오늘 날씨가 좋다고 해요. 그 사람은 의사라고 해요。",
                    sourceText: "朋友說他要去旅行。聽說今天天氣很好。他說他是醫生。",
                    roman: "Chingu-ga yeohaeng-eul gandago haeyo. Oneul nalssi-ga jotago haeyo. Geu saram-eun uisarago haeyo.",
                    learningTarget: {
                        "ko": "A/V-(ㄴ/는)다고 하다",
                        "zh": "間接引用 (平述句)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "間接引用 ( ...다고/라고 하다 )",
                        "content": "1. <b>文法重點：</b>轉述別人的平述句，不加引號。<br>2. <b>接續變化(現在式)：</b><br>• <b>動詞：</b>接 <span class='hl'>ㄴ/는다고</span> (가다 ➝ 간다고)。<br>• <b>形容詞：</b>接 <span class='hl'>다고</span> (좋다 ➝ 좋다고)。<br>• <b>名詞：</b>接 <span class='hl'>(이)라고</span> (의사 ➝ 의사라고)。"
                    },
                    segments: [
                        { "word": "친구가", "reading": "chingu-ga", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "여행을", "reading": "yeohaeng-eul", "meaning": "旅行", "pos": "名詞+助詞" },
                        { "word": "간다고", "reading": "gandago", "meaning": "說要去", "pos": "動詞引用" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "說", "pos": "動詞" },
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "좋다고", "reading": "jotago", "meaning": "說很好", "pos": "形容詞引用" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "說", "pos": "動詞" },
                        { "word": "그", "reading": "geu", "meaning": "那", "pos": "冠形詞" },
                        { "word": "사람은", "reading": "saram-eun", "meaning": "人", "pos": "名詞+助詞" },
                        { "word": "의사라고", "reading": "uisarago", "meaning": "說他是醫生", "pos": "名詞引用" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "說", "pos": "動詞" }
                    ]
                },
                {
                    id: 1092,
                    targetText: "그 사람은 바쁘대요. 지금 잔대요. 그 친구는 학생이래요。",
                    sourceText: "聽說那個人很忙(忙대요)。聽說他在睡覺(睡대요)。聽說他是學生(學生래)。",
                    roman: "Geu saram-eun bappeudaeyo. Jigeum jandaeyo. Geu chingu-neun haksaeng-iraeyo.",
                    learningTarget: {
                        "ko": "V/A-대요/래요",
                        "zh": "引用縮略形"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "間接引用縮略形 ( -대요 / -래요 )",
                        "content": "1. <b>文法重點：</b>口語中常用的縮寫 (聽說...)。<br>2. <b>變化公式：</b><br>• <b>形容詞/動詞</b> + <span class='hl'>대요</span> (바쁘다고 해요 ➝ 바쁘대요)。<br>• <b>名詞</b> + <span class='hl'>래요</span> (학생이라고 해요 ➝ 학생이래요)。"
                    },
                    segments: [
                        { "word": "그 사람은", "reading": "geu saram-eun", "meaning": "那個人", "pos": "名詞+助詞" },
                        { "word": "바쁘대요.", "reading": "bappeudaeyo", "meaning": "聽說很忙", "pos": "引用縮略" },
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "잔대요.", "reading": "jandaeyo", "meaning": "聽說在睡", "pos": "引用縮略" },
                        { "word": "그", "reading": "geu", "meaning": "那", "pos": "冠形詞" },
                        { "word": "친구는", "reading": "chingu-neun", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "학생이래요.", "reading": "haksaeng-iraeyo", "meaning": "聽說是學生", "pos": "引用縮略" }
                    ]
                }
            ]
        },
        {
            title: "24. 不規則變化",
            sentences: [
                {
                    id: 1093,
                    targetText: "편지를 써요. 저는 바빠요. 어디에 사세요?",
                    sourceText: "寫信。我很忙。請問您住在哪裡？",
                    roman: "Pyeonji-reul sseoyo. Jeo-neun bappayo. Eodi-e saseyo?",
                    learningTarget: {
                        "ko": "ㅡ / ㄹ 不規則",
                        "zh": "ㅡ / ㄹ 不規則"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "「ㅡ」與「ㄹ」不規則",
                        "content": "1. <b>ㅡ 脫落：</b>語幹以 <span class='hl'>ㅡ</span> 結尾遇到母音時，ㅡ 脫落 (쓰다 ➝ 써요)。<br>2. <b>ㄹ 脫落：</b>語幹以 <span class='hl'>ㄹ</span> 結尾遇到 <span class='hl'>ㄴ, ㅂ, ㅅ</span> 時，ㄹ 脫落 (살다 + 세요 ➝ 사세요)。"
                    },
                    segments: [
                        { "word": "편지를", "reading": "pyeonji-reul", "meaning": "信", "pos": "名詞+助詞" },
                        { "word": "써요.", "reading": "sseoyo", "meaning": "寫", "pos": "動詞(ㅡ不規則)" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞+助詞" },
                        { "word": "바빠요.", "reading": "bappayo", "meaning": "忙", "pos": "形容詞(ㅡ不規則)" },
                        { "word": "어디에", "reading": "eodi-e", "meaning": "在哪裡", "pos": "地點" },
                        { "word": "사세요?", "reading": "saseyo", "meaning": "住嗎(敬語)", "pos": "動詞(ㄹ不規則)" }
                    ]
                },
                {
                    id: 1094,
                    targetText: "날씨가 추워요. 김치가 매워요. 음악을 들어요。",
                    sourceText: "天氣很冷。泡菜很辣。我在聽音樂。",
                    roman: "Nalssi-ga chuwoyo. Gimchi-ga maewoyo. Eumag-eul deureoyo.",
                    learningTarget: {
                        "ko": "ㅂ / ㄷ 不規則",
                        "zh": "ㅂ / ㄷ 不規則"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "「ㅂ」與「ㄷ」不規則",
                        "content": "1. <b>ㅂ 變 우：</b>以 <span class='hl'>ㅂ</span> 結尾遇到母音時，ㅂ 變成 <span class='hl'>우</span> (춥다 ➝ 추워요)。<br>2. <b>ㄷ 變 ㄹ：</b>以 <span class='hl'>ㄷ</span> 結尾遇到母音時，ㄷ 變成 <span class='hl'>ㄹ</span> (듣다 ➝ 들어요)。<br>3. <b>注意：</b>少數單字如 입다(穿)、받다(收) 是規則變化。"
                    },
                    segments: [
                        { "word": "날씨가", "reading": "nalssi-ga", "meaning": "天氣", "pos": "名詞+助詞" },
                        { "word": "추워요.", "reading": "chuwoyo", "meaning": "冷", "pos": "形容詞(ㅂ不規則)" },
                        { "word": "김치가", "reading": "gimchi-ga", "meaning": "泡菜", "pos": "名詞+助詞" },
                        { "word": "매워요.", "reading": "maewoyo", "meaning": "辣", "pos": "形容詞(ㅂ不規則)" },
                        { "word": "음악을", "reading": "eumag-eul", "meaning": "音樂", "pos": "名詞+助詞" },
                        { "word": "들어요.", "reading": "deureoyo", "meaning": "聽", "pos": "動詞(ㄷ不規則)" }
                    ]
                },
                {
                    id: 1095,
                    targetText: "이름을 몰라요. 노래를 불러요. 감기가 다 나았어요?",
                    sourceText: "不知道名字。唱歌。感冒好了嗎？",
                    roman: "Ireum-eul mollayo. Norae-reul bulleoyo. Gamgi-ga da naasseoyo?",
                    learningTarget: {
                        "ko": "르 / ㅅ 不規則",
                        "zh": "르 / ㅅ 不規則"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "「르」與「ㅅ」不規則",
                        "content": "1. <b>르 變 ㄹㄹ：</b>以 <span class='hl'>르</span> 結尾遇到母音時，變成 <span class='hl'>ㄹㄹ</span> (모르다 ➝ 몰라요)。<br>2. <b>ㅅ 脫落：</b>以 <span class='hl'>ㅅ</span> 結尾遇到母音時，<span class='hl'>ㅅ</span> 脫落 (낫다 ➝ 나았어요)。<br>3. <b>注意：</b>雖然 ㅅ 脫落，但兩個母音不合併。"
                    },
                    segments: [
                        { "word": "이름을", "reading": "ireum-eul", "meaning": "名字", "pos": "名詞+助詞" },
                        { "word": "몰라요.", "reading": "mollayo", "meaning": "不知道", "pos": "動詞(르不規則)" },
                        { "word": "노래를", "reading": "norae-reul", "meaning": "歌", "pos": "名詞+助詞" },
                        { "word": "불러요.", "reading": "bulleoyo", "meaning": "唱/叫", "pos": "動詞(르不規則)" },
                        { "word": "감기가", "reading": "gamgi-ga", "meaning": "感冒", "pos": "名詞+助詞" },
                        { "word": "다", "reading": "da", "meaning": "全部/都", "pos": "副詞" },
                        { "word": "나았어요?", "reading": "naasseoyo", "meaning": "好了嗎", "pos": "動詞(ㅅ不規則)" }
                    ]
                }
            ]
        }
    ]
});

// #endregion Grammar

/* Append Mode: Adding Noun Sentences */
// #region Noun

























courseData.push({
    category: "單字 - 名詞篇",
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
                        "ko": "집",
                        "zh": "家"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：집 (家)",
                        "content": "2. 疑問句：어디(哪裡) + 예요(是) = <span class='hl'>어디예요?</span>。<br>3. 強調地點：「~에서는」比單純的「~에서」多了強調語氣。"
                    },
                    segments: [
                        { "word": "집이", "reading": "jib-i", "meaning": "家 (主詞)", "pos": "名詞+助詞" },
                        { "word": "어디예요?", "reading": "eodiyeyo", "meaning": "在哪裡", "pos": "疑問詞+語尾" },
                        { "word": "집에서는", "reading": "jib-eseoneun", "meaning": "在家裡 (強調)", "pos": "名詞+助詞" },
                        { "word": "제가", "reading": "je-ga", "meaning": "我 (主詞)", "pos": "代名詞+助詞" },
                        { "word": "요리를", "reading": "yori-reul", "meaning": "料理", "pos": "名詞+助詞" },
                        { "word": "합니다.", "reading": "hamnida", "meaning": "做", "pos": "動詞" }
                    ]
                },
                {
                    id: 2,
                    targetText: "공항 버스를 타요. 제주도에 가려고 공항에 왔어요.",
                    sourceText: "搭機場巴士去。為了去濟州島，來到了機場。",
                    roman: "Gonghang beoseu-reul tayo. Jejudo-e garyeogo gonghang-e wasseoyo.",
                    learningTarget: {
                        "ko": "공항",
                        "zh": "機場"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：공항 (機場)",
                        "content": "2. 複合名詞：공항 (機場) + 버스 (巴士)。<br>3. 意圖/目的：「~(으)려고」表示「為了做...而採取行動」。"
                    },
                    segments: [
                        { "word": "공항", "reading": "gonghang", "meaning": "機場", "pos": "名詞" },
                        { "word": "버스를", "reading": "beoseu-reul", "meaning": "巴士", "pos": "名詞+助詞" },
                        { "word": "타요.", "reading": "tayo", "meaning": "搭乘", "pos": "動詞" },
                        { "word": "제주도에", "reading": "jejudo-e", "meaning": "去濟州島", "pos": "目的地" },
                        { "word": "가려고", "reading": "garyeogo", "meaning": "為了去", "pos": "意圖連接" },
                        { "word": "공항에", "reading": "gonghang-e", "meaning": "來到機場", "pos": "目的地" },
                        { "word": "왔어요.", "reading": "wasseoyo", "meaning": "來了", "pos": "動詞" }
                    ]
                },
                {
                    id: 3,
                    targetText: "꽃을 선물 받았어요. 봄이 되면 거리에 꽃이 많아요.",
                    sourceText: "我收到了花當禮物。一到春天，街上就有很多花。",
                    roman: "Kkoch-eul seonmul badasseoyo. Bom-i doemyeon geori-e kkochi manayo.",
                    learningTarget: {
                        "ko": "꽃",
                        "zh": "花"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：꽃 (花)",
                        "content": "2. 受格助詞：因為花是「被收到」的對象，所以用 <span class='hl'>을</span>。<br>3. 條件假設：~(으)면 (如果/一到...的話)。"
                    },
                    segments: [
                        { "word": "꽃을", "reading": "kkoch-eul", "meaning": "花 (受詞)", "pos": "名詞+助詞" },
                        { "word": "선물", "reading": "seonmul", "meaning": "禮物", "pos": "名詞" },
                        { "word": "받았어요.", "reading": "badasseoyo", "meaning": "收到了", "pos": "動詞(過去)" },
                        { "word": "봄이", "reading": "bom-i", "meaning": "春天", "pos": "名詞+助詞" },
                        { "word": "되면", "reading": "doemyeon", "meaning": "到了/變成", "pos": "動詞+連接" },
                        { "word": "거리에", "reading": "geori-e", "meaning": "在街道上", "pos": "地點" },
                        { "word": "꽃이", "reading": "kkochi", "meaning": "花 (主詞)", "pos": "名詞+助詞" },
                        { "word": "많아요.", "reading": "manayo", "meaning": "很多", "pos": "形容詞" }
                    ]
                },
                {
                    id: 4,
                    targetText: "지갑에 돈이 없어요. 길에서 지갑을 주웠어요.",
                    sourceText: "錢包裡沒有錢。在路上撿到了錢包。",
                    roman: "Jigab-e don-i eopseoyo. Gireseo jigab-eul juwosseoyo.",
                    learningTarget: {
                        "ko": "지갑",
                        "zh": "錢包"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：지갑 (錢包)",
                        "content": "2. 存在位置：地點 + 에 (在...)。<br>3. 不規則變化：줍다 (撿) 是ㅂ不規則，變成 주웠어요。"
                    },
                    segments: [
                        { "word": "지갑에", "reading": "jigab-e", "meaning": "在錢包裡", "pos": "地點" },
                        { "word": "돈이", "reading": "don-i", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "없어요.", "reading": "eopseoyo", "meaning": "沒有", "pos": "形容詞" },
                        { "word": "길에서", "reading": "gireseo", "meaning": "在路上", "pos": "場所" },
                        { "word": "지갑을", "reading": "jigab-eul", "meaning": "錢包", "pos": "名詞+助詞" },
                        { "word": "주웠어요.", "reading": "juwosseoyo", "meaning": "撿到了", "pos": "動詞" }
                    ]
                },
                {
                    id: 5,
                    targetText: "시장에서 과일을 사요. 이곳은 작고 조용한 시장이었습니다.",
                    sourceText: "我在市場買水果。這裡是個小而安靜的市場。",
                    roman: "Sijang-eseogwair-eul sayo. Igot-eun jakgo joyonghan sijang-ieotseumnida.",
                    learningTarget: {
                        "ko": "시장",
                        "zh": "市場"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：시장 (市場)",
                        "content": "2. 動作場所：在市場(做買的動作)，用 <span class='hl'>에서</span>。<br>3. 並列連接：「~고」連接兩個形容詞：小(작다) + 且(고) = 작고。"
                    },
                    segments: [
                        { "word": "시장에서", "reading": "sijang-eseo", "meaning": "在市場", "pos": "場所" },
                        { "word": "과일을", "reading": "gwair-eul", "meaning": "水果", "pos": "名詞+助詞" },
                        { "word": "사요.", "reading": "sayo", "meaning": "買", "pos": "動詞" },
                        { "word": "이곳은", "reading": "igot-eun", "meaning": "這個地方", "pos": "代名詞+助詞" },
                        { "word": "작고", "reading": "jakgo", "meaning": "小而且...", "pos": "形容詞+連接" },
                        { "word": "조용한", "reading": "joyonghan", "meaning": "安靜的", "pos": "形容詞修飾" },
                        { "word": "시장이었습니다.", "reading": "sijang-ieotseumnida", "meaning": "是市場(過去式)", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 6,
                    targetText: "검은색 구두를 신었어요. 이 구두를 신어 보고 싶어요.",
                    sourceText: "穿了黑色的皮鞋。我想試穿這雙皮鞋。",
                    roman: "Geomeunsaek gudu-reul sineosseoyo. I gudu-reul sineo bogo sipeoyo.",
                    learningTarget: {
                        "ko": "구두",
                        "zh": "皮鞋"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：구두 (皮鞋)",
                        "content": "2. 動詞搭配：穿(鞋類) 使用 <span class='hl'>신다</span>。<br>3. 嘗試願望：~아/어 보다 (試試) + ~고 싶다 (想)。"
                    },
                    segments: [
                        { "word": "검은색", "reading": "geomeunsaek", "meaning": "黑色", "pos": "名詞" },
                        { "word": "구두를", "reading": "gudu-reul", "meaning": "皮鞋", "pos": "名詞+助詞" },
                        { "word": "신었어요.", "reading": "sineosseoyo", "meaning": "穿了", "pos": "動詞(過去)" },
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "指示代詞" },
                        { "word": "구두를", "reading": "gudu-reul", "meaning": "皮鞋", "pos": "名詞+助詞" },
                        { "word": "신어", "reading": "sineo", "meaning": "穿", "pos": "動詞" },
                        { "word": "보고 싶어요.", "reading": "bogo sipeoyo", "meaning": "想試試看", "pos": "文法慣用型" }
                    ]
                },
                {
                    id: 7,
                    targetText: "식당에서 밥을 먹어요. 이 식당 음식이 정말 맛있어요.",
                    sourceText: "我在餐廳吃飯。這家餐廳的料理真的很好吃。",
                    roman: "Sikdang-eseo bab-eul meogeoyo. I sikdang eumsig-i jeongmal masisseoyo.",
                    learningTarget: {
                        "ko": "식당",
                        "zh": "餐廳"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：식당 (餐廳)",
                        "content": "2. 場所助詞：在餐廳「吃飯」，因為是動作，所以用 <span class='hl'>에서</span>。<br>3. 發音連音：「음식이」發音為 [음시기]。"
                    },
                    segments: [
                        { "word": "식당에서", "reading": "sikdang-eseo", "meaning": "在餐廳", "pos": "場所" },
                        { "word": "밥을", "reading": "bab-eul", "meaning": "飯", "pos": "名詞+助詞" },
                        { "word": "먹어요.", "reading": "meogeoyo", "meaning": "吃", "pos": "動詞" },
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "指示代詞" },
                        { "word": "식당", "reading": "sikdang", "meaning": "餐廳", "pos": "名詞" },
                        { "word": "음식이", "reading": "eumsig-i", "meaning": "食物 (主詞)", "pos": "名詞+助詞" },
                        { "word": "정말", "reading": "jeongmal", "meaning": "真的", "pos": "副詞" },
                        { "word": "맛있어요.", "reading": "masisseoyo", "meaning": "好吃", "pos": "形容詞" }
                    ]
                },
                {
                    id: 8,
                    targetText: "한국어 잡지를 읽어요. 요즘은 잡지를 인터넷으로 많이 사요.",
                    sourceText: "我在讀韓文雜誌。最近常在網路上買雜誌。",
                    roman: "Hangugeo japji-reul ilgeoyo. Yojeum-eun japji-reul inteones-euro mani sayo.",
                    learningTarget: {
                        "ko": "잡지",
                        "zh": "雜誌"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：잡지 (雜誌)",
                        "content": "2. 動詞搭配：읽다 (讀/看)。<br>3. 手段工具：「~(으)로」表示「透過...」。"
                    },
                    segments: [
                        { "word": "한국어", "reading": "hangugeo", "meaning": "韓文", "pos": "名詞" },
                        { "word": "잡지를", "reading": "japji-reul", "meaning": "雜誌", "pos": "名詞+助詞" },
                        { "word": "읽어요.", "reading": "ilgeoyo", "meaning": "讀/看", "pos": "動詞" },
                        { "word": "요즘은", "reading": "yojeum-eun", "meaning": "最近", "pos": "時間詞" },
                        { "word": "잡지를", "reading": "japji-reul", "meaning": "雜誌", "pos": "名詞+助詞" },
                        { "word": "인터넷으로", "reading": "inteones-euro", "meaning": "透過網路", "pos": "手段助詞" },
                        { "word": "많이", "reading": "mani", "meaning": "很多/常", "pos": "副詞" },
                        { "word": "사요.", "reading": "sayo", "meaning": "買", "pos": "動詞" }
                    ]
                },
                {
                    id: 9,
                    targetText: "가게에 손님이 많아요. 가게에서 바지하고 치마를 삽니다.",
                    sourceText: "店裡有很多客人。在店裡買褲子和裙子。",
                    roman: "Gage-e sonnim-i manayo. Gage-eseo baji-hago chima-reul samnida.",
                    learningTarget: {
                        "ko": "가게",
                        "zh": "店"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：가게 (店)",
                        "content": "2. 存在 vs 動作：<br>• 有客人 (靜態存在) ➝ <span class='hl'>가게에</span>。<br>• 買東西 (動態行為) ➝ <span class='hl'>가게에서</span>。"
                    },
                    segments: [
                        { "word": "가게에", "reading": "gage-e", "meaning": "在店裡", "pos": "地點" },
                        { "word": "손님이", "reading": "sonnim-i", "meaning": "客人", "pos": "名詞+助詞" },
                        { "word": "많아요.", "reading": "manayo", "meaning": "很多", "pos": "形容詞" },
                        { "word": "가게에서", "reading": "gage-eseo", "meaning": "在店裡", "pos": "場所" },
                        { "word": "바지하고", "reading": "baji-hago", "meaning": "褲子和", "pos": "名詞+連接" },
                        { "word": "치마를", "reading": "chima-reul", "meaning": "裙子", "pos": "名詞+助詞" },
                        { "word": "삽니다.", "reading": "samnida", "meaning": "買 (敬語)", "pos": "動詞" }
                    ]
                },
                {
                    id: 10,
                    targetText: "신발을 벗고 들어오세요. 비가 올 때 신는 신발이라고 해요.",
                    sourceText: "請脫鞋進來。聽說這是下雨時穿的鞋子。",
                    roman: "Sinbar-eul beotgo deureooseyo. Bi-ga ol ttae sinneun sinbar-irago haeyo.",
                    learningTarget: {
                        "ko": "신발",
                        "zh": "鞋子"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：신발 (鞋子)",
                        "content": "2. 動詞搭配：脫鞋 (신발을 벗다)。<br>3. 引用：~라고 해요 (說是.../叫做...)。"
                    },
                    segments: [
                        { "word": "신발을", "reading": "sinbar-eul", "meaning": "鞋子", "pos": "名詞+助詞" },
                        { "word": "벗고", "reading": "beotgo", "meaning": "脫掉並...", "pos": "動詞+連接" },
                        { "word": "들어오세요.", "reading": "deureooseyo", "meaning": "請進來", "pos": "動詞(請求)" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "올 때", "reading": "ol ttae", "meaning": "下的時候", "pos": "動詞片語" },
                        { "word": "신는", "reading": "sinneun", "meaning": "穿的 (修飾)", "pos": "動詞修飾" },
                        { "word": "신발이라고", "reading": "sinbar-irago", "meaning": "說是鞋子", "pos": "名詞+引用" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "說/稱做", "pos": "動詞" }
                    ]
                },
                {
                    id: 11,
                    targetText: "주말에 공원에 가요. 가까운 공원에서 산책을 해요.",
                    sourceText: "週末去公園。正在附近的公園散步。",
                    roman: "Jumal-e gongwon-e gayo. Gakkaun gongwon-eseo sanchaeg-eul haeyo.",
                    learningTarget: {
                        "ko": "공원",
                        "zh": "公園"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：공원 (公園)",
                        "content": "2. 地點助詞：<br>• 去公園 (目的地) ➝ <span class='hl'>공원에</span>。<br>• 在公園散步 (場所) ➝ <span class='hl'>공원에서</span>。"
                    },
                    segments: [
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "공원에", "reading": "gongwon-e", "meaning": "去公園", "pos": "目的地" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "가까운", "reading": "gakkaun", "meaning": "附近的", "pos": "形容詞修飾" },
                        { "word": "공원에서", "reading": "gongwon-eseo", "meaning": "在公園", "pos": "場所" },
                        { "word": "산책을", "reading": "sanchaeg-eul", "meaning": "散步", "pos": "名詞+助詞" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "做", "pos": "動詞" }
                    ]
                },
                {
                    id: 12,
                    targetText: "아이들이 과자를 좋아해요. 과자가 천 원인데 조금 비쌉니다.",
                    sourceText: "孩子們喜歡餅乾。零食是一千韓元，但稍微有點貴。",
                    roman: "Aideur-i gwaja-reul joahaeyo. Gwaja-ga cheon won-inde jogeum bissamnida.",
                    learningTarget: {
                        "ko": "과자",
                        "zh": "餅乾/零食"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：과자 (餅乾/零食)",
                        "content": "2. 背景說明：「~인데」表示輕微的轉折或背景鋪陳，「是...但是...」。"
                    },
                    segments: [
                        { "word": "아이들이", "reading": "aideur-i", "meaning": "孩子們", "pos": "名詞+助詞" },
                        { "word": "과자를", "reading": "gwaja-reul", "meaning": "零食", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" },
                        { "word": "과자가", "reading": "gwaja-ga", "meaning": "零食", "pos": "名詞+助詞" },
                        { "word": "천 원인데", "reading": "cheon won-inde", "meaning": "是1000元，但...", "pos": "名詞+語尾" },
                        { "word": "조금", "reading": "jogeum", "meaning": "稍微", "pos": "副詞" },
                        { "word": "비쌉니다.", "reading": "bissamnida", "meaning": "貴", "pos": "形容詞" }
                    ]
                },
                {
                    id: 13,
                    targetText: "나무 아래에서 쉬어요. 이 공원은 나무도 많고 넓어서 좋네요.",
                    sourceText: "我在樹下休息。這個公園樹很多又寬敞，真好。",
                    roman: "Namu arae-eseo swieoyo. I gongwon-eun namu-do manko neolbeoseo jonneyo.",
                    learningTarget: {
                        "ko": "나무",
                        "zh": "樹"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：나무 (樹)",
                        "content": "2. 位置：「나무 아래 (樹下)」。<br>3. 並列與原因：~고 (且)，~어서 (因為...所以...)。"
                    },
                    segments: [
                        { "word": "나무", "reading": "namu", "meaning": "樹", "pos": "名詞" },
                        { "word": "아래에서", "reading": "arae-eseo", "meaning": "在下面", "pos": "方位詞" },
                        { "word": "쉬어요.", "reading": "swieoyo", "meaning": "休息", "pos": "動詞" },
                        { "word": "이 공원은", "reading": "i gongwon-eun", "meaning": "這個公園", "pos": "名詞+助詞" },
                        { "word": "나무도", "reading": "namu-do", "meaning": "樹也", "pos": "名詞+助詞" },
                        { "word": "많고", "reading": "manko", "meaning": "很多且...", "pos": "形容詞+連接" },
                        { "word": "넓어서", "reading": "neolbeoseo", "meaning": "因為寬敞", "pos": "形容詞+連接" },
                        { "word": "좋네요.", "reading": "jonneyo", "meaning": "真好啊", "pos": "形容詞" }
                    ]
                },
                {
                    id: 14,
                    targetText: "극장 앞에서 만나요. 친구와 같이 극장에서 영화를 봤어요.",
                    sourceText: "約在戲院前見面。跟朋友一起在電影院看了電影。",
                    roman: "Geukjang apeseo mannayo. Chingu-wa gachi geukjang-eseo yeonghwa-reul bwasseoyo.",
                    learningTarget: {
                        "ko": "극장",
                        "zh": "劇場/電影院"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：극장 (劇場/電影院)",
                        "content": "2. 位置：「극장 앞 (劇場前)」。<br>3. 同伴：「~와/과 같이」是「和...一起」的標準用法。"
                    },
                    segments: [
                        { "word": "극장", "reading": "geukjang", "meaning": "劇場/電影院", "pos": "名詞" },
                        { "word": "앞에서", "reading": "apeseo", "meaning": "在前面", "pos": "方位詞" },
                        { "word": "만나요.", "reading": "mannayo", "meaning": "見面吧", "pos": "動詞" },
                        { "word": "친구와", "reading": "chingu-wa", "meaning": "和朋友", "pos": "名詞+助詞" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "극장에서", "reading": "geukjang-eseo", "meaning": "在電影院", "pos": "場所" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "봤어요.", "reading": "bwasseoyo", "meaning": "看了", "pos": "動詞" }
                    ]
                },
                {
                    id: 15,
                    targetText: "백화점은 몇 시에 닫아요? 백화점에서 모자를 샀어요.",
                    sourceText: "百貨公司幾點關門？在百貨公司買了帽子。",
                    roman: "Baekhwajeom-eun myeot si-e dadayo? Baekhwajeom-eseo moja-reul sasseoyo.",
                    learningTarget: {
                        "ko": "백화점",
                        "zh": "百貨公司"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：백화점 (百貨公司)",
                        "content": "2. 疑問詞：몇 시 (幾點)。<br>3. 場所助詞：在百貨公司「買東西」，用 <span class='hl'>에서</span>。"
                    },
                    segments: [
                        { "word": "백화점은", "reading": "baekhwajeom-eun", "meaning": "百貨公司", "pos": "名詞+助詞" },
                        { "word": "몇 시에", "reading": "myeot si-e", "meaning": "在幾點", "pos": "時間" },
                        { "word": "닫아요?", "reading": "dadayo", "meaning": "關門嗎", "pos": "動詞" },
                        { "word": "백화점에서", "reading": "baekhwajeom-eseo", "meaning": "在百貨公司", "pos": "場所" },
                        { "word": "모자를", "reading": "moja-reul", "meaning": "帽子", "pos": "名詞+助詞" },
                        { "word": "샀어요.", "reading": "sasseoyo", "meaning": "買了", "pos": "動詞(過去)" }
                    ]
                },
                {
                    id: 16,
                    targetText: "시계를 선물하고 싶어요. 시계가 없어서 시간을 모르겠어요.",
                    sourceText: "我想送手錶當禮物。因為沒有時鐘，所以不知道時間。",
                    roman: "Sigye-reul seonmulhago sipeoyo. Sigye-ga eopseoseo sigan-eul moreugesseoyo.",
                    learningTarget: {
                        "ko": "시계",
                        "zh": "時鐘/手錶"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：시계 (時鐘/手錶)",
                        "content": "2. 受格助詞：把手錶當作禮物(送)，用 <span class='hl'>를</span>。<br>3. 因果：없다(沒有) + 어서(因為) = 없어서。"
                    },
                    segments: [
                        { "word": "시계를", "reading": "sigye-reul", "meaning": "手錶", "pos": "名詞+助詞" },
                        { "word": "선물하고 싶어요.", "reading": "seonmulhago sipeoyo", "meaning": "想送禮", "pos": "動詞片語" },
                        { "word": "시계가", "reading": "sigye-ga", "meaning": "時鐘", "pos": "名詞+助詞" },
                        { "word": "없어서", "reading": "eopseoseo", "meaning": "因為沒有", "pos": "形容詞+連接" },
                        { "word": "시간을", "reading": "sigan-eul", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "모르겠어요.", "reading": "moreugesseoyo", "meaning": "不知道", "pos": "動詞" }
                    ]
                },
                {
                    id: 17,
                    targetText: "이 빵집은 케이크가 유명해요. 식빵을 사러 빵집에 다녀올 겁니다.",
                    sourceText: "這家麵包店的蛋糕很有名。我要去麵包店買吐司回來。",
                    roman: "I ppangjib-eun keikeu-ga yumyeonghaeyo. Sikppang-eul sareo ppangjib-e danyeool geomnida.",
                    learningTarget: {
                        "ko": "빵집",
                        "zh": "麵包店"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：빵집 (麵包店)",
                        "content": "2. 主題助詞：強調「這家麵包店」的特點，用 <span class='hl'>은</span>。<br>3. 動作目的：「~(으)러 가다」表示「為了做某事而去」。"
                    },
                    segments: [
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "指示代詞" },
                        { "word": "빵집은", "reading": "ppangjib-eun", "meaning": "麵包店", "pos": "名詞+助詞" },
                        { "word": "케이크가", "reading": "keikeu-ga", "meaning": "蛋糕", "pos": "名詞+助詞" },
                        { "word": "유명해요.", "reading": "yumyeonghaeyo", "meaning": "有名", "pos": "形容詞" },
                        { "word": "식빵을", "reading": "sikppang-eul", "meaning": "吐司", "pos": "名詞+助詞" },
                        { "word": "사러", "reading": "sareo", "meaning": "為了買", "pos": "目的連接" },
                        { "word": "빵집에", "reading": "ppangjib-e", "meaning": "去麵包店", "pos": "目的地" },
                        { "word": "다녀올 겁니다.", "reading": "danyeool geomnida", "meaning": "會去去就回", "pos": "未來式" }
                    ]
                },
                {
                    id: 18,
                    targetText: "친구에게 선물을 줘요. 선물을 예쁘게 포장해 주세요.",
                    sourceText: "送禮物給朋友。請把禮物包裝得漂亮一點。",
                    roman: "Chingu-ege seonmur-eul jwoyo. Seonmur-eul yeppeuge pojanghae juseyo.",
                    learningTarget: {
                        "ko": "선물",
                        "zh": "禮物"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：선물 (禮物)",
                        "content": "2. 對象助詞：給朋友，用 <span class='hl'>에게</span>。<br>3. 請求：~해 주세요 (請幫我做...)。"
                    },
                    segments: [
                        { "word": "친구에게", "reading": "chingu-ege", "meaning": "給朋友", "pos": "對象助詞" },
                        { "word": "선물을", "reading": "seonmur-eul", "meaning": "禮物", "pos": "名詞+助詞" },
                        { "word": "줘요.", "reading": "jwoyo", "meaning": "給", "pos": "動詞" },
                        { "word": "선물을", "reading": "seonmur-eul", "meaning": "禮物", "pos": "名詞+助詞" },
                        { "word": "예쁘게", "reading": "yeppeuge", "meaning": "漂亮地", "pos": "形容詞+副詞化" },
                        { "word": "포장해", "reading": "pojanghae", "meaning": "包裝", "pos": "動詞" },
                        { "word": "주세요.", "reading": "juseyo", "meaning": "請(幫我)", "pos": "輔助動詞" }
                    ]
                },
                {
                    id: 19,
                    targetText: "은행에 돈을 찾으러 가요. 은행은 오전 9시에 문을 열어요.",
                    sourceText: "去銀行領錢。銀行上午9點開門。",
                    roman: "Eunhaeng-e don-eul chajeureo gayo. Eunhaeng-eun ojeon ahop-si-e muneul yeoreoyo.",
                    learningTarget: {
                        "ko": "은행",
                        "zh": "銀行"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：은행 (銀行)",
                        "content": "2. 慣用句：「돈을 찾다」是領錢的意思。<br>3. 時間讀法：幾「點」要用韓文固有詞數字，9點是 아홉 시 (ahop-si)。"
                    },
                    segments: [
                        { "word": "은행에", "reading": "eunhaeng-e", "meaning": "去銀行", "pos": "目的地" },
                        { "word": "돈을", "reading": "don-eul", "meaning": "錢", "pos": "名詞+助詞" },
                        { "word": "찾으러", "reading": "chajeureo", "meaning": "為了領/找", "pos": "目的連接" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "은행은", "reading": "eunhaeng-eun", "meaning": "銀行 (主題)", "pos": "名詞+助詞" },
                        { "word": "오전 9시에", "reading": "ojeon ahop-si-e", "meaning": "在上午9點", "pos": "時間" },
                        { "word": "문을", "reading": "muneul", "meaning": "門", "pos": "名詞+助詞" },
                        { "word": "열어요.", "reading": "yeoreoyo", "meaning": "開", "pos": "動詞" }
                    ]
                },
                {
                    id: 20,
                    targetText: "정원에 장미가 피었어요. 장미가 예쁘네요.",
                    sourceText: "花園裡開了玫瑰花。玫瑰花真漂亮。",
                    roman: "Jeongwon-e jangmi-ga pieosseoyo. Jangmi-ga yeppeuneyo.",
                    learningTarget: {
                        "ko": "장미",
                        "zh": "玫瑰"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：장미 (玫瑰)",
                        "content": "2. 動詞搭配：(花)開 <span class='hl'>피다</span>。<br>3. 感嘆語氣：예쁘다 (漂亮) + 네요 = 예쁘네요 (真漂亮啊)。"
                    },
                    segments: [
                        { "word": "정원에", "reading": "jeongwon-e", "meaning": "在庭院", "pos": "地點" },
                        { "word": "장미가", "reading": "jangmi-ga", "meaning": "玫瑰", "pos": "名詞+助詞" },
                        { "word": "피었어요.", "reading": "pieosseoyo", "meaning": "開了", "pos": "動詞(過去)" },
                        { "word": "장미가", "reading": "jangmi-ga", "meaning": "玫瑰 (主詞)", "pos": "名詞+助詞" },
                        { "word": "예쁘네요.", "reading": "yeppeuneyo", "meaning": "真漂亮啊", "pos": "形容詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "單字 - 名詞篇",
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
                        "ko": "운동",
                        "zh": "運動"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：운동 (運動)",
                        "content": "2. 目的：「~를 위해서」表示「為了...」。<br>3. 義務：~아/어야 하다 (必須做...)"
                    },
                    segments: [
                        { "word": "건강을", "reading": "geongang-eul", "meaning": "健康", "pos": "名詞+助詞" },
                        { "word": "위해서", "reading": "wihaeseo", "meaning": "為了", "pos": "文法助詞" },
                        { "word": "운동을", "reading": "undong-eul", "meaning": "運動", "pos": "名詞+助詞" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "做", "pos": "動詞" },
                        { "word": "매일", "reading": "maeil", "meaning": "每天", "pos": "時間詞" },
                        { "word": "운동을", "reading": "undong-eul", "meaning": "運動", "pos": "名詞+助詞" },
                        { "word": "해야 합니다.", "reading": "haeya hamnida", "meaning": "必須做", "pos": "義務句" }
                    ]
                },
                {
                    id: 22,
                    targetText: "전화번호가 몇 번이에요? 자기만 아는 번호로 설정할 수 있어요.",
                    sourceText: "電話號碼是多少？可以設定成只有自己知道的號碼。",
                    roman: "Jeonhwabeonho-ga myeot beon-ieyo? Jagi-man aneun beonhoro seoljeonghal su isseoyo.",
                    learningTarget: {
                        "ko": "번호",
                        "zh": "號碼"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：번호 (號碼)",
                        "content": "2. 疑問詞：몇 번 (幾號/多少號)。<br>3. 限定：~만 (只有/只)。"
                    },
                    segments: [
                        { "word": "전화번호가", "reading": "jeonhwabeonho-ga", "meaning": "電話號碼", "pos": "名詞+助詞" },
                        { "word": "몇 번이에요?", "reading": "myeot beon-ieyo", "meaning": "是多少/幾號", "pos": "疑問句" },
                        { "word": "자기만", "reading": "jagi-man", "meaning": "只有自己", "pos": "名詞+助詞" },
                        { "word": "아는", "reading": "aneun", "meaning": "知道的", "pos": "動詞修飾" },
                        { "word": "번호로", "reading": "beonhoro", "meaning": "設成號碼", "pos": "名詞+助詞" },
                        { "word": "설정할 수 있어요.", "reading": "seoljeonghal su isseoyo", "meaning": "可以設定", "pos": "可能形" }
                    ]
                },
                {
                    id: 23,
                    targetText: "이번 방학에 여행을 가요. 여행 가방을 하나 사려고 해요.",
                    sourceText: "這次暑假要去旅行。想買一個旅行背包。",
                    roman: "Ibeon banghag-e yeohaeng-eul gayo. Yeohaeng gabang-eul hana saryeogo haeyo.",
                    learningTarget: {
                        "ko": "여행",
                        "zh": "旅行"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：여행 (旅行)",
                        "content": "2. 時間：這次假期 (이번 방학)。<br>3. 意圖計畫：~(으)려고 하다 (打算/想要做...)"
                    },
                    segments: [
                        { "word": "이번", "reading": "ibeon", "meaning": "這次", "pos": "冠形詞" },
                        { "word": "방학에", "reading": "banghag-e", "meaning": "在假期", "pos": "時間+助詞" },
                        { "word": "여행을", "reading": "yeohaeng-eul", "meaning": "旅行", "pos": "名詞+助詞" },
                        { "word": "가요.", "reading": "gayo", "meaning": "去", "pos": "動詞" },
                        { "word": "여행 가방을", "reading": "yeohaeng gabang-eul", "meaning": "旅行背包", "pos": "複合名詞" },
                        { "word": "하나", "reading": "hana", "meaning": "一個", "pos": "數量詞" },
                        { "word": "사려고 해요.", "reading": "saryeogo haeyo", "meaning": "想要買", "pos": "意圖句型" }
                    ]
                },
                {
                    id: 24,
                    targetText: "물 한 잔 주세요. 물이 아주 차가워요.",
                    sourceText: "請給我一杯水。水非常冰涼。",
                    roman: "Mul han jan juseyo. Mur-i aju chagawoyo.",
                    learningTarget: {
                        "ko": "물",
                        "zh": "水"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：물 (水)",
                        "content": "2. 量詞：一杯 (한 잔)。<br>3. 形容詞變化：차갑다 (冰涼) 是ㅂ不規則，變成 차가워요。"
                    },
                    segments: [
                        { "word": "물", "reading": "mul", "meaning": "水", "pos": "名詞" },
                        { "word": "한 잔", "reading": "han jan", "meaning": "一杯", "pos": "數量詞" },
                        { "word": "주세요.", "reading": "juseyo", "meaning": "請給我", "pos": "請求句" },
                        { "word": "물이", "reading": "mur-i", "meaning": "水", "pos": "名詞+助詞" },
                        { "word": "아주", "reading": "aju", "meaning": "非常", "pos": "副詞" },
                        { "word": "차가워요.", "reading": "chagawoyo", "meaning": "冰涼", "pos": "形容詞" }
                    ]
                },
                {
                    id: 25,
                    targetText: "선생님은 교실에 계세요. 선생님께 질문을 해도 될까요?",
                    sourceText: "老師在教室裡。可以向老師提問嗎？",
                    roman: "Seonsaengnim-eun gyosil-e gyeseyo. Seonsaengnim-kke jilmun-eul haedo doelkkayo?",
                    learningTarget: {
                        "ko": "선생님",
                        "zh": "老師"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：선생님 (老師)",
                        "content": "2. 存在敬語：있다 (在) 的敬語是 <span class='hl'>계시다</span>。<br>3. 對象敬語：給/向老師 (선생님께)。"
                    },
                    segments: [
                        { "word": "선생님은", "reading": "seonsaengnim-eun", "meaning": "老師", "pos": "名詞+助詞" },
                        { "word": "교실에", "reading": "gyosil-e", "meaning": "在教室", "pos": "地點" },
                        { "word": "계세요.", "reading": "gyeseyo", "meaning": "在(敬語)", "pos": "動詞" },
                        { "word": "선생님께", "reading": "seonsaengnim-kke", "meaning": "向老師 (敬語)", "pos": "對象助詞" },
                        { "word": "질문을", "reading": "jilmun-eul", "meaning": "提問", "pos": "名詞+助詞" },
                        { "word": "해도 될까요?", "reading": "haedo doelkkayo", "meaning": "可以做嗎", "pos": "許可句型" }
                    ]
                },
                {
                    id: 26,
                    targetText: "음악을 들으면서 공부해요. 저는 다양한 음악을 좋아해요.",
                    sourceText: "一邊聽音樂一邊唸書。我喜歡各式各樣的音樂。",
                    roman: "Eumag-eul deureumyeonseo gongbuhaeyo. Jeo-neun dayanghan eumag-eul joahaeyo.",
                    learningTarget: {
                        "ko": "음악",
                        "zh": "音樂"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：음악 (音樂)",
                        "content": "2. 同時動作：~(으)면서 (一邊...一邊...)。<br>3. 形容詞修飾：다양한 (多樣的)。"
                    },
                    segments: [
                        { "word": "음악을", "reading": "eumag-eul", "meaning": "音樂", "pos": "名詞+助詞" },
                        { "word": "들으면서", "reading": "deureumyeonseo", "meaning": "一邊聽", "pos": "動詞+連接" },
                        { "word": "공부해요.", "reading": "gongbuhaeyo", "meaning": "唸書", "pos": "動詞" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞" },
                        { "word": "다양한", "reading": "dayanghan", "meaning": "多樣的", "pos": "形容詞修飾" },
                        { "word": "음악을", "reading": "eumag-eul", "meaning": "音樂", "pos": "名詞+助詞" },
                        { "word": "좋아해요.", "reading": "joahaeyo", "meaning": "喜歡", "pos": "動詞" }
                    ]
                },
                {
                    id: 27,
                    targetText: "손님이 식사를 하고 있어요. 오늘은 손님이 별로 없습니다.",
                    sourceText: "客人正在吃飯。今天沒什麼客人。",
                    roman: "Sonnim-i siksa-reul hago isseoyo. Oneur-eun sonnim-i byeollo eopseumnida.",
                    learningTarget: {
                        "ko": "손님",
                        "zh": "客人"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：손님 (客人)",
                        "content": "2. 進行式：~고 있다 (正在...)。<br>3. 否定副詞：별로 (不太/沒什麼)。"
                    },
                    segments: [
                        { "word": "손님이", "reading": "sonnim-i", "meaning": "客人", "pos": "名詞+助詞" },
                        { "word": "식사를", "reading": "siksa-reul", "meaning": "用餐", "pos": "名詞+助詞" },
                        { "word": "하고 있어요.", "reading": "hago isseoyo", "meaning": "正在做", "pos": "進行式" },
                        { "word": "오늘은", "reading": "oneur-eun", "meaning": "今天", "pos": "時間詞" },
                        { "word": "손님이", "reading": "sonnim-i", "meaning": "客人", "pos": "名詞+助詞" },
                        { "word": "별로", "reading": "byeollo", "meaning": "不太/沒什麼", "pos": "副詞" },
                        { "word": "없습니다.", "reading": "eopseumnida", "meaning": "沒有", "pos": "形容詞" }
                    ]
                },
                {
                    id: 28,
                    targetText: "취미가 뭐예요? 어릴 때부터 취미로 하고 있어요.",
                    sourceText: "你的興趣是什麼？從小時候開始就當作興趣在做。",
                    roman: "Chwimi-ga mwoyeyo? Eoril ttaebuteo chwimiro hago isseoyo.",
                    learningTarget: {
                        "ko": "취미",
                        "zh": "興趣"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：취미 (興趣)",
                        "content": "2. 疑問詞：뭐 (什麼) + 예요 (是) = 뭐예요?。<br>3. 時間起點：~부터 (從...開始)。"
                    },
                    segments: [
                        { "word": "취미가", "reading": "chwimi-ga", "meaning": "興趣", "pos": "名詞+助詞" },
                        { "word": "뭐예요?", "reading": "mwoyeyo", "meaning": "是什麼", "pos": "疑問句" },
                        { "word": "어릴 때부터", "reading": "eoril ttaebuteo", "meaning": "從小時候開始", "pos": "時間片語" },
                        { "word": "취미로", "reading": "chwimiro", "meaning": "當作興趣", "pos": "名詞+助詞" },
                        { "word": "하고 있어요.", "reading": "hago isseoyo", "meaning": "正在做", "pos": "進行式" }
                    ]
                },
                {
                    id: 29,
                    targetText: "휴대 전화를 집에 두고 왔어요. 휴대 전화로 친구에게 전화를 걸었어요.",
                    sourceText: "把手機放在家裡了。用手機打電話給了朋友。",
                    roman: "Hyudae jeonhwa-reul jib-e dugo wasseoyo. Hyudae jeonhwaro chingu-ege jeonhwa-reul georeosseoyo.",
                    learningTarget: {
                        "ko": "휴대 전화",
                        "zh": "手機"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：휴대 전화 (手機)",
                        "content": "2. 動作狀態：두고 오다 (放下後來了 = 忘記帶/留在那)。<br>3. 工具助詞：~(으)로 (用...)"
                    },
                    segments: [
                        { "word": "휴대 전화를", "reading": "hyudae jeonhwa-reul", "meaning": "手機", "pos": "名詞+助詞" },
                        { "word": "집에", "reading": "jib-e", "meaning": "在家裡", "pos": "地點" },
                        { "word": "두고 왔어요.", "reading": "dugo wasseoyo", "meaning": "留在那裡了", "pos": "動詞片語" },
                        { "word": "휴대 전화로", "reading": "hyudae jeonhwaro", "meaning": "用手機", "pos": "手段助詞" },
                        { "word": "친구에게", "reading": "chingu-ege", "meaning": "給朋友", "pos": "對象助詞" },
                        { "word": "전화를 걸었어요.", "reading": "jeonhwa-reul georeosseoyo", "meaning": "打了電話", "pos": "動詞片語" }
                    ]
                },
                {
                    id: 30,
                    targetText: "그 사람은 춤을 정말 잘 춰요. 춤을 추면 기분이 좋아져요.",
                    sourceText: "他真的跳舞跳得很好。跳舞的話心情會變好。",
                    roman: "Geu saram-eun chum-eul jeongmal jal chwoyo. Chum-eul chumyeon gibun-i joajyeoyo.",
                    learningTarget: {
                        "ko": "춤",
                        "zh": "舞/舞蹈"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：춤 (舞/舞蹈)",
                        "content": "2. 搭配詞：춤을 추다 (跳舞)。잘 춰요 (跳得好)。<br>3. 變化：~아/어지다 (變得...)"
                    },
                    segments: [
                        { "word": "그 사람은", "reading": "geu saram-eun", "meaning": "那個人", "pos": "名詞+助詞" },
                        { "word": "춤을", "reading": "chum-eul", "meaning": "舞", "pos": "名詞+助詞" },
                        { "word": "정말", "reading": "jeongmal", "meaning": "真的", "pos": "副詞" },
                        { "word": "잘 춰요.", "reading": "jal chwoyo", "meaning": "跳得好", "pos": "動詞" },
                        { "word": "춤을", "reading": "chum-eul", "meaning": "舞", "pos": "名詞+助詞" },
                        { "word": "추면", "reading": "chumyeon", "meaning": "跳的話", "pos": "動詞+條件" },
                        { "word": "기분이", "reading": "gibun-i", "meaning": "心情", "pos": "名詞+助詞" },
                        { "word": "좋아져요.", "reading": "joajyeoyo", "meaning": "變好", "pos": "動詞" }
                    ]
                },
                {
                    id: 31,
                    targetText: "저 사람은 누구예요? 이 사람은 형이고, 이 사람은 동생이에요.",
                    sourceText: "那個人是誰？這個人是哥哥，這個人是弟弟。",
                    roman: "Jeo saram-eun nuguyeyo? I saram-eun hyeong-igo, i saram-eun dongsaeng-ieyo.",
                    learningTarget: {
                        "ko": "사람",
                        "zh": "人"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：사람 (人)",
                        "content": "2. 指示詞：저 (那-遠)，이 (這)。<br>3. 並列：名詞 + (이)고，表示「是A，而且是B」。"
                    },
                    segments: [
                        { "word": "저 사람은", "reading": "jeo saram-eun", "meaning": "那個人", "pos": "名詞+助詞" },
                        { "word": "누구예요?", "reading": "nuguyeyo", "meaning": "是誰", "pos": "疑問句" },
                        { "word": "이 사람은", "reading": "i saram-eun", "meaning": "這個人", "pos": "名詞+助詞" },
                        { "word": "형이고", "reading": "hyeong-igo", "meaning": "是哥哥，且", "pos": "名詞+連接" },
                        { "word": "이 사람은", "reading": "i saram-eun", "meaning": "這個人", "pos": "名詞+助詞" },
                        { "word": "동생이에요.", "reading": "dongsaeng-ieyo", "meaning": "是弟弟/弟妹", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 32,
                    targetText: "주말에 수영장에서 수영을 해요. 친구와 함께 수영을 배우고 있습니다.",
                    sourceText: "週末去游泳池游泳。跟朋友一起正在學游泳。",
                    roman: "Jumal-e suyeongjang-eseo suyeong-eul haeyo. Chingu-wa hamkke suyeong-eul baeugo itseumnida.",
                    learningTarget: {
                        "ko": "수영",
                        "zh": "游泳"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：수영 (游泳)",
                        "content": "2. 場所：수영장 (游泳池)。<br>3. 進行式：~고 있다 (正在做...)"
                    },
                    segments: [
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "수영장에서", "reading": "suyeongjang-eseo", "meaning": "在游泳池", "pos": "場所" },
                        { "word": "수영을", "reading": "suyeong-eul", "meaning": "游泳", "pos": "名詞+助詞" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "做", "pos": "動詞" },
                        { "word": "친구와", "reading": "chingu-wa", "meaning": "和朋友", "pos": "名詞+助詞" },
                        { "word": "함께", "reading": "hamkke", "meaning": "一起", "pos": "副詞" },
                        { "word": "수영을", "reading": "suyeong-eul", "meaning": "游泳", "pos": "名詞+助詞" },
                        { "word": "배우고 있습니다.", "reading": "baeugo itseumnida", "meaning": "正在學", "pos": "進行式" }
                    ]
                },
                {
                    id: 33,
                    targetText: "따뜻한 차를 한잔 마셔요. 차를 자주 마셔요.",
                    sourceText: "喝杯熱茶吧。我常喝茶。",
                    roman: "Ttatteutan cha-reul hanjan masyeoyo. Cha-reul jaju masyeoyo.",
                    learningTarget: {
                        "ko": "차",
                        "zh": "茶"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：차 (茶)",
                        "content": "2. 形容詞修飾：따뜻하다 (溫暖) + ㄴ = 따뜻한 (溫暖的/熱的)。<br>3. 頻率副詞：자주 (經常/常常)。"
                    },
                    segments: [
                        { "word": "따뜻한", "reading": "ttatteutan", "meaning": "熱的/溫暖的", "pos": "形容詞修飾" },
                        { "word": "차를", "reading": "cha-reul", "meaning": "茶", "pos": "名詞+助詞" },
                        { "word": "한잔", "reading": "hanjan", "meaning": "一杯", "pos": "數量詞" },
                        { "word": "마셔요.", "reading": "masyeoyo", "meaning": "喝", "pos": "動詞" },
                        { "word": "차를", "reading": "cha-reul", "meaning": "茶", "pos": "名詞+助詞" },
                        { "word": "자주", "reading": "jaju", "meaning": "經常", "pos": "副詞" },
                        { "word": "마셔요.", "reading": "masyeoyo", "meaning": "喝", "pos": "動詞" }
                    ]
                },
                {
                    id: 34,
                    targetText: "이분은 우리 회사 사장님입니다. 바쁘시면 다른 분께 부탁해 볼게요.",
                    sourceText: "這位是我們公司的社長。如果忙的話，我會拜託那位試試。",
                    roman: "Ibun-eun uri hoesa sajangnim-imnida. Bappeusimyeon dareun bun-kke butakhae bolgeyo.",
                    learningTarget: {
                        "ko": "분",
                        "zh": "位/人 (敬語)"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：분 (位/人 - 敬語)",
                        "content": "2. 代名詞敬語：이분 (這位)。<br>3. 對象敬語：분 + 께 (向那位/給那位)。"
                    },
                    segments: [
                        { "word": "이분은", "reading": "ibun-eun", "meaning": "這位", "pos": "代名詞+助詞" },
                        { "word": "우리", "reading": "uri", "meaning": "我們", "pos": "代名詞" },
                        { "word": "회사", "reading": "hoesa", "meaning": "公司", "pos": "名詞" },
                        { "word": "사장님입니다.", "reading": "sajangnim-imnida", "meaning": "是社長", "pos": "名詞+語尾" },
                        { "word": "바쁘시면", "reading": "bappeusimyeon", "meaning": "如果您忙的話", "pos": "條件+敬語" },
                        { "word": "다른", "reading": "dareun", "meaning": "別的", "pos": "形容詞修飾" },
                        { "word": "분께", "reading": "bun-kke", "meaning": "向那位", "pos": "名詞+敬語助詞" },
                        { "word": "부탁해 볼게요.", "reading": "butakhae bolgeyo", "meaning": "我會拜託看看", "pos": "意志句型" }
                    ]
                },
                {
                    id: 35,
                    targetText: "친구가 서울에 살아요. 오늘은 친구를 만날 거예요.",
                    sourceText: "朋友住在首爾。今天打算見朋友。",
                    roman: "Chingu-ga Seour-e sarayo. Oneur-eun chingu-reul mannal geoyeyo.",
                    learningTarget: {
                        "ko": "친구",
                        "zh": "朋友"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：친구 (朋友)",
                        "content": "2. 居住地：地點 + 에 살다 (住在...)。<br>3. 未來計畫：~(으)ㄹ 거예요 (打算.../將要...)"
                    },
                    segments: [
                        { "word": "친구가", "reading": "chingu-ga", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "서울에", "reading": "seour-e", "meaning": "在首爾", "pos": "地點" },
                        { "word": "살아요.", "reading": "sarayo", "meaning": "住", "pos": "動詞" },
                        { "word": "오늘은", "reading": "oneur-eun", "meaning": "今天", "pos": "時間詞" },
                        { "word": "친구를", "reading": "chingu-reul", "meaning": "朋友", "pos": "名詞+助詞" },
                        { "word": "만날 거예요.", "reading": "mannal geoyeyo", "meaning": "打算見面", "pos": "未來式" }
                    ]
                },
                {
                    id: 36,
                    targetText: "어제 재미있는 영화를 봤어요. 이 영화는 영화관에서 보는 게 좋습니다.",
                    sourceText: "昨天看了有趣的電影。這部電影最好在電影院看。",
                    roman: "Eoje jaemiinneun yeonghwa-reul bwasseoyo. I yeonghwa-neun yeonghwagwan-eseo boneun ge josseumnida.",
                    learningTarget: {
                        "ko": "영화",
                        "zh": "電影"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：영화 (電影)",
                        "content": "2. 修飾語：재미있는 (有趣的)。<br>3. 建議：~는 게 좋다 (做...比較好)。"
                    },
                    segments: [
                        { "word": "어제", "reading": "eoje", "meaning": "昨天", "pos": "時間詞" },
                        { "word": "재미있는", "reading": "jaemiinneun", "meaning": "有趣的", "pos": "形容詞修飾" },
                        { "word": "영화를", "reading": "yeonghwa-reul", "meaning": "電影", "pos": "名詞+助詞" },
                        { "word": "봤어요.", "reading": "bwasseoyo", "meaning": "看了", "pos": "動詞(過去)" },
                        { "word": "이 영화는", "reading": "i yeonghwa-neun", "meaning": "這部電影", "pos": "名詞+助詞" },
                        { "word": "영화관에서", "reading": "yeonghwagwan-eseo", "meaning": "在電影院", "pos": "場所" },
                        { "word": "보는 게", "reading": "boneun ge", "meaning": "看的這件事", "pos": "動名詞短語" },
                        { "word": "좋습니다.", "reading": "josseumnida", "meaning": "好/比較好", "pos": "形容詞" }
                    ]
                },
                {
                    id: 37,
                    targetText: "봄은 등산하기에 좋아요. 산을 좋아해서 등산을 자주 합니다.",
                    sourceText: "春天很適合登山。因為喜歡山，所以常去登山。",
                    roman: "Bom-eun deungsanhagi-e joayo. San-eul joahaeseo deungsan-eul jaju hamnida.",
                    learningTarget: {
                        "ko": "등산",
                        "zh": "登山"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：등산 (登山)",
                        "content": "2. 適合：~하기에 좋다 (適合做...)。<br>3. 原因：~아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { "word": "봄은", "reading": "bom-eun", "meaning": "春天", "pos": "名詞+助詞" },
                        { "word": "등산하기에", "reading": "deungsanhagi-e", "meaning": "對於登山來說", "pos": "名詞化+助詞" },
                        { "word": "좋아요.", "reading": "joayo", "meaning": "好/適合", "pos": "形容詞" },
                        { "word": "산을", "reading": "san-eul", "meaning": "山", "pos": "名詞+助詞" },
                        { "word": "좋아해서", "reading": "joahaeseo", "meaning": "因為喜歡", "pos": "動詞+連接" },
                        { "word": "등산을", "reading": "deungsan-eul", "meaning": "登山", "pos": "名詞+助詞" },
                        { "word": "자주 합니다.", "reading": "jaju hamnida", "meaning": "常去/常做", "pos": "動詞片語" }
                    ]
                },
                {
                    id: 38,
                    targetText: "백화점에서 쇼핑을 해요. 쇼핑은 즐거운 취미예요.",
                    sourceText: "在百貨公司購物。購物是快樂的興趣。",
                    roman: "Baekhwajeom-eseo syoping-eul haeyo. Syoping-eun jeulgeoun chwimi-yeyo.",
                    learningTarget: {
                        "ko": "쇼핑",
                        "zh": "購物"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：쇼핑 (購物)",
                        "content": "2. 動詞搭配：쇼핑을 하다 (購物)。<br>3. 形容詞修飾：즐겁다 (快樂) ➝ 즐거운 (快樂的)。"
                    },
                    segments: [
                        { "word": "백화점에서", "reading": "baekhwajeom-eseo", "meaning": "在百貨公司", "pos": "場所" },
                        { "word": "쇼핑을", "reading": "syoping-eul", "meaning": "購物", "pos": "名詞+助詞" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "做", "pos": "動詞" },
                        { "word": "쇼핑은", "reading": "syoping-eun", "meaning": "購物", "pos": "名詞+助詞" },
                        { "word": "즐거운", "reading": "jeulgeoun", "meaning": "快樂的", "pos": "形容詞修飾" },
                        { "word": "취미예요.", "reading": "chwimi-yeyo", "meaning": "是興趣", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 39,
                    targetText: "전화가 왔어요. 필요한 것이 있으면 전화해 주십시오.",
                    sourceText: "電話響了。如果有需要的東西，請打電話。",
                    roman: "Jeonhwa-ga wasseoyo. Piryohan geosi isseumyeon jeonhwahae jusipsio.",
                    learningTarget: {
                        "ko": "전화",
                        "zh": "電話"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：전화 (電話)",
                        "content": "2. 慣用：전화가 오다 (電話來了/響了)。<br>3. 正式請求：~해 주십시오 (請幫忙...)。"
                    },
                    segments: [
                        { "word": "전화가", "reading": "jeonhwa-ga", "meaning": "電話", "pos": "名詞+助詞" },
                        { "word": "왔어요.", "reading": "wasseoyo", "meaning": "來了/響了", "pos": "動詞(過去)" },
                        { "word": "필요한", "reading": "piryohan", "meaning": "需要的", "pos": "形容詞修飾" },
                        { "word": "것이", "reading": "geosi", "meaning": "東西 (主詞)", "pos": "名詞+助詞" },
                        { "word": "있으면", "reading": "isseumyeon", "meaning": "如果有", "pos": "條件假設" },
                        { "word": "전화해", "reading": "jeonhwahae", "meaning": "打電話", "pos": "動詞" },
                        { "word": "주십시오.", "reading": "jusipsio", "meaning": "請(做)", "pos": "輔助動詞" }
                    ]
                },
                {
                    id: 40,
                    targetText: "벽에 그림이 걸려 있어요. 저는 그림을 배웁니다.",
                    sourceText: "牆上掛著一幅畫。我正在學畫畫。",
                    roman: "Byeog-e geurim-i geollyeo isseoyo. Jeo-neun geurim-eul baeumnida.",
                    learningTarget: {
                        "ko": "그림",
                        "zh": "畫/圖畫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：그림 (畫/圖畫)",
                        "content": "2. 狀態持續：걸려 있다 (掛著)。<br>3. 動詞搭配：그림을 배우다 (學畫畫)。"
                    },
                    segments: [
                        { "word": "벽에", "reading": "byeog-e", "meaning": "在牆上", "pos": "地點" },
                        { "word": "그림이", "reading": "geurim-i", "meaning": "畫", "pos": "名詞+助詞" },
                        { "word": "걸려 있어요.", "reading": "geollyeo isseoyo", "meaning": "掛著", "pos": "狀態持續" },
                        { "word": "저는", "reading": "jeo-neun", "meaning": "我", "pos": "代名詞" },
                        { "word": "그림을", "reading": "geurim-eul", "meaning": "畫/圖畫", "pos": "名詞+助詞" },
                        { "word": "배웁니다.", "reading": "baeumnida", "meaning": "學習", "pos": "動詞" }
                    ]
                }
            ]
        }
    ]
});

courseData.push({
    category: "單字 - 名詞篇",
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
                        "ko": "공책",
                        "zh": "筆記本"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：공책 (筆記本)",
                        "content": "2. 位置：寫「在」筆記本上，用 <span class='hl'>에</span>。<br>3. 請求：~아/어 줄 수 있어요? (能幫我...嗎？)。"
                    },
                    segments: [
                        { "word": "공책에", "reading": "gongchaeg-e", "meaning": "在筆記本上", "pos": "地點" },
                        { "word": "이름을", "reading": "ireum-eul", "meaning": "名字", "pos": "名詞+助詞" },
                        { "word": "쓰세요.", "reading": "sseuseyo", "meaning": "請寫", "pos": "請求句" },
                        { "word": "미안하지만", "reading": "mianhajiman", "meaning": "雖然抱歉", "pos": "連接語尾" },
                        { "word": "공책", "reading": "gongchaek", "meaning": "筆記本", "pos": "名詞" },
                        { "word": "좀", "reading": "jom", "meaning": "稍微", "pos": "副詞" },
                        { "word": "빌려 줄 수 있어요?", "reading": "billyeo jul su isseoyo", "meaning": "能借我嗎", "pos": "請求句型" }
                    ]
                },
                {
                    id: 42,
                    targetText: "이 길은 아주 넓어요. 비가 와서 길이 미끄러워요.",
                    sourceText: "這條路很寬。因為下雨，路很滑。",
                    roman: "I gir-eun aju neolbeoyo. Bi-ga waseo gir-i mikkeureowoyo.",
                    learningTarget: {
                        "ko": "길",
                        "zh": "路"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：길 (路)",
                        "content": "2. 形容詞修飾：넓다 (寬)。<br>3. 原因：~아/어서 (因為...所以...)。"
                    },
                    segments: [
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "길은", "reading": "gir-eun", "meaning": "路", "pos": "名詞+助詞" },
                        { "word": "아주", "reading": "aju", "meaning": "非常", "pos": "副詞" },
                        { "word": "넓어요.", "reading": "neolbeoyo", "meaning": "寬", "pos": "形容詞" },
                        { "word": "비가", "reading": "bi-ga", "meaning": "雨", "pos": "名詞+助詞" },
                        { "word": "와서", "reading": "waseo", "meaning": "因為下/來", "pos": "動詞+連接" },
                        { "word": "길이", "reading": "gir-i", "meaning": "路", "pos": "名詞+助詞" },
                        { "word": "미끄러워요.", "reading": "mikkeureowoyo", "meaning": "滑", "pos": "形容詞" }
                    ]
                },
                {
                    id: 43,
                    targetText: "이 책의 내용이 재미있어요. 축제 내용을 좀 알려 주실 수 있어요?",
                    sourceText: "這本書的內容很有趣。能稍微告訴我慶典的內容嗎？",
                    roman: "I chaeg-ui naeyong-i jaemiisseoyo. Chukje naeyong-eul jom allyeo jusil su isseoyo?",
                    learningTarget: {
                        "ko": "내용",
                        "zh": "內容"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：내용 (內容)",
                        "content": "2. 所有格：책의 (書的)，發音為 [채게]。<br>3. 敬語請求：주실 수 있어요? (您可以...嗎？)。"
                    },
                    segments: [
                        { "word": "이", "reading": "i", "meaning": "這", "pos": "冠形詞" },
                        { "word": "책의", "reading": "chaeg-ui", "meaning": "書的", "pos": "名詞+助詞" },
                        { "word": "내용이", "reading": "naeyong-i", "meaning": "內容", "pos": "名詞+助詞" },
                        { "word": "재미있어요.", "reading": "jaemiisseoyo", "meaning": "有趣", "pos": "形容詞" },
                        { "word": "축제", "reading": "chukje", "meaning": "慶典/祭典", "pos": "名詞" },
                        { "word": "내용을", "reading": "naeyong-eul", "meaning": "內容", "pos": "名詞+助詞" },
                        { "word": "좀", "reading": "jom", "meaning": "稍微", "pos": "副詞" },
                        { "word": "알려 주실 수 있어요?", "reading": "allyeo jusil su isseoyo", "meaning": "能告訴我嗎", "pos": "請求句型" }
                    ]
                },
                {
                    id: 44,
                    targetText: "주말에 무슨 계획이 있어요? 계획을 세우고 여행을 가면 좋습니다.",
                    sourceText: "週末有什麼計畫嗎？我覺得制定計畫去旅行比較好。",
                    roman: "Jumal-e museun gyehoeg-i isseoyo? Gyehoeg-eul seugo yeohaeng-eul gamyeon josseumnida.",
                    learningTarget: {
                        "ko": "계획",
                        "zh": "計畫"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：계획 (計畫)",
                        "content": "2. 搭配詞：계획을 세우다 (制定計畫)。<br>3. 假設：~(으)면 (如果...)"
                    },
                    segments: [
                        { "word": "주말에", "reading": "jumal-e", "meaning": "在週末", "pos": "時間詞" },
                        { "word": "무슨", "reading": "museun", "meaning": "什麼", "pos": "疑問冠形詞" },
                        { "word": "계획이", "reading": "gyehoeg-i", "meaning": "計畫", "pos": "名詞+助詞" },
                        { "word": "있어요?", "reading": "isseoyo", "meaning": "有嗎", "pos": "形容詞" },
                        { "word": "계획을", "reading": "gyehoeg-eul", "meaning": "計畫", "pos": "名詞+助詞" },
                        { "word": "세우고", "reading": "seugo", "meaning": "制定且...", "pos": "動詞+連接" },
                        { "word": "여행을", "reading": "yeohaeng-eul", "meaning": "旅行", "pos": "名詞+助詞" },
                        { "word": "가면", "reading": "gamyeon", "meaning": "去的話", "pos": "動詞+條件" },
                        { "word": "좋습니다.", "reading": "josseumnida", "meaning": "好", "pos": "形容詞" }
                    ]
                },
                {
                    id: 45,
                    targetText: "의자에 앉으세요. 오래 앉아 있어도 의자가 편안합니다.",
                    sourceText: "請坐在椅子上。就算坐很久，這椅子也很舒服。",
                    roman: "Uija-e anjeuseyo. Orae anja isseodo uija-ga pyeonanhamnida.",
                    learningTarget: {
                        "ko": "의자",
                        "zh": "椅子"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：의자 (椅子)",
                        "content": "2. 動作地點：坐在... (에 앉다)。<br>3. 讓步：~아/어도 (即使...也...)"
                    },
                    segments: [
                        { "word": "의자에", "reading": "uija-e", "meaning": "在椅子上", "pos": "地點" },
                        { "word": "앉으세요.", "reading": "anjeuseyo", "meaning": "請坐", "pos": "請求句" },
                        { "word": "오래", "reading": "orae", "meaning": "很久", "pos": "副詞" },
                        { "word": "앉아 있어도", "reading": "anja isseodo", "meaning": "即使坐著", "pos": "動詞片語" },
                        { "word": "의자가", "reading": "uija-ga", "meaning": "椅子", "pos": "名詞+助詞" },
                        { "word": "편안합니다.", "reading": "pyeonanhamnida", "meaning": "舒適/舒服", "pos": "形容詞" }
                    ]
                },
                {
                    id: 46,
                    targetText: "약속 장소가 어디예요? 이곳이 사진 찍기 좋은 장소라고 해요.",
                    sourceText: "約定場所在哪裡？聽說這裡是適合拍照的好地方。",
                    roman: "Yaksok jangso-ga eodiyeyo? Igos-i sajin jjikgi joeun jangsorago haeyo.",
                    learningTarget: {
                        "ko": "장소",
                        "zh": "場所/地方"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：장소 (場所/地方)",
                        "content": "2. 名詞化：사진 찍기 (拍照這件事)。<br>3. 引用：~라고 해요 (說是.../叫做...)"
                    },
                    segments: [
                        { "word": "약속", "reading": "yaksok", "meaning": "約定", "pos": "名詞" },
                        { "word": "장소가", "reading": "jangso-ga", "meaning": "場所", "pos": "名詞+助詞" },
                        { "word": "어디예요?", "reading": "eodiyeyo", "meaning": "在哪裡", "pos": "疑問句" },
                        { "word": "이곳이", "reading": "igos-i", "meaning": "這裡", "pos": "代名詞+助詞" },
                        { "word": "사진 찍기", "reading": "sajin jjikgi", "meaning": "拍照", "pos": "名詞化片語" },
                        { "word": "좋은", "reading": "joeun", "meaning": "好的", "pos": "形容詞修飾" },
                        { "word": "장소라고", "reading": "jangsorago", "meaning": "說是場所", "pos": "名詞+引用" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "說/稱做", "pos": "動詞" }
                    ]
                },
                {
                    id: 47,
                    targetText: "시험을 위해서 열심히 공부를 해요. 공부와 일을 같이 하려면 힘들겠어요.",
                    sourceText: "為了考試努力唸書。要兼顧唸書和工作很辛苦吧。",
                    roman: "Siheom-eul wihaeseo yeolsimhi gongbu-reul haeyo. Gongbu-wa ir-eul gachi haryeomyeon himdeulgesseoyo.",
                    learningTarget: {
                        "ko": "공부",
                        "zh": "唸書/學習"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：공부 (唸書/學習)",
                        "content": "2. 目的：~를 위해서 (為了...)。<br>3. 意圖假設：~(으)려면 (如果想要做...的話)。"
                    },
                    segments: [
                        { "word": "시험을", "reading": "siheom-eul", "meaning": "考試", "pos": "名詞+助詞" },
                        { "word": "위해서", "reading": "wihaeseo", "meaning": "為了", "pos": "文法助詞" },
                        { "word": "열심히", "reading": "yeolsimhi", "meaning": "努力地", "pos": "副詞" },
                        { "word": "공부를", "reading": "gongbu-reul", "meaning": "唸書", "pos": "名詞+助詞" },
                        { "word": "해요.", "reading": "haeyo", "meaning": "做", "pos": "動詞" },
                        { "word": "공부와", "reading": "gongbu-wa", "meaning": "唸書和", "pos": "名詞+連接" },
                        { "word": "일을", "reading": "ir-eul", "meaning": "工作", "pos": "名詞+助詞" },
                        { "word": "같이", "reading": "gachi", "meaning": "一起", "pos": "副詞" },
                        { "word": "하려면", "reading": "haryeomyeon", "meaning": "如果想做", "pos": "條件假設" },
                        { "word": "힘들겠어요.", "reading": "himdeulgesseoyo", "meaning": "會很辛苦吧", "pos": "形容詞+推測" }
                    ]
                },
                {
                    id: 48,
                    targetText: "지금 시간이 없어요. 보고 싶은 시간에 볼 수 있습니다.",
                    sourceText: "現在沒有時間。可以在想看的時間看。",
                    roman: "Jigeum sigan-i eopseoyo. Bogo sipeun sigan-e bol su itseumnida.",
                    learningTarget: {
                        "ko": "시간",
                        "zh": "時間"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：시간 (時間)",
                        "content": "2. 想做...：~고 싶다 (想)。<br>3. 能力/可能：~(으)ㄹ 수 있다 (可以...)"
                    },
                    segments: [
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "시간이", "reading": "sigan-i", "meaning": "時間", "pos": "名詞+助詞" },
                        { "word": "없어요.", "reading": "eopseoyo", "meaning": "沒有", "pos": "形容詞" },
                        { "word": "보고 싶은", "reading": "bogo sipeun", "meaning": "想看的", "pos": "修飾句" },
                        { "word": "시간에", "reading": "sigan-e", "meaning": "在時間", "pos": "名詞+助詞" },
                        { "word": "볼 수 있습니다.", "reading": "bol su itseumnida", "meaning": "可以看", "pos": "可能形" }
                    ]
                },
                {
                    id: 49,
                    targetText: "연필이 세 자루 있어요. 연필로 쓰지 마세요.",
                    sourceText: "我有三枝鉛筆。請不要用鉛筆寫。",
                    roman: "Yeonpir-i se jaru isseoyo. Yeonpillo sseuji maseyo.",
                    learningTarget: {
                        "ko": "연필",
                        "zh": "鉛筆"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：연필 (鉛筆)",
                        "content": "2. 量詞：鉛筆的量詞是 자루 (枝/把)。<br>3. 工具：~(으)로 (用...)"
                    },
                    segments: [
                        { "word": "연필이", "reading": "yeonpir-i", "meaning": "鉛筆", "pos": "名詞+助詞" },
                        { "word": "세 자루", "reading": "se jaru", "meaning": "三枝", "pos": "數量詞" },
                        { "word": "있어요.", "reading": "isseoyo", "meaning": "有", "pos": "形容詞" },
                        { "word": "연필로", "reading": "yeonpillo", "meaning": "用鉛筆", "pos": "手段助詞" },
                        { "word": "쓰지 마세요.", "reading": "sseuji maseyo", "meaning": "請不要寫", "pos": "禁止句型" }
                    ]
                },
                {
                    id: 50,
                    targetText: "제 고향은 부산이에요. 마리 씨 고향은 지금 겨울이에요?",
                    sourceText: "我的故鄉是釜山。瑪麗小姐的故鄉現在是冬天嗎？",
                    roman: "Je gohyang-eun Busanieyo. Mari ssi gohyang-eun jigeum gyeour-ieyo?",
                    learningTarget: {
                        "ko": "고향",
                        "zh": "故鄉"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：고향 (故鄉)",
                        "content": "2. 介紹：A은/는 B이에요/예요 (A是B)。<br>3. 稱呼：名字 + 씨 (先生/小姐)。"
                    },
                    segments: [
                        { "word": "제", "reading": "je", "meaning": "我的", "pos": "代名詞" },
                        { "word": "고향은", "reading": "gohyang-eun", "meaning": "故鄉", "pos": "名詞+助詞" },
                        { "word": "부산이에요.", "reading": "busanieyo", "meaning": "是釜山", "pos": "名詞+語尾" },
                        { "word": "마리 씨", "reading": "mari ssi", "meaning": "瑪麗小姐", "pos": "人名+稱謂" },
                        { "word": "고향은", "reading": "gohyang-eun", "meaning": "故鄉", "pos": "名詞+助詞" },
                        { "word": "지금", "reading": "jigeum", "meaning": "現在", "pos": "時間詞" },
                        { "word": "겨울이에요?", "reading": "gyeour-ieyo", "meaning": "是冬天嗎", "pos": "名詞+語尾" }
                    ]
                },
                {
                    id: 51,
                    targetText: "오늘 숙제가 어려워요. 친구 집에서 숙제를 할 겁니다.",
                    sourceText: "今天的作業很難。打算在朋友家寫作業。",
                    roman: "Oneul sukje-ga eoryeowoyo. Chingu jib-eseo sukje-reul hal geomnida.",
                    learningTarget: {
                        "ko": "숙제",
                        "zh": "作業"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：숙제 (宿題/作業)",
                        "content": "2. 不規則：어렵다(難) 是ㅂ不規則，變成 어려워요。<br>3. 未來意志：~(으)ㄹ 겁니다 (打算...)"
                    },
                    segments: [
                        { "word": "오늘", "reading": "oneul", "meaning": "今天", "pos": "時間詞" },
                        { "word": "숙제가", "reading": "sukje-ga", "meaning": "作業", "pos": "名詞+助詞" },
                        { "word": "어려워요.", "reading": "eoryeowoyo", "meaning": "難", "pos": "形容詞" },
                        { "word": "친구 집에서", "reading": "chingu jib-eseo", "meaning": "在朋友家", "pos": "地點" },
                        { "word": "숙제를", "reading": "sukje-reul", "meaning": "作業", "pos": "名詞+助詞" },
                        { "word": "할 겁니다.", "reading": "hal geomnida", "meaning": "將會做", "pos": "未來式" }
                    ]
                },
                {
                    id: 52,
                    targetText: "휴일에는 보통 집에서 쉬어요. 휴일에 친구 집에 가려고 합니다.",
                    sourceText: "假日通常在家休息。假日打算去朋友家。",
                    roman: "Hyuir-eneun botong jib-eseo swieoyo. Hyuir-e chingu jib-e garyeogo hamnida.",
                    learningTarget: {
                        "ko": "휴일",
                        "zh": "假日"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：휴일 (休日/假日)",
                        "content": "2. 頻率：보통 (通常/普通)。<br>3. 意圖：~(으)려고 하다 (打算做...)"
                    },
                    segments: [
                        { "word": "휴일에는", "reading": "hyuir-eneun", "meaning": "在假日(強調)", "pos": "時間+助詞" },
                        { "word": "보통", "reading": "botong", "meaning": "通常", "pos": "副詞" },
                        { "word": "집에서", "reading": "jib-eseo", "meaning": "在家", "pos": "地點" },
                        { "word": "쉬어요.", "reading": "swieoyo", "meaning": "休息", "pos": "動詞" },
                        { "word": "휴일에", "reading": "hyuir-e", "meaning": "在假日", "pos": "時間詞" },
                        { "word": "친구 집에", "reading": "chingu jib-e", "meaning": "去朋友家", "pos": "目的地" },
                        { "word": "가려고 합니다.", "reading": "garyeogo hamnida", "meaning": "打算去", "pos": "意圖句型" }
                    ]
                },
                {
                    id: 53,
                    targetText: "도서관에서 책을 빌렸어요. 책은 몇 권까지 빌릴 수 있어요?",
                    sourceText: "在圖書館借了書。書可以借到幾本呢？",
                    roman: "Doseogwan-eseo chaeg-eul billyeosseoyo. Chaeg-eun myeot gwonkkaji billil su isseoyo?",
                    learningTarget: {
                        "ko": "책",
                        "zh": "書"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：책 (書)",
                        "content": "2. 量詞：권 (本/卷)。<br>3. 範圍：~까지 (到...)"
                    },
                    segments: [
                        { "word": "도서관에서", "reading": "doseogwan-eseo", "meaning": "在圖書館", "pos": "場所" },
                        { "word": "책을", "reading": "chaeg-eul", "meaning": "書", "pos": "名詞+助詞" },
                        { "word": "빌렸어요.", "reading": "billyeosseoyo", "meaning": "借了", "pos": "動詞(過去)" },
                        { "word": "책은", "reading": "chaeg-eun", "meaning": "書(主題)", "pos": "名詞+助詞" },
                        { "word": "몇 권까지", "reading": "myeot gwonkkaji", "meaning": "到幾本", "pos": "數量詞" },
                        { "word": "빌릴 수 있어요?", "reading": "billil su isseoyo", "meaning": "可以借嗎", "pos": "可能形" }
                    ]
                },
                {
                    id: 54,
                    targetText: "그 가게의 주소를 몰라요. 여기에 주소를 기입해 주세요.",
                    sourceText: "我不知道那家店的地址。請在這裡填寫地址。",
                    roman: "Geu gage-ui juso-reul mollayo. Yeogi-e juso-reul giiphae juseyo.",
                    learningTarget: {
                        "ko": "주소",
                        "zh": "地址"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：주소 (地址)",
                        "content": "2. 所有格：가게의 (店的)。<br>3. 請求：~아/어 주세요 (請做...)"
                    },
                    segments: [
                        { "word": "그", "reading": "geu", "meaning": "那", "pos": "冠形詞" },
                        { "word": "가게의", "reading": "gage-ui", "meaning": "店的", "pos": "名詞+助詞" },
                        { "word": "주소를", "reading": "juso-reul", "meaning": "地址", "pos": "名詞+助詞" },
                        { "word": "몰라요.", "reading": "mollayo", "meaning": "不知道", "pos": "動詞" },
                        { "word": "여기에", "reading": "yeogi-e", "meaning": "在這裡", "pos": "地點" },
                        { "word": "주소를", "reading": "juso-reul", "meaning": "地址", "pos": "名詞+助詞" },
                        { "word": "기입해 주세요.", "reading": "giiphae juseyo", "meaning": "請填寫", "pos": "請求句" }
                    ]
                },
                {
                    id: 55,
                    targetText: "겨울 방학이 곧 시작돼요. 여름 방학에 바다에 가고 싶어요.",
                    sourceText: "寒假快到了。暑假想去海邊。",
                    roman: "Gyeoul banghag-i got sijakdwaeyo. Yeoreum banghag-e bada-e gago sipeoyo.",
                    learningTarget: {
                        "ko": "방학",
                        "zh": "假期"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：방학 (假期)",
                        "content": "2. 詞彙：겨울 방학 (寒假), 여름 방학 (暑假)。<br>3. 願望：~고 싶다 (想要...)"
                    },
                    segments: [
                        { "word": "겨울", "reading": "gyeoul", "meaning": "冬天", "pos": "名詞" },
                        { "word": "방학이", "reading": "banghag-i", "meaning": "假期", "pos": "名詞+助詞" },
                        { "word": "곧", "reading": "got", "meaning": "馬上/快要", "pos": "副詞" },
                        { "word": "시작돼요.", "reading": "sijakdwaeyo", "meaning": "開始", "pos": "動詞" },
                        { "word": "여름", "reading": "yeoreum", "meaning": "夏天", "pos": "名詞" },
                        { "word": "방학에", "reading": "banghag-e", "meaning": "在假期", "pos": "名詞+助詞" },
                        { "word": "바다에", "reading": "bada-e", "meaning": "去海邊", "pos": "目的地" },
                        { "word": "가고 싶어요.", "reading": "gago sipeoyo", "meaning": "想去", "pos": "文法慣用型" }
                    ]
                },
                {
                    id: 56,
                    targetText: "예쁜 필통을 샀어요. 필통에 지우개가 들어 있어요.",
                    sourceText: "買了漂亮的筆袋。筆袋裡裝著橡皮擦。",
                    roman: "Yeppeun piltong-eul sasseoyo. Piltong-e jiugae-ga deureo isseoyo.",
                    learningTarget: {
                        "ko": "필통",
                        "zh": "筆袋"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：필통 (筆袋)",
                        "content": "2. 形容詞修飾：예쁘다(漂亮) + ㄴ = 예쁜。<br>3. 狀態：들어 있다 (裝著/在裡面)。"
                    },
                    segments: [
                        { "word": "예쁜", "reading": "yeppeun", "meaning": "漂亮的", "pos": "形容詞修飾" },
                        { "word": "필통을", "reading": "piltong-eul", "meaning": "筆袋", "pos": "名詞+助詞" },
                        { "word": "샀어요.", "reading": "sasseoyo", "meaning": "買了", "pos": "動詞(過去)" },
                        { "word": "필통에", "reading": "piltong-e", "meaning": "在筆袋裡", "pos": "地點" },
                        { "word": "지우개가", "reading": "jiugae-ga", "meaning": "橡皮擦", "pos": "名詞+助詞" },
                        { "word": "들어 있어요.", "reading": "deureo isseoyo", "meaning": "裝著/有", "pos": "動詞片語" }
                    ]
                },
                {
                    id: 57,
                    targetText: "어제 친구와 약속이 있었어요. 약속 시간에 늦지 마세요.",
                    sourceText: "昨天和朋友有約。請不要遲得比約定時間晚。",
                    roman: "Eoje chingu-wa yaksog-i isseosseoyo. Yaksok sigan-e neutji maseyo.",
                    learningTarget: {
                        "ko": "약속",
                        "zh": "約定"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：약속 (約定)",
                        "content": "2. 搭配：약속이 있다 (有約)。<br>3. 禁止：~지 마세요 (請不要...)"
                    },
                    segments: [
                        { "word": "어제", "reading": "eoje", "meaning": "昨天", "pos": "時間詞" },
                        { "word": "친구와", "reading": "chingu-wa", "meaning": "和朋友", "pos": "名詞+助詞" },
                        { "word": "약속이", "reading": "yaksog-i", "meaning": "約定", "pos": "名詞+助詞" },
                        { "word": "있었어요.", "reading": "isseosseoyo", "meaning": "有了(過去)", "pos": "形容詞(過去)" },
                        { "word": "약속", "reading": "yaksok", "meaning": "約定", "pos": "名詞" },
                        { "word": "시간에", "reading": "sigan-e", "meaning": "在時間", "pos": "名詞+助詞" },
                        { "word": "늦지 마세요.", "reading": "neutji maseyo", "meaning": "請別遲到", "pos": "禁止句型" }
                    ]
                },
                {
                    id: 58,
                    targetText: "책상이 깨끗해요. 물건을 책상 위에 놓았습니다.",
                    sourceText: "書桌很乾淨。把東西放在桌子上了。",
                    roman: "Chaeksang-i kkaekkeutaeyo. Mulgeon-eul chaeksang wi-e noatseumnida.",
                    learningTarget: {
                        "ko": "책상",
                        "zh": "書桌"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：책상 (書桌)",
                        "content": "2. 形容詞：깨끗하다 (乾淨)。<br>3. 位置：名詞 + 위 (上面)。"
                    },
                    segments: [
                        { "word": "책상이", "reading": "chaeksang-i", "meaning": "書桌", "pos": "名詞+助詞" },
                        { "word": "깨끗해요.", "reading": "kkaekkeutaeyo", "meaning": "乾淨", "pos": "形容詞" },
                        { "word": "물건을", "reading": "mulgeon-eul", "meaning": "東西/物品", "pos": "名詞+助詞" },
                        { "word": "책상", "reading": "chaeksang", "meaning": "書桌", "pos": "名詞" },
                        { "word": "위에", "reading": "wi-e", "meaning": "上面", "pos": "方位詞" },
                        { "word": "놓았습니다.", "reading": "noatseumnida", "meaning": "放了", "pos": "動詞" }
                    ]
                },
                {
                    id: 59,
                    targetText: "도서관에서 사전을 찾았어요. 저기요, 사전을 좀 사고 싶은데요.",
                    sourceText: "在圖書館找了辭典。不好意思，我想買辭典。",
                    roman: "Doseogwan-eseo sajeon-eul chajasseoyo. Jeogiyo, sajeon-eul jom sago sipeundeyo.",
                    learningTarget: {
                        "ko": "사전",
                        "zh": "辭典"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：사전 (辭典)",
                        "content": "2. 動詞搭配：사전을 찾다 (查辭典/找辭典)。<br>3. 委婉結尾：~는데요 (我想.../那個...)。"
                    },
                    segments: [
                        { "word": "도서관에서", "reading": "doseogwan-eseo", "meaning": "在圖書館", "pos": "場所" },
                        { "word": "사전을", "reading": "sajeon-eul", "meaning": "辭典", "pos": "名詞+助詞" },
                        { "word": "찾았어요.", "reading": "chajasseoyo", "meaning": "找了", "pos": "動詞(過去)" },
                        { "word": "저기요", "reading": "jeogiyo", "meaning": "不好意思(叫人)", "pos": "感嘆詞" },
                        { "word": "사전을", "reading": "sajeon-eul", "meaning": "辭典", "pos": "名詞+助詞" },
                        { "word": "좀", "reading": "jom", "meaning": "稍微", "pos": "副詞" },
                        { "word": "사고 싶은데요.", "reading": "sago sipeundeyo", "meaning": "想買...", "pos": "委婉表達" }
                    ]
                },
                {
                    id: 60,
                    targetText: "여기는 점심때 사람이 많아요. 지하철을 탈 때보다 일찍 나옵니다.",
                    sourceText: "這裡午餐時間人很多。比搭地鐵的時候更早出門。",
                    roman: "Yeogi-neun jeomsim-ttae saram-i manayo. Jihacheor-eul tal ttaeboda iljjik naomnida.",
                    learningTarget: {
                        "ko": "때",
                        "zh": "時候"
                    },
                    imageUrl: "",
                    grammarNote: {
                        "title": "關鍵名詞：때 (時候)",
                        "content": "2. 名詞接續：午餐時間 (점심때)。<br>3. 比較：名詞 + 보다 (比...)"
                    },
                    segments: [
                        { "word": "여기는", "reading": "yeogi-neun", "meaning": "這裡是", "pos": "代名詞+助詞" },
                        { "word": "점심때", "reading": "jeomsim-ttae", "meaning": "午餐時間", "pos": "時間詞" },
                        { "word": "사람이", "reading": "saram-i", "meaning": "人", "pos": "名詞+助詞" },
                        { "word": "많아요.", "reading": "manayo", "meaning": "很多", "pos": "形容詞" },
                        { "word": "지하철을", "reading": "jihacheor-eul", "meaning": "地鐵", "pos": "名詞+助詞" },
                        { "word": "탈 때보다", "reading": "tal ttaeboda", "meaning": "比搭乘的時候", "pos": "動詞片語+比較" },
                        { "word": "일찍", "reading": "iljjik", "meaning": "早/提早", "pos": "副詞" },
                        { "word": "나옵니다.", "reading": "naomnida", "meaning": "出來/出門", "pos": "動詞" }
                    ]
                }
            ]
        }
    ]
});

// #endregion