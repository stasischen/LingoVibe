// config.js - 介面與語言設定檔 (通用化版)
const appConfig = {
    // 1. App 標題
    appTitle: "LingoVibe",

    // 2. 語言與代碼配置 (✅ 新增通用化設定)
    // 這裡設定 data.js 裡面的 learningTarget key 名稱
    dataKeys: {
        target: 'ko', // 目標語言 Key (如: data.learningTarget.ko)
        source: 'zh'  // 來源語言 Key (如: data.learningTarget.zh)
    },
    
    // 設定瀏覽器 TTS 發音的語言代碼
    // 韓文: 'ko-KR', 英文: 'en-US', 日文: 'ja-JP', 泰文: 'th-TH'
    ttsCode: 'ko-KR',

    // 3. 導航與進度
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

    // 4. 介面文字 (UI Labels) (✅ 新增)
    ui: {
        searchPlaceholder: "搜尋單字、句子...",
        noResult: "輸入關鍵字來搜尋 🐢",
        deepDiveBtn: "🔎 詳細學習 (Modal)"
    },

    // 5. 區塊標題
    headers: {
        translation: "中文意思",
        roman: "羅馬拼音",
        grammar: "文法筆記"
    },

    // 6. 音訊控制
    audio: {
        playOriginal: "🔊 播放原音",
        playUser: "👂 聽我的",
        speedIconSlow: "🐢",
        speedIconFast: "🐇",
        repeatLabel: "次",
        navLoopOptions: {
            off: "🚫 關閉輪播",
            one: "🔂 單句循環",
            unit: "🔁 單元循環"
        }
    },

    // 7. 錄音控制
    recording: {
        start: "🎤 錄音跟讀",
        stop: "⏹️ 停止錄音"
    },

    // 8. SRS 設定
    srs: {
        noCards: "🎉 太棒了！目前沒有需要複習的卡片。",
        grades: {
            1: { label: "重來", color: "#ef4444" },
            2: { label: "困難", color: "#f59e0b" },
            3: { label: "普通", color: "#3b82f6" },
            4: { label: "簡單", color: "#10b981" }
        }
    },

    // 9. 主題圖示
    theme: {
        darkBtn: "🌙",
        lightBtn: "☀️"
    },

    // 10. 資料內容檔案列表
    dataFiles: [
        // 依照載入順序排列，確保單元 ID 排序正確
        "data_content/grammar.js",
        "data_content/verb.js",
        "data_content/noun.js",
        // ... ETC ...
    ],
};