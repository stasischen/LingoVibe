// config.js - Interface & Language Configuration (v1.1.5F) / 介面與語言設定檔
const appConfig = {
    // 1. App Title / App 標題
    appTitle: "LingoVibe",
    version: "v1.1.5F",

    // 2. Language & Code Configuration / 語言與代碼配置
    dataKeys: {
        target: 'ko',
        source: 'zh'
    },

    // 3. Font Settings / 字體設定
    font: {
        url: "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;700;900&display=swap",
        family: '"Noto Sans KR", sans-serif'
    },

    ttsCode: 'ko-KR',

    // 4. Navigation & Progress / 導航與進度
    nav: {
        prev: "◀",
        next: "▶",
        progressPrefix: "",
        footer: {
            learn: "學習",
            review: "複習",
            search: "查詢"
        }
    },

    // 5. UI Labels / 介面文字
    ui: {
        searchPlaceholder: "搜尋單字、句子...",
        noResult: "",
        deepDiveBtn: "🔎詳細學習",

        messages: {
            sessionComplete: "🎉 複習完成！ (Complete)",
            resetWarning: "警告：這將會清除您所有的 SRS 學習進度，您確定要重置嗎？",
            resetSuccess: "學習進度與收藏列表已清除！",
            micError: "無法存取麥克風 (需 HTTPS)。"
        },

        settings: {
            title: "設定",
            darkMode: "深色模式",
            playbackSpeed: "播放速度",
            voiceLabel: "語音選擇",
            voiceHelpBtn: "語音異常？",
            resetBtn: "❌ 重置所有學習進度",
            version: "版本: v1.1.5build4"
        },

        tts: {
            title: "語音包下載說明",
            message: "語音功能依賴系統Text-To-Speech，推薦下載高品質語音包。",
            android: "設定 > 一般管理 > 文字轉語音 > 偏好引擎 > 選擇『Google 語音服務』 > 點擊齒輪圖示 > 安裝語音資料 > 韓語",
            ios: "設定 > 輔助使用 > 語音內容 > 聲音 > 韓語",
            default: "請前往系統設定安裝韓語高品質語音包 (Google/Microsoft/Apple)",
            confirmBtn: "我知道了",
            hqVoices: ['Yuna', 'Sora', 'Minsu', 'Jian', 'Suhyun', 'Google']
        },
        dictation: {
            title: "組句練習",
            checkBtn: "檢查答案",
            nextBtn: "下一題",
            retryBtn: "再試一次",
            showAnswerBtn: "👀 公布答案",
            correctMsg: "🎉 正確！",
            wrongMsg: "❌ 錯誤",
            hintLabel: "提示: ",
            modeScramble: "拼圖模式",
            modeTyping: "輸入模式"
        }
    },

    // 6. Section Headers / 區塊標題
    headers: {
        translation: "翻譯",
        roman: "拼音",
        grammar: "學習重點"
    },

    // 7. Audio Controls / 音訊控制
    audio: {
        playOriginal: "🔊",
        playUser: "播放",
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

    // 8. Recording Controls / 錄音控制
    recording: {
        start: "🎤",
        stop: "⏹️"
    },

    // 9. SRS Settings / SRS 設定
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

    // 10. Theme Icons / 主題圖示
    theme: {
        darkBtn: "🌙",
        lightBtn: "☀️"
    },

    // 11. Data Content File List / 資料內容檔案列表
    dataFiles: [
        "data_content/grammar.js",
        "data_content/verb.js",
        "data_content/noun.js"
    ],
};