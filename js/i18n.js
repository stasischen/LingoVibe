// i18n.js - Internationalization (Multi-language UI Support)
// Supported languages: zh-TW (繁體中文), ja-JP (日本語), en-US (English)

const i18n = {
    'zh-TW': {
        common: {
            auto: "自動", autoDefault: "自動 (預設)", copy: "複製", copyFailed: "複製失敗",
            version: "版本", continue: "繼續", correct: "正確", checkAnswer: "檢查答案",
            showAnswer: "顯示答案", ttsDebugInfo: "TTS 除錯資訊", typeHere: "在此輸入..."
        },
        nav: {
            prev: "◀", next: "▶", progressPrefix: "",
            footer: { learn: "學習", review: "複習", search: "查詢" }
        },
        ui: {
            searchPlaceholder: "搜尋單字、句子...", noResult: "", deepDiveBtn: "🔎詳細學習",
            messages: {
                sessionComplete: "🎉 複習完成！", resetWarning: "警告：這將會清除您所有的 SRS 學習進度，您確定要重置嗎？",
                resetSuccess: "學習進度與收藏列表已清除！", micError: "無法存取麥克風 (需 HTTPS)。",
                ttsWarning: "⚠️ 檢測不到韓語語音包，請至設定查看下載說明", errorLoading: "無法加載詳細資訊。"
            },
            settings: {
                title: "設定", darkMode: "深色模式", playbackSpeed: "播放速度",
                voiceLabel: "語音選擇", voiceHelpBtn: "語音包說明", resetBtn: "❌ 重置所有學習進度"
            },
            nav: { learn: "學習", review: "複習", search: "查詢", settings: "設定" },
            tts: {
                title: "語音包下載說明", message: "語音功能依賴系統Text-To-Speech，推薦下載高品質語音包。",
                confirmBtn: "我知道了"
            },
            dictation: {
                title: "組句練習", checkBtn: "檢查答案", nextBtn: "下一題", retryBtn: "再試一次",
                showAnswerBtn: "👀 公布答案", correctMsg: "🎉 正確！", wrongMsg: "❌ 錯誤",
                hintLabel: "提示: ", modeScramble: "拼圖模式", modeTyping: "輸入模式"
            }
        },
        headers: { translation: "翻譯", roman: "拼音", grammar: "學習重點" },
        srs: {
            dashboardTitle: "今日到期", startBtn: "開始複習", noCards: "🎉 太棒了！目前沒有需要複習的卡片。",
            scopeLabel: "複習範圍", showAnswerBtn: "查看答案"
        }
    },
    'ja-JP': {
        common: {
            auto: "自動", autoDefault: "自動 (デフォルト)", copy: "コピー", copyFailed: "コピー失敗",
            version: "バージョン", continue: "続ける", correct: "正解", checkAnswer: "答えを確認",
            showAnswer: "答えを表示", ttsDebugInfo: "TTS デバッグ情報", typeHere: "ここに入力..."
        },
        nav: {
            prev: "◀", next: "▶", progressPrefix: "",
            footer: { learn: "学習", review: "復習", search: "検索" }
        },
        ui: {
            searchPlaceholder: "単語、文章を検索...", noResult: "", deepDiveBtn: "🔎詳細学習",
            messages: {
                sessionComplete: "🎉 復習完了！", resetWarning: "警告：すべての SRS 学習進捗をクリアします。本当にリセットしますか？",
                resetSuccess: "学習進捗とお気に入りをクリアしました！", micError: "マイクにアクセスできません (HTTPS が必要)。",
                ttsWarning: "⚠️ 韓国語音声パックが検出されません。設定で説明を確認してください", errorLoading: "詳細情報を読み込めません。"
            },
            settings: {
                title: "設定", darkMode: "ダークモード", playbackSpeed: "再生速度",
                voiceLabel: "音声選択", voiceHelpBtn: "音声パック説明", resetBtn: "❌ すべての学習進捗をリセット"
            },
            nav: { learn: "学習", review: "復習", search: "検索", settings: "設定" },
            tts: {
                title: "音声パックダウンロード説明", message: "音声機能はシステムのText-To-Speechに依存します。高品質音声パックの利用を推奨します。",
                confirmBtn: "了解"
            },
            dictation: {
                title: "文章練習", checkBtn: "答えを確認", nextBtn: "次へ", retryBtn: "もう一度",
                showAnswerBtn: "👀 答えを表示", correctMsg: "🎉 正解！", wrongMsg: "❌ 不正解",
                hintLabel: "ヒント: ", modeScramble: "パズルモード", modeTyping: "入力モード"
            }
        },
        headers: { translation: "翻訳", roman: "ローマ字", grammar: "学習ポイント" },
        srs: {
            dashboardTitle: "今日の期限", startBtn: "復習開始", noCards: "🎉 素晴らしい！復習するカードはありません。",
            scopeLabel: "復習範囲", showAnswerBtn: "答えを見る"
        }
    },
    'en-US': {
        common: {
            auto: "Auto", autoDefault: "Auto (Default)", copy: "Copy", copyFailed: "Copy failed",
            version: "Version", continue: "Continue", correct: "Correct", checkAnswer: "Check Answer",
            showAnswer: "Show Answer", ttsDebugInfo: "TTS Debug Info", typeHere: "Type here..."
        },
        nav: {
            prev: "◀", next: "▶", progressPrefix: "",
            footer: { learn: "Learn", review: "Review", search: "Search" }
        },
        ui: {
            searchPlaceholder: "Search words, sentences...", noResult: "", deepDiveBtn: "🔎Deep Dive",
            messages: {
                sessionComplete: "🎉 Review Complete!", resetWarning: "Warning: This will clear all your SRS learning progress. Are you sure you want to reset?",
                resetSuccess: "Learning progress and favorites cleared!", micError: "Cannot access microphone (HTTPS required).",
                ttsWarning: "⚠️ Korean voice pack not detected. Please check settings for download instructions", errorLoading: "Unable to load details."
            },
            settings: {
                title: "Settings", darkMode: "Dark Mode", playbackSpeed: "Playback Speed",
                voiceLabel: "Voice Selection", voiceHelpBtn: "Voice Pack Info", resetBtn: "❌ Reset All Progress"
            },
            nav: { learn: "Learn", review: "Review", search: "Search", settings: "Settings" },
            tts: {
                title: "Voice Pack Download Instructions", message: "Voice function relies on system Text-To-Speech. High-quality voice packs are recommended.",
                confirmBtn: "Got it"
            },
            dictation: {
                title: "Sentence Building", checkBtn: "Check Answer", nextBtn: "Next", retryBtn: "Try Again",
                showAnswerBtn: "👀 Show Answer", correctMsg: "🎉 Correct!", wrongMsg: "❌ Incorrect",
                hintLabel: "Hint: ", modeScramble: "Scramble Mode", modeTyping: "Typing Mode"
            }
        },
        headers: { translation: "Translation", roman: "Romanization", grammar: "Learning Points" },
        srs: {
            dashboardTitle: "Due Today", startBtn: "Start Review", noCards: "🎉 Great! No cards to review.",
            scopeLabel: "Review Scope", showAnswerBtn: "Show Answer"
        }
    }
};

// Helper function to get translated string
// Usage: t('common.auto') returns "自動" for zh-TW, "自動" for ja-JP, "Auto" for en-US
function t(key) {
    const lang = localStorage.getItem('uiLanguage') || 'zh-TW';
    const keys = key.split('.');
    let value = i18n[lang];
    for (const k of keys) {
        value = value?.[k];
        if (!value) break;
    }
    return value || key;
}

// Available UI languages
const availableLanguages = [
    { code: 'zh-TW', name: 'Traditional Chinese', nativeName: '繁體中文' },
    { code: 'ja-JP', name: 'Japanese', nativeName: '日本語' },
    { code: 'en-US', name: 'English', nativeName: 'English' }
];

// Get current language-specific config
function getLocalizedConfig() {
    const lang = localStorage.getItem('uiLanguage') || 'zh-TW';
    return i18n[lang];
}
