// config.js - 介面設定檔
const appConfig = {
    // 1. App 標題
    appTitle: "🇰🇷 LingoVibe",

    // 2. 導航與進度
    nav: {
        prev: "⬅ Prev",
        next: "Next ➡",
        progressPrefix: "Sentence",
        
        // ✅ 新增：底部導航列文字
        footer: {
            learn: "學習",
            review: "複習",
            search: "查詢"
        }
    },

    // 3. 區塊標題
    headers: {
        translation: "中文意思",
        roman: "羅馬拼音",
        grammar: "文法筆記"
    },

    // 4. 音訊控制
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

    // 5. 錄音控制
    recording: {
        start: "🎤 錄音跟讀",
        stop: "⏹️ 停止錄音"
    },

    // 6. 主題圖示
    theme: {
        darkBtn: "🌙",
        lightBtn: "☀️"
    }
};