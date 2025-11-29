// config.js - 介面設定檔
const appConfig = {
    // 1. App 資訊
    appTitle: "LingoKR - 韓語學習", // 瀏覽器分頁標題 (Browser Tab)
    short_name: "LingoKR",          // 網頁上方顯示的標題 (Header)

    // 2. 導航與進度
    nav: {
        prev: "⬅ Prev",
        next: "Next ➡",
        progressPrefix: "進度"
    },

    // 3. 區塊標題 (已改為通用名稱)
    headers: {
        translation: "翻譯",
        roman: "拼音",
        grammar: "文法筆記"
    },

    // 4. 音訊控制
    audio: {
        playOriginal: "🔊 朗讀",
        playUser: "👂 播放錄音",
        speedIconSlow: "🐢", // 慢速圖示
        speedIconFast: "🐇", // 快速圖示
        loopOptions: {
            off: "🚫 關閉輪播",
            one: "🔂 單句循環",
            unit: "🔁 單元循環"
        }
    },

    // 5. 錄音控制
    recording: {
        start: "🎤 錄音",
        stop: "⏹️ 停止"
    },

    // 6. 主題圖示
    theme: {
        darkBtn: "🌙",
        lightBtn: "☀️"
    }
};