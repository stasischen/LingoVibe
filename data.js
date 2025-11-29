const courseData = [
    {
        title: "Part 1: 基礎名詞 (001-010)",
        sentences: [
            {
                id: 1,
                chinese: "那個人是誰？",
                korean: "저 사람은 누구입니까?",
                roman: "Jeo saram-eun nugu-imnida?",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>사람 (人)</span>。<br>2. <b>疑問句：</b>名詞 + 입니까? (是...嗎？)",
                segments: [
                    { word: "저", reading: "jeo", meaning: "那個", pos: "代名詞" },
                    { word: "사람은", reading: "saram-eun", meaning: "人 (主題)", pos: "名詞+助詞" },
                    { word: "누구입니까", reading: "nugu-imnida", meaning: "是誰?", pos: "疑問詞+語尾" }
                ]
            },
            {
                id: 2,
                chinese: "請寫下名字。",
                korean: "이름을 쓰세요.",
                roman: "Ireum-eul sseuseyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>이름 (名字)</span>。<br>2. <b>命令/請求：</b>動詞字根 + (으)세요 (請做...)",
                segments: [
                    { word: "이름을", reading: "ireum-eul", meaning: "名字 (受詞)", pos: "名詞+助詞" },
                    { word: "쓰세요", reading: "sseuseyo", meaning: "請寫", pos: "動詞" }
                ]
            },
            {
                id: 3,
                chinese: "你是哪個國家的人？",
                korean: "어느 나라 사람입니까?",
                roman: "Eoneu nara saram-imnida?",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>나라 (國家)</span>。<br>2. <b>冠詞：</b>어느 (哪個) + 名詞。",
                segments: [
                    { word: "어느", reading: "eoneu", meaning: "哪個", pos: "冠詞" },
                    { word: "나라", reading: "nara", meaning: "國家", pos: "名詞" },
                    { word: "사람입니까", reading: "saram-imnida", meaning: "是人嗎?", pos: "名詞+語尾" }
                ]
            },
            {
                id: 4,
                chinese: "我們全家都很健康。",
                korean: "우리 가족은 모두 건강해요.",
                roman: "Uri gajog-eun modu geonganghaeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>가족 (家族/家人)</span>。<br>2. <b>所有格：</b>韓國人習慣說「我們(우리)家」而不是「我(내)家」。",
                segments: [
                    { word: "우리", reading: "uri", meaning: "我們", pos: "代名詞" },
                    { word: "가족은", reading: "gajog-eun", meaning: "家人 (主題)", pos: "名詞+助詞" },
                    { word: "모두", reading: "modu", meaning: "全部/都", pos: "副詞" },
                    { word: "건강해요", reading: "geonganghaeyo", meaning: "健康", pos: "形容詞" }
                ]
            },
            {
                id: 5,
                chinese: "我約了朋友見面。",
                korean: "친구와 약속이 있어요.",
                roman: "Chingu-wa yaksog-i isseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>친구 (朋友)</span>。<br>2. <b>有無：</b>약속이 있다 (有約/有約定)。",
                segments: [
                    { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                    { word: "약속이", reading: "yaksog-i", meaning: "約定/約 (主詞)", pos: "名詞+助詞" },
                    { word: "있어요", reading: "isseoyo", meaning: "有", pos: "形容詞" }
                ]
            },
            {
                id: 6,
                chinese: "父母住在故鄉。",
                korean: "부모님은 고향에 사세요.",
                roman: "Bumonim-eun gohyang-e saseyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>부모님 (父母親)</span>。<br>2. <b>敬語動詞：</b>住(살다) 的敬語是 사시다 ➝ 사세요。",
                segments: [
                    { word: "부모님은", reading: "bumonim-eun", meaning: "父母親 (主題)", pos: "名詞+助詞" },
                    { word: "고향에", reading: "gohyang-e", meaning: "在故鄉", pos: "地點" },
                    { word: "사세요", reading: "saseyo", meaning: "住 (敬語)", pos: "動詞" }
                ]
            },
            {
                id: 7,
                chinese: "這裡是我們的學校。",
                korean: "여기가 우리 학교입니다.",
                roman: "Yeogi-ga uri hakgyo-imnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>학교 (學校)</span>。<br>2. <b>指示代詞：</b>여기 (這裡)。",
                segments: [
                    { word: "여기가", reading: "yeogi-ga", meaning: "這裡 (主詞)", pos: "代名詞+助詞" },
                    { word: "우리", reading: "uri", meaning: "我們", pos: "代名詞" },
                    { word: "학교입니다", reading: "hakgyo-imnida", meaning: "是學校", pos: "名詞+語尾" }
                ]
            },
            {
                id: 8,
                chinese: "公司離家很遠。",
                korean: "회사가 집에서 멀어요.",
                roman: "Hoesa-ga jib-eseo meoreoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>회사 (公司)</span>。<br>2. <b>距離結構：</b>A가(A地) B에서(離B地) 멀다(遠)。",
                segments: [
                    { word: "회사가", reading: "hoesa-ga", meaning: "公司 (主詞)", pos: "名詞+助詞" },
                    { word: "집에서", reading: "jib-eseo", meaning: "離家/從家", pos: "場所" },
                    { word: "멀어요", reading: "meoreoyo", meaning: "遠", pos: "形容詞" }
                ]
            },
            {
                id: 9,
                chinese: "今天工作很多。",
                korean: "오늘은 일이 많아요.",
                roman: "Oneul-eun ir-i manayo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>일 (工作/事情)</span>。<br>2. <b>發音：</b>많아요 發音為 [마나요] (h音脫落)。",
                segments: [
                    { word: "오늘은", reading: "oneul-eun", meaning: "今天 (主題)", pos: "時間詞" },
                    { word: "일이", reading: "ir-i", meaning: "工作 (主詞)", pos: "名詞+助詞" },
                    { word: "많아요", reading: "manayo", meaning: "很多", pos: "形容詞" }
                ]
            },
            {
                id: 10,
                chinese: "這是什麼水？",
                korean: "이것은 무슨 물입니까?",
                roman: "Igeos-eun museun mur-imnida?",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>물 (水)</span>。<br>2. <b>疑問詞：</b>무슨 (什麼) + 名詞。",
                segments: [
                    { word: "이것은", reading: "igeos-eun", meaning: "這個", pos: "代名詞+助詞" },
                    { word: "무슨", reading: "museun", meaning: "什麼", pos: "疑問冠詞" },
                    { word: "물입니까", reading: "mur-imnida", meaning: "是水嗎?", pos: "名詞+語尾" }
                ]
            }
        ]
    }
    // 下一批資料請貼在這邊 (不要刪掉這個 ] )
];