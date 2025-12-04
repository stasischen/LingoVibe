# Developer Setup Guide / 開發者設定指南

This guide provides detailed instructions for setting up the LingoVibe development environment.
本指南提供 LingoVibe 開發環境的詳細設定說明。

## 1. Prerequisites / 前置需求

*   **Text Editor**: [VS Code](https://code.visualstudio.com/) (Recommended)
*   **Browser**: Chrome, Edge, or Safari (Required for Web Speech API support)
    *   *Note: Firefox has limited support for Speech Synthesis.*

## 2. VS Code Extensions / VS Code 擴充套件

To ensure the best development experience, we recommend the following extensions:
為了確保最佳開發體驗，我們推薦以下擴充套件：

*   **Live Server** (Ritwick Dey): Essential for running the app locally with hot-reload.
    *   *Why?* The app uses ES Modules (`import/export`) and PWA features which do not work via `file://` protocol.
*   **Prettier - Code formatter**: To maintain consistent code style.
*   **ESLint**: For catching JavaScript errors early.

## 3. Running Locally / 本地執行

1.  Open the project folder in VS Code.
2.  Right-click on `index.html` in the file explorer.
3.  Select **"Open with Live Server"**.
4.  The app should open automatically in your default browser at `http://127.0.0.1:5500/index.html`.

## 4. PWA & Mobile Testing / PWA 與手機測試

To test PWA installation or microphone features on a mobile device:

1.  Ensure your phone and computer are on the **same Wi-Fi network**.
2.  In VS Code, look at the Live Server status bar (bottom right) to find the port (usually 5500).
3.  Find your computer's local IP address (e.g., `192.168.1.x`).
4.  On your phone browser, visit `http://192.168.1.x:5500`.
    *   *Note*: Microphone recording might be blocked on HTTP. For full feature testing, use **ngrok** or deploy to **Netlify/GitHub Pages** (HTTPS).

## 5. Deployment / 部署

This is a static web app, so it can be deployed to any static hosting service:

*   **GitHub Pages**: Go to Repo Settings -> Pages -> Select `main` branch -> Save.
*   **Netlify**: Drag and drop the project folder to Netlify dashboard.
*   **Vercel**: Import the Git repository and deploy.
