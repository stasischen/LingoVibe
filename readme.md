# 🇰🇷 LingoVibe - Ultimate Korean Learning App

**LingoVibe** 是一個專為語言學習者打造的「沈浸式韓語學習 Web App」。
結合了 **跟讀練習 (Shadowing)**、**間隔重複** 與 **主動回想 (Active Recall)** 等學習理論。採用純靜態網頁技術 (Vanilla JS)，無需後端即可運作，支援 PWA 安裝。

> **Demo**: https://stasischen.github.io/Korean-Vibe/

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

## 🚀 快速開始 (Quick Start)

本專案為純靜態網頁 (Static Web Page)，不需要安裝 Node.js 或資料庫。

### 方法 1：部署至 Netlify / GitHub Pages (⭐ 強烈推薦)
由於瀏覽器安全限制，**麥克風錄音功能必須在 HTTPS 環境下才能運作**。
1.  Fork 或上傳此專案至 GitHub。
2.  連結 Netlify 並選擇該儲存庫 (或直接開啟 GitHub Pages)。
3.  一鍵部署，即可獲得 HTTPS 網址。

### 方法 2：本地開發 (Localhost)
若要在電腦上測試錄音功能，請勿直接雙擊 `index.html`。
1.  使用 VS Code 安裝 **Live Server** 插件。
2.  右鍵點擊 `index.html` -> "Open with Live Server"。

---

## 📂 如何新增課程內容？

所有資料皆儲存於 `data.js`，採用 **外掛式 (Append)** 結構。
採用全新的 **巢狀結構 (Nested Structure)**，方便擴充不同主題。

若要新增課程，只需在 `data.js` 檔案尾端加入 `push` 指令：

```javascript
// data.js

// 新增一個全新的分類 (例如：動詞篇)
courseData.push({
    category: "單字 - 動詞篇 (Verbs)",
    units: [
        {
            title: "001-010 : 基礎動作",
            sentences: [
                {
                    id: 1,
                    chinese: "請給我菜單。",
                    korean: "메뉴판 좀 주세요.",
                    roman: "Menyupan jom juseyo.",
                    grammar: "文法解說...",
                    segments: [
                        { word: "메뉴판", reading: "menyupan", meaning: "菜單", pos: "名詞" },
                        { word: "좀", reading: "jom", meaning: "稍微", pos: "副詞" },
                        { word: "주세요", reading: "juseyo", meaning: "請給", pos: "動詞" }
                    ]
                },
                // ... 更多句子
            ]
        }
    ]
});