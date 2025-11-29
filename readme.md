# 🇰🇷 LingoVibe - Ultimate Korean Learning App

**LingoVibe** 是一個專為語言學習者打造的「沈浸式韓語學習 Web App」。
結合了 **跟讀練習 (Shadowing)**、**間隔重複** 與 **主動回想 (Active Recall)** 等學習理論。採用純靜態網頁技術 (Vanilla JS)，無需後端即可運作，支援 PWA 安裝。

> **Demo**: [在此貼上您的 Netlify 或 GitHub Pages 網址]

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

### 🎨 極致體驗 (UI/UX)
* **巢狀課程選單**：支援「大分類 (Category) > 單元 (Unit)」的雙層結構，方便管理大量課程。
* **深色模式 (Dark Mode)**：一鍵切換，系統自動記憶您的偏好，保護眼睛。
* **PWA 支援**：支援「加入主畫面」，在手機上像原生 App 一樣全螢幕執行 (無網址列)。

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

## 📂 資料結構與維護 (Data Structure)

所有課程內容皆儲存於 `data.js`。
為了方便調整分類順序（例如將文法篇移到單字篇前面），我們採用 **「全 Push 結構」**。

### data.js 格式範例：

```javascript
// 1. 在檔案最開頭初始化空陣列
const courseData = [];

// 2. 加入第一個大分類 (例如：文法篇)
// 只要調整這整塊代碼的位置，就能改變選單順序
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

🚀 快速開始 (Quick Start)
本專案為純靜態網頁 (Static Web Page)，不需要安裝 Node.js 或資料庫。

方法 1：部署至 Netlify / GitHub Pages (⭐ 強烈推薦)
由於瀏覽器安全限制，麥克風錄音功能必須在 HTTPS 環境下才能運作。

Fork 或上傳此專案至 GitHub。

連結 Netlify 並選擇該儲存庫 (或直接開啟 GitHub Pages)。

一鍵部署，即可獲得 HTTPS 網址。

方法 2：本地開發 (Localhost)
若要在電腦上測試錄音功能，請勿直接雙擊 index.html。

使用 VS Code 安裝 Live Server 插件。

右鍵點擊 index.html -> "Open with Live Server"。

📱 如何安裝到手機 (PWA)？
用手機瀏覽器 (Chrome/Safari) 打開網頁。

點擊分享或是選單按鈕。

選擇 「加入主畫面 (Add to Home Screen)」。

現在它就是一個獨立的 App 了！(圖示使用 icon.jpg)

🛠️ 技術棧 (Tech Stack)
HTML5 (Semantic UI)

CSS3 (CSS Variables for Dark Mode, Flexbox, Animations, Backdrop Filter)

Vanilla JavaScript (ES6+)

Web Speech API (TTS 發音)

MediaRecorder API (錄音功能)

LocalStorage (記憶使用者偏好)

URLSearchParams (網址參數控制)

📄 License
MIT License. Feel free to use and modify for your own learning journey!