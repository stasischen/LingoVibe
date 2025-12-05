// templates.js - HTML Templates (v1.1.6)

const Templates = {
    // --- Modals ---
    deepDiveModal: () => `
        <div id="deepDiveModal" class="modal-overlay">
            <div class="modal-content">
                <div id="modalCardContainer" class="result-area" style="min-height:auto; padding:0; box-shadow:none; border:none;"></div>
            </div>
        </div>`,

    settingsModal: () => `
        <div id="settingsModal" class="modal-overlay">
            <div class="modal-content" style="max-height: 80vh;">
                <div class="settings-header">
                    <button class="modal-close-btn" style="position:static; width:32px; height:32px; font-size:16px;" id="settingsCloseBtn">✕</button>
                </div>
                <div class="settings-branding">
                    <img src="assets/icon.jpg" alt="Logo">
                    <span id="settingsAppTitle">LingoVibe</span>
                </div>
                <div class="settings-list">
                    <!-- Voice Settings -->
                    <div class="settings-item" style="flex-direction: column; align-items: flex-start;">
                        <div style="display:flex; justify-content:space-between; width:100%; align-items:center; margin-bottom: 5px;">
                            <span class="settings-label">${appConfig.ui.settings.voiceLabel}</span>
                            <button id="voiceHelpBtn" style="font-size:12px; padding:2px 8px; background:var(--primary); color:white; border:none; border-radius:4px; cursor:pointer;">${appConfig.ui.settings.voiceHelpBtn}</button>
                        </div>
                        <select id="voiceSelect" style="width:100%; padding:8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:14px;">
                            <option value="">Auto (Default)</option>
                        </select>
                    </div>
                    <!-- Playback Speed -->
                    <div class="settings-item" style="flex-direction: column; align-items: flex-start;">
                        <span class="settings-label" style="margin-bottom: 5px;">${appConfig.ui.settings.playbackSpeed}</span>
                        <div class="speed-control-sidebar" style="display: flex; align-items: center; gap: 10px; width: 100%;">
                            <span style="font-size: 14px;">${appConfig.audio.speedIconSlow}</span>
                            <input type="range" id="rateRange" min="0.5" max="1.2" step="0.1" value="0.9" style="flex: 1;">
                            <span style="font-size: 14px;">${appConfig.audio.speedIconFast}</span>
                            <span id="rateLabel" style="font-size: 14px; width: 35px; text-align: right;">0.9x</span>
                        </div>
                    </div>
                    <!-- Romanization Toggle -->
                    <div class="settings-item">
                        <span class="settings-label" id="label-roman">${appConfig.headers.roman}</span>
                        <label class="switch">
                            <input type="checkbox" id="romanizationToggle">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <!-- Translation Toggle -->
                    <div class="settings-item">
                        <span class="settings-label" id="label-translation">${appConfig.headers.translation}</span>
                        <label class="switch">
                            <input type="checkbox" id="translationToggle">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <!-- Dark Mode -->
                    <div class="settings-item">
                        <span class="settings-label" id="labelDarkMode">${appConfig.ui.settings.darkMode}</span>
                        <label class="switch">
                            <input type="checkbox" id="darkModeToggle">
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <button class="danger-btn" id="btnResetProgress">${appConfig.ui.settings.resetBtn}</button>
                <div style="display:none; align-items:center; justify-content:space-between; margin-top:10px;">
                    <span style="font-size:12px; color:#666;">TTS Debug Info:</span>
                    <button id="copyDebugBtn" style="font-size:10px; padding:2px 5px;">Copy</button>
                </div>
                <div id="ttsDebugInfo" style="white-space: pre-wrap; font-size: 10px; color: #666; margin-bottom: 5px; max-height: 100px; overflow-y: auto; background: #f9f9f9; padding: 5px; border-radius: 4px; border: 1px solid #eee; display: none;"></div>
                <div class="version-info" id="versionInfo">版本: ${appConfig.version}</div>
            </div>
        </div>`,

    dictationModal: () => `
        <div id="dictationModal" class="modal-overlay modal-full-page">
            <div class="modal-content" style="height: 100%; display: flex; flex-direction: column;">
                <div style="padding: 15px 0; display: flex; align-items: center; justify-content: space-between;">
                    <div class="dictation-header-controls">
                        <button class="icon-btn" id="btnDictationEye">👁️</button>
                        <button class="icon-btn" id="btnDictationMode">🧩</button>
                    </div>
                    <button class="icon-btn" id="dictationCloseBtn">✕</button>
                </div>
                
                <div class="dictation-container" style="flex: 1; padding-top: 20px;">
                    <div class="dictation-question-box" id="dictationQuestion"></div>
                    
                    <div id="dictationAnswerArea"></div>
                    
                    <div id="dictationFeedbackArea" style="text-align:center; margin-bottom: 10px;"></div>

                    <div class="dictation-bubble-area" id="dictationBubbles"></div>

                    <div class="dictation-footer" id="dictationFooter">
                        <button class="dictation-btn-secondary" id="btnShowAnswer" style="display:none;">👀 Show Answer</button>
                        <button class="dictation-btn-check" id="btnCheckAnswer">Check Answer</button>
                    </div>
                </div>
            </div>

            <!-- Success Overlay (Bottom Sheet) -->
            <div id="feedbackOverlay" class="feedback-overlay">
                <div class="feedback-content">
                    <div class="feedback-icon">🎉</div>
                    <div class="feedback-text">Correct!</div>
                    <button id="btnFeedbackContinue" class="feedback-btn-continue">Continue</button>
                </div>
            </div>
        </div>`,

    // --- Components ---

    sentenceCard: (data, id, config) => {
        const { getBlurClass, getEyeIcon, showShadowing, showLoopControls } = config;

        return `
            <div class="target-sentence-container">
                <div class="target-sentence" id="${id('sentenceContainer')}"></div>
            </div>

            <div class="romanization-text" id="${id('romanizationText')}" style="margin: 0 0 10px 0;"></div>
            <div class="translation-text" id="${id('translationText')}" style="margin: 0 0 10px 0;"></div>

            <div id="${id('wordDetailCard')}" class="word-detail-card">
                <div style="display: flex; align-items: center; margin-bottom: 4px;">
                    <span id="${id('detailWord')}" class="word-detail-title"></span>
                    <span id="${id('detailReading')}" class="reading" style="margin-left: 10px; color: var(--text-light);"></span>
                    <button id="${id('playWordBtn')}" class="word-play-btn" style="margin-left: auto; background: none; border: none; cursor: pointer; font-size: 1.2em; color: var(--text);">${appConfig.icons.speaker}</button>
                </div>
                <div>
                    <span id="${id('detailPos')}" class="word-detail-pos"></span>
                    <span id="${id('detailMeaning')}" class="word-detail-meaning"></span>
                </div>
            </div>

            <div class="audio-controls" style="justify-content: center; gap: 20px;">
                <!-- 1. Shadowing (Left) -->
                ${showShadowing ? `
                <div class="shadowing-controls" style="display:flex; gap:10px; align-items:center;">
                    <button id="${id('shadowingBtn')}" class="shadowing-btn" style="background:none; border:none; cursor:pointer;">
                        <span id="${id('shadowingIcon')}" class="shadowing-icon">${appConfig.icons.mic}</span>
                    </button>
                </div>` : ''}

                <!-- 2. Play TTS (Center, Primary) -->
                <button id="${id('mainPlayBtn')}" class="main-play-btn">
                    <span class="play-icon">${appConfig.icons.play}</span>
                </button>

                <!-- 3. Loop (Right) -->
                ${showLoopControls ? `
                <div class="nav-loop-control">
                    <button id="${id('navLoopBtn')}" class="loop-btn" style="background:none; border:none; cursor:pointer; padding:4px;">
                        ${appConfig.icons.loop}
                    </button>
                </div>` : ''}
            </div>

            <div class="grammar-section">
                <div class="section-header">
                    <span class="grammar-title" id="${id('label-grammar')}">${appConfig.headers.grammar}</span>
                    <button class="toggle-btn" id="${id('btn-grammar')}">${getEyeIcon('grammar')}</button>
                </div>
                <div class="grammar-content ${getBlurClass('grammar')}" id="${id('grammarContent')}"></div>
            </div>
        `;
    },

    searchResultCard: (item, highlight, icons) => {
        let wordsHtml = '';
        if (item.segments && item.segments.length > 0) {
            wordsHtml = '<div class="search-result-words">';
            item.segments.forEach(seg => {
                if (seg.meaning && seg.meaning.trim() !== '') {
                    wordsHtml += `<div class="search-word-item"><span class="word-ko">${seg.word}</span> <span class="word-zh">${seg.meaning}</span></div>`;
                }
            });
            wordsHtml += '</div>';
        }

        let ltHtml = '';
        if (item.learningTarget) {
            ltHtml = `<div class="search-learning-target">
                ${icons.target} ${highlight(item.learningTarget.ko)} = ${highlight(item.learningTarget.zh)}
                <button class="lt-play-btn" data-text="${item.learningTarget.ko.replace(/'/g, "\\'")}">
                    ${icons.speaker}
                </button>
            </div>`;
        }

        return `
            ${ltHtml}
            <div class="target-text-row">
                <div class="target-text">${highlight(item.targetText)}</div>
                <button class="sentence-play-btn" data-text="${item.targetText.replace(/'/g, "\\'")}">
                    ${icons.speaker}
                </button>
            </div>
            <div class="roman-text">${highlight(item.roman)}</div>
            <div class="source-text">${highlight(item.sourceText)}</div>
            ${wordsHtml}
        `;
    },

    dictationQuestion: (blurClass, sourceText, iconSpeaker) => `
        <div class="${blurClass} dictation-source-text" style="margin-bottom:8px;">${sourceText}</div>
        <button id="btnDictationPlay" class="inline-audio-btn" style="margin: 0 auto;">${iconSpeaker}</button>
    `,

    learningTargetBadge: (tKey, sKey, data) => `
        <div class="res-learning-target-badge" style="margin-top:10px;">
            <span>🎯</span>
            <span>${data.learningTarget[tKey]}</span>
            <span class="divider">|</span>
            <span>${data.learningTarget[sKey]}</span>
        </div>`,

    deepDiveBtn: (cat, unit, sent, label) => `
        <button id="btnDeepDiveDictation" class="btn-deep-dive" 
            onclick="App.openDeepDive(${cat}, ${unit}, ${sent})">
            ${label}
        </button>`,

    reviewCardFront: (targetText, iconSpeaker) => `
        <div class="card-content-wrapper">
            <div class="card-front-text">${targetText}</div>
            <button id="reviewFrontAudioBtn" class="inline-audio-btn">${iconSpeaker}</button>
        </div>
    `,

    reviewCardBack: (sourceText, grammar, deepDiveBtn, learningTarget) => `
        <div class="card-back-text">${sourceText}</div>
        ${grammar ? `<div style="font-size:14px; color:#666; margin-bottom:10px; text-align:left;">${grammar}</div>` : ''}
        ${learningTarget}
        ${deepDiveBtn}
    `
};
