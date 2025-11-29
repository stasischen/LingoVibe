const courseData = [
    {
        title: "001-010 : 場所與生活 (基礎名詞)",
        sentences: [
            {
                id: 1,
                chinese: "在家裡我會做料理。",
                korean: "집에서는 제가 요리를 합니다.",
                roman: "Jib-eseoneun je-ga yori-reul hamnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>집 (家)</span>。<br>2. <b>強調地點：</b>「~에서는」比單純的「~에서」多了強調語氣，表示「在這個地方（而不是別處）」。",
                segments: [
                    { word: "집에서는", reading: "jib-eseoneun", meaning: "在家裡 (強調)", pos: "名詞+助詞" },
                    { word: "제가", reading: "je-ga", meaning: "我 (主詞)", pos: "代名詞+助詞" },
                    { word: "요리를", reading: "yori-reul", meaning: "料理 (受詞)", pos: "名詞+助詞" },
                    { word: "합니다", reading: "hamnida", meaning: "做 (敬語)", pos: "動詞" }
                ]
            },
            {
                id: 2,
                chinese: "在百貨公司買了帽子。",
                korean: "백화점에서 모자를 샀어요.",
                roman: "Baekhwajeom-eseo moja-reul sasseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>백화점 (百貨公司)</span>。<br>2. <b>動作場所：</b>「場所 + 에서」表示在某處進行某動作。",
                segments: [
                    { word: "백화점에서", reading: "baekhwajeom-eseo", meaning: "在百貨公司", pos: "場所" },
                    { word: "모자를", reading: "moja-reul", meaning: "帽子", pos: "名詞+助詞" },
                    { word: "샀어요", reading: "sasseoyo", meaning: "買了", pos: "動詞(過去式)" }
                ]
            },
            {
                id: 3,
                chinese: "這家餐廳的料理真的很好吃。",
                korean: "이 식당 음식이 정말 맛있어요.",
                roman: "I sikdang eumsig-i jeongmal masisseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>식당 (餐廳)</span>。<br>2. <b>發音連音：</b>「음식이」發音為 [음시기]。",
                segments: [
                    { word: "이", reading: "i", meaning: "這", pos: "指示代詞" },
                    { word: "식당", reading: "sikdang", meaning: "餐廳", pos: "名詞" },
                    { word: "음식이", reading: "eumsig-i", meaning: "食物 (主詞)", pos: "名詞+助詞" },
                    { word: "정말", reading: "jeongmal", meaning: "真的", pos: "副詞" },
                    { word: "맛있어요", reading: "masisseoyo", meaning: "好吃", pos: "形容詞" }
                ]
            },
            {
                id: 4,
                chinese: "跟朋友一起在電影院看了電影。",
                korean: "친구와 같이 극장에서 영화를 봤어요.",
                roman: "Chingu-wa gachi geukjang-eseo yeonghwa-reul bwasseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>극장 (劇場/電影院)</span>。<br>2. <b>同伴：</b>「~와/과 같이」是「和...一起」的標準用法。",
                segments: [
                    { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                    { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                    { word: "극장에서", reading: "geukjang-eseo", meaning: "在電影院", pos: "場所" },
                    { word: "영화를", reading: "yeonghwa-reul", meaning: "電影", pos: "名詞+助詞" },
                    { word: "봤어요", reading: "bwasseoyo", meaning: "看了", pos: "動詞" }
                ]
            },
            {
                id: 5,
                chinese: "為了去濟州島，來到了機場。",
                korean: "제주도에 가려고 공항에 왔어요.",
                roman: "Jejudo-e garyeogo gonghang-e wasseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>공항 (機場)</span>。<br>2. <b>意圖/目的：</b>「~(으)려고」表示「為了做...而採取行動」。",
                segments: [
                    { word: "제주도에", reading: "jejudo-e", meaning: "去濟州島", pos: "目的地" },
                    { word: "가려고", reading: "garyeogo", meaning: "為了去", pos: "意圖連接" },
                    { word: "공항에", reading: "gonghang-e", meaning: "來到機場", pos: "目的地" },
                    { word: "왔어요", reading: "wasseoyo", meaning: "來了", pos: "動詞" }
                ]
            },
            {
                id: 6,
                chinese: "正在附近的公園散步。",
                korean: "가까운 공원에서 산책을 해요.",
                roman: "Gakkaun gongwon-eseo sanchaeg-eul haeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>공원 (公園)</span>。<br>2. <b>形容詞修飾：</b>近的 (가깝다) 是ㅂ不規則變化，修飾名詞時變成 가까운。",
                segments: [
                    { word: "가까운", reading: "gakkaun", meaning: "附近的", pos: "形容詞修飾" },
                    { word: "공원에서", reading: "gongwon-eseo", meaning: "在公園", pos: "場所" },
                    { word: "산책을", reading: "sanchaeg-eul", meaning: "散步", pos: "名詞+助詞" },
                    { word: "해요", reading: "haeyo", meaning: "做", pos: "動詞" }
                ]
            },
            {
                id: 7,
                chinese: "銀行上午9點開門。",
                korean: "은행은 오전 9시에 문을 열어요.",
                roman: "Eunhaeng-eun ojeon ahop-si-e muneul yeoreoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>은행 (銀行)</span>。<br>2. <b>時間讀法：</b>幾「點」要用韓文固有詞數字，9點是 아홉 시 (ahop-si)。",
                segments: [
                    { word: "은행은", reading: "eunhaeng-eun", meaning: "銀行 (主題)", pos: "名詞+助詞" },
                    { word: "오전 9시에", reading: "ojeon ahop-si-e", meaning: "在上午9點", pos: "時間" },
                    { word: "문을", reading: "muneul", meaning: "門", pos: "名詞+助詞" },
                    { word: "열어요", reading: "yeoreoyo", meaning: "開", pos: "動詞" }
                ]
            },
            {
                id: 8,
                chinese: "這裡是個小而安靜的市場。",
                korean: "이곳은 작고 조용한 시장이었습니다.",
                roman: "Igot-eun jakgo joyonghan sijang-ieotseumnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>시장 (市場)</span>。<br>2. <b>並列連接：</b>「~고」連接兩個形容詞：小(작다) + 且(고) = 작고。",
                segments: [
                    { word: "이곳은", reading: "igot-eun", meaning: "這個地方", pos: "代名詞+助詞" },
                    { word: "작고", reading: "jakgo", meaning: "小而且...", pos: "形容詞+連接" },
                    { word: "조용한", reading: "joyonghan", meaning: "安靜的", pos: "形容詞修飾" },
                    { word: "시장이었습니다", reading: "sijang-ieotseumnida", meaning: "是市場(過去式)", pos: "名詞+語尾" }
                ]
            },
            {
                id: 9,
                chinese: "我要去麵包店買吐司回來。",
                korean: "식빵을 사러 빵집에 다녀올 겁니다.",
                roman: "Sikppang-eul sareo ppangjib-e danyeool geomnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>빵집 (麵包店)</span>。<br>2. <b>動作目的：</b>「~(으)러 가다」表示「為了做某事而去」。",
                segments: [
                    { word: "식빵을", reading: "sikppang-eul", meaning: "吐司", pos: "名詞+助詞" },
                    { word: "사러", reading: "sareo", meaning: "為了買", pos: "目的連接" },
                    { word: "빵집에", reading: "ppangjib-e", meaning: "去麵包店", pos: "目的地" },
                    { word: "다녀올 겁니다", reading: "danyeool geomnida", meaning: "會去去就回", pos: "未來式" }
                ]
            },
            {
                id: 10,
                chinese: "在店裡買褲子和裙子。",
                korean: "가게에서 바지하고 치마를 삽니다.",
                roman: "Gage-eseo baji-hago chima-reul samnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>가게 (店)</span>。<br>2. <b>連接詞：</b>「하고」是口語中常用的「和/跟」。",
                segments: [
                    { word: "가게에서", reading: "gage-eseo", meaning: "在店裡", pos: "場所" },
                    { word: "바지하고", reading: "baji-hago", meaning: "褲子和", pos: "名詞+連接" },
                    { word: "치마를", reading: "chima-reul", meaning: "裙子", pos: "名詞+助詞" },
                    { word: "삽니다", reading: "samnida", meaning: "買 (敬語)", pos: "動詞" }
                ]
            }
        ]
    },
    {
        title: "011-020 : 物品與生活 (基礎名詞)",
        sentences: [
            {
                id: 11,
                chinese: "這個公園樹很多又寬敞，真好。",
                korean: "이 공원은 나무도 많고 넓어서 좋네요.",
                roman: "I gongwon-eun namu-do manko neolbeoseo jonneyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>나무 (樹)</span>。<br>2. <b>並列與原因：</b>~고 (且)，~어서 (因為...所以...)。<br>3. <b>感嘆：</b>~네요 (真是...啊)。",
                segments: [
                    { word: "이 공원은", reading: "i gongwon-eun", meaning: "這個公園", pos: "名詞+助詞" },
                    { word: "나무도", reading: "namu-do", meaning: "樹也", pos: "名詞+助詞" },
                    { word: "많고", reading: "manko", meaning: "很多且...", pos: "形容詞+連接" },
                    { word: "넓어서", reading: "neolbeoseo", meaning: "因為寬敞", pos: "形容詞+連接" },
                    { word: "좋네요", reading: "jonneyo", meaning: "真好啊", pos: "形容詞" }
                ]
            },
            {
                id: 12,
                chinese: "一到春天，街上就有很多花。",
                korean: "봄이 되면 거리에 꽃이 많아요.",
                roman: "Bom-i doemyeon geori-e kkochi manayo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>꽃 (花)</span>。<br>2. <b>條件假設：</b>~(으)면 (如果/一到...的話)。",
                segments: [
                    { word: "봄이", reading: "bom-i", meaning: "春天", pos: "名詞+助詞" },
                    { word: "되면", reading: "doemyeon", meaning: "變成了/到了", pos: "動詞+連接" },
                    { word: "거리에", reading: "geori-e", meaning: "在街道上", pos: "地點" },
                    { word: "꽃이", reading: "kkochi", meaning: "花 (主詞)", pos: "名詞+助詞" },
                    { word: "많아요", reading: "manayo", meaning: "很多", pos: "形容詞" }
                ]
            },
            {
                id: 13,
                chinese: "玫瑰花真漂亮。",
                korean: "장미가 예쁘네요.",
                roman: "Jangmi-ga yeppeuneyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>장미 (玫瑰)</span>。<br>2. <b>感嘆語氣：</b>예쁘다 (漂亮) + 네요 = 예쁘네요 (真漂亮啊)。",
                segments: [
                    { word: "장미가", reading: "jangmi-ga", meaning: "玫瑰 (主詞)", pos: "名詞+助詞" },
                    { word: "예쁘네요", reading: "yeppeuneyo", meaning: "真漂亮啊", pos: "形容詞" }
                ]
            },
            {
                id: 14,
                chinese: "聽說這是下雨時穿的鞋子。",
                korean: "비가 올 때 신는 신발이라고 해요.",
                roman: "Bi-ga ol ttae sinneun sinbar-irago haeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>신발 (鞋子)</span>。<br>2. <b>時間點：</b>~(으)ㄹ 때 (....的時候)。<br>3. <b>引用：</b>~라고 해요 (說是.../叫做...)。",
                segments: [
                    { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                    { word: "올 때", reading: "ol ttae", meaning: "下的時候", pos: "動詞片語" },
                    { word: "신는", reading: "sinneun", meaning: "穿的 (修飾)", pos: "動詞修飾" },
                    { word: "신발이라고", reading: "sinbar-irago", meaning: "說是鞋子", pos: "名詞+引用" },
                    { word: "해요", reading: "haeyo", meaning: "說/稱做", pos: "動詞" }
                ]
            },
            {
                id: 15,
                chinese: "我想試穿這雙皮鞋。",
                korean: "이 구두를 신어 보고 싶어요.",
                roman: "I gudu-reul sineo bogo sipeoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>구두 (皮鞋)</span>。<br>2. <b>嘗試：</b>~아/어 보다 (試試看)。<br>3. <b>願望：</b>~고 싶다 (想做...)。",
                segments: [
                    { word: "이", reading: "i", meaning: "這", pos: "指示代詞" },
                    { word: "구두를", reading: "gudu-reul", meaning: "皮鞋 (受詞)", pos: "名詞+助詞" },
                    { word: "신어", reading: "sineo", meaning: "穿", pos: "動詞" },
                    { word: "보고 싶어요", reading: "bogo sipeoyo", meaning: "想試試看", pos: "文法慣用型" }
                ]
            },
            {
                id: 16,
                chinese: "因為沒有時鐘，所以不知道時間。",
                korean: "시계가 없어서 시간을 모르겠어요.",
                roman: "Sigye-ga eopseoseo sigan-eul moreugesseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>시계 (時鐘/手錶)</span>。<br>2. <b>因果：</b>없다(沒有) + 어서(因為) = 없어서。",
                segments: [
                    { word: "시계가", reading: "sigye-ga", meaning: "時鐘", pos: "名詞+助詞" },
                    { word: "없어서", reading: "eopseoseo", meaning: "因為沒有", pos: "形容詞+連接" },
                    { word: "시간을", reading: "sigan-eul", meaning: "時間", pos: "名詞+助詞" },
                    { word: "모르겠어요", reading: "moreugesseoyo", meaning: "不知道", pos: "動詞" }
                ]
            },
            {
                id: 17,
                chinese: "請把禮物包裝得漂亮一點。",
                korean: "선물을 예쁘게 포장해 주세요.",
                roman: "Seonmur-eul yeppeuge pojanghae juseyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>선물 (禮物)</span>。<br>2. <b>副詞化：</b>예쁘다(漂亮) + 게 = 예쁘게 (漂亮地)。<br>3. <b>請求：</b>~해 주세요 (請幫我做...)。",
                segments: [
                    { word: "선물을", reading: "seonmur-eul", meaning: "禮物", pos: "名詞+助詞" },
                    { word: "예쁘게", reading: "yeppeuge", meaning: "漂亮地", pos: "形容詞+副詞化" },
                    { word: "포장해", reading: "pojanghae", meaning: "包裝", pos: "動詞" },
                    { word: "주세요", reading: "juseyo", meaning: "請(幫我)", pos: "輔助動詞" }
                ]
            },
            {
                id: 18,
                chinese: "在路上撿到了錢包。",
                korean: "길에서 지갑을 주웠어요.",
                roman: "Gireseo jigab-eul juwosseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>지갑 (錢包)</span>。<br>2. <b>不規則變化：</b>줍다 (撿) 是ㅂ不規則，變成 주웠어요。",
                segments: [
                    { word: "길에서", reading: "gireseo", meaning: "在路上", pos: "場所" },
                    { word: "지갑을", reading: "jigab-eul", meaning: "錢包", pos: "名詞+助詞" },
                    { word: "주웠어요", reading: "juwosseoyo", meaning: "撿到了", pos: "動詞" }
                ]
            },
            {
                id: 19,
                chinese: "最近常在網路上買雜誌。",
                korean: "요즘은 잡지를 인터넷으로 많이 사요.",
                roman: "Yojeum-eun japji-reul inteones-euro mani sayo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>잡지 (雜誌)</span>。<br>2. <b>手段工具：</b>「~(으)로」表示「用.../透過...」。用網路 (인터넷으로)。",
                segments: [
                    { word: "요즘은", reading: "yojeum-eun", meaning: "最近", pos: "時間詞" },
                    { word: "잡지를", reading: "japji-reul", meaning: "雜誌", pos: "名詞+助詞" },
                    { word: "인터넷으로", reading: "inteones-euro", meaning: "透過網路", pos: "手段助詞" },
                    { word: "많이", reading: "mani", meaning: "很多/常", pos: "副詞" },
                    { word: "사요", reading: "sayo", meaning: "買", pos: "動詞" }
                ]
            },
            {
                id: 20,
                chinese: "零食是一千韓元，但稍微有點貴。",
                korean: "과자가 천 원인데 조금 비쌉니다.",
                roman: "Gwaja-ga cheon won-inde jogeum bissamnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>과자 (餅乾/零食)</span>。<br>2. <b>背景說明：</b>「~인데」表示輕微的轉折或背景鋪陳，「是...但是...」。",
                segments: [
                    { word: "과자가", reading: "gwaja-ga", meaning: "零食/餅乾", pos: "名詞+助詞" },
                    { word: "천 원인데", reading: "cheon won-inde", meaning: "是1000元，但...", pos: "名詞+語尾" },
                    { word: "조금", reading: "jogeum", meaning: "稍微", pos: "副詞" },
                    { word: "비쌉니다", reading: "bissamnida", meaning: "貴", pos: "形容詞" }
                ]
            }
        ]
    }
];