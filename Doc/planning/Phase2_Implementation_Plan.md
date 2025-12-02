# 實作計畫 - Phase 2: 控制項遷移與羅馬拼音功能 (Control Relocation & Romanization Feature)

## 目標描述
將「語速控制 (Speed Control)」從主畫面遷移至漢堡選單 (Hamburger Menu) 以簡化介面。同時實作「羅馬拼音開關 (Romanization Toggle)」，允許使用者全域顯示或隱藏羅馬拼音，並將設定儲存於 `localStorage`。

## 使用者審查事項
> [!IMPORTANT]
> - **語速控制**：將不再顯示於主畫面，使用者需開啟漢堡選單調整。
> - **羅馬拼音**：新增全域開關，預設為 **關閉 (Hidden)**。當關閉時，羅馬拼音區塊的標題與內容將完全隱藏。

## 變更內容

### UI / 佈局 (`index.html`)
#### [MODIFY] [index.html](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/index.html)
-   **移除**: 主內容區 `.audio-controls` 中的 `.speed-control` 區塊。
    -   *備註*: 「重複次數」與「循環模式」保留在主介面。
-   **新增**: 在 `.sidebar-menu` 中新增「Playback Settings」區塊。
    -   包含遷移後的「語速控制」滑桿。
    -   包含新的「羅馬拼音」切換開關 (Show/Hide)。

### 樣式 (`style.css`)
#### [MODIFY] [style.css](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/style.css)
-   **新增**: 側邊欄設定區塊的樣式 (滑桿、開關)。
-   **新增**: 全域工具類別 `body.hide-romanization`，用於隱藏羅馬拼音內容與標題。
    -   `body.hide-romanization .romanization { display: none !important; }`
    -   `body.hide-romanization #romanization-header { display: none !important; }`

### 邏輯 (`index.html`)
#### [MODIFY] [index.html](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/index.html)
-   **更新**: 語速控制滑桿的事件監聽器 (因位置改變)。
-   **新增**: 羅馬拼音切換邏輯：
    -   切換時：在 `document.body` 新增/移除 `.hide-romanization` 類別。
    -   儲存狀態至 `localStorage` (`romaji_visible`)。
    -   頁面載入時：讀取 `localStorage` 並應用正確的狀態 (預設為 `false` / 隱藏)。

## 驗證計畫

### 手動驗證
1.  **語速控制**:
    -   開啟漢堡選單。
    -   調整語速滑桿。
    -   播放音訊，確認語速改變。
2.  **羅馬拼音開關**:
    -   開啟漢堡選單。
    -   確認預設狀態為 **關閉**。
    -   確認主畫面羅馬拼音區塊 (含標題) **未顯示**。
    -   切換開關為 **開啟**。
    -   確認羅馬拼音區塊出現。
    -   重新整理頁面，確認狀態被記住。
