# 🇰🇷 LingoVibe - Ultimate Korean Learning App

**LingoVibe** 是一個專為語言學習者打造的「沈浸式韓語學習 Web App」。
結合了 **跟讀練習 (Shadowing)**、**間隔重複** 與 **主動回想 (Active Recall)** 等學習理論。採用純靜態網頁技術 (Vanilla JS)，無需後端即可運作，並支援 PWA 安裝。

> **Demo**: https://stasischen.github.io/Korean-Vibe/?mode=practice

---

## ✨ 核心功能 (Key Features)

這不僅僅是一個單字卡網頁，它是全方位的語言訓練工具：

### 🎧 聽力與口說訓練 (Audio Mastery)
* **TTS 原音重現**：利用瀏覽器內建的高品質韓語語音引擎。
* **🎤 跟讀錄音機 (Shadowing Recorder)**：內建麥克風功能，錄下自己的發音並立即回放，與原音進行比對修正。
* **🐢 視覺化語速控制**：支援 `0.5x` (慢速) 到 `1.2x` (倍速) 即時拖曳調整，適合初學者拆解發音細節。
* **🔄 智慧輪播模式 (Smart Loop)**：
    * `🚫 關閉`：單次播放。
    * `🔂 單句循環`：針對單一難句反覆練習 (洗腦模式)。
    * `🔁 單元循環`：自動播放整課內容，適合通勤、睡眠學習 (磨耳朵)。

### 🧠 記憶與測試 (Active Recall)
* **遮罩模式 (Blur Mode)**：中文翻譯、羅馬拼音、文法筆記皆設有「👁️ 眼睛圖示」開關。預設模糊，強迫大腦先聽、先讀，點擊後才查看答案。
* **單字互動解析**：點擊句子中的任何單字，即會彈出詳細的詞性、羅馬拼音與單字解釋。

### 🔍 智慧字典搜尋 (Smart Search)
* **全域搜尋**：可搜尋韓文句子、中文翻譯，甚至是單字解析中的特定詞彙。
* **單字優先展示**：若搜尋結果命中特定單字，會將該單字卡片獨立置頂顯示。
* **歷史紀錄**：自動記憶最近 5 筆點擊過的搜尋結果，支援下拉選單快速選取。

### 🎨 極致體驗 (UI/UX)
* **巢狀課程選單**：支援「大分類 (Category) > 單元 (Unit)」的雙層結構，方便管理大量課程。
* **深色模式 (Dark Mode)**：一鍵切換，系統自動記憶您的偏好，保護眼睛。
* **PWA 支援**：支援「加入主畫面」，在手機上像原生 App 一樣全螢幕執行 (無網址列)。

---

## 🚀 快速開始 (Quick Start)

本專案為純靜態網頁 (Static Web Page)，不需要安裝 Node.js 或資料庫。

### 方法 1：部署至 GitHub Pages (⭐ 強烈推薦)
由於瀏覽器安全限制，**麥克風錄音功能必須在 HTTPS 環境下才能運作**。GitHub Pages 是最簡單且免費的選擇。

1.  將專案上傳至您的 GitHub Repository。
2.  進入 **Settings** > **Pages**。
3.  在 **Branch** 選擇 `main` (或 master)，資料夾選 `/ (root)`，按下 Save。
4.  等待約 1 分鐘，重新整理頁面，即可獲得 HTTPS 網址。

### 方法 2：本地開發 (Localhost)
若要在電腦上測試錄音功能，**請勿直接雙擊 `index.html`** (file:// 協定不支援麥克風權限)。

1.  使用 **VS Code** (Visual Studio Code) 開啟專案資料夾。
2.  安裝擴充套件 **"Live Server"**。
3.  在 `index.html` 上點擊右鍵 -> 選擇 **"Open with Live Server"**。
4.  瀏覽器會自動開啟 (通常是 `http://127.0.0.1:5500`)，此時錄音功能可正常運作。

---

## 💡 使用技巧 (Usage Tips)

本應用程式內建兩種預設顯示模式，透過網址參數即可切換：

### 1. 正式學習模式 (Standard Mode)
* **網址**: `https://您的網址/`
* **狀態**: 所有中文翻譯、拼音、文法預設為 **模糊 (Hidden)**。
* **用途**: 適合進行「主動回想」測試，強迫自己先聽韓文。

### 2. 練習/開發模式 (Practice Mode)
* **網址**: `https://您的網址/?mode=practice`
* **狀態**: 所有內容預設 **開啟 (Visible)**。
* **用途**: 適合快速瀏覽複習，或開發者檢查內容有無錯誤。

---

## 📱 如何安裝到手機 (PWA)？

本應用程式支援 **PWA (Progressive Web App)** 技術，安裝後可離線使用且無瀏覽器邊框。

**iOS (Safari):**
1.  用 Safari 打開您的網頁。
2.  點擊下方中間的「分享」圖示。
3.  往下滑，選擇 **「加入主畫面 (Add to Home Screen)」**。

**Android (Chrome):**
1.  用 Chrome 打開您的網頁。
2.  點擊右上角的三點選單。
3.  選擇 **「加到主畫面 (Add to Home screen)」** 或 **「安裝應用程式」**。

---

## 🛠️ 技術棧 (Tech Stack)

本專案完全基於現代 Web 標準開發，輕量且高效：

* **Core**:
    * HTML5 (Semantic Structure)
    * CSS3 (Variables, Flexbox, Animations, Media Queries)
    * Vanilla JavaScript (ES6+)
* **Web APIs**:
    * `Web Speech API`: 實現 TTS (Text-to-Speech) 韓語發音。
    * `MediaRecorder API`: 實現使用者跟讀錄音功能。
    * `LocalStorage`: 記憶使用者的深色模式與偏好設定。
    * `URLSearchParams`: 處理網址參數以切換練習模式。
* **PWA Features**:
    * `manifest.json`: 定義 App 名稱、圖示與顯示模式。
    * Meta Tags: 針對 iOS 裝置的最佳化設定。

---

## ⚙️ 設定與客製化 (Configuration)

本專案將介面文字與設定獨立於 `config.js`，方便您快速修改語系或標題。

## 📂 資料結構與維護 (Data Structure)

所有課程內容皆儲存於 `data.js`。為了方便調整分類順序，我們採用 **「全 Push 結構」**。

```javascript
// config.js 範例
const appConfig = {
    appTitle: "LingoKR",  // 網頁標題
    headers: {
        translation: "中文意思", 
        roman: "羅馬拼音",
        // ...
    },
    // ... 其他介面設定
};

// data.js 範例
// 1. 在檔案最開頭初始化空陣列
const courseData = [];

// 2. 加入第一個大分類 (例如：文法篇)
// 只要調整這整塊代碼的位置 (剪下貼上)，就能改變選單順序
courseData.push({
    category: "文法 - 基礎篇 (Grammar)",
    units: [
        {
            title: "單元 1. 時態",
            sentences: [
                {
                    id: 1001,
                    chinese: "我是學生。",
                    korean: "저는 학생입니다.",
                    roman: "Jeo-neun haksaeng-imnida.",
                    grammar: "名詞 + 입니다",
                    segments: [
                        { word: "저는", reading: "jeo-neun", meaning: "我", pos: "代名詞" },
                        { word: "학생입니다.", reading: "haksaeng-imnida", meaning: "是學生", pos: "名詞+語尾" }
                    ]
                }
                // ... 更多句子
            ]
        }
        // ... 更多單元
    ]
});

// 3. 加入第二個大分類 (例如：單字篇)
courseData.push({
    category: "單字 - 名詞篇 (Nouns)",
    units: [
        // ... 單字篇內容
    ]
});