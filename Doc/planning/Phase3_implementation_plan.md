# Implementation Plan - Phase 3: UI Layout & Consistency

## Goal Description
Refine the UI layout and consistency across the application. This includes unifying the header structure, removing visual inconsistencies (color changes, extra borders), and polishing the dark mode experience.

## User Review Required
> [!NOTE]
> - **Header Structure**: The Index page header will be restructured to unify the Menu button and Title.
> - **Dark Mode**: Background will be set to pure black (`#000000`) for OLED optimization/better contrast.

## Proposed Changes

### UI / Layout (`index.html`)
#### [MODIFY] [index.html](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/index.html)
-   **Header**: Implement a unified header structure containing the Hamburger Menu button and the App Title/Logo.
-   **Result Area**: Verify and remove any remaining extra borders or radius that conflict with the "clean" look.

### Styling (`style.css`)
#### [MODIFY] [style.css](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/style.css)
-   **Header**: Add styles for the new unified header.
-   **Navigation**:
    -   Remove `active` class styling that causes color changes on click/swipe (keep only essential state indication).
    -   Remove `border-radius` from the bottom navigation bar to make it flush with the screen bottom.
-   **Review Page**: Fix vertical alignment of "Dictation" and "Start Review" buttons.
-   **Dark Mode**: Update `--bg` variable for dark mode to `#000000`.

### UI Refinements (Phase 3.5)
#### [MODIFY] [style.css](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/style.css)
-   **Footer**: Add vertical borders to `.global-footer` on wide screens.
-   **Search**: Add vertical borders to `.search-bottom-bar`, remove top border, and expand content area.
-   **Dark Mode**: Style scrollbars for dark mode.

#### [MODIFY] [index.html](file:///d:/Cloud/OneDrive/Documents/GitHub/LingoVibe/index.html)
-   **Review Page**: Update "Dictation" button to use dynamic text from `config.js`.

## Verification Plan

### Manual Verification
1.  **Header**: Verify the new header looks consistent and functions correctly (Menu opens).
2.  **Navigation**:
    -   Click nav buttons: No jarring color flash.
    -   Check bottom nav: No rounded corners at the bottom.
3.  **Review Buttons**: Check alignment of buttons on the Review page.
4.  **Dark Mode**: Switch to dark mode and verify the background is pure black.
