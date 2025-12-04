# LingoVibe v1.1.5F Changelog

## Summary
Version v1.1.5F focuses on improving the Text-to-Speech (TTS) experience, refactoring configuration management, and refining the UI.

## New Features
- **TTS Voice Selection**: Added a "Voice Settings" section in the Settings modal.
    - Users can manually select their preferred Korean voice.
    - High-quality voices are marked with a star (★).
    - Selection persists across sessions via `localStorage`.
- **TTS Voice Detection**: Automatically checks for high-quality voices and prompts the user if none are found.
- **Configurable TTS Instructions**: Moved TTS installation instructions to `config.js` for easier updates.

## Improvements
- **Header Layout**:
    - Switched menu button to absolute positioning for perfect alignment.
    - Removed hover effects for a cleaner look.
    - Adjusted padding and added a bottom border.
- **Index Page**: Added vertical centering for the learning card.
- **Settings UI**:
    - Hidden "TTS Debug Info" by default (logic preserved for developers).
    - Added "How to install more voices?" help button (linked to config).

## Refactoring
- **Centralized Configuration**: Moved hardcoded TTS voice keywords and instructions from `audio_manager.js` and `ui_manager.js` to `js/config.js`.
- **Code Cleanup**: Removed unused `[LQ]` labels and optimized voice filtering logic.

## Fixes
- **Navigation CSS**: Verified and fixed potential corruption issues in `navigation.css`.
- **Config Restoration**: Fixed accidental deletion of content in `config.js`.

## Modified Files
- `js/config.js`
- `js/audio_manager.js`
- `js/ui_manager.js`
- `js/app_core.js`
- `index.html`
- `Doc/architecture.md`
