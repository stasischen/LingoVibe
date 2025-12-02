# LingoVibe - Ultimate Language Learning Web App

**LingoVibe** 是一個現代化、輕量級的沈浸式語言學習 Web App。
它結合了 **間隔重複系統 (SRS)**、**跟讀訓練 (Shadowing)** 與 **主動回想 (Active Recall)** 理論，旨在提供最高效的語言習得體驗。

本專案採用 **純靜態網頁架構 (Vanilla JS)**，無需後端資料庫即可運作，且支援 PWA (Progressive Web App) 安裝，擁有如原生 App 般的流暢體驗。

> **Demo**: https://stasischen.github.io/LingoVibe/?mode=practice

## ✨ 核心功能 (Key Features)

### 🧠 智慧複習系統 (Anki-style SRS)
* **間隔重複演算法**：內建 SM-2 類演算法，根據評分（重來、困難、普通、簡單）自動計算最佳複習時間。
* **專屬複習頁面**：提供 `review.html` 獨立介面，包含今日到期 (Due) 統計與學習進度儀表板。
* **多種篩選模式**：支援針對特定「分類」、「單元」或「⭐ 我的收藏」進行集中複習。

### 🧩 組句練習 (Dictation Game)
* **拼圖模式 (Scramble)**：透過點擊打散的單字氣泡來重組句子，適合初學者建立語感。
* **輸入模式 (Typing)**：直接輸入完整句子，挑戰精準度與拼寫能力。
* **即時回饋**：系統會自動比對答案，並提供正確/錯誤的視覺回饋。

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
* **Deep Dive Modal**：點擊任何句子或單字可開啟詳細學習視窗，查看文法筆記與單字解析。
* **側邊欄導航 (Sidebar)**：提供直覺的章節切換介面。
* **手勢操作 (Gestures)**：支援手機滑動手勢（左滑下一句、右滑上一句、上滑翻卡）。
* **深色模式 (Dark Mode)**：一鍵切換，系統自動記憶偏好，夜間學習更舒適。
* **PWA 支援**：可安裝至手機桌面，全螢幕執行，無網址列干擾。

---

## 📂 專案架構 (Project Structure)

本專案採用模組化設計，易於維護與擴充：

* **`index.html`**: 主學習頁面 (瀏覽模式)。
* **`review.html`**: SRS 複習頁面 (卡片翻轉模式)。
* **`search.html`**: 全域搜尋頁面。
* **`app_core.js`**: **[核心引擎]** 負責 UI 渲染、狀態管理與事件處理。
* **`utils.js`**: **[工具函式]** 包含 SRS 演算法、ID 生成、搜尋邏輯、手勢引擎等共用函式。
* **`config.js`**: **[設定中心]** 存放介面文字、語言代碼、圖示設定與資料檔案列表。
* **`data.js`**: **[資料結構]** 定義資料欄位規範。
* **`data_content/`**: **[內容倉庫]** 存放實際的課程內容檔案 (如 `grammar.js`, `verb.js`)。
* **`style.css`**: 統一樣式表 (包含深色模式與 RWD 設定)。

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

## 📝 資料擴充 (Adding Content)

本專案支援多檔案載入，請依照以下步驟新增課程：

1. 在 `data_content/` 目錄下建立新的 `.js` 檔案 (例如 `my_course.js`)。
2. 使用 `courseData.push()` 加入內容 (格式參考 `data.js` 說明)。
3. 開啟 `config.js`，將新檔案路徑加入 `appConfig.dataFiles` 陣列中：

```javascript
// config.js
dataFiles: [
    "data_content/grammar.js",
    "data_content/verb.js",
    "data_content/my_course.js" // 新增這一行
],
```