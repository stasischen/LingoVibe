# Changelog v1.1.6 build1

## UI Refinements (Detail Card)
- **Compact Layout**: Reduced vertical spacing and padding to make the detail card more compact.
    - Removed `min-height` from `.word-detail-card`.
    - Reduced `margin-bottom` of `.target-sentence-container` to 10px.
    - Reduced `margin-bottom` of `.word-detail-card` to 10px.
    - Reduced top padding of `.word-detail-card` to 5px.
    - Optimized spacing logic for text areas (0 top margin, 10px bottom margin) to ensure consistent gaps whether text is visible or hidden.
- **Visual Consistency**:
    - Updated `.word-detail-card` border-radius to 16px to match audio controls.
    - Resized speaker icon to 18px to match the text size.
    - Reduced padding of `.interactive-word` highlight box to `2px 8px`.
- **Styling**:
    - Added `.word-detail-meaning` class for better control over meaning text styling.
    - Removed bottom margin from `.word-detail-title`.

## Bug Fixes
- **Visibility Toggles**: Fixed issues where pinyin and translation toggles were not correctly hiding/showing elements in the detail card and sentence area.
- **Missing Icon**: Fixed the missing speaker icon in the detail card by adding explicit CSS sizing (`.word-play-btn svg`).

## Refactoring
- **Icon Centralization**: Replaced hardcoded SVG for the speaker button with `appConfig.icons.speaker` from `config.js`.
