courseData.push({
    category: "測試區 (Test Zone)",
    units: [
        {
            title: "Fallback Tokenization Test",
            sentences: [
                {
                    id: 9999,
                    targetText: "집이 어디예요? 집에서는 제가 요리를 합니다.집이 어디예요? 집에서는 제가 요리를 합니다.집이 어디예요? 집에서는 제가 요리를 합니다.집이 어디예요? 집에서는 제가 요리를 합니다.집이 어디예요? 집에서는 제가 요리를 합니다.집이 어디예요? 집에서는 제가 요리를 합니다.",
                    sourceText: "你家在哪裡？在家裡我會做料理。你家在哪裡？在家裡我會做料理你家在哪裡？在家裡我會做料理你家在哪裡？在家裡我會做料理你家在哪裡？在家裡我會做料理",
                    roman: "Jib-i eodiyeyo? Jib-eseoneun je-ga yori-reul hamnida.Jib-i eodiyeyo? Jib-eseoneun je-ga yori-reul hamnida.Jib-i eodiyeyo? Jib-eseoneun je-ga yori-reul hamnida.",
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
                    id: 10000,
                    targetText: "저는 테스트 문장입니다.저는 테스트 문장입니다.저는 테스트 문장입니다.저는 테스트 문장입니다.저는 테스트 문장입니다.",
                    sourceText: "我是測試句子 (無分段資料)。我是測試句子 (無分段資料)。我是測試句子 (無分段資料)。我是測試句子 (無分段資料)。",
                    roman: "Jeo-neun teseuteu munjang-imnida.Jeo-neun teseuteu munjang-imnida.Jeo-neun teseuteu munjang-imnida.Jeo-neun teseuteu munjang-imnida.",
                    learningTarget: {
                        ko: "테스트",
                        zh: "Test"
                    }
                    // segments array is intentionally omitted to trigger fallback
                }
            ]

        }
    ]
});
