# Implementation Plan - TTS Voice Detection & Quality Prompt
# 實作計畫 - TTS 語音偵測與品質提示

## Goal Description / 目標描述
Implement a system to detect if the target language (e.g., Korean `ko-KR`) TTS voice is available on the user's device.
實作一個系統來偵測使用者裝置上是否安裝了目標語言（例如韓語 `ko-KR`）的 TTS 語音。

- If **missing**: Prompt the user to install the language pack (Critical).
  - **若缺失**：提示使用者安裝語言包（嚴重）。
- If **present (iOS)**: Prompt the user to check for "Enhanced" quality voices (Suggestion).
  - **若存在 (iOS)**：提示使用者檢查「增強版」高品質語音（建議）。
- This check should happen on app initialization but respect a "first time" or "don't show again" flag.
  - 此檢查應在 App 初始化時進行，但需尊重「首次使用」或「不再顯示」的標記。

## User Review Required / 需要使用者審閱
> [!IMPORTANT]
> **Browser Behavior**: `speechSynthesis.getVoices()` is asynchronous in some browsers (Chrome). We need to ensure we wait for the `voiceschanged` event before making the decision.
> **瀏覽器行為**：`speechSynthesis.getVoices()` 在某些瀏覽器（如 Chrome）中是非同步的。我們必須確保在做出決定前等待 `voiceschanged` 事件。

> [!NOTE]
> **Configurability**: The target language will be read from `appConfig.ttsCode` (or a new field if `ttsCode` is strictly for the engine). Currently `ttsCode` in `config.js` is `ko-KR`.
> **可設定性**：目標語言將讀取自 `appConfig.ttsCode`（或新欄位）。目前 `config.js` 中的 `ttsCode` 為 `ko-KR`。

## Proposed Changes / 預計變更

### Configuration / 設定
#### [MODIFY] [config.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/config.js)
- Add `appConfig.tts.checks` object to define:
  - `targetLang`: Reference to `appConfig.ttsCode` or explicit 'ko-KR'.
  - `messages`: Bilingual text for the modals (Missing Voice vs. Quality Upgrade).
  - `guides`: URLs or text steps for Android/iOS installation.
- 新增 `appConfig.tts.checks` 物件以定義：
  - `targetLang`: 參照 `appConfig.ttsCode` 或明確指定 'ko-KR'。
  - `messages`: 模態框的雙語文字（語音缺失 vs 品質升級）。
  - `guides`: Android/iOS 安裝的 URL 或文字步驟。

### Logic Core / 邏輯核心
#### [MODIFY] [audio_manager.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/audio_manager.js)
- Add `checkVoiceAvailability()` method.
  - 新增 `checkVoiceAvailability()` 方法。
- Listen for `voiceschanged` event to ensure the list is populated.
  - 監聽 `voiceschanged` 事件以確保列表已填入。
- Logic / 邏輯:
    1. Get all voices. (取得所有語音)
    2. Check if any voice matches `appConfig.ttsCode`. (檢查是否有語音符合 `appConfig.ttsCode`)
    3. Check platform (iOS vs Android/Desktop) for specific messaging. (檢查平台以顯示特定訊息)
    4. Return status: `MISSING`, `PRESENT_LOW_QUALITY` (hard to detect quality via API, usually just assume iOS needs a nudge), or `OK`. (回傳狀態)

#### [MODIFY] [ui_manager.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/ui_manager.js)
- Add `showTTSModal(type)`:
  - 新增 `showTTSModal(type)`:
    - `type`: 'MISSING' or 'QUALITY'.
    - Renders a modal with the appropriate message and guide from config. (渲染帶有設定檔中適當訊息與指引的模態框)
    - specialized "Close" or "Don't show again" button. (專用的「關閉」或「不再顯示」按鈕)

#### [MODIFY] [app_core.js](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/js/app_core.js)
- In `init()`, call `AudioManager.checkVoiceAvailability()`.
  - 在 `init()` 中呼叫 `AudioManager.checkVoiceAvailability()`。
- If it returns a warning status AND `localStorage` doesn't have the "seen" flag, call `UIManager.showTTSModal()`.
  - 若回傳警告狀態且 `localStorage` 中沒有「已讀」標記，則呼叫 `UIManager.showTTSModal()`。

## Verification Plan / 驗證計畫

### Manual Verification / 手動驗證
1.  **No Korean Voice / 無韓語語音**:
    - Temporarily change `config.js` target to a fake code (e.g., `xx-XX`) or test on a device without Korean.
      - 暫時將 `config.js` 目標改為假代碼（如 `xx-XX`）或在無韓語的裝置上測試。
    - Verify "Missing Voice" modal appears.
      - 驗證「語音缺失」模態框是否出現。
2.  **Korean Voice Present / 韓語語音存在**:
    - Test on a standard device.
      - 在標準裝置上測試。
    - Verify "Quality Upgrade" modal appears (if logic dictates, e.g., on iOS).
      - 驗證「品質升級」模態框是否出現（若邏輯判定需要，例如在 iOS 上）。
3.  **Persistence / 持久性**:
    - Refresh page. Verify modal does *not* appear again if "Don't show again" or "OK" was clicked.
      - 重新整理頁面。驗證若點擊了「不再顯示」或「確定」，模態框是否不再出現。
