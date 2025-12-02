# LingoVibe 專案技術架構與數據字典 (v1.1)

本文件定義了 LingoVibe 應用程式中所有關鍵的數據結構、JavaScript 狀態和核心函式的目的，旨在作為專案維護和功能擴充的單一事實來源。

## 1. 數據結構欄位 (`data.js` 與 `data_content/*.js`)

這是應用程式的內容資料庫結構，統一使用 Target/Source Language 術語。資料透過 `courseData.push()` 動態載入。

| 欄位名稱 | 類型 | 適用範圍 | 目的說明 (Purpose) |
| :--- | :--- | :--- | :--- |
| **`category`** | String | `courseData[]` | **類別名稱** (例如：單字篇、文法篇)。 |
| **`units`** | Array | `courseData[]` | 單元列表。 |
| **`title`** | String | `units[]` | 單元標題。 |
| **`sentences`** | Array | `units[]` | 句子列表。 |
| **`id`** | Number | `sentences[]` | 句子唯一識別碼 (建議)。 |
| **`targetText`** | String | `sentences[]` | **目標語言** (Target Language, 韓文) 的句子全文。 |
| **`sourceText`** | String | `sentences[]` | **來源語言** (Source Language, 中文) 的句子翻譯。 |
| **`learningTarget`** | Object | `sentences[]` | 核心學習目標物件 (例如：`{ko: "집", zh: "家"}`)。 |
| `roman` | String | `sentences[]` | 句子的羅馬拼音 (供顯示用)。 |
| `imageUrl` | String | `sentences[]` | 視覺輔助圖片的 URL (目前保留)。 |
| `grammarNote` | Object | `sentences[]` | 文法筆記物件 (`{title: "...", content: "..."}`)。 |
| `segments` | Array | `sentences[]` | 用於詞彙分段顯示的資訊 (`{word, reading, meaning, pos}`)。 |

## 2. 核心模組與職責

### `app_core.js` (核心邏輯)
負責應用程式的主要流程控制、UI 渲染與事件處理。

| 物件/變數 | 說明 |
| :--- | :--- |
| **`App`** | 核心單例物件，包含 `init`, `playText`, `renderSentence` 等主要方法。 |
| `processedCourseData` | 整合後的課程數據，所有頁面共用。 |
| `dictationState` | 組句練習 (Dictation Game) 的暫存狀態 (`queue`, `currentIndex`, `currentMode` 等)。 |
| `mediaRecorder` | 錄音功能相關物件。 |

### `utils.js` (工具函式)
提供跨頁面共用的輔助功能。

| 函式名稱 | 目的說明 (Purpose) |
| :--- | :--- |
| **`consolidateCourseData()`** | 將分散的課程數據合併並去重。 |
| **`generateCardId()`** | **生成穩定的複合式 ID** (格式：`C_U_S`)，作為 SRS 進度追蹤的唯一 Key。 |
| `getSRSState()` / `updateCardState()` | SRS 狀態讀取與更新 (SM-2 演算法)。 |
| `getFavorites()` / `toggleFavorite()` | 收藏夾功能管理。 |
| `highlightText()` | 搜尋結果關鍵字高亮。 |
| `getSearchHistory()` | 搜尋歷史紀錄管理。 |
| `enableSwipe()` | 手機滑動手勢偵測。 |
| `shuffleArray()` | 陣列洗牌 (用於 Dictation)。 |
| `normalizeString()` | 字串標準化 (用於 Dictation 比對)。 |

### `config.js` (設定檔)
集中管理 App 的靜態設定與文字。

| 區塊 | 說明 |
| :--- | :--- |
| `appConfig.dataFiles` | 定義要載入的數據檔案列表 (例如 `data_content/grammar.js`)。 |
| `appConfig.ui` | 介面文字、訊息、按鈕標籤。 |
| `appConfig.srs` | SRS 相關設定 (評級顏色、標籤)。 |

## 3. 全局狀態 (`app_core.js` 變數)

這些變數定義了 App 的當前運行狀態：

| 變數名稱 | 類型 | 目的說明 (Purpose) |
| :--- | :--- | :--- |
| `currentCategoryIndex` | Number | 目前選擇的類別索引。 |
| `currentUnitIndex` | Number | 目前選擇的單元索引。 |
| `currentSentenceIndex` | Number | 目前瀏覽的句子索引。 |
| `visibility` | Object | 遮罩狀態 (`{ translation: true, roman: true, grammar: true }`)。 |
| `navLoopMode` | String | 導航循環模式 (off, one, unit)。 |
| `currentRate` | Number | TTS 語速 (0.5 - 1.2)。 |
| `isRecording` | Boolean | 目前是否正在錄音。 |