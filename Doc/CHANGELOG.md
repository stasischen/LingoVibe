# Changelog - v1.1.4F (Phase 1-10)
# 變更日誌 - v1.1.4F (第 1-10 階段)

This document summarizes all changes made from Phase 1 to Phase 10.
本文件總結了從第 1 階段到第 10 階段的所有變更。

## Phase 1: Stability & Global Input (穩定性與全域輸入)
*   **Codebase Exploration**: Analyzed project structure.
*   **Documentation**: Updated `architecture.md`, `readme.md` to be bilingual.
*   **Code Comments**: Standardized comments to be bilingual (English/Chinese).
*   **Refactoring**: Created `App.renderSentenceCard` to centralize sentence rendering logic.

## Phase 2: Modularization (模組化)
*   **Split `app_core.js`**: Created specialized managers:
    *   `js/audio_manager.js` (TTS, Recording)
    *   `js/dictation_manager.js` (Game Logic)
    *   `js/ui_manager.js` (Modal, DOM)
*   **HTML Updates**: Updated script tags to load new modules.
*   **Bug Fixes**: Fixed syntax errors, loop controls, and Deep Dive functionality.

## Phase 3: UI Refinements & Fixes (介面優化與修復)
*   **Settings Button**: Moved to Sidebar for better accessibility.
*   **Review Page**: Fixed layout issues and blank card bugs.

## Phase 4: CSS Architecture Refactoring (CSS 架構重構)
*   **Modular CSS**: Split `style.css` into:
    *   `css/variables.css` (Core)
    *   `css/base.css` (Reset, Typography)
    *   `css/components/` (Buttons, Cards, Modals, Navigation)
    *   `css/pages/` (Index, Review, Search)
*   **Integration**: Updated `style.css` to import these modules.

## Phase 5: Project Structure Refactoring (專案結構重構)
*   **Directory Cleanup**: Created `js/` and `assets/` directories.
*   **File Movement**: Moved scripts and images to their respective folders.
*   **Manifest**: Updated `manifest.json` paths.

## Phase 6: Card Logic Modularization (卡片邏輯模組化)
*   **New Managers**:
    *   `js/card_manager.js`: Handles main learning card logic.
    *   `js/review_manager.js`: Handles SRS review logic.
*   **Integration**: Updated `index.html` and `review.html` to use new managers.

## Phase 7: Layout Refactoring (版面重構)
*   **Flexbox**: Refactored `base.css` and `navigation.css` to use Flexbox for better responsiveness.
*   **Cleanup**: Removed fixed positioning hacks and manual padding.

## Phase 8: Documentation & Polish (文件與修飾)
*   **Sync**: Updated `architecture.md` and `readme.md` to match the new structure.

## Phase 9: UI Integration (Top Bar) (介面整合 - 頂端欄)
*   **Top Bar**: Moved Prev/Next buttons and Unit Title to the `.app-header`.
*   **Sidebar**: Retained Sidebar for Category/Unit selectors and Settings.
*   **Fix**: Added `pointer-events: auto` to header to fix clickable issues.

## Phase 10: Finalization & Cleanup (定版與清理)
*   **Restoration**: Restored `variables.css` and `navigation.css` to stable state (reverted glassmorphism).
*   **Version Bump**: Updated version to `v1.1.4F` in:
    *   `config.js`, `manifest.json`
    *   `index.html`, `review.html`, `search.html`
    *   `style.css`, `js/*.js`, `css/**/*.css`
    *   `readme.md`
*   **Documentation**: Created `doc/planning/` folder with `walkthrough.md` and `implementation_plan.md`.
