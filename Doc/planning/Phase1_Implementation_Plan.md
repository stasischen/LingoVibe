# 實作計畫 - Phase 1: 穩定性與全域輸入控制 (Stability & Global Input)

## 目標說明
透過以下方式提升應用程式的穩定性與輸入控制：
1.  全域禁止意外的文字選取 (輸入框除外)。
2.  防止在複習頁面 (Review Page) 滑動時觸發非預期的音訊播放。
3.  修正複習頁面的垂直捲動溢出問題。

## 需使用者審閱
> [!NOTE]
> 我將修改 `utils.js` 來處理滑動限制。這避免了直接修改 HTML 檔案。
> 我將假設可以透過 URL 中是否包含 `review.html` 或特定的 DOM 元素來識別複習頁面。

## 預計變更

### 全域與複習介面 (Global & Review UI)
#### [MODIFY] [style.css](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/style.css)
-   在 `body` 加入 `user-select: none` 以防止文字反白。
-   確保 `input` 和 `textarea` 設定為 `user-select: text`。
-   更新 `.review-container` 使用 `height: 100vh` (或 `100%` 搭配 `overflow: hidden`) 以防止彈性捲動 (bouncing scroll)。
-   在 `body` 加入 `overscroll-behavior: none` 以優化手機體驗。

### 核心邏輯 (Core Logic)
#### [MODIFY] [utils.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/utils.js)
-   更新 `enableSwipe` 函式：
    -   加入檢查 `.modal-overlay.show`。如果發現，則忽略手勢。
    -   加入檢查複習頁面情境 (例如檢查 URL 或特定元素)。
    -   如果在複習頁面，忽略 **向下滑動 (Down)** 手勢 (該手勢通常觸發音訊播放)。

## 驗證計畫

### 自動化測試
-   無 (視覺/互動變更)。

### 手動驗證
1.  **文字選取**：在首頁 (Index) 和複習頁面 (Review) 長按文字。應 **無法** 選取文字。
2.  **輸入框選取**：嘗試在聽寫 (Dictation) 輸入框中選取文字。應 **可以** 選取。
3.  **滑動音訊**：
    -   在 **複習頁面**：向下滑動。應 **不會** 播放音訊。
    -   在 **首頁**：向左/右滑動。應切換句子 (若有設定則播放)。
4.  **Modal 滑動**：開啟 "Deep Dive" Modal。向任意方向滑動。應 **不會** 觸發背景頁面動作。
5.  **捲動**：在手機 (或響應式模式) 開啟複習頁面。嘗試垂直捲動。應已修正 (無彈性/溢出)。
