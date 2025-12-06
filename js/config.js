// config.js - Interface & Language Configuration (v1.1.6 BUILD3) / 介面與語言設定檔
const appConfig = {
    // 1. App Title / App 標題
    appTitle: "Lingourmet KR",
    version: "v1.1.6build3",

    // 2. Language & Code Configuration / 語言與代碼配置
    dataKeys: {
        target: 'ko',
        source: 'zh'
    },
    learningTarget: {
        targetKey: 'ko',
        sourceKey: 'zh'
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
            micError: "無法存取麥克風 (需 HTTPS)。",
            ttsWarning: "⚠️ 檢測不到韓語語音包，請至設定查看下載說明",
            errorLoading: "無法加載詳細資訊。"
        },

        settings: {
            title: "設定",
            darkMode: "深色模式",
            playbackSpeed: "播放速度",
            voiceLabel: "語音選擇",
            voiceHelpBtn: "語音包說明",
            resetBtn: "❌ 重置所有學習進度",
        },
        nav: {
            learn: "學習",
            review: "複習",
            search: "查詢",
            settings: "設定"
        },

        tts: {
            title: "語音包下載說明",
            message: "語音功能依賴系統Text-To-Speech，推薦下載高品質語音包。",
            android: "設定 > 一般管理 > 文字轉語音 > 偏好引擎 > 選擇『Google 語音服務』 > 點擊齒輪圖示 > 安裝語音資料 > 韓語",
            ios: "設定 > 輔助使用 > 語音內容 > 聲音 > 韓語",
            default: "請前往系統設定安裝韓語高品質語音包",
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
        scopeLabel: "複習範圍",
        progressTitle: "整體進度",
        totalLabel: "Total",
        legend: {
            mastered: "已精通",
            review: "複習中",
            learning: "學習中",
            new: "未學習"
        },
        showAnswerBtn: "查看答案",
        scopeAll: "📚 所有已學卡片 (All Master)",
        scopeFavorites: "⭐ 我的收藏 (Favorites)",
        scopeCategoryPrefix: "📂 ",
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

    // 11. Content Manifest / 內容清單
    // This replaces the old 'dataFiles' array.
    // 這取代了舊的 'dataFiles' 陣列。
    // This replaces the old 'dataFiles' array.
    // 這取代了舊的 'dataFiles' 陣列。
    contentManifest: [
        "content/production/ko/A1/demo/demo_001.json",
        // Hook - Survival
        "content/hook/survival/hook_01_survival.json",
        "content/hook/survival/hook_02_airport.json",
        "content/hook/survival/hook_03_taxi.json",
        "content/hook/survival/hook_04_convenience.json",
        "content/hook/survival/hook_05_emergency.json",
        // Hook - Culture
        "content/hook/culture/hook_06_kpop.json",
        "content/hook/culture/hook_07_drama.json",
        "content/hook/culture/hook_08_variety.json",
        "content/hook/culture/hook_09_slang.json",
        "content/hook/culture/hook_10_foodie.json"
    ],

    // 12. User Language / 使用者語言
    // Default to Traditional Chinese (zh-TW).
    // 預設為繁體中文 (zh-TW)。
    userLanguage: "zh-TW",

    // 12. Centralized Icons / 集中管理圖示
    icons: {
        // Navigation
        learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>',
        review: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
        settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
        menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>',

        // Actions
        practice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
        puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(90 12 12)"><path d="M8 2h12v16h-12z" /><path d="M4 6h12v16h-12z" /></g></svg>',
        keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><line x1="6" y1="8" x2="6" y2="8"></line><line x1="10" y1="8" x2="10" y2="8"></line><line x1="14" y1="8" x2="14" y2="8"></line><line x1="18" y1="8" x2="18" y2="8"></line><line x1="6" y1="12" x2="6" y2="12"></line><line x1="10" y1="12" x2="10" y2="12"></line><line x1="14" y1="12" x2="14" y2="12"></line><line x1="18" y1="12" x2="18" y2="12"></line><line x1="6" y1="16" x2="18" y2="16"></line></svg>',

        // Audio
        play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>',
        stop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>',
        record: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>',
        speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>',

        // Loop
        loop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>',
        loopOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>',
        loopOne: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path><text x="12" y="16" text-anchor="middle" font-size="8" font-weight="bold" fill="currentColor" stroke="none">1</text></svg>',
        loopAll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path><path d="M10 13h4M10 16h4" /></svg>',

        // Misc
        star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
        starOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
        check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        loading: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"></circle><path d="M3 21v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2"></path><path d="M16 3c1 1.5 1 3.5 0 5"></path><path d="M19 2c1.5 2 1.5 5 0 7"></path></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
        eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
        eyeSlash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
        eyeOpen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
        eyeClosed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
        tts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>',
        target: '🎯'
    }
};