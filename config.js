// config.js - 介面與語言設定檔 (v1.1 Phase 3.6 - Rescue Mode)
const appConfig = {
    // 1. App 標題
    appTitle: "LingoVibe",

    // 2. 語言與代碼配置
    dataKeys: {
        target: 'ko', 
        source: 'zh'
    },
    
    // 3. 字體設定
    font: {
        url: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;700;900&display=swap",
        family: '"Noto Sans KR", sans-serif'
    },

    ttsCode: 'ko-KR',

    // 4. 導航與進度
    nav: {
        prev: "⬅ Prev",
        next: "Next ➡",
        progressPrefix: "Sentence",
        footer: {
            learn: "學習",
            review: "複習",
            search: "查詢"
        }
    },

    // 5. 介面文字 (UI Labels)
    ui: {
        searchPlaceholder: "搜尋單字、句子...",
        noResult: "輸入關鍵字來搜尋 🐢",
        deepDiveBtn: "🔎 詳細學習 (Modal)",
        
        messages: {
            sessionComplete: "🎉 複習完成！ (Complete)",
            resetWarning: "警告：這將會清除您所有的 SRS 學習進度，您確定要重置嗎？",
            resetSuccess: "學習進度與收藏列表已清除！",
            micError: "無法存取麥克風 (需 HTTPS)。"
        },

        settings: {
            title: "設定",
            darkMode: "深色模式",
            resetBtn: "❌ 重置所有學習進度",
            version: "版本: v1.1 Phase 3.6"
        },

        // 練習模式文字
        dictation: {
            title: "組句練習",
            checkBtn: "檢查答案",
            nextBtn: "下一題",
            retryBtn: "再試一次",
            showAnswerBtn: "👀 公布答案", // v1.1 Phase 3.6 New
            correctMsg: "🎉 正確！",
            wrongMsg: "❌ 錯誤",
            hintLabel: "提示: ",
            modeScramble: "🧩 拼圖模式",
            modeTyping: "⌨️ 輸入模式"
        }
    },

    // 6. 區塊標題
    headers: {
        translation: "中文意思",
        roman: "羅馬拼音",
        grammar: "文法筆記"
    },

    // 7. 音訊控制
    audio: {
        playOriginal: "🔊 播放原音",
        playUser: "👂 聽我的",
        speedIconSlow: "🐢",
        speedIconFast: "🐇",
        repeatLabel: "次",
        infiniteRepeat: "∞ 無限重複",
        navLoopOptions: {
            off: "🚫 關閉輪播",
            one: "🔂 單句循環",
            unit: "🔁 單元循環"
        }
    },

    // 8. 錄音控制
    recording: {
        start: "🎤 錄音跟讀",
        stop: "⏹️ 停止錄音"
    },

    // 9. SRS 設定
    srs: {
        dashboardTitle: "今日到期",
        startBtn: "開始複習",
        noCards: "🎉 太棒了！目前沒有需要複習的卡片。",
        grades: {
            1: { label: "重來", color: "#ef4444" },
            2: { label: "困難", color: "#f59e0b" },
            3: { label: "普通", color: "#3b82f6" },
            4: { label: "簡單", color: "#10b981" }
        }
    },

    // 10. 主題圖示
    theme: {
        darkBtn: "🌙",
        lightBtn: "☀️"
    },

    // 11. 資料內容檔案列表
    dataFiles: [
        "data_content/grammar.js",
        "data_content/verb.js",
        "data_content/noun.js"
    ],
};