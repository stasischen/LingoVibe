# Implementation Plan - Refactoring & Tech Debt (Build 4)
# 實作計畫 - 重構與技術債 (Build 4)

## Goal Description / 目標描述
Improve code quality and maintainability to prepare for future Firebase integration and PWA enhancements.
提升程式碼品質與可維護性，為未來的 Firebase 整合與 PWA 增強做準備。

1.  **StorageManager**: Centralize all `localStorage` interactions into a dedicated manager. This makes it easier to swap local storage for cloud sync (Firestore) later.
    - **儲存管理器**：將所有 `localStorage` 互動集中至專屬管理器。這使得日後將本地儲存替換為雲端同步 (Firestore) 更為容易。
2.  **Event Cleanup**: Remove inline `onclick` attributes from HTML and attach events via JavaScript (`addEventListener`). This separates concerns (HTML = Structure, JS = Logic).
    - **事件清理**：從 HTML 移除內聯 `onclick` 屬性，改由 JavaScript 綁定事件。這能分離關注點（HTML = 結構，JS = 邏輯）。

## User Review Required / 需要使用者審閱
> [!IMPORTANT]
> **Risk of Regression**: Moving event listeners is tedious and prone to missing a button. I will verify each page (Index, Review, Search) carefully.
> **回歸風險**：搬移事件監聽器相當繁瑣，容易漏掉按鈕。我將仔細驗證每個頁面（首頁、複習、搜尋）。

## Proposed Changes / 預計變更

### 1. StorageManager (High Priority)
#### [NEW] [js/storage_manager.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/storage_manager.js)
- Define `StorageManager` object.
- Methods:
  - `get(key, defaultVal)`
  - `set(key, value)`
  - `remove(key)`
  - Specific helpers:
    - `getSRSState()`, `saveSRSState()`
    - `getFavorites()`, `saveFavorites()`
    - `getTheme()`, `saveTheme()`
    - `getLastPosition()`, `saveLastPosition(cat, unit, sent)` (New)
- 定義 `StorageManager` 物件，包含通用的 get/set 方法以及針對 SRS、收藏、主題、最後位置的專用輔助方法。

#### [MODIFY] [js/utils.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/utils.js)
- Remove raw `localStorage` calls.
- Delegate to `StorageManager` (or move logic entirely if Utils shouldn't know about storage).
- *Decision*: Move SRS/Fav logic from `Utils` to `StorageManager` entirely? **Yes**, strictly separate data logic.
- 移除原始 `localStorage` 呼叫。將 SRS/收藏邏輯完全移至 `StorageManager`。

#### [MODIFY] [js/app_core.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/app_core.js)
- Replace `localStorage` calls with `StorageManager` methods.
- 以 `StorageManager` 方法取代 `localStorage` 呼叫。

#### [MODIFY] [js/card_manager.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/card_manager.js)
- `changeCard(direction)`: Call `StorageManager.saveLastPosition(...)`.
- `init()` or `loadCategory()`: Restore from `StorageManager.getLastPosition()` if valid.
- `changeCard`: 呼叫儲存位置方法。初始化時恢復上次位置。

### 2. Event Cleanup (Medium Priority)
#### [MODIFY] [index.html](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/index.html)
- Remove `onclick="..."` from buttons (e.g., `#deepDiveBtn`, `#reviewBtn`).
- Add IDs if missing.

#### [MODIFY] [js/ui_manager.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/ui_manager.js)
- In `init()` or `bindEvents()`:
  - `document.getElementById('deepDiveBtn').addEventListener('click', ...)`
  - Group all event bindings at the start.

## Verification Plan / 驗證計畫

### Automated / 自動化
- None (No unit tests).

### Manual Verification / 手動驗證
1.  **Storage Migration**:
    - Check if existing SRS progress and Favorites are preserved after reload.
    - Change Theme, reload, ensure it persists.
    - **Page Persistence**: Navigate to specific sentences (e.g., Unit 2, Sentence 3). Reload. Verify app re-opens at Unit 2, Sentence 3.
    - 檢查 SRS 進度與收藏是否在重新載入後保留。切換主題，確認是否持久化。
    - **頁面持久化**：導航至特定句子（如第二單元第三句）。重新載入，驗證 App 是否重開於該位置。
2.  **Event Functionality**:
    - Click all main navigation buttons.
    - Click "Search", "Review", "Settings".
    - Ensure Deep Dive modal opens correctly.
    - 點擊所有主要導航按鈕、搜尋、複習、設定，確保功能正常。
