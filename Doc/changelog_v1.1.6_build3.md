# LingoVibe v1.1.6 Build 3 Changelog

## Summary
Version v1.1.6 focuses on major UI/UX refinements, layout stability (Flexbox), code refactoring (centralized configuration), and the foundation of the "Deep Dive" feature. It also addresses critical bugs in settings synchronization and page structure.

## New Features
- **Deep Dive Foundation**: Implemented the modal structure and logic for the upcoming "Deep Dive" detailed learning view.
- **Grammar Section Toggle**: Added logic to hide Pinyin in the grammar section when the global setting is off.
- **Auto-play Shadowing**: Enabled auto-replay of the original audio after user recording stops (with a 1s delay).

## UI/UX Improvements
- **Layout Architecture**:
    - Refactored the entire application to use a **Flexbox-based layout** for better responsiveness and vertical alignment.
    - Fixed "Review Page" centering issues on iPad and larger screens.
    - Resolved "Index Page" vertical alignment issues.
- **Detail Cards**:
    - Implemented "Reserved Space" for translation/romanization to prevent layout shifts when toggling visibility.
    - Refined spacing, padding, and border-radius (16px) to match the design system.
    - Optimized font sizes and icon alignment (Speaker icon).
- **Search Page**:
    - Refined card styling with rounded corners and better text layout.
    - Aligned the search bar width with the navigation bar.
    - Prioritized "Learning Target" matches in search results.
- **Dictation Mode**:
    - Improved bubble styling and reduced unnecessary margins.
    - Fixed raw SVG code display issues.
- **Visual Polish**:
    - Removed global tap highlight effects on buttons and navigation items.
    - Unified Review Mode button styles.
    - Updated the "Puzzle" icon for Flashcard Option A.

## Refactoring
- **Centralized Configuration**:
    - Moved all SVG icons and UI text strings to `js/config.js` to reduce hardcoding and duplication.
    - Updated `ui_manager.js`, `app_core.js`, and `review_manager.js` to consume these centralized values.
- **Code Cleanup**:
    - Removed redundant `js/icons.js` file.
    - Removed duplicated logic across manager files.

## Fixes
- **Critical**:
    - **Settings Sync**: Fixed an issue where settings (Romanization/Translation) were not syncing with `localStorage` correctly, causing "blurry text" visual bugs.
    - **Page Corruption**: Fixed a severe issue in `review.html` where content was duplicated/nested; restored missing script imports and footer.
    - **Missing Scripts**: Restored accidental deletion of core script tags in `index.html`.
- **General**:
    - **TTS Icon**: Updated the TTS voice package icon from Microphone to Speaker for clarity.
    - **Android Footer**: Fixed layout issues where the footer was obscured or unclickable on Android devices.
    - **Deep Dive Visibility**: Fixed synchronization issues where Deep Dive cards didn't respect global visibility settings.

## Modified Files
- `js/config.js`
- `js/ui_manager.js`
- `js/app_core.js`
- `js/audio_manager.js`
- `js/card_manager.js`
- `js/review_manager.js`
- `index.html`
- `review.html`
- `search.html`
- `css/base.css`
- `css/pages/index.css`
- `css/pages/cards.css`
