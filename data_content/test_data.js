courseData.push({
    category: "測試區 (Test Zone)",
    units: [
        {
            title: "Fallback Tokenization Test",
            sentences: [
                {
                    id: 10000,
                    targetText: "저는 테스트 문장입니다.",
                    sourceText: "我是測試句子 (無分段資料)。",
                    roman: "Jeo-neun teseuteu munjang-imnida.",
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
