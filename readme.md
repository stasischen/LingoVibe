# LingoVibe - Ultimate Language Learning Web App

**LingoVibe** is a modern, lightweight immersive language learning Web App.
**LingoVibe** 是一個現代化、輕量級的沈浸式語言學習 Web App。

It combines **Spaced Repetition System (SRS)**, **Shadowing**, and **Active Recall** theories to provide the most efficient language acquisition experience.
它結合了 **間隔重複系統 (SRS)**、**跟讀訓練 (Shadowing)** 與 **主動回想 (Active Recall)** 理論，旨在提供最高效的語言習得體驗。

This project uses a **Vanilla JS** architecture, requires no backend database, and supports PWA (Progressive Web App) installation for a native App-like fluid experience.
本專案採用 **純靜態網頁架構 (Vanilla JS)**，無需後端資料庫即可運作，且支援 PWA (Progressive Web App) 安裝，擁有如原生 App 般的流暢體驗。

> **Demo**: https://stasischen.github.io/LingoVibe/?mode=practice

## ✨ Key Features (核心功能)

### 🧠 Smart Review System (Anki-style SRS) / 智慧複習系統
* **Spaced Repetition Algorithm**: Built-in SM-2 like algorithm, automatically calculating optimal review times based on ratings (Again, Hard, Good, Easy).
  * **間隔重複演算法**：內建 SM-2 類演算法，根據評分（重來、困難、普通、簡單）自動計算最佳複習時間。
* **Dedicated Review Page**: Provides `review.html` independent interface, including Due Today statistics and learning progress dashboard.
  * **專屬複習頁面**：提供 `review.html` 獨立介面，包含今日到期 (Due) 統計與學習進度儀表板。
* **Multiple Filter Modes**: Supports focused review by specific "Category", "Unit", or "⭐ Favorites".
  * **多種篩選模式**：支援針對特定「分類」、「單元」或「⭐ 我的收藏」進行集中複習。

### 🧩 Dictation Game / 組句練習
* **Scramble Mode**: Reassemble sentences by clicking scattered word bubbles, suitable for beginners to build language sense.
  * **拼圖模式 (Scramble)**：透過點擊打散的單字氣泡來重組句子，適合初學者建立語感。
* **Typing Mode**: Type the full sentence directly to challenge precision and spelling.
  * **輸入模式 (Typing)**：直接輸入完整句子，挑戰精準度與拼寫能力。
* **Instant Feedback**: System automatically checks answers and provides visual feedback for correct/incorrect attempts.
  * **即時回饋**：系統會自動比對答案，並提供正確/錯誤的視覺回饋。

### 🎧 Audio & Shadowing Master / 聽力與口說大師
* **TTS Native Reproduction**: Utilizes browser's built-in high-quality speech engine, supporting multi-language settings.
  * **TTS 原音重現**：利用瀏覽器內建的高品質語音引擎，支援多語系設定。
* **🎤 Shadowing Recorder**: Built-in microphone function to record pronunciation and immediately playback for comparison to correct accent.
  * **🎤 跟讀錄音機**：內建麥克風功能，錄下發音並立即回放比對，矯正口音。
* **🐢 Visual Speed Control**: Real-time slider dragging (0.5x ~ 1.2x) to precisely deconstruct liaison details.
  * **🐢 視覺化語速控制**：即時拖曳滑桿 (0.5x ~ 1.2x)，精準拆解連音細節。
* **🔄 Smart Loop**: Supports "Single Sentence Loop" and "Unit Loop" modes, suitable for ear training during commute.
  * **🔄 智慧輪播**：支援「單句循環」與「單元循環」模式，適合通勤磨耳朵。

### 🔍 Powerful Dictionary Search (Smart Search) / 強大字典搜尋
* **Global Search**: Search target language, native translation, or even specific vocabulary in word analysis.
  * **全域搜尋**：可搜尋目標語言、母語翻譯、甚至是單字解析中的特定詞彙。
* **History Records**: Automatically remembers recent search keywords and provides a quick dropdown menu.
  * **歷史紀錄**：自動記憶最近搜尋關鍵字，並提供快速下拉選單。
* **Vocabulary Priority**: If a search hits a specific word, that word card is displayed at the top.
  * **單字優先展示**：若搜尋命中特定單字，會將該單字卡片獨立置頂顯示。

### 🎨 Ultimate User Experience (UI/UX) / 極致使用者體驗
* **Deep Dive Modal**: Click any sentence or word to open a detailed learning window to view grammar notes and word analysis.
  * **Deep Dive Modal**：點擊任何句子或單字可開啟詳細學習視窗，查看文法筆記與單字解析。
* **Sidebar Navigation**: Provides intuitive chapter switching interface.
  * **側邊欄導航 (Sidebar)**：提供直覺的章節切換介面。
* **Gestures**: Supports mobile swipe gestures (Left for next, Right for prev, Up for flip).
  * **手勢操作 (Gestures)**：支援手機滑動手勢（左滑下一句、右滑上一句、上滑翻卡）。
* **Dark Mode**: One-click toggle, system automatically remembers preference for comfortable night learning.
  * **深色模式 (Dark Mode)**：一鍵切換，系統自動記憶偏好，夜間學習更舒適。
* **PWA Support**: Can be installed to mobile home screen, running full screen without address bar interference.
  * **PWA 支援**：可安裝至手機桌面，全螢幕執行，無網址列干擾。

---

## 📂 Project Structure (專案架構)

This project uses a modular design for easy maintenance and expansion:
本專案採用模組化設計，易於維護與擴充：

* **`index.html`**: Main learning page (Browse Mode). / 主學習頁面 (瀏覽模式)。
* **`review.html`**: SRS review page (Card Flip Mode). / SRS 複習頁面 (卡片翻轉模式)。
* **`search.html`**: Global search page. / 全域搜尋頁面。
* **`js/`**: **[Logic Core]** Contains all JavaScript files. / **[邏輯核心]** 包含所有 JavaScript 檔案。
    * `app_core.js`: Central Coordinator. / 中央協調器。
    * `ui_manager.js`: UI Rendering. / 介面渲染。
    * `audio_manager.js`: Audio & Recording. / 音訊與錄音。
    * `dictation_manager.js`: Dictation Logic. / 聽寫邏輯。
    * `card_manager.js`: Card Navigation & State. / 卡片導航與狀態。
    * `utils.js`: Utility Functions. / 工具函式。
    * `config.js`: Configuration. / 設定檔。
    * `data.js`: Data Structure. / 資料結構。
* **`css/`**: **[Style System]** Modular CSS architecture. / **[樣式系統]** 模組化 CSS 架構。
    * `style.css`: Entry point. / 樣式入口點。
    * `variables.css`: Theme variables. / 主題變數。
    * `base.css`: Reset & Typography. / 重置與排版。
    * `components/`: Reusable UI components. / 可重用 UI 元件。
    * `pages/`: Page-specific styles. / 特定頁面樣式。
* **`assets/`**: **[Static Assets]** Images and icons. / **[靜態資源]** 圖片與圖示。
* **`data_content/`**: **[Content Warehouse]** Stores actual course content files. / **[內容倉庫]** 存放實際的課程內容檔案。

---

## 🚀 Quick Start (快速開始)

### Method 1: Deploy to Netlify / GitHub Pages (Recommended)
### 方法 1：部署至 Netlify / GitHub Pages (推薦)

Due to browser security restrictions, **Microphone recording function only works in HTTPS environment**.
由於瀏覽器安全限制，**麥克風錄音功能必須在 HTTPS 環境下才能運作**。

1.  Fork or upload this project to GitHub.
    Fork 或上傳此專案至 GitHub。
2.  Connect Netlify and select the repository.
    連結 Netlify 並選擇該儲存庫。
3.  One-click deploy to get an HTTPS URL.
    一鍵部署，即可獲得 HTTPS 網址。

### Method 2: Local Development (Localhost)
### 方法 2：本地開發 (Localhost)

To test recording function on computer, do not double click `index.html` directly.
若要在電腦上測試錄音功能，請勿直接雙擊 `index.html`。

1.  Install **Live Server** extension in VS Code.
    使用 VS Code 安裝 **Live Server** 插件。
2.  Right click `index.html` -> "Open with Live Server".
    右鍵點擊 `index.html` -> "Open with Live Server"。

---

## 📝 Adding Content (資料擴充)

This project supports multi-file loading. Please follow these steps to add courses:
本專案支援多檔案載入，請依照以下步驟新增課程：

1. Create a new `.js` file in `data_content/` directory (e.g., `my_course.js`).
   在 `data_content/` 目錄下建立新的 `.js` 檔案 (例如 `my_course.js`)。
2. Use `courseData.push()` to add content (Refer to `data.js` for format).
   使用 `courseData.push()` 加入內容 (格式參考 `data.js` 說明)。
3. Open `js/config.js` and add the new file path to `appConfig.dataFiles` array:
   開啟 `js/config.js`，將新檔案路徑加入 `appConfig.dataFiles` 陣列中：

```javascript
// js/config.js
dataFiles: [
    "data_content/grammar.js",
    "data_content/verb.js",
    "data_content/my_course.js" // Add this line / 新增這一行
],
```