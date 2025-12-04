# LingoVibe Project Architecture & Data Dictionary (v1.1.5)
# LingoVibe 專案技術架構與數據字典 (v1.1.5)

This document defines the purpose of all key data structures, JavaScript states, and core functions in the LingoVibe application, serving as the single source of truth for project maintenance and feature expansion.
本文件定義了 LingoVibe 應用程式中所有關鍵的數據結構、JavaScript 狀態和核心函式的目的，旨在作為專案維護和功能擴充的單一事實來源。

## 1. Data Structure Fields (`js/data.js` & `data_content/*.js`)
## 1. 數據結構欄位 (`js/data.js` 與 `data_content/*.js`)

This is the application's content database structure, unifying the use of Target/Source Language terminology. Data is dynamically loaded via `courseData.push()`.
這是應用程式的內容資料庫結構，統一使用 Target/Source Language 術語。資料透過 `courseData.push()` 動態載入。

| Field Name | Type | Scope | Purpose Description (English/Chinese) |
| :--- | :--- | :--- | :--- |
| **`category`** | String | `courseData[]` | **Category Name** (e.g., Vocabulary, Grammar).<br>**類別名稱** (例如：單字篇、文法篇)。 |
| **`units`** | Array | `courseData[]` | List of units.<br>單元列表。 |
| **`title`** | String | `units[]` | Unit title.<br>單元標題。 |
| **`sentences`** | Array | `units[]` | List of sentences.<br>句子列表。 |
| **`id`** | Number | `sentences[]` | Unique sentence ID (Recommended).<br>句子唯一識別碼 (建議)。 |
| **`targetText`** | String | `sentences[]` | **Target Language** (Korean) full sentence.<br>**目標語言** (Target Language, 韓文) 的句子全文。 |
| **`sourceText`** | String | `sentences[]` | **Source Language** (Chinese) translation.<br>**來源語言** (Source Language, 中文) 的句子翻譯。 |
| **`learningTarget`** | Object | `sentences[]` | Core learning target object (e.g., `{ko: "집", zh: "家"}`).<br>核心學習目標物件 (例如：`{ko: "집", zh: "家"}`)。 |
| `roman` | String | `sentences[]` | Romanization of the sentence (for display).<br>句子的羅馬拼音 (供顯示用)。 |
| `imageUrl` | String | `sentences[]` | Visual aid image URL (Reserved).<br>視覺輔助圖片的 URL (目前保留)。 |
| `grammarNote` | Object | `sentences[]` | Grammar note object (`{title: "...", content: "..."}`).<br>文法筆記物件 (`{title: "...", content: "..."}`)。 |
| `segments` | Array | `sentences[]` | Info for segmented word display (`{word, reading, meaning, pos}`).<br>用於詞彙分段顯示的資訊 (`{word, reading, meaning, pos}`)。 |

## 2. Core Modules & Responsibilities (Located in `js/`)
## 2. 核心模組與職責 (位於 `js/`)

### `js/app_core.js` (Central Coordinator / 中央協調器)
Acts as the main entry point and orchestrator, delegating complex operations to specialized managers.
作為主要入口點和協調器，將複雜的操作委託給專門的管理器。

| Object/Variable | Description (English/Chinese) |
| :--- | :--- |
| **`App`** | Core singleton object, initializes managers and exposes unified API.<br>核心單例物件，初始化管理器並公開統一 API。 |
| `processedCourseData` | Integrated course data, shared across all pages.<br>整合後的課程數據，所有頁面共用。 |

### `js/audio_manager.js` (Audio & Recording / 音訊與錄音)
Handles all Text-to-Speech (TTS) and audio recording logic.
處理所有文字轉語音 (TTS) 和錄音邏輯。

| Object/Variable | Description (English/Chinese) |
| :--- | :--- |
| **`AudioManager`** | Manages TTS playback, voices, and recording state.<br>管理 TTS 播放、語音和錄音狀態。 |
| `currentRate` | TTS speech rate (0.5 - 1.2).<br>TTS 語速 (0.5 - 1.2)。 |
| `navLoopMode` | Navigation loop mode (off, one, unit).<br>導航循環模式 (off, one, unit)。 |
| `isRecording` | Whether currently recording.<br>目前是否正在錄音。 |

### `js/dictation_manager.js` (Dictation Game / 聽寫遊戲)
Encapsulates state and logic for the dictation game.
封裝聽寫遊戲的狀態和邏輯。

| Object/Variable | Description (English/Chinese) |
| :--- | :--- |
| **`DictationManager`** | Manages game flow, answer checking, and state.<br>管理遊戲流程、答案檢查和狀態。 |
| `dictationState` | Internal state (queue, index, mode, etc.).<br>內部狀態 (佇列、索引、模式等)。 |

### `js/ui_manager.js` (UI & Modals / 介面與模態框)
Handles UI rendering, modal injections, and general DOM manipulation.
處理 UI 渲染、模態框注入和一般 DOM 操作。

| Object/Variable | Description (English/Chinese) |
| :--- | :--- |
| **`UIManager`** | Manages modals, sidebar, and sentence card rendering.<br>管理模態框、側邊欄和句子卡片渲染。 |
| `renderSentenceCard` | Shared logic for rendering sentence cards.<br>渲染句子卡片的共用邏輯。 |
> **Note**: The "TTS Debug Info" section in Settings is hidden by default (`display: none`) but the logic remains for debugging purposes.
> **注意**: 設定中的「TTS Debug Info」區塊預設為隱藏 (`display: none`)，但保留邏輯以供除錯使用。

### `js/card_manager.js` (Card Logic / 卡片邏輯)
Manages card navigation, state, and SRS interactions.
管理卡片導航、狀態與 SRS 互動。

| Object/Variable | Description (English/Chinese) |
| :--- | :--- |
| **`CardManager`** | Handles card switching, progress tracking, and SRS updates.<br>處理卡片切換、進度追蹤與 SRS 更新。 |
| `currentCard` | The currently active card object.<br>目前活動的卡片物件。 |

### `js/utils.js` (Utility Functions / 工具函式)
Provides helper functions shared across pages.
提供跨頁面共用的輔助功能。

| Function Name | Purpose Description (English/Chinese) |
| :--- | :--- |
| **`consolidateCourseData()`** | Merges dispersed course data and removes duplicates.<br>將分散的課程數據合併並去重。 |
| **`generateCardId()`** | **Generates stable composite ID** (Format: `C_U_S`), used as unique Key for SRS progress tracking.<br>**生成穩定的複合式 ID** (格式：`C_U_S`)，作為 SRS 進度追蹤的唯一 Key。 |
| `getSRSState()` / `updateCardState()` | SRS state reading and updating (SM-2 algorithm).<br>SRS 狀態讀取與更新 (SM-2 演算法)。 |
| `getFavorites()` / `toggleFavorite()` | Favorites management.<br>收藏夾功能管理。 |
| `highlightText()` | Search result keyword highlighting.<br>搜尋結果關鍵字高亮。 |
| `getSearchHistory()` | Search history management.<br>搜尋歷史紀錄管理。 |
| `enableSwipe()` | Mobile swipe gesture detection.<br>手機滑動手勢偵測。 |
| `shuffleArray()` | Array shuffling (for Dictation).<br>陣列洗牌 (用於 Dictation)。 |
| `normalizeString()` | String normalization (for Dictation matching).<br>字串標準化 (用於 Dictation 比對)。 |

### `js/config.js` (Configuration / 設定檔)
Centrally manages App's static settings and text.
集中管理 App 的靜態設定與文字。

| Section | Description (English/Chinese) |
| :--- | :--- |
| `appConfig.dataFiles` | Defines the list of data files to load (e.g., `data_content/grammar.js`).<br>定義要載入的數據檔案列表 (例如 `data_content/grammar.js`)。 |
| `appConfig.ui` | Interface text, messages, button labels.<br>介面文字、訊息、按鈕標籤。 |
| `appConfig.srs` | SRS related settings (rating colors, labels).<br>SRS 相關設定 (評級顏色、標籤)。 |

## 3. CSS Architecture (Located in `css/`)
## 3. CSS 架構 (位於 `css/`)

The project uses a modular CSS architecture for better maintainability.
專案採用模組化 CSS 架構以提升可維護性。

| File/Directory | Purpose Description (English/Chinese) |
| :--- | :--- |
| **`style.css`** | **Entry Point**. Imports all other CSS files.<br>**入口點**。匯入所有其他 CSS 檔案。 |
| `variables.css` | Defines global CSS variables (colors, fonts, spacing).<br>定義全域 CSS 變數 (顏色、字型、間距)。 |
| `base.css` | Reset styles, typography, and global utility classes.<br>重置樣式、排版與全域工具類別。 |
| `animations.css` | Keyframe animations.<br>關鍵影格動畫。 |
| `components/` | Reusable UI components (Buttons, Cards, Modals, Inputs, Navigation).<br>可重用 UI 元件 (按鈕、卡片、模態框、輸入框、導航)。 |
| `pages/` | Page-specific styles (Index, Review, Search, Dictation).<br>特定頁面樣式 (首頁、複習、搜尋、聽寫)。 |

## 4. Global State (Distributed / 分散式)
## 4. 全局狀態 (分散式)

Global state is now distributed among the managers and `js/app_core.js`.
全局狀態現在分散在管理器和 `js/app_core.js` 之間。

| Variable Name | Location | Purpose Description (English/Chinese) |
| :--- | :--- | :--- |
| `currentCategoryIndex` | `js/app_core.js` | Currently selected category index.<br>目前選擇的類別索引。 |
| `currentUnitIndex` | `js/app_core.js` | Currently selected unit index.<br>目前選擇的單元索引。 |
| `currentSentenceIndex` | `js/app_core.js` | Currently viewed sentence index.<br>目前瀏覽的句子索引。 |
| `visibility` | `js/app_core.js` | Mask state (`{ translation: true, roman: true, grammar: true }`).<br>遮罩狀態 (`{ translation: true, roman: true, grammar: true }`)。 |
| `navLoopMode` | `js/audio_manager.js` | Navigation loop mode (off, one, unit).<br>導航循環模式 (off, one, unit)。 |
| `currentRate` | `js/audio_manager.js` | TTS speech rate (0.5 - 1.2).<br>TTS 語速 (0.5 - 1.2)。 |
| `isRecording` | `js/audio_manager.js` | Whether currently recording.<br>目前是否正在錄音。 |