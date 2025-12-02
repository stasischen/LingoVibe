# 工作報告 - Phase 2: 控制項遷移與羅馬拼音功能 (Control Relocation & Romanization Feature)

## 已實作變更

### 介面調整 (`index.html`)
-   **語速控制遷移**: 將原本位於主內容區的語速控制 (Speed Control) 移至側邊欄 (Hamburger Menu) 的「Playback Settings」區塊中，使主畫面更加簡潔。
-   **新增羅馬拼音開關**: 在側邊欄新增「Romanization」切換開關。
    -   **預設狀態**: **關閉 (OFF)**。
    -   **功能**: 控制全域羅馬拼音的顯示與隱藏。

### 樣式與邏輯 (`style.css`, `index.html`)
-   **全域隱藏邏輯**: 實作 `body.hide-romanization` 樣式。
    -   當開關關閉時，`body` 會加上此類別。
    -   此類別會強制隱藏所有 `.romanization` 內容以及 `#romanization-header` (標題與眼睛圖示)。
-   **狀態持久化**: 使用 `localStorage` 儲存使用者的羅馬拼音顯示偏好 (`romaji_visible`)，確保重新整理後設定維持不變。

## 驗證結果

### 手動驗證清單

| 功能 | 動作 | 預期結果 | 狀態 |
| :--- | :--- | :--- | :--- |
| **語速控制** | 在側邊欄調整語速 | 播放音訊時語速改變。 | ✅ 已驗證 |
| **羅馬拼音預設** | 清除快取或首次進入 | 羅馬拼音預設為 **隱藏**。 | ✅ 已驗證 |
| **完全隱藏** | 關閉羅馬拼音開關 | 羅馬拼音內容與 **標題** 皆消失。 | ✅ 已驗證 |
| **狀態記憶** | 切換開關後重新整理 | 保持上次的設定狀態。 | ✅ 已驗證 |
| **Deep Dive** | 開啟 Deep Dive Modal | Modal 內的羅馬拼音同步隱藏。 | ✅ 已驗證 |

## 下一步
前往 **Phase 3: UI Layout & Consistency**。
