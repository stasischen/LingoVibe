#LingoVibe - Ultimate Language Learning Web App

**LingoVibe** 是一個現代化、輕量級的沈浸式語言學習 Web App。
它結合了 **間隔重複系統 (SRS)**、**跟讀訓練 (Shadowing)** 與 **主動回想 (Active Recall)** 理論，旨在提供最高效的語言習得體驗。

本專案採用 **純靜態網頁架構 (Vanilla JS)**，無需後端資料庫即可運作，且支援 PWA (Progressive Web App) 安裝，擁有如原生 App 般的流暢體驗。

> **Demo**: https://stasischen.github.io/Korean-Vibe/?mode=practice

## ✨ 核心功能 (Key Features)

### 🧠 智慧複習系統 (Anki-style SRS)
* **間隔重複演算法**：內建 SM-2 類演算法，根據評分（重來、困難、普通、簡單）自動計算最佳複習時間。
* **專屬複習頁面**：提供 `review.html` 獨立介面，包含今日到期 (Due) 統計與學習進度儀表板。
* **多種篩選模式**：支援針對特定「分類」、「單元」或「⭐ 我的收藏」進行集中複習。

### 🎧 聽力與口說大師 (Audio & Shadowing)
* **TTS 原音重現**：利用瀏覽器內建的高品質語音引擎，支援多語系設定。
* **🎤 跟讀錄音機**：內建麥克風功能，錄下發音並立即回放比對，矯正口音。
* **🐢 視覺化語速控制**：即時拖曳滑桿 (0.5x ~ 1.2x)，精準拆解連音細節。
* **🔄 智慧輪播**：支援「單句循環」與「單元循環」模式，適合通勤磨耳朵。

### 🔍 強大字典搜尋 (Smart Search)
* **全域搜尋**：可搜尋目標語言、母語翻譯、甚至是單字解析中的特定詞彙。
* **歷史紀錄**：自動記憶最近搜尋關鍵字，並提供快速下拉選單。
* **單字優先展示**：若搜尋命中特定單字，會將該單字卡片獨立置頂顯示。

### 🎨 極致使用者體驗 (UI/UX)
* **手勢操作 (Gestures)**：支援手機滑動手勢（左滑下一句、右滑上一句、上滑翻卡）。
* **深色模式 (Dark Mode)**：一鍵切換，系統自動記憶偏好，夜間學習更舒適。
* **全域導航列**：底部固定導航 (Home/Review/Search)，在不同模式間快速切換。
* **PWA 支援**：可安裝至手機桌面，全螢幕執行，無網址列干擾。

---

## 📂 專案架構 (Project Structure)

本專案採用模組化設計，易於維護與擴充：

* **`index.html`**: 主學習頁面 (瀏覽模式)。
* **`review.html`**: SRS 複習頁面 (卡片翻轉模式)。
* **`search.html`**: 全域搜尋頁面。
* **`style.css`**: 統一樣式表 (包含深色模式與 RWD 設定)。
* **`config.js`**: **[設定中心]** 存放介面文字、語言代碼、圖示設定 (修改此檔可快速切換學習語言)。
* **`data.js`**: **[資料中心]** 存放課程內容 (JSON 格式)。
* **`utils.js`**: **[邏輯中心]** 包含 SRS 演算法、ID 生成、搜尋邏輯、手勢引擎等共用函式。

---

## 🚀 快速開始 (Quick Start)

### 方法 1：部署至 Netlify / GitHub Pages (推薦)
由於瀏覽器安全限制，**麥克風錄音功能必須在 HTTPS 環境下才能運作**。
1.  Fork 或上傳此專案至 GitHub。
2.  連結 Netlify 並選擇該儲存庫。
3.  一鍵部署，即可獲得 HTTPS 網址。

### 方法 2：本地開發 (Localhost)
若要在電腦上測試錄音功能，請勿直接雙擊 `index.html`。
1.  使用 VS Code 安裝 **Live Server** 插件。
2.  右鍵點擊 `index.html` -> "Open with Live Server"。

---

## 📝 資料格式規範 (Data Format)

所有課程內容位於 `data.js`，採用 **外掛式 (Append)** 結構。
請使用 `courseData.push()` 新增內容。

```javascript
// data.js 範例

courseData.push({
    category: "單字 - 名詞篇",
    units: [
        {
            title: "單元 01 - 天氣",
            sentences: [
                {
                    id: 1001, // 參考用 ID
                    targetText: "내일 날씨는 맑을 거예요.",  // 學習語言 (韓文)
                    sourceText: "明天天氣會是晴朗的。",      // 母語翻譯 (中文)
                    roman: "Naeil nalssineun...",           // 羅馬拼音
                    
                    // 核心學習目標 (支援多語系切換)
                    learningTarget: {
                        ko: "날씨",
                        zh: "天氣"
                    },
                    
                    imageUrl: "[https://example.com/weather.jpg](https://example.com/weather.jpg)",
                    
                    grammarNote: {
                        title: "未來時態",
                        content: "解釋內容..."
                    },
                    
                    segments: [
                        { word: "내일", reading: "naeil", meaning: "明天", pos: "N" }
                    ]
                }
            ]
        }
    ]
});