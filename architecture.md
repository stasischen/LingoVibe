# LingoVibe 專案技術架構與數據字典

本文件定義了 LingoVibe 應用程式中所有關鍵的數據結構、JavaScript 狀態和核心函式的目的，旨在作為專案維護和功能擴充的單一事實來源。

## 1. 數據結構欄位 (`data.js` 內容)

這是應用程式的內容資料庫結構，統一使用 Target/Source Language 術語。

| 欄位名稱 | 類型 | 適用範圍 | 目的說明 (Purpose) |
| :--- | :--- | :--- | :--- |
| **`category`** | String | `courseData[]` | **類別名稱** (例如：單字篇、文法篇)。 |
| **`targetText`** | String | `sentences[]` | **目標語言** (Target Language, 韓文) 的句子全文。 |
| **`sourceText`** | String | `sentences[]` | **來源語言** (Source Language, 中文) 的句子翻譯。 |
| **`learningTarget`** | Object | `sentences[]` | 核心學習目標物件 (例如：`{ko: "집", zh: "家"}`)。 |
| `roman` | String | `sentences[]` | 句子的羅馬拼音 (供顯示用，SRS 邏輯不讀取)。 |
| `imageUrl` | String | `sentences[]` | 視覺輔助圖片的 URL。 |
| `segments` | Array | `sentences[]` | 用於詞彙分段顯示的資訊。 |

## 2. 核心工具函式 (`utils.js` 模塊)

這些函式是 App 穩定運作和數據追蹤的基石：

| 函式名稱 | 影響範圍 | 目的說明 (Purpose) |
| :--- | :--- | :--- |
| **`generateCardId()`** | `Utils` | **生成穩定的複合式 ID** (格式：`C_U_S`)，作為 SRS 進度追蹤的唯一 Key。 |
| `getSRSState()` | `Utils` | 讀取所有卡片在 `localStorage` 中的學習狀態。 |
| `updateCardState()` | `Utils` | 根據 Anki 評級 (1-4)，計算並儲存下一次複習的時間間隔。 |
| `highlightText()` | `Utils` | 在搜尋結果中，將關鍵字用 HTML 標籤高亮顯示。 |
| `getSearchHistory()` | `Utils` | 獲取最近的搜尋關鍵字歷史紀錄。 |
| `escapeRegExp()` | `Utils` | 輔助函式，跳脫字串中用於 Regex 的特殊字元。 |

## 3. 全局狀態與配置 (`index.html` 狀態與 `config.js`)

這些變數定義了 App 的當前運行狀態和使用者偏好：

| 變數名稱 | 所在檔案 | 類型 | 目的說明 (Purpose) |
| :--- | :--- | :--- | :--- |
| `TARGET_LANG_CODE` | `config.js` | String | 學習的目標語言代碼 (例如：'ko')。 |
| `SOURCE_LANG_CODE` | `config.js` | String | 輔助的來源語言代碼 (例如：'zh')。 |
| `currentUnitIndex` | `index.html` (JS) | Number | **目前正在瀏覽的單元索引。** |
| `currentSentenceIndex` | `index.html` (JS) | Number | **目前正在瀏覽的句子索引。** |
| `visibility` | `index.html` (JS) | Object | 遮罩狀態 (`{ translation: true, roman: false, ... }`)。 |
| `loopMode` | `index.html` (JS) | String | 當前導航循環模式 (off, one, unit)。 |
| `currentRepeatCount` | `index.html` (JS) | Number | 單句自動重複播放的設定次數。 |