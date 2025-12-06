# LingoVibe Dashboard Prototype (v2)

This directory contains a functional prototype for the new "Adult Mode" Dashboard and Hanja integration.

## 🚀 How to Run
**IMPORTANT:** This prototype loads external JSON data. You **MUST** use a local web server.

1.  **VS Code:** Right-click `index.html` and select **"Open with Live Server"**.
2.  **Terminal:** Run `python -m http.server` in the project root and navigate to `doc/prototype/index.html`.

*Do not double-click the file to open it directly (file:// protocol), as data loading will fail.*

## 📂 Files
-   **`index.html`**: The UI structure (HTML/CSS) based on `ui_concept_v1_adult.html`.
-   **`ui_adapter.js`**: The bridge script that connects this prototype to the main application core (`js/app_core.js`), handling data loading, path correction, and interaction logic.

## 🛠 Features
-   **Debug Mode:** A green panel at the top shows data loading status.
-   **Dual Track:** "The Hook" (Survival) vs "TOPIK" (Modules).
-   **Hanja Support:** Vocabulary cards inside units display Sino-Korean characters.
