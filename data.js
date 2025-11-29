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
    },
    {
        title: "021-030 : 生活物品與人際 (基礎名詞)",
        sentences: [
            {
                id: 21,
                chinese: "水非常冰涼。",
                korean: "물이 아주 차가워요.",
                roman: "Mur-i aju chagawoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>물 (水)</span>。<br>2. <b>形容詞變化：</b>차갑다 (冰涼) 是ㅂ不規則，變成 차가워요。",
                segments: [
                    { word: "물이", reading: "mur-i", meaning: "水", pos: "名詞+助詞" },
                    { word: "아주", reading: "aju", meaning: "非常", pos: "副詞" },
                    { word: "차가워요", reading: "chagawoyo", meaning: "冰涼", pos: "形容詞" }
                ]
            },
            {
                id: 22,
                chinese: "我常喝茶。",
                korean: "차를 자주 마셔요.",
                roman: "Cha-reul jaju masyeoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>차 (茶)</span>。<br>2. <b>頻率副詞：</b>자주 (經常/常常)。",
                segments: [
                    { word: "차를", reading: "cha-reul", meaning: "茶", pos: "名詞+助詞" },
                    { word: "자주", reading: "jaju", meaning: "經常", pos: "副詞" },
                    { word: "마셔요", reading: "masyeoyo", meaning: "喝", pos: "動詞" }
                ]
            },
            {
                id: 23,
                chinese: "用手機打電話給了朋友。",
                korean: "휴대 전화로 친구에게 전화를 걸었어요.",
                roman: "Hyudae jeonhwaro chingu-ege jeonhwa-reul georeosseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>휴대 전화 (手機)</span>，<span class='hl'>전화 (電話)</span>。<br>2. <b>慣用句：</b>전화를 걸다 (撥打電話)。",
                segments: [
                    { word: "휴대 전화로", reading: "hyudae jeonhwaro", meaning: "用手機", pos: "手段助詞" },
                    { word: "친구에게", reading: "chingu-ege", meaning: "給朋友", pos: "對象助詞" },
                    { word: "전화를 걸었어요", reading: "jeonhwa-reul georeosseoyo", meaning: "打了電話", pos: "動詞片語" }
                ]
            },
            {
                id: 24,
                chinese: "如果有需要的東西，請打電話。",
                korean: "필요한 것이 있으면 전화해 주십시오.",
                roman: "Piryohan geosi isseumyeon jeonhwahae jusipsio.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>전화 (電話)</span>。<br>2. <b>正式請求：</b>~해 주십시오 (請幫忙...)，比 주세요 更正式。",
                segments: [
                    { word: "필요한", reading: "piryohan", meaning: "需要的", pos: "形容詞修飾" },
                    { word: "것이", reading: "geosi", meaning: "東西 (主詞)", pos: "名詞+助詞" },
                    { word: "있으면", reading: "isseumyeon", meaning: "如果有", pos: "條件假設" },
                    { word: "전화해", reading: "jeonhwahae", meaning: "打電話", pos: "動詞" },
                    { word: "주십시오", reading: "jusipsio", meaning: "請(做)", pos: "輔助動詞" }
                ]
            },
            {
                id: 25,
                chinese: "可以設定成只有自己知道的號碼。",
                korean: "자기만 아는 번호로 설정할 수 있어요.",
                roman: "Jagi-man aneun beonhoro seoljeonghal su isseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>번호 (號碼)</span>。<br>2. <b>限定：</b>~만 (只有/只)。<br>3. <b>能力：</b>~(으)ㄹ 수 있다 (能夠.../可以...)。",
                segments: [
                    { word: "자기만", reading: "jagi-man", meaning: "只有自己", pos: "名詞+助詞" },
                    { word: "아는", reading: "aneun", meaning: "知道的", pos: "動詞修飾" },
                    { word: "번호로", reading: "beonhoro", meaning: "設成號碼", pos: "名詞+助詞" },
                    { word: "설정할 수 있어요", reading: "seoljeonghal su isseoyo", meaning: "可以設定", pos: "可能形" }
                ]
            },
            {
                id: 26,
                chinese: "今天沒什麼客人。",
                korean: "오늘은 손님이 별로 없습니다.",
                roman: "Oneur-eun sonnim-i byeollo eopseumnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>손님 (客人)</span>。<br>2. <b>否定副詞：</b>별로 (不太/沒什麼)，後面通常接否定句 (없다/안 하다)。",
                segments: [
                    { word: "오늘은", reading: "oneur-eun", meaning: "今天", pos: "時間詞" },
                    { word: "손님이", reading: "sonnim-i", meaning: "客人", pos: "名詞+助詞" },
                    { word: "별로", reading: "byeollo", meaning: "不太/沒什麼", pos: "副詞" },
                    { word: "없습니다", reading: "eopseumnida", meaning: "沒有", pos: "形容詞" }
                ]
            },
            {
                id: 27,
                chinese: "今天打算見朋友。",
                korean: "오늘은 친구를 만날 거예요.",
                roman: "Oneur-eun chingu-reul mannal geoyeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>친구 (朋友)</span>。<br>2. <b>未來計畫：</b>~(으)ㄹ 거예요 (打算.../將要...)。",
                segments: [
                    { word: "오늘은", reading: "oneur-eun", meaning: "今天", pos: "時間詞" },
                    { word: "친구를", reading: "chingu-reul", meaning: "朋友", pos: "名詞+助詞" },
                    { word: "만날 거예요", reading: "mannal geoyeyo", meaning: "打算見面", pos: "未來式" }
                ]
            },
            {
                id: 28,
                chinese: "可以向老師提問嗎？",
                korean: "선생님께 질문을 해도 될까요?",
                roman: "Seonsaengnim-kke jilmun-eul haedo doelkkayo?",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>선생님 (老師)</span>。<br>2. <b>對象敬語：</b>~께 是 ~에게 (給/向) 的敬語形式。<br>3. <b>許可請求：</b>~아/어도 되다 (做...也可以嗎？)。",
                segments: [
                    { word: "선생님께", reading: "seonsaengnim-kke", meaning: "向老師 (敬語)", pos: "對象助詞" },
                    { word: "질문을", reading: "jilmun-eul", meaning: "提問", pos: "名詞+助詞" },
                    { word: "해도 될까요", reading: "haedo doelkkayo", meaning: "做...也可以嗎", pos: "許可句型" }
                ]
            },
            {
                id: 29,
                chinese: "這個人是哥哥，這個人是弟弟。",
                korean: "이 사람은 형이고, 이 사람은 동생이에요.",
                roman: "I saram-eun hyeong-igo, i saram-eun dongsaeng-ieyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>사람 (人)</span>。<br>2. <b>並列：</b>名詞 + (이)고，表示「是A，而且是B」。",
                segments: [
                    { word: "이 사람은", reading: "i saram-eun", meaning: "這個人", pos: "名詞+助詞" },
                    { word: "형이고", reading: "hyeong-igo", meaning: "是哥哥，且", pos: "名詞+連接" },
                    { word: "이 사람은", reading: "i saram-eun", meaning: "這個人", pos: "名詞+助詞" },
                    { word: "동생이에요", reading: "dongsaeng-ieyo", meaning: "是弟弟/弟妹", pos: "名詞+語尾" }
                ]
            },
            {
                id: 30,
                chinese: "如果忙的話，我會拜託那位試試。",
                korean: "바쁘시면 다른 분께 부탁해 볼게요.",
                roman: "Bappeusimyeon dareun bun-kke butakhae bolgeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>분 (位/人)</span>。<br>2. <b>敬語：</b>분 是 사람 的敬語。<br>3. <b>嘗試意志：</b>~아/어 보다 (試試) + ~(으)ㄹ게요 (我來做...意志)。",
                segments: [
                    { word: "바쁘시면", reading: "bappeusimyeon", meaning: "如果您忙的話", pos: "條件+敬語" },
                    { word: "다른", reading: "dareun", meaning: "別的", pos: "形容詞修飾" },
                    { word: "분께", reading: "bun-kke", meaning: "向那位", pos: "名詞+敬語助詞" },
                    { word: "부탁해 볼게요", reading: "butakhae bolgeyo", meaning: "我會拜託看看", pos: "意志句型" }
                ]
            }
        ]
    },
    {
        title: "031-040 : 興趣愛好 (基礎名詞)",
        sentences: [
            {
                id: 31,
                chinese: "從小時候開始就當作興趣在做。",
                korean: "어릴 때부터 취미로 하고 있어요.",
                roman: "Eoril ttaebuteo chwimiro hago isseoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>취미 (興趣)</span>。<br>2. <b>時間起點：</b>~부터 (從...開始)。<br>3. <b>資格/身分：</b>~(으)로 (作為/當作)。",
                segments: [
                    { word: "어릴 때부터", reading: "eoril ttaebuteo", meaning: "從小時候開始", pos: "時間片語" },
                    { word: "취미로", reading: "chwimiro", meaning: "當作興趣", pos: "名詞+助詞" },
                    { word: "하고 있어요", reading: "hago isseoyo", meaning: "正在做", pos: "進行式" }
                ]
            },
            {
                id: 32,
                chinese: "購物是快樂的興趣。",
                korean: "쇼핑은 즐거운 취미예요.",
                roman: "Syoping-eun jeulgeoun chwimi-yeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>쇼핑 (購物)</span>。<br>2. <b>形容詞修飾：</b>즐겁다 (快樂) 是ㅂ不規則，變成 즐거운 (快樂的)。",
                segments: [
                    { word: "쇼핑은", reading: "syoping-eun", meaning: "購物", pos: "名詞+助詞" },
                    { word: "즐거운", reading: "jeulgeoun", meaning: "快樂的", pos: "形容詞修飾" },
                    { word: "취미예요", reading: "chwimi-yeyo", meaning: "是興趣", pos: "名詞+語尾" }
                ]
            },
            {
                id: 33,
                chinese: "每天都必須做運動。",
                korean: "매일 운동을 해야 합니다.",
                roman: "Maeil undong-eul haeya hamnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>운동 (運動)</span>。<br>2. <b>義務：</b>~아/어야 하다 (必須做...)。",
                segments: [
                    { word: "매일", reading: "maeil", meaning: "每天", pos: "時間詞" },
                    { word: "운동을", reading: "undong-eul", meaning: "運動", pos: "名詞+助詞" },
                    { word: "해야 합니다", reading: "haeya hamnida", meaning: "必須做", pos: "義務句型" }
                ]
            },
            {
                id: 34,
                chinese: "這部電影最好在電影院看。",
                korean: "이 영화는 영화관에서 보는 게 좋습니다.",
                roman: "I yeonghwa-neun yeonghwagwan-eseo boneun ge josseumnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>영화 (電影)</span>。<br>2. <b>建議：</b>~는 게 좋다 (做...比較好/最好做...)。<br>3. <b>縮寫：</b>것이 縮寫為 게。",
                segments: [
                    { word: "이 영화는", reading: "i yeonghwa-neun", meaning: "這部電影", pos: "名詞+助詞" },
                    { word: "영화관에서", reading: "yeonghwagwan-eseo", meaning: "在電影院", pos: "場所" },
                    { word: "보는 게", reading: "boneun ge", meaning: "看的這件事", pos: "動名詞短語" },
                    { word: "좋습니다", reading: "josseumnida", meaning: "好/比較好", pos: "形容詞" }
                ]
            },
            {
                id: 35,
                chinese: "我喜歡各式各樣的音樂。",
                korean: "저는 다양한 음악을 좋아해요.",
                roman: "Jeo-neun dayanghan eumag-eul joahaeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>음악 (音樂)</span>。<br>2. <b>形容詞修飾：</b>다양하다 (多樣) + ㄴ = 다양한 (多樣的/各式各樣的)。",
                segments: [
                    { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞" },
                    { word: "다양한", reading: "dayanghan", meaning: "多樣的", pos: "形容詞修飾" },
                    { word: "음악을", reading: "eumag-eul", meaning: "音樂", pos: "名詞+助詞" },
                    { word: "좋아해요", reading: "joahaeyo", meaning: "喜歡", pos: "動詞" }
                ]
            },
            {
                id: 36,
                chinese: "跟朋友一起正在學游泳。",
                korean: "친구와 함께 수영을 배우고 있습니다.",
                roman: "Chingu-wa hamkke suyeong-eul baeugo itseumnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>수영 (游泳)</span>。<br>2. <b>進行式：</b>~고 있다 (正在做...)。<br>3. <b>同伴：</b>함께 (一起)，跟 같이 意思一樣但稍微正式一點。",
                segments: [
                    { word: "친구와", reading: "chingu-wa", meaning: "和朋友", pos: "名詞+助詞" },
                    { word: "함께", reading: "hamkke", meaning: "一起", pos: "副詞" },
                    { word: "수영을", reading: "suyeong-eul", meaning: "游泳", pos: "名詞+助詞" },
                    { word: "배우고 있습니다", reading: "baeugo itseumnida", meaning: "正在學", pos: "進行式" }
                ]
            },
            {
                id: 37,
                chinese: "跳舞的話心情會變好。",
                korean: "춤을 추면 기분이 좋아져요.",
                roman: "Chum-eul chumyeon gibun-i joajyeoyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>춤 (舞/舞蹈)</span>。<br>2. <b>搭配詞：</b>춤을 추다 (跳舞)。<br>3. <b>變化：</b>~아/어지다 (變得...)。좋다 (好) ➝ 좋아지다 (變好)。",
                segments: [
                    { word: "춤을", reading: "chum-eul", meaning: "舞", pos: "名詞+助詞" },
                    { word: "추면", reading: "chumyeon", meaning: "跳的話", pos: "動詞+條件" },
                    { word: "기분이", reading: "gibun-i", meaning: "心情", pos: "名詞+助詞" },
                    { word: "좋아져요", reading: "joajyeoyo", meaning: "變好", pos: "動詞" }
                ]
            },
            {
                id: 38,
                chinese: "我正在學畫畫。",
                korean: "저는 그림을 배웁니다.",
                roman: "Jeo-neun geurim-eul baeumnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>그림 (畫/圖畫)</span>。<br>2. <b>搭配詞：</b>그림을 그리다 (畫圖) / 그림을 배우다 (學畫畫)。",
                segments: [
                    { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞" },
                    { word: "그림을", reading: "geurim-eul", meaning: "畫/圖畫", pos: "名詞+助詞" },
                    { word: "배웁니다", reading: "baeumnida", meaning: "學習", pos: "動詞" }
                ]
            },
            {
                id: 39,
                chinese: "想買一個旅行背包。",
                korean: "여행 가방을 하나 사려고 해요.",
                roman: "Yeohaeng gabang-eul hana saryeogo haeyo.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>여행 (旅行)</span>。<br>2. <b>意圖計畫：</b>~(으)려고 하다 (打算/想要做...)。",
                segments: [
                    { word: "여행 가방을", reading: "yeohaeng gabang-eul", meaning: "旅行背包", pos: "複合名詞" },
                    { word: "하나", reading: "hana", meaning: "一個", pos: "數量詞" },
                    { word: "사려고 해요", reading: "saryeogo haeyo", meaning: "想要買", pos: "意圖句型" }
                ]
            },
            {
                id: 40,
                chinese: "因為喜歡山，所以常去登山。",
                korean: "산을 좋아해서 등산을 자주 합니다.",
                roman: "San-eul joahaeseo deungsan-eul jaju hamnida.",
                grammar: "1. <b>關鍵名詞：</b><span class='hl'>등산 (登山)</span>。<br>2. <b>原因：</b>~아/어서 (因為...所以...)。",
                segments: [
                    { word: "산을", reading: "san-eul", meaning: "山", pos: "名詞+助詞" },
                    { word: "좋아해서", reading: "joahaeseo", meaning: "因為喜歡", pos: "動詞+連接" },
                    { word: "등산을", reading: "deungsan-eul", meaning: "登山", pos: "名詞+助詞" },
                    { word: "자주 합니다", reading: "jaju hamnida", meaning: "常去/常做", pos: "動詞片語" }
                ]
            }
        ]
    }
];