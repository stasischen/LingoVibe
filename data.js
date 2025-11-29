const courseData = [
    {
        category: "單字 - 名詞篇",
        units: [
            {
                title: "001-010 : 場所與生活",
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
                title: "011-020 : 物品與生活",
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
                title: "021-030 : 生活物品與人際",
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
                title: "031-040 : 興趣愛好",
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
            },
            {
                title: "041-050 : 地點與時間",
                sentences: [
                    {
                        id: 41,
                        chinese: "聽說這裡是適合拍照的好地方。",
                        korean: "이곳이 사진 찍기 좋은 장소라고 해요.",
                        roman: "Igos-i sajin jjikgi joeun jangsorago haeyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>장소 (場所/地方)</span>。<br>2. <b>名詞化：</b>사진(을) 찍다 (拍照) + 기 = 사진 찍기 (拍照這件事)。<br>3. <b>引用：</b>~라고 해요 (說是.../叫做...)。",
                        segments: [
                            { word: "이곳이", reading: "igos-i", meaning: "這裡", pos: "代名詞+助詞" },
                            { word: "사진 찍기", reading: "sajin jjikgi", meaning: "拍照", pos: "名詞化片語" },
                            { word: "좋은", reading: "joeun", meaning: "好的", pos: "形容詞修飾" },
                            { word: "장소라고", reading: "jangsorago", meaning: "說是場所", pos: "名詞+引用" },
                            { word: "해요", reading: "haeyo", meaning: "說/稱做", pos: "動詞" }
                        ]
                    },
                    {
                        id: 42,
                        chinese: "請在這裡填寫地址。",
                        korean: "여기에 주소를 기입해 주세요.",
                        roman: "Yeogi-e juso-reul giiphae juseyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>주소 (住所/地址)</span>。<br>2. <b>請求：</b>~아/어 주세요 (請做...)。",
                        segments: [
                            { word: "여기에", reading: "yeogi-e", meaning: "在這裡", pos: "地點" },
                            { word: "주소를", reading: "juso-reul", meaning: "地址", pos: "名詞+助詞" },
                            { word: "기입해", reading: "giiphae", meaning: "填寫/記入", pos: "動詞" },
                            { word: "주세요", reading: "juseyo", meaning: "請", pos: "輔助動詞" }
                        ]
                    },
                    {
                        id: 43,
                        chinese: "因為下雨，路很滑。",
                        korean: "비가 와서 길이 미끄러워요.",
                        roman: "Bi-ga waseo gir-i mikkeureowoyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>길 (路)</span>。<br>2. <b>原因：</b>~아/어서 (因為...所以...)。<br>3. <b>不規則變化：</b>미끄럽다 (滑) 是ㅂ不規則，變成 미끄러워요。",
                        segments: [
                            { word: "비가", reading: "bi-ga", meaning: "雨", pos: "名詞+助詞" },
                            { word: "와서", reading: "waseo", meaning: "因為下/來", pos: "動詞+連接" },
                            { word: "길이", reading: "gir-i", meaning: "路", pos: "名詞+助詞" },
                            { word: "미끄러워요", reading: "mikkeureowoyo", meaning: "滑", pos: "形容詞" }
                        ]
                    },
                    {
                        id: 44,
                        chinese: "瑪麗小姐的故鄉現在是冬天嗎？",
                        korean: "마리 씨 고향은 지금 겨울이에요?",
                        roman: "Mari ssi gohyang-eun jigeum gyeour-ieyo?",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>고향 (故鄉)</span>。<br>2. <b>稱呼：</b>名字 + 씨 (先生/小姐)，表示尊敬。",
                        segments: [
                            { word: "마리 씨", reading: "mari ssi", meaning: "瑪麗小姐", pos: "人名+稱謂" },
                            { word: "고향은", reading: "gohyang-eun", meaning: "故鄉", pos: "名詞+助詞" },
                            { word: "지금", reading: "jigeum", meaning: "現在", pos: "時間詞" },
                            { word: "겨울이에요", reading: "gyeour-ieyo", meaning: "是冬天嗎", pos: "名詞+語尾" }
                        ]
                    },
                    {
                        id: 45,
                        chinese: "比搭地鐵的時候更早出門。",
                        korean: "지하철을 탈 때보다 일찍 나옵니다.",
                        roman: "Jihacheor-eul tal ttaeboda iljjik naomnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>때 (時候)</span>。<br>2. <b>比較：</b>名詞 + 보다 (比...)。<br>3. <b>時間點：</b>~(으)ㄹ 때 (做...的時候)。",
                        segments: [
                            { word: "지하철을", reading: "jihacheor-eul", meaning: "地鐵", pos: "名詞+助詞" },
                            { word: "탈 때보다", reading: "tal ttaeboda", meaning: "比搭乘的時候", pos: "動詞片語+比較" },
                            { word: "일찍", reading: "iljjik", meaning: "早/提早", pos: "副詞" },
                            { word: "나옵니다", reading: "naomnida", meaning: "出來/出門", pos: "動詞" }
                        ]
                    },
                    {
                        id: 46,
                        chinese: "可以在想看的時間看。",
                        korean: "보고 싶은 시간에 볼 수 있습니다.",
                        roman: "Bogo sipeun sigan-e bol su itseumnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>시간 (時間)</span>。<br>2. <b>想做...：</b>~고 싶다 (想) + ㄴ (修飾名詞) = 보고 싶은 (想看的)。<br>3. <b>能力/可能：</b>~(으)ㄹ 수 있다 (可以...)。",
                        segments: [
                            { word: "보고 싶은", reading: "bogo sipeun", meaning: "想看的", pos: "修飾句" },
                            { word: "시간에", reading: "sigan-e", meaning: "在時間", pos: "名詞+助詞" },
                            { word: "볼 수 있습니다", reading: "bol su itseumnida", meaning: "可以看", pos: "可能形" }
                        ]
                    },
                    {
                        id: 47,
                        chinese: "請不要遲得比約定時間晚。",
                        korean: "약속 시간에 늦지 마세요.",
                        roman: "Yaksok sigan-e neutji maseyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>약속 (約定/約會)</span>。<br>2. <b>禁止：</b>~지 마세요 (請不要...)。",
                        segments: [
                            { word: "약속", reading: "yaksok", meaning: "約定", pos: "名詞" },
                            { word: "시간에", reading: "sigan-e", meaning: "在時間", pos: "名詞+助詞" },
                            { word: "늦지 마세요", reading: "neutji maseyo", meaning: "請別遲到", pos: "禁止句型" }
                        ]
                    },
                    {
                        id: 48,
                        chinese: "我覺得制定計畫去旅行比較好。",
                        korean: "계획을 세우고 여행을 가면 좋습니다.",
                        roman: "Gyehoeg-eul seugo yeohaeng-eul gamyeon josseumnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>계획 (計畫)</span>。<br>2. <b>慣用搭配：</b>계획을 세우다 (制定計畫)。<br>3. <b>假設：</b>~(으)면 (如果...)。",
                        segments: [
                            { word: "계획을", reading: "gyehoeg-eul", meaning: "計畫", pos: "名詞+助詞" },
                            { word: "세우고", reading: "seugo", meaning: "制定且...", pos: "動詞+連接" },
                            { word: "여행을", reading: "yeohaeng-eul", meaning: "旅行", pos: "名詞+助詞" },
                            { word: "가면", reading: "gamyeon", meaning: "去的話", pos: "動詞+條件" },
                            { word: "좋습니다", reading: "josseumnida", meaning: "好", pos: "形容詞" }
                        ]
                    },
                    {
                        id: 49,
                        chinese: "假日打算去朋友家。",
                        korean: "휴일에 친구 집에 가려고 합니다.",
                        roman: "Hyuir-e chingu jib-e garyeogo hamnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>휴일 (休日/假日)</span>。<br>2. <b>意圖：</b>~(으)려고 하다 (打算做...)。",
                        segments: [
                            { word: "휴일에", reading: "hyuir-e", meaning: "在假日", pos: "時間詞" },
                            { word: "친구 집에", reading: "chingu jib-e", meaning: "去朋友家", pos: "目的地" },
                            { word: "가려고 합니다", reading: "garyeogo hamnida", meaning: "打算去", pos: "意圖句型" }
                        ]
                    },
                    {
                        id: 50,
                        chinese: "暑假想去海邊。",
                        korean: "여름 방학에 바다에 가고 싶어요.",
                        roman: "Yeoreum banghag-e bada-e gago sipeoyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>방학 (放假/假期)</span>。<br>2. <b>願望：</b>~고 싶다 (想要...)。",
                        segments: [
                            { word: "여름", reading: "yeoreum", meaning: "夏天", pos: "名詞" },
                            { word: "방학에", reading: "banghag-e", meaning: "在假期", pos: "名詞+助詞" },
                            { word: "바다에", reading: "bada-e", meaning: "去海邊", pos: "目的地" },
                            { word: "가고 싶어요", reading: "gago sipeoyo", meaning: "想去", pos: "文法慣用型" }
                        ]
                    }
                ]
            },
            {
                title: "051-060 : 學習用品",
                sentences: [
                    {
                        id: 51,
                        chinese: "把東西放在桌子上了。",
                        korean: "물건을 책상 위에 놓았습니다.",
                        roman: "Mulgeon-eul chaeksang wi-e noatseumnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>책상 (書桌)</span>。<br>2. <b>位置：</b>名詞 + 위 (上面)。<br>3. <b>過去式：</b>놓다(放) + 았습니다 = 놓았습니다 (放了)。",
                        segments: [
                            { word: "물건을", reading: "mulgeon-eul", meaning: "東西/物品", pos: "名詞+助詞" },
                            { word: "책상", reading: "chaeksang", meaning: "書桌", pos: "名詞" },
                            { word: "위에", reading: "wi-e", meaning: "上面", pos: "方位詞" },
                            { word: "놓았습니다", reading: "noatseumnida", meaning: "放了", pos: "動詞" }
                        ]
                    },
                    {
                        id: 52,
                        chinese: "就算坐很久，這椅子也很舒服。",
                        korean: "오래 앉아 있어도 의자가 편안합니다.",
                        roman: "Orae anja isseodo uija-ga pyeonanhamnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>의자 (椅子)</span>。<br>2. <b>讓步假設：</b>~아/어도 (即使...也...)。<br>3. <b>狀態持續：</b>앉아 있다 (坐著/保持坐姿)。",
                        segments: [
                            { word: "오래", reading: "orae", meaning: "很久", pos: "副詞" },
                            { word: "앉아 있어도", reading: "anja isseodo", meaning: "即使坐著", pos: "動詞片語" },
                            { word: "의자가", reading: "uija-ga", meaning: "椅子", pos: "名詞+助詞" },
                            { word: "편안합니다", reading: "pyeonanhamnida", meaning: "舒適/舒服", pos: "形容詞" }
                        ]
                    },
                    {
                        id: 53,
                        chinese: "請不要用鉛筆寫。",
                        korean: "연필로 쓰지 마세요.",
                        roman: "Yeonpillo sseuji maseyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>연필 (鉛筆)</span>。<br>2. <b>工具：</b>~(으)로 (用...)。<br>3. <b>禁止：</b>~지 마세요 (請不要...)。",
                        segments: [
                            { word: "연필로", reading: "yeonpillo", meaning: "用鉛筆", pos: "手段助詞" },
                            { word: "쓰지 마세요", reading: "sseuji maseyo", meaning: "請不要寫", pos: "禁止句型" }
                        ]
                    },
                    {
                        id: 54,
                        chinese: "筆袋裡裝著橡皮擦。",
                        korean: "필통에 지우개가 들어 있어요.",
                        roman: "Piltong-e jiugae-ga deureo isseoyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>필통 (筆筒/筆袋)</span>。<br>2. <b>狀態：</b>들어 있다 (裝著/在裡面)。",
                        segments: [
                            { word: "필통에", reading: "piltong-e", meaning: "在筆袋裡", pos: "地點" },
                            { word: "지우개가", reading: "jiugae-ga", meaning: "橡皮擦", pos: "名詞+助詞" },
                            { word: "들어 있어요", reading: "deureo isseoyo", meaning: "裝著/有", pos: "動詞片語" }
                        ]
                    },
                    {
                        id: 55,
                        chinese: "不好意思，能借我筆記本嗎？",
                        korean: "미안하지만 공책 좀 빌려 줄 수 있어요?",
                        roman: "Mianhajiman gongchaek jom billyeo jul su isseoyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>공책 (空冊/筆記本)</span>，也可說 노트。<br>2. <b>轉折：</b>미안하다(抱歉) + 지만(但是)。<br>3. <b>請求能力：</b>~아/어 줄 수 있다 (能幫我...嗎？)。",
                        segments: [
                            { word: "미안하지만", reading: "mianhajiman", meaning: "雖然抱歉", pos: "連接語尾" },
                            { word: "공책", reading: "gongchaek", meaning: "筆記本", pos: "名詞" },
                            { word: "좀", reading: "jom", meaning: "稍微(語氣軟化)", pos: "副詞" },
                            { word: "빌려 줄 수 있어요", reading: "billyeo jul su isseoyo", meaning: "能借我嗎", pos: "請求句型" }
                        ]
                    },
                    {
                        id: 56,
                        chinese: "書可以借到幾本呢？",
                        korean: "책은 몇 권까지 빌릴 수 있어요?",
                        roman: "Chaeg-eun myeot gwonkkaji billil su isseoyo?",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>책 (書)</span>。<br>2. <b>量詞：</b>권 (本/卷)。<br>3. <b>範圍：</b>~까지 (到...)。",
                        segments: [
                            { word: "책은", reading: "chaeg-eun", meaning: "書", pos: "名詞+助詞" },
                            { word: "몇 권까지", reading: "myeot gwonkkaji", meaning: "到幾本", pos: "數量詞" },
                            { word: "빌릴 수 있어요", reading: "billil su isseoyo", meaning: "可以借", pos: "可能形" }
                        ]
                    },
                    {
                        id: 57,
                        chinese: "不好意思，我想買辭典。",
                        korean: "저기요, 사전을 좀 사고 싶은데요.",
                        roman: "Jeogiyo, sajeon-eul jom sago sipeundeyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>사전 (辭典)</span>。<br>2. <b>委婉結尾：</b>~는데요 (我想.../那個...)，表示話沒說完，等待對方反應。",
                        segments: [
                            { word: "저기요", reading: "jeogiyo", meaning: "不好意思(叫人)", pos: "感嘆詞" },
                            { word: "사전을", reading: "sajeon-eul", meaning: "辭典", pos: "名詞+助詞" },
                            { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                            { word: "사고 싶은데요", reading: "sago sipeundeyo", meaning: "想買...", pos: "委婉表達" }
                        ]
                    },
                    {
                        id: 58,
                        chinese: "要兼顧唸書和工作很辛苦吧。",
                        korean: "공부와 일을 같이 하려면 힘들겠어요.",
                        roman: "Gongbu-wa ir-eul gachi haryeomyeon himdeulgesseoyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>공부 (唸書/學習)</span>。<br>2. <b>意圖假設：</b>~(으)려면 (如果想要做...的話)。<br>3. <b>推測：</b>~겠어요 (應該會...吧)。",
                        segments: [
                            { word: "공부와", reading: "gongbu-wa", meaning: "唸書和", pos: "名詞+連接" },
                            { word: "일을", reading: "ir-eul", meaning: "工作", pos: "名詞+助詞" },
                            { word: "같이", reading: "gachi", meaning: "一起", pos: "副詞" },
                            { word: "하려면", reading: "haryeomyeon", meaning: "如果想做", pos: "條件假設" },
                            { word: "힘들겠어요", reading: "himdeulgesseoyo", meaning: "會很辛苦吧", pos: "形容詞+推測" }
                        ]
                    },
                    {
                        id: 59,
                        chinese: "打算在朋友家寫作業。",
                        korean: "친구 집에서 숙제를 할 겁니다.",
                        roman: "Chingu jib-eseo sukje-reul hal geomnida.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>숙제 (宿題/作業)</span>。<br>2. <b>未來意志：</b>~(으)ㄹ 겁니다 (將會.../打算...)，比 거예요 更正式。",
                        segments: [
                            { word: "친구 집에서", reading: "chingu jib-eseo", meaning: "在朋友家", pos: "地點" },
                            { word: "숙제를", reading: "sukje-reul", meaning: "作業", pos: "名詞+助詞" },
                            { word: "할 겁니다", reading: "hal geomnida", meaning: "將會做", pos: "未來式" }
                        ]
                    },
                    {
                        id: 60,
                        chinese: "能稍微告訴我慶典的內容嗎？",
                        korean: "축제 내용을 좀 알려 주실 수 있어요?",
                        roman: "Chukje naeyong-eul jom allyeo jusil su isseoyo.",
                        grammar: "1. <b>關鍵名詞：</b><span class='hl'>내용 (內容)</span>。<br>2. <b>敬語請求：</b>주다(給) + 시(敬語) = 주실 수 있어요? (您可以...嗎？)。",
                        segments: [
                            { word: "축제", reading: "chukje", meaning: "慶典/祭典", pos: "名詞" },
                            { word: "내용을", reading: "naeyong-eul", meaning: "內容", pos: "名詞+助詞" },
                            { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                            { word: "알려", reading: "allyeo", meaning: "告知", pos: "動詞" },
                            { word: "주실 수 있어요", reading: "jusil su isseoyo", meaning: "能給我嗎", pos: "請求句型" }
                        ]
                    }
                ]
            }
        ]
    }
];


courseData.push({
    category: "文法 - 基礎篇",
    units: [
        {
            title: "1. 時態",
            sentences: [
                {
                    id: 1001,
                    chinese: "我是韓國人。我是學生。這裡是首爾。",
                    korean: "저는 한국 사람입니다. 저는 학생입니다. 여기는 서울입니다.",
                    roman: "Jeo-neun Han-guk saram-imnida. Jeo-neun haksaeng-imnida. Yeogi-neun Seoul-imnida.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N-입니다</span> (是...)。<br>2. <b>說明：</b>這是最正式的介紹語氣。無論名詞是否有尾音，都接 <span class='hl'>입니다</span>。<br>3. <b>發音：</b>입니다 讀作 [임니다]。",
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
                    chinese: "現在去學校。在那裡見朋友。心情很好。",
                    korean: "지금 학교에 가요. 거기서 친구를 만나요. 기분이 좋아요.",
                    roman: "Jigeum hakgyo-e gayo. Geogiseo chingu-reul mannayo. Gibun-i joayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>A/V-아/어요</span> (現在式)。<br>2. <b>變化規則：</b><br>• 母音是 ㅏ, ㅗ ➝ <span class='hl'>아요</span> (가다➝가요, 좋다➝좋아요)。<br>• 其他母音 ➝ <span class='hl'>어요</span>。<br>• 하다 ➝ <span class='hl'>해요</span>。",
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
                    chinese: "昨天見了朋友。我們吃了飯。真的很有趣。",
                    korean: "어제 친구를 만났어요. 우리는 밥을 먹었어요. 정말 재미있었어요.",
                    roman: "Eoje chingu-reul mannasseoyo. Uri-neun bab-eul meogeosseoyo. Jeongmal jaemiisseosseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>A/V-았/었어요</span> (過去式)。<br>2. <b>變化規則：</b><br>• 母音是 ㅏ, ㅗ ➝ <span class='hl'>았어요</span> (만나다➝만났어요)。<br>• 其他母音 ➝ <span class='hl'>었어요</span> (먹다➝먹었어요)。",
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
                    chinese: "週末打算去旅行。會去釜山。會在那裡拍照。",
                    korean: "주말에 여행을 갈 거예요. 부산에 갈 거예요. 거기서 사진을 찍을 거예요.",
                    roman: "Jumal-e yeohaeng-eul gal geoyeyo. Busan-e gal geoyeyo. Geogiseo sajin-eul jjigeul geoyeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ 거예요</span> (未來計畫)。<br>2. <b>接續：</b><br>• 無尾音 (가다) ➝ <span class='hl'>ㄹ 거예요</span>。<br>• 有尾音 (찍다) ➝ <span class='hl'>을 거예요</span>。",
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
                    chinese: "現在正在聽音樂。外面正在下雨。正在等朋友。",
                    korean: "지금 음악을 듣고 있어요. 밖에 비가 오고 있어요. 친구를 기다리고 있어요.",
                    roman: "Jigeum eumag-eul deutgo isseoyo. Bakke bi-ga ogo isseoyo. Chingu-reul gidarigo isseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-고 있다</span> (正在做...)。<br>2. <b>注意：</b>不論動詞有沒有尾音，直接加 -고 있다。<br>3. <b>特例：</b>듣다 (聽) 遇到 -고 不用變音，維持 <span class='hl'>듣고</span>。",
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
                    chinese: "我不是學生，是職員。這不是我的書。",
                    korean: "저는 학생이 아닙니다. 회사원입니다. 이것은 제 책이 아닙니다.",
                    roman: "Jeo-neun haksaeng-i animnida, hoesawon-imnida. Igeos-eun je chaeg-i animnida.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N이/가 아니다</span> (名詞否定：不是...)。<br>2. <b>接續：</b><br>• 有尾音 (학생) ➝ <span class='hl'>이</span> 아니다。<br>• 無尾音 (우유) ➝ <span class='hl'>가</span> 아니다。",
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "학생이", reading: "haksaeng-i", meaning: "學生", pos: "名詞+助詞" },
                        { word: "아닙니다.", reading: "animnida", meaning: "不是", pos: "形容詞" }, // 這裡保留逗號
                        { word: "회사원입니다.", reading: "hoesawon-imnida", meaning: "是公司職員", pos: "名詞+語尾" },
                        { word: "이것은", reading: "igeos-eun", meaning: "這個", pos: "代名詞+助詞" },
                        { word: "제 책이", reading: "je chaeg-i", meaning: "我的書", pos: "複合名詞+助詞" },
                        { word: "아닙니다.", reading: "animnida", meaning: "不是", pos: "形容詞" }
                    ]
                },
                {
                    id: 1007,
                    chinese: "我不喝咖啡。今天不去學校。心情不好。",
                    korean: "저는 커피를 안 마셔요. 오늘 학교에 안 가요. 기분이 안 좋아요.",
                    roman: "Jeo-neun keopi-reul an masyeoyo. Oneul hakgyo-e an gayo. Gibun-i an joayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>안 V/A</span> (短否定)。<br>2. <b>位置：</b>放在動詞或形容詞「前面」。<br>3. <b>語義：</b>表達主觀意願「不想做」或單純事實。",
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
                    chinese: "今天不熱。這衣服不貴。我不吃泡菜。",
                    korean: "오늘은 덥지 않아요. 이 옷은 비싸지 않아요. 저는 김치를 먹지 않아요.",
                    roman: "Oneur-eun deopji anayo. I os-eun bissaji anayo. Jeo-neun gimchi-reul meokji anayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V/A-지 않다</span> (長否定)。<br>2. <b>接續：</b>直接接在語幹後面，不論有無尾音。<br>3. <b>比較：</b>比「안」稍微正式一點。",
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
                    chinese: "我不太會做料理(不擅長)。因為手受傷，無法做料理。太忙了沒能去。",
                    korean: "저는 요리를 잘 못해요. 팔이 아파서 요리를 못 해요. 바빠서 못 갔어요.",
                    roman: "Jeo-neun yori-reul jal mothaeyo. Par-i apaseo yori-reul mot haeyo. Bappaseo mot gasseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>못 V</span> (能力否定)。<br>2. <b>書寫區別：</b><span class='hl'>못하다</span> (黏在一起=不擅長) vs <span class='hl'>못 하다</span> (分開=無法做)。<br>3. <b>口語區別：</b>表示「不擅長」時，習慣前面加 <span class='hl'>잘</span> (比如：잘 못해요)，聽起來比較自然。",
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞+助詞" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        // 修改：加上 잘 (well) 讓口語更道地
                        { word: "잘 못해요.", reading: "jal mothaeyo", meaning: "不太會/不擅長", pos: "副詞+形容詞" },
                        { word: "팔이", reading: "par-i", meaning: "手臂", pos: "名詞+助詞" },
                        { word: "아파서", reading: "apaseo", meaning: "因為痛", pos: "形容詞+連接" },
                        { word: "요리를", reading: "yori-reul", meaning: "料理", pos: "名詞+助詞" },
                        // 這裡分開：表示無法做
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
                    chinese: "正在下雨。天氣很好。我有弟弟。",
                    korean: "비가 와요. 날씨가 좋아요. 동생이 있어요.",
                    roman: "Bi-ga wayo. Nalssi-ga joayo. Dongsaeng-i isseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N이/가</span> (主格助詞)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>가</span> (비가)，有尾音接 <span class='hl'>이</span> (동생이)。<br>3. <b>功能：</b>標示句子的主詞，通常用於描述新訊息。",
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
                    chinese: "我是學生。這是蘋果。明天是我的生日。",
                    korean: "저는 학생입니다. 이것은 사과예요. 내일은 제 생일이에요.",
                    roman: "Jeo-neun haksaeng-imnida. Igeos-eun sagwa-yeyo. Naeir-eun je saengir-ieyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N은/는</span> (主題助詞)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>는</span> (저는)，有尾音接 <span class='hl'>은</span> (이것은)。<br>3. <b>功能：</b>標示句子的主題，或用於兩者之間的對比。",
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
                    chinese: "我吃飯。喝咖啡。喜歡電影。",
                    korean: "밥을 먹어요. 커피를 마셔요. 영화를 좋아해요.",
                    roman: "Bab-eul meogeoyo. Keopi-reul masyeoyo. Yeonghwa-reul joahaeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N을/를</span> (受格助詞)。<br>2. <b>接續：</b>有尾音接 <span class='hl'>을</span> (밥을)，無尾音接 <span class='hl'>를</span> (커피를)。<br>3. <b>功能：</b>標示動作的接受者（受詞）。",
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
                    chinese: "買了麵包和牛奶。跟朋友一起去。喜歡草莓和香蕉。",
                    korean: "빵과 우유를 샀어요. 친구랑 같이 갔어요. 딸기하고 바나나를 좋아해요.",
                    roman: "Ppang-gwa uyu-reul sasseoyo. Chingu-rang gachi gasseoyo. Ttalgi-hago banana-reul joahaeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N와/과, 하고, (이)랑</span> (和/跟)。<br>2. <b>用法：</b><span class='hl'>와/과</span> 較正式 (無尾音와/有尾音과)；<span class='hl'>하고</span> 口語通用；<span class='hl'>(이)랑</span> 也是口語 (有尾音이랑/無尾音랑)。",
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
                    chinese: "這是我的包包。那是老師的書。看過瑪麗的照片嗎？",
                    korean: "이것은 저의 가방이에요. 저것은 선생님의 책이에요. 마리 씨의 사진을 봤어요?",
                    roman: "Igeos-eun jeo-ui gabang-ieyo. Jeogeos-eun seonsaengnim-ui chaeg-ieyo. Mari ssi-ui sajin-eul bwasseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N의</span> (所有格：...的)。<br>2. <b>發音：</b>의 作為助詞時，發音為 <span class='hl'>[에]</span>。<br>3. <b>縮寫：</b>저의 縮寫為 <span class='hl'>제</span>，나의 縮寫為 <span class='hl'>내</span>。",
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
                    chinese: "書桌上有書。9點去學校。週末去登山。",
                    korean: "책상 위에 책이 있어요. 9시에 학교에 가요. 주말에 등산을 가요.",
                    roman: "Chaeksang wi-e chaeg-i isseoyo. Ahop-si-e hakgyo-e gayo. Jumal-e deungsan-eul gayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N에</span> (時間/地點/方向)。<br>2. <b>用法：</b>表示存在的地點 (接있다)、移動的目的地 (接가다)、或發生的時間點。<br>3. <b>注意：</b>昨天、今天、明天等時間詞不加 에。",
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
                    chinese: "在圖書館唸書。在咖啡廳見了朋友。在家工作。",
                    korean: "도서관에서 공부해요. 카페에서 친구를 만났어요. 집에서 일해요.",
                    roman: "Doseogwan-eseo gongbuhaeyo. Kape-eseo chingu-reul mannasseoyo. Jib-eseo ilhaeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N에서</span> (動作場所)。<br>2. <b>區別：</b><span class='hl'>에</span> 是靜態存在 (在家)，<span class='hl'>에서</span> 是動態行為 (在家做某事)。",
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
                    chinese: "從家走到學校。午餐時間是從1點到2點。請從這裡讀到那裡。",
                    korean: "집에서 학교까지 걸었어요. 점심시간은 1시부터 2시까지예요. 여기서 저기까지 읽으세요.",
                    roman: "Jib-eseo hakgyo-kkaji georeosseoyo. Jeomsimsigan-eun hansi-buteo dusi-kkaji-yeyo. Yeogiseo jeogi-kkaji ilgeuseyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>~에서/부터 ~까지</span> (從...到...)。<br>2. <b>用法：</b>地點起點用 <span class='hl'>에서</span>，時間起點用 <span class='hl'>부터</span>。終點都用 <span class='hl'>까지</span>。",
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
                    chinese: "給朋友禮物。打電話給老師。寄信給弟弟。",
                    korean: "친구에게 선물을 주었어요. 선생님께 전화를 했어요. 동생한테 편지를 보냈어요.",
                    roman: "Chingu-ege seonmur-eul jueosseoyo. Seonsaengnim-kke jeonhwa-reul haesseoyo. Dongsaeng-hante pyeonji-reul bonaesseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N에게/한테/께</span> (給/向...)。<br>2. <b>區別：</b><span class='hl'>에게</span> 是書面或一般用法；<span class='hl'>한테</span> 是口語用法；<span class='hl'>께</span> 是敬語用法。",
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
                    chinese: "我是韓國人，朋友也是韓國人。喜歡蘋果，也喜歡西瓜。",
                    korean: "저는 한국 사람이에요. 제 친구도 한국 사람이에요. 사과를 좋아해요. 수박도 좋아해요.",
                    roman: "Jeo-neun Han-guk saram-ieyo. Je chingu-do Han-guk saram-ieyo. Sagwa-reul joahaeyo. Subak-do joahaeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N도</span> (也)。<br>2. <b>用法：</b>直接取代主格 (이/가) 或受格 (을/를) 助詞。<br>3. <b>例句：</b>친구가 (X) ➝ 친구도 (O)。",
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
                    chinese: "只要5分鐘。只喝了水。教室裡只有我。",
                    korean: "5분만 기다리세요. 물만 마셨어요. 교실에 저만 있어요.",
                    roman: "Obun-man gidariseyo. Mul-man masyeosseoyo. Gyosil-e jeo-man isseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N만</span> (只/Only)。<br>2. <b>接續：</b>直接接在名詞後，不論有無尾音。<br>3. <b>功能：</b>強調「沒有別的，只有這個」。",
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
                    chinese: "只剩1000韓元。只來了一個人。除了韓語什麼都不會。",
                    korean: "천 원밖에 없어요. 한 명밖에 안 왔어요. 한국어밖에 몰라요.",
                    roman: "Cheon won-bakke eopseoyo. Han myeong-bakke an wasseoyo. Hangugeo-bakke mollayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N밖에</span> (只/Only + 否定)。<br>2. <b>限制：</b>句尾一定要接<b>否定詞</b> (없다, 안, 모르다)。<br>3. <b>語氣：</b>比 N만 更強調「太少、不夠」的遺憾。",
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
                    chinese: "請往右邊走。搭地鐵去。用剪刀剪。",
                    korean: "오른쪽으로 가세요. 지하철로 가요. 가위로 자르세요.",
                    roman: "Oreunjjog-euro gaseyo. Jihacheollo gayo. Gawi-ro jareuseyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N(으)로</span> (方向/手段/工具)。<br>2. <b>接續：</b>除ㄹ以外的有尾音接 <span class='hl'>으로</span>；無尾音或ㄹ尾音接 <span class='hl'>로</span>。<br>3. <b>功能：</b>表示往哪裡去，或用什麼工具做。",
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
                    chinese: "喝咖啡或茶。週末去登山或游泳。搭巴士或地鐵。",
                    korean: "커피나 차를 마셔요. 주말에 등산이나 수영을 해요. 버스나 지하철을 타요.",
                    roman: "Keopi-na cha-reul masyeoyo. Jumal-e deungsan-ina suyeong-eul haeyo. Beoseu-na jihacheor-eul tayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N(이)나</span> (或者/列舉)。<br>2. <b>接續：</b>無尾音接 <span class='hl'>나</span> (커피나)，有尾音接 <span class='hl'>이나</span> (등산이나)。<br>3. <b>功能：</b>表示二選一，或<b>列舉</b>多個可行的選項。",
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
                    chinese: "喝了5瓶啤酒。等了1個小時。有10個嗎？",
                    korean: "맥주를 5병이나 마셨어요. 1시간이나 기다렸어요. 10개나 있어요?",
                    roman: "Maejju-reul daseot-byeong-ina masyeosseoyo. Han-sigan-ina gidaryeosseoyo. Yeol-gae-na isseoyo?",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N(이)나</span> (數量/驚訝)。<br>2. <b>語義：</b>表示數量「多於預期」，帶有驚訝語氣（竟然有...之多）。<br>3. <b>比較：</b>N밖에 是嫌太少，N(이)나 是嫌太多。",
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
                    chinese: "大約1點見面。大約30分鐘。大概5000韓元。",
                    korean: "1시쯤 만나요. 30분쯤 걸려요. 5000원쯤 해요.",
                    roman: "Hansi-jjeum mannayo. Samsip-bun-jjeum geollyeoyo. Ocheon-won-jjeum haeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N쯤</span> (大約)。<br>2. <b>接續：</b>直接接在名詞後。<br>3. <b>發音：</b>쯤 發緊音 [쯩]。",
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
                    chinese: "像天使一樣善良。像電影演員一樣帥。像歌手一樣唱歌。",
                    korean: "천사처럼 착해요. 영화배우같이 멋있어요. 가수처럼 노래해요.",
                    roman: "Cheonsa-cheoreom chakaeyo. Yeonghwabaeu-gachi meosisseoyo. Gasu-cheoreom noraehaeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N처럼 / N같이</span> (像...一樣)。<br>2. <b>用法：</b><span class='hl'>처럼</span> 和 <span class='hl'>같이</span> 意思完全相同，可互換。<br>3. <b>發音：</b>같이 讀作 [가치]。",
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
                    chinese: "飛機比火車快。夏天比春天熱。我比弟弟高。",
                    korean: "비행기가 기차보다 빨라요. 여름이 봄보다 더워요. 제가 동생보다 커요.",
                    roman: "Bihaenggi-ga gicha-bodappallayo. Yeoreum-i bom-boda deowoyo. Je-ga dongsaeng-boda keoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N보다</span> (比...更)。<br>2. <b>位置：</b>接在「被比較」的對象後面（比A ➝ A보다）。<br>3. <b>搭配：</b>常與 더 (更) 一起使用。",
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
                    chinese: "每個星期日去教會。每個國家都不一樣。每兩天吃一次藥。",
                    korean: "일요일마다 교회에 가요. 나라마다 달라요. 이틀마다 약을 먹어요.",
                    roman: "Iryoil-mada gyohoe-e gayo. Nara-mada dallayo. Iteul-mada yag-eul meogeoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N마다</span> (每...)。<br>2. <b>接續：</b>直接接在名詞後。<br>3. <b>同義：</b>N마다 = 매 N (例如：일요일마다 = 매주 일요일)。",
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
        },
        {
            title: "4. 列舉與對比",
            sentences: [
                {
                    id: 1029,
                    chinese: "這本書便宜又有趣。我吃了飯並喝了咖啡。姊姊很高，但妹妹很矮。",
                    korean: "이 책은 싸고 재미있어요. 밥을 먹고 커피를 마셨어요. 언니는 키가 크고 동생은 작아요.",
                    roman: "I chaeg-eun ssago jaemiisseoyo. Bab-eul meokgo keopi-reul masyeosseoyo. Eonni-neun ki-ga keugo dongsaeng-eun jagayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>A/V-고</span> (並列：...和... / ...然後...)。<br>2. <b>用法：</b>連接兩個動作或狀態。有時候也表示動作的先後順序。<br>3. <b>接續：</b>直接接在語幹後 (如：싸다 ➝ 싸고)。",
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
                    chinese: "週末看電影或看書。如果生病就去醫院或吃藥。想聽音樂或唱歌。",
                    korean: "주말에 영화를 보거나 책을 읽어요. 아프면 병원에 가거나 약을 먹어요. 음악을 듣거나 노래를 하고 싶어요.",
                    roman: "Jumal-e yeonghwa-reul bogeona chaeg-eul ilgeoyo. Apeumyeon byeongwon-e gageona yag-eul meogeoyo. Eumag-eul deutgeona norae-reul hago sipeoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-거나</span> (選擇：...或者...)。<br>2. <b>用法：</b>表示兩者選一的動作。<br>3. <b>比較：</b>名詞用 (이)나，動詞用 거나。",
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
                    chinese: "韓語很難但是很有趣。衣服漂亮但是很貴。雖然吃了很多但肚子還是餓。",
                    korean: "한국어는 어렵지만 재미있어요. 옷은 예쁘지만 비싸요. 많이 먹었지만 배가 고파요.",
                    roman: "Hangugeo-neun eoryeopjiman jaemiisseoyo. Os-eun yeppeujiman bissayo. Mani meogeotjiman bae-ga gopayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>A/V-지만</span> (轉折：雖然...但是...)。<br>2. <b>接續：</b>直接接在語幹後 (어렵다 ➝ 어렵지만)。<br>3. <b>時態：</b>過去式可以直接加 (먹었다 ➝ 먹었지만)。",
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
                    chinese: "喜歡唱歌，但不太會唱。哥哥很高，但我很矮。買了這個包包，但不喜歡。",
                    korean: "노래는 좋아하는데 잘 못해요. 형은 키가 큰데 저는 작아요. 이 가방을 샀는데 마음에 안 들어요.",
                    roman: "Norae-neun joahaneunde jal mothaeyo. Hyeong-eun ki-ga keunde jeo-neun jagayo. I gabang-eul sanneunde maeum-e an deureoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>A/V-(으)ㄴ/는데</span> (轉折/背景)。<br>2. <b>接續規則：</b><br>• 動詞 ➝ 接 <span class='hl'>는데</span> (하다 ➝ 하는데)。<br>• 形容詞(無尾音) ➝ 接 <span class='hl'>ㄴ데</span> (크다 ➝ 큰데)。<br>• 形容詞(有尾音) ➝ 接 <span class='hl'>은데</span> (작다 ➝ 작은데)。<br>3. <b>比較：</b>比 지만 語氣較委婉，常用於口語說明背景。",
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
                    chinese: "1小時前吃過飯了。睡覺前刷牙。游泳前做準備運動。",
                    korean: "1시간 전에 밥을 먹었어요. 자기 전에 이를 닦아요. 수영하기 전에 준비운동을 해요.",
                    roman: "Hansigan jeon-e bab-eul meogeosseoyo. Jagi jeon-e i-reul dakkayo. Suyeonghagi jeon-e junbiundong-eul haeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N 전에 / V-기 전에</span> (在...之前)。<br>2. <b>接續：</b><br>• 名詞 ➝ 接 <span class='hl'>전에</span>。<br>• 動詞 ➝ 去掉다 接 <span class='hl'>-기 전에</span>。",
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
                    chinese: "一個月後再見吧。飯後喝咖啡。畢業後想找工作。",
                    korean: "한 달 후에 만나요. 밥을 먹은 후에 커피를 마셔요. 졸업한 후에 취직하고 싶어요.",
                    roman: "Han dal hu-e mannayo. Bab-eul meogeun hu-e keopi-reul masyeoyo. Joleophan hu-e chwijikhago sipeoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N 후에 / V-(으)ㄴ 후에</span> (在...之後)。<br>2. <b>接續：</b><br>• 名詞 ➝ 接 <span class='hl'>후에</span>。<br>• 動詞(無尾音) ➝ 接 <span class='hl'>ㄴ 후에</span>。<br>• 動詞(有尾音) ➝ 接 <span class='hl'>은 후에</span>。",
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
                    chinese: "打掃完後洗手。做完作業後見朋友。吃完飯後出去。",
                    korean: "청소를 하고 나서 손을 씻어요. 숙제를 하고 나서 친구를 만나요. 밥을 먹고 나서 나가요.",
                    roman: "Cheongso-reul hago naseo son-eul ssiseoyo. Sukje-reul hago naseo chingu-reul mannayo. Bab-eul meokgo naseo nagayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-고 나서</span> (做完...之後)。<br>2. <b>語義：</b>強調前一個動作「完全結束」後，才進行下一個動作。<br>3. <b>接續：</b>直接接在動詞語幹後。",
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
                    chinese: "去學校唸書。見朋友看電影。買蘋果吃。",
                    korean: "학교에 가서 공부해요. 친구를 만나서 영화를 봐요. 사과를 사서 먹어요.",
                    roman: "Hakgyo-e gaseo gongbuhaeyo. Chingu-reul mannaseo yeonghwa-reul bwayo. Sagwa-reul saseo meogeoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-아/어서</span> (順序：...然後...)。<br>2. <b>區別：</b>與 <span class='hl'>-고</span> 不同，<span class='hl'>-아/어서</span> 前後的動作關係緊密（去學校，並「在那裡」唸書）。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아서 / 其他接어서)。",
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
                    chinese: "假期時去旅行。痛的時候吃藥。天氣好的時候散步。",
                    korean: "방학 때 여행을 가요. 아플 때 약을 먹어요. 날씨가 좋을 때 산책해요.",
                    roman: "Banghak ttae yeohaeng-eul gayo. Apeul ttae yag-eul meogeoyo. Nalssi-ga joeul ttae sanchaekaeyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>N 때 / A/V-(으)ㄹ 때</span> (...的時候)。<br>2. <b>接續：</b><br>• 名詞 ➝ 接 <span class='hl'>때</span>。<br>• 動詞/形容詞(無尾音) ➝ 接 <span class='hl'>ㄹ 때</span>。<br>• 動詞/形容詞(有尾音) ➝ 接 <span class='hl'>을 때</span>。",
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
                    chinese: "我會游泳。明天能見面嗎？不能吃辣的食物。",
                    korean: "저는 수영을 할 수 있어요. 내일 만날 수 있어요? 매운 음식을 먹을 수 없어요.",
                    roman: "Jeo-neun suyeong-eul hal su isseoyo. Naeil mannal su isseoyo? Maeun eumsig-eul meogeul su eopseoyo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ 수 있다/없다</span> (能/不能)。<br>2. <b>用法：</b>表示擁有的「能力」或情境上的「可能性」。<br>3. <b>接續：</b><br>• 無尾音 (하다) ➝ 接 <span class='hl'>ㄹ 수 있다</span>。<br>• 有尾音 (먹다) ➝ 接 <span class='hl'>을 수 있다</span>。",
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
                    chinese: "你會開車嗎？我不會騎腳踏車。我會讀韓文。",
                    korean: "운전할 줄 알아요? 자전거를 탈 줄 몰라요. 한글을 읽을 줄 알아요.",
                    roman: "Unjeonhal jul arayo? Jajeongeo-reul tal jul mollayo. Hangeur-eul ilgeul jul arayo.",
                    grammar: "1. <b>文法重點：</b><span class='hl'>V-(으)ㄹ 줄 알다/모르다</span> (會/不會)。<br>2. <b>用法：</b>專指是否知道做某事的「方法」或具備該「技能」。<br>3. <b>比較：</b>比 `(으)ㄹ 수 있다` 更強調「技巧性」。",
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
                    chinese: "請坐在這裡。請讀這本書。請安靜一點。",
                    korean: "여기에 앉으세요. 이 책을 읽으세요. 조용히 하세요.",
                    roman: "Yeogi-e anjeuseyo. I chaeg-eul ilgeuseyo. Joyonghi haseyo.",
                    grammar: "<b>V-(으)세요 (請做...)</b><br>1. <b>文法重點：</b>表示委婉的命令或請求。<br>2. <b>接續：</b><br>• 無尾音 (하다) ➝ 接 <span class='hl'>세요</span> (하세요)。<br>• 有尾音 (앉다) ➝ 接 <span class='hl'>으세요</span> (앉으세요)。<br>• ㄹ尾音 (살다) ➝ 脫落加 <span class='hl'>세요</span> (사세요)。",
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
                    chinese: "請不要拍照。請不要進入。請不要擔心。",
                    korean: "사진을 찍지 마세요. 들어가지 마세요. 걱정하지 마세요.",
                    roman: "Sajin-eul jjikji maseyo. Deureogaji maseyo. Geokjeonghaji maseyo.",
                    grammar: "<b>V-지 마세요 (請不要...)</b><br>1. <b>文法重點：</b>表示禁止或勸阻。<br>2. <b>接續：</b>直接接在動詞語幹後，不論有無尾音。<br>3. <b>來源：</b>原形是 말다 (停止)，加上 (으)세요 變成 마세요。",
                    segments: [
                        { word: "사진을", reading: "sajin-eul", meaning: "照片", pos: "名詞+助詞" },
                        { word: "찍지 마세요.", reading: "jjikji maseyo", meaning: "請不要拍", pos: "禁止句" },
                        { word: "들어가지 마세요.", reading: "deureogaji maseyo", meaning: "請不要進去", pos: "禁止句" },
                        { word: "걱정하지 마세요.", reading: "geokjeonghaji maseyo", meaning: "請不要擔心", pos: "禁止句" }
                    ]
                },
                {
                    id: 1042,
                    chinese: "現在必須回家。明天必須早起。必須買票。",
                    korean: "지금 집에 가야 해요. 내일 일찍 일어나야 해요. 표를 사야 해요.",
                    roman: "Jigeum jib-e gaya haeyo. Naeil iljjik ireonaya haeyo. Pyo-reul saya haeyo.",
                    grammar: "<b>A/V-아/어야 되다/하다 (必須...)</b><br>1. <b>文法重點：</b>表示義務或必要性。<br>2. <b>用法：</b><span class='hl'>하다</span> 和 <span class='hl'>되다</span> 通用 (가야 해요 = 가야 돼요)。<br>3. <b>接續：</b>依照母音規則 (ㅏ,ㅗ接아야 / 其他接어야)。",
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
                    chinese: "可以在這裡拍照嗎？可以坐這。可以回家了。",
                    korean: "여기서 사진을 찍어도 돼요? 여기에 앉아도 돼요. 집에 가도 돼요.",
                    roman: "Yeogiseo sajin-eul jjigeodo doeyo? Yeogi-e anjado doeyo. Jib-e gado doeyo.",
                    grammar: "<b>A/V-아/어도 되다 (可以/允許...)</b><br>1. <b>文法重點：</b>表示許可。用在疑問句是請求許可，陳述句是給予許可。<br>2. <b>接續：</b>依照母音規則 (ㅏ,ㅗ接아도 / 其他接어도)。<br>3. <b>發音：</b>돼요 發音為 [돼요]。",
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
                    chinese: "這裡不能吸菸。不能停車。不能遲到。",
                    korean: "여기서 담배를 피우면 안 돼요. 주차하면 안 돼요. 지각하면 안 돼요.",
                    roman: "Yeogiseo dambae-reul piumyeon an doeyo. Juchahamyeon an doeyo. Jigakhamyeon an doeyo.",
                    grammar: "<b>A/V-(으)면 안 되다 (不可以/禁止...)</b><br>1. <b>文法重點：</b>表示違反規則或社會規範的禁止。<br>2. <b>比較：</b>比 <span class='hl'>지 마세요</span> (請勿) 更強調「規定上不行」。<br>3. <b>接續：</b>無尾音接 <span class='hl'>면 안 되다</span>，有尾音接 <span class='hl'>으면 안 되다</span>。",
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
                    chinese: "明天不來也可以。不用全部吃完。不用擔心。",
                    korean: "내일 안 와도 돼요. 다 먹지 않아도 돼요. 걱정하지 않아도 돼요.",
                    roman: "Naeil an wado doeyo. Da meokji anado doeyo. Geokjeonghaji anado doeyo.",
                    grammar: "<b>A/V-지 않아도 되다 (不用/不...也可以)</b><br>1. <b>文法重點：</b>表示沒有義務，做不做都可以。<br>2. <b>同義：</b>也可以用 <span class='hl'>안 A/V-아/어도 되다</span> (例如：안 와도 돼요)。<br>3. <b>接續：</b>直接接在語幹後。",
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
                    chinese: "我想去韓國旅遊。午餐想吃披薩。想買新手機。",
                    korean: "한국으로 여행을 가고 싶어요. 점심에 피자를 먹고 싶어요. 새 휴대폰을 사고 싶어요.",
                    roman: "Hangug-euro yeohaeng-eul gago sipeoyo. Jeomsim-e pija-reul meokgo sipeoyo. Sae hyudaepon-eul sago sipeoyo.",
                    grammar: "<b>V-고 싶다 (想做...)</b><br>1. <b>文法重點：</b>表達說話者（第一人稱）的願望。<br>2. <b>接續：</b>直接接在動詞語幹後，不論有無尾音。<br>3. <b>注意：</b>主詞通常是「我」，如果是疑問句則詢問聽話者「你」。",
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
                    chinese: "弟弟想吃冰淇淋。朋友想回家。孩子想見媽媽。",
                    korean: "동생은 아이스크림을 먹고 싶어 해요. 제 친구는 집에 가고 싶어 해요. 아이가 엄마를 보고 싶어 해요.",
                    roman: "Dongsaeng-eun aiseukeurim-eul meokgo sipeo haeyo. Je chingu-neun jib-e gago sipeo haeyo. Ai-ga eomma-reul bogo sipeo haeyo.",
                    grammar: "<b>V-고 싶어 하다 (他/她想做...)</b><br>1. <b>文法重點：</b>表達「第三人稱」（他、她、弟弟、朋友等）的願望。<br>2. <b>變化：</b>將形容詞 <span class='hl'>싶다</span> 變為動詞 <span class='hl'>싶어 하다</span>。<br>3. <b>助詞：</b>因為變成動詞，前面的受詞助詞用 <span class='hl'>을/를</span>。",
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
                    chinese: "如果下雨就好了。希望能有很多錢。希望考試快點結束。",
                    korean: "비가 왔으면 좋겠어요. 돈이 많았으면 좋겠어요. 시험이 빨리 끝났으면 좋겠어요.",
                    roman: "Bi-ga wasseumyeon jokesseoyo. Don-i manasseumyeon jokesseoyo. Siheom-i ppalli kkeunnasseumyeon jokesseoyo.",
                    grammar: "<b>A/V-았/었으면 좋겠다 (希望能.../如果...就好了)</b><br>1. <b>文法重點：</b>表達強烈的願望或與現實相反的期待。<br>2. <b>結構：</b>雖然是現在的願望，但習慣用過去式詞幹 <span class='hl'>았/었</span> 來強調假設語氣。<br>3. <b>直譯：</b>如果（發生某事）的話，那就太好了。",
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
        },
        {
            title: "9. 理由與原因",
            sentences: [
                {
                    id: 1049,
                    chinese: "因為肚子痛去了醫院。因為下雨沒去登山。因為塞車所以遲到了。",
                    korean: "배가 아파서 병원에 갔어요. 비가 와서 등산을 안 갔어요. 길이 막혀서 늦었어요.",
                    roman: "Bae-ga apaseo byeongwon-e gasseoyo. Bi-ga waseo deungsan-eul an gasseoyo. Gir-i makyeoseo neujeosseoyo.",
                    grammar: "<b>A/V-아/어서 (因為...所以...)</b><br>1. <b>文法重點：</b>表示一般性的理由或因果關係。<br>2. <b>限制：</b><br>• 前面不能加過去式 (例：아팠어서 X ➝ 아파서 O)。<br>• 後面<b>不能</b>接命令句或共動句 (請做.../我們吧...)。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아서 / 其他接어서)。",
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
                    chinese: "因為天氣好，去散步吧。因為很冷，請關窗戶。因為現在很忙，晚點再打電話。",
                    korean: "날씨가 좋으니까 산책해요. 추우니까 창문을 닫으세요. 지금 바쁘니까 나중에 전화할게요.",
                    roman: "Nalssi-ga joeunikka sanchaekaeyo. Chuunikka changmun-eul dadeuseyo. Jigeum bappeunikka najung-e jeonhwahalgeyo.",
                    grammar: "<b>A/V-(으)니까 (因為...所以...)</b><br>1. <b>文法重點：</b>表示主觀的理由，常用於建議、命令或個人想法。<br>2. <b>優點：</b>後面<b>可以</b>接命令句 (請...) 或共動句 (吧...)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>니까</span>，有尾音接 <span class='hl'>으니까</span>。",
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
                    chinese: "因為感冒沒能去學校。因為下雨路很滑。因為是外國人，韓語說得不好。",
                    korean: "감기 때문에 학교에 못 갔어요. 비 때문에 길이 미끄러워요. 외국인이기 때문에 한국어를 잘 못해요.",
                    roman: "Gamgi ttaemune hakgyo-e mot gasseoyo. Bi ttaemune gir-i mikkeureowoyo. Oegugin-igi ttaemune hangugeo-reul jal mothaeyo.",
                    grammar: "<b>N 때문에 / A/V-기 때문에 (因為...)</b><br>1. <b>文法重點：</b>表示明確、強烈的原因。<br>2. <b>接續：</b><br>• 名詞 ➝ 直接接 <span class='hl'>때문에</span>。<br>• 動詞/形容詞 ➝ 接 <span class='hl'>기 때문에</span>。<br>3. <b>語氣：</b>比 `아/어서` 更正式或強調理由的必然性。",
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
                    chinese: "請幫我開窗戶。請幫幫我。能幫我拍張照嗎？",
                    korean: "창문을 열어 주세요. 저를 좀 도와주세요. 사진을 좀 찍어 주시겠어요?",
                    roman: "Changmun-eul yeoreo juseyo. Jeo-reul jom dowajuseyo. Sajin-eul jom jjigeo jusigesseoyo?",
                    grammar: "<b>V-아/어 주세요 (請幫我做...)</b><br>1. <b>文法重點：</b>請求對方為自己做某事。<br>2. <b>更委婉：</b><span class='hl'>V-아/어 주시겠어요?</span> (能幫我...嗎？) 比 `주세요` 更客氣、更有禮貌。<br>3. <b>接續：</b>依母音規則 (ㅏ,ㅗ接아 / 其他接어 / 하다接해)。",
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
                    chinese: "我來幫你吧。我買咖啡請你喝。要幫你開門嗎？",
                    korean: "제가 도와줄게요. 커피를 사 줄게요. 문을 열어 줄까요?",
                    roman: "Je-ga dowajulgeyo. Keopi-reul sa julgeyo. Mun-eul yeoreo julkkayo?",
                    grammar: "<b>V-아/어 줄게요 (我幫你做...)</b><br>1. <b>文法重點：</b>主動表達願意為對方做某事。<br>2. <b>疑問句：</b><span class='hl'>V-아/어 줄까요?</span> (要我幫你...嗎？) 用於詢問對方的意願。<br>3. <b>注意：</b>對長輩要用敬語 <span class='hl'>드리다</span> (例如：도와 드릴게요)。",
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
                    chinese: "你去過濟州島嗎？我吃過韓式烤肉。我沒穿過韓服。",
                    korean: "제주도에 가 봤어요? 불고기를 먹어 봤어요. 한복은 안 입어 봤어요.",
                    roman: "Jejudo-e ga bwasseoyo? Bulgogi-reul meogeo bwasseoyo. Hanbog-eun an ibeobwasseoyo.",
                    grammar: "<b>V-아/어 보다 (經驗：...過)</b><br>1. <b>文法重點：</b>使用過去式 <span class='hl'>-아/어 봤어요</span> 表示曾經有過的經驗。<br>2. <b>否定：</b><span class='hl'>안 -아/어 봤어요</span> (沒做過) 或 <span class='hl'>-아/어 보지 못했어요</span> (沒能做過)。<br>3. <b>接續：</b>依母音規則 (가다 ➝ 가 봤어요)。",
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
                    chinese: "請試穿這件衣服。請嚐嚐看這個泡菜。去那裡看看吧。",
                    korean: "이 옷을 입어 보세요. 이 김치를 먹어 보세요. 저기에 가 보세요.",
                    roman: "I os-eul ibeo boseyo. I gimchi-reul meogeo boseyo. Jeogi-e ga boseyo.",
                    grammar: "<b>V-아/어 보다 (嘗試：試試看)</b><br>1. <b>文法重點：</b>表示嘗試做某事，或建議別人做做看。<br>2. <b>常用搭配：</b><span class='hl'>-아/어 보세요</span> (請試著...)，語氣比單純的「請做」更柔和、帶有推薦意味。<br>3. <b>接續：</b>依母音規則 (입다 ➝ 입어 보세요)。",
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
                    chinese: "我們明天一起去看電影好嗎？午餐要吃什麼呢？我有什麼可以幫您的嗎？",
                    korean: "내일 같이 영화를 볼까요? 점심에 무엇을 먹을까요? 제가 도와 드릴까요?",
                    roman: "Naeil gachi yeonghwa-reul bolkkayo? Jeomsim-e mueos-eul meogeulkkayo? Je-ga dowa deurilkkayo?",
                    grammar: "<b>V-(으)ㄹ까요? (要...嗎？)</b><br>1. <b>文法重點：</b>詢問對方的意見或提議一起做某事 (Shall we/I?)。<br>2. <b>用法：</b><br>• 主詞是「我們」時：提議一起做 (一起看電影好嗎？)。<br>• 主詞是「我」時：詢問對方意見 (要我幫你嗎？)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㄹ까요</span>，有尾音接 <span class='hl'>을까요</span>。",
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
                    chinese: "稍微休息一下吧。我們一起去吧。在這裡見面吧。",
                    korean: "좀 쉽시다. 우리 같이 갑시다. 여기서 만납시다.",
                    roman: "Jom swipsida. Uri gachi gapsida. Yeogiseo mannapsida.",
                    grammar: "<b>V-(으)ㅂ시다 (一起...吧)</b><br>1. <b>文法重點：</b>正式的勸誘句 (Let's...)。<br>2. <b>使用情境：</b>通常是男性長輩或正式場合使用。對長輩不能用（這是不禮貌的），對長輩要用 `같이 가요` (一起走吧)。<br>3. <b>接續：</b>無尾音接 <span class='hl'>ㅂ시다</span>，有尾音接 <span class='hl'>읍시다</span>。",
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
                    chinese: "要喝杯咖啡嗎？週末要一起去登山嗎？我想在家休息。",
                    korean: "커피 한잔할래요? 주말에 같이 등산 갈래요? 저는 집에서 쉴래요.",
                    roman: "Keopi hanjan hallae-yo? Jumal-e gachi deungsan gallae-yo? Jeo-neun jib-eseo swillae-yo.",
                    grammar: "<b>V-(으)ㄹ래요? (要...嗎？/我想...)</b><br>1. <b>文法重點：</b>詢問對方意願或表達自己意願。<br>2. <b>語氣：</b>比 `(으)ㅂ시다` 柔和且親切，朋友或熟人之間常用。<br>3. <b>答句：</b>如果是回答，表示「我想要做...」的意志。",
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
                    chinese: "要點餐嗎？要再來點咖啡嗎？要一起去嗎？",
                    korean: "주문하시겠어요? 커피를 더 드시겠어요? 같이 가시겠어요?",
                    roman: "Jumun hasigesseoyo? Keopi-reul deo deusigesseoyo? Gachi gasigesseoyo?",
                    grammar: "<b>V-(으)시겠어요? (您要...嗎？)</b><br>1. <b>文法重點：</b>極度禮貌地詢問對方意願。<br>2. <b>結構：</b><span class='hl'>시</span> (敬語) + <span class='hl'>겠</span> (意志) + <span class='hl'>어요</span>。<br>3. <b>情境：</b>服務業對客人，或對長輩使用。",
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
        }
    ]
});
