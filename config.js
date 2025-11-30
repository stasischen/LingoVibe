// config.js - 介面設定檔
const appConfig = {
    // 1. App 標題
    appTitle: "🇰🇷 LingoVibe",

    // 2. 語言配置 (重要：配合 data.js 結構)
    TARGET_LANG_CODE: 'ko', // 學習目標 (韓文)
    SOURCE_LANG_CODE: 'zh', // 輔助來源 (中文)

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

    // 4. 區塊標題
    headers: {
        translation: "中文意思",
        roman: "羅馬拼音",
        grammar: "文法筆記"
    },

    // 5. 音訊控制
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

    // 6. 錄音控制
    recording: {
        start: "🎤 錄音跟讀",
        stop: "⏹️ 停止錄音"
    },

    // 7. SRS (Anki) 設定 [✅ 新增區塊]
    srs: {
        dashboardTitle: "今日複習概況",
        startBtn: "開始複習",
        noCards: "🎉 太棒了！今天沒有需要複習的卡片。",
        // 評分按鈕文字 (對應 Anki 的 Again, Hard, Good, Easy)
        grades: {
            1: { label: "重來", color: "#ef4444" }, // Red
            2: { label: "困難", color: "#f59e0b" }, // Orange
            3: { label: "普通", color: "#3b82f6" }, // Blue
            4: { label: "簡單", color: "#10b981" }  // Green
        }
    },

    // 8. 主題圖示
    theme: {
        darkBtn: "🌙",
        lightBtn: "☀️"
    }
};