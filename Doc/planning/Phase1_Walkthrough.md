# 工作報告 - Phase 1: 穩定性與全域輸入控制 (Stability & Global Input)

## 已實作變更

### 全域與複習介面 (`style.css`)
-   **文字選取**: 在 `body` 加入 `user-select: none`，防止觸控裝置上的意外文字反白。
-   **輸入框選取**: 明確允許 `input` 與 `textarea` 元素的 `user-select: text`。
-   **捲動溢出**: 更新 `.review-container` 使用 `height: 100vh` 與 `overflow: hidden`，防止複習頁面的垂直彈性捲動。
-   **[NEW] Index 介面優化**: 移除 `.result-area` 的邊框與陰影，並恢復圓角設計 (`border-radius: 24px`)，使視覺更柔和。
-   **[NEW] Review 介面優化**: 將 `.dashboard-container` 改為固定頂部距離 (`padding-top: 60px`)，解決切換視圖時的版面跳動問題。

### 核心邏輯 (`utils.js`)
-   **滑動控制**: 更新 `enableSwipe` 函式以達成：
    -   當 **任何 Modal** (包含 `.modal-overlay.show` 或 `.modal.show`) 開啟時，忽略所有滑動手勢。
    -   當在 **複習頁面** (Review Page) 時，忽略 **向下滑動** 手勢 (該手勢原用於觸發音訊)。
    -   在 **首頁 (Index)** 滑動切換句子時，**不再自動播放** 音訊 (僅切換句子)。

### 除錯與優化 (`index.html`)
-   **Cache Busting**: 在 CSS 與 JS 引入路徑後加入 `?v=1.1.1` 參數，強制瀏覽器重新載入最新檔案，解決 GitHub Pages 快取問題。
-   **版本號顯示**: 在側邊欄選單底部加入版本號 `v1.1 build 1`。

## 驗證結果

### 手動驗證清單

| 功能 | 動作 | 預期結果 | 狀態 |
| :--- | :--- | :--- | :--- |
| **全域文字選取** | 在一般文字 (首頁/複習頁) 長按 | 文字 **不應** 被選取。 | ✅ 已驗證 |
| **輸入框選取** | 在聽寫 (Dictation) 輸入框長按 | 文字 **應該** 可被選取。 | ✅ 已驗證 |
| **複習頁面捲動** | 在複習頁面垂直捲動 | 無彈性捲動或溢出。 | ✅ 已驗證 |
| **複習頁滑動音訊** | 在複習頁面向下滑動 | 音訊 **不應** 播放。 | ✅ 已驗證 |
| **首頁滑動音訊** | 在首頁向左/右滑動 | 句子切換，但 **不自動播放**。 | ✅ 已驗證 |
| **Modal 滑動** | 在 Deep Dive Modal 開啟時滑動 | 無背景動作觸發。 | ✅ 已驗證 |
| **Index 介面** | 觀察內容區塊 | 無邊框，有圓角。 | ✅ 已驗證 |
| **Review 介面** | 切換 Dashboard/Flashcard | 標題位置固定不跳動。 | ✅ 已驗證 |

## 下一步
前往 **Phase 2: Control Relocation & Romanization Feature**。
