// ui_manager.js - UI Rendering & DOM Management (v1.1.6 build3)

const UIManager = {
    visibility: { translation: true, roman: true, grammar: true },


    init: function () {
        this.renderIcons();
        this.injectModalHTML();
    },

    renderIcons: function () {
        if (typeof appConfig === 'undefined' || !appConfig.icons) return;

        const setIcon = (id, svg) => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = svg;
        };

        setIcon('icon-learn', appConfig.icons.learn);
        setIcon('icon-review', appConfig.icons.review);
        setIcon('icon-search', appConfig.icons.search);
        setIcon('icon-settings', appConfig.icons.settings);

        if (appConfig.ui && appConfig.ui.nav) {
            const setText = (id, txt) => {
                const el = document.getElementById(id);
                if (el) el.textContent = txt;
            };
            setText('nav-text-learn', appConfig.ui.nav.learn);
            setText('nav-text-review', appConfig.ui.nav.review);
            setText('nav-text-search', appConfig.ui.nav.search);
            setText('nav-text-settings', appConfig.ui.nav.settings);
        }

        // Initial shadowing icon is set by renderSentenceCard -> updateShadowingUI
    },

    getLoopIcon: function (mode) {
        if (typeof appConfig === 'undefined' || !appConfig.icons) return '🔄';
        if (mode === 'one') return appConfig.icons.loopOne;
        if (mode === 'unit') return appConfig.icons.loopAll;
        return appConfig.icons.loopOff;
    },

    getShadowingIcon: function (state) {
        if (typeof appConfig === 'undefined' || !appConfig.icons) return '🎤';
        if (state === 'recording') return appConfig.icons.stop;
        if (state === 'review') return appConfig.icons.play;
        return appConfig.icons.record; // idle
    },

    injectModalHTML: function () {
        if (!document.getElementById('deepDiveModal')) {
            const deepDiveHTML = `
            <div id="deepDiveModal" class="modal-overlay" onclick="if(event.target === this) App.closeDeepDive()">
                <div class="modal-content">
                    <div id="modalCardContainer" class="result-area" style="min-height:auto; padding:0; box-shadow:none; border:none;"></div>
                </div>
            </div>`;
            document.body.insertAdjacentHTML('beforeend', deepDiveHTML);

            // Add Swipe Down to Close
            const modal = document.getElementById('deepDiveModal');
            let touchStartY = 0;
            modal.addEventListener('touchstart', e => {
                touchStartY = e.changedTouches[0].screenY;
            }, { passive: true });

            modal.addEventListener('touchend', e => {
                const touchEndY = e.changedTouches[0].screenY;
                if (Math.abs(touchEndY - touchStartY) > 50) { // Swipe Up or Down > 50px
                    App.closeDeepDive();
                }
            }, { passive: true });
        }

        if (!document.getElementById('settingsModal')) {
            const settingsHTML = `
            <div id="settingsModal" class="modal-overlay">
                <div class="modal-content" style="max-height: 80vh;">
                    <div class="settings-header">
                        <button class="modal-close-btn" style="position:static; width:32px; height:32px; font-size:16px;" onclick="App.closeSettings()">✕</button>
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
                                <button onclick="UIManager.showTTSModal()" style="font-size:12px; padding:2px 8px; background:var(--primary); color:white; border:none; border-radius:4px; cursor:pointer;">${appConfig.ui.settings.voiceHelpBtn}</button>
                            </div>
                            <select id="voiceSelect" style="width:100%; padding:8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:14px;" onchange="if(typeof AudioManager !== 'undefined') AudioManager.setVoice(this.value)">
                                <option value="">Auto (Default)</option>
                            </select>
                        </div>
                        <!-- Playback Speed -->
                        <div class="settings-item" style="flex-direction: column; align-items: flex-start;">
                            <span class="settings-label" style="margin-bottom: 5px;">${appConfig.ui.settings.playbackSpeed}</span>
                            <div class="speed-control-sidebar" style="display: flex; align-items: center; gap: 10px; width: 100%;">
                                <span style="font-size: 14px;">${appConfig.audio.speedIconSlow}</span>
                                <input type="range" id="rateRange" min="0.5" max="1.2" step="0.1" value="0.9" oninput="updateRateLabel()" style="flex: 1;">
                                <span style="font-size: 14px;">${appConfig.audio.speedIconFast}</span>
                                <span id="rateLabel" style="font-size: 14px; width: 35px; text-align: right;">0.9x</span>
                            </div>
                        </div>
                        <!-- Romanization Toggle -->
                        <div class="settings-item">
                            <span class="settings-label" id="label-roman">${appConfig.headers.roman}</span>
                            <label class="switch">
                                <input type="checkbox" id="romanizationToggle" onchange="toggleRomanizationGlobal()">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <!-- Translation Toggle -->
                        <div class="settings-item">
                            <span class="settings-label" id="label-translation">${appConfig.headers.translation}</span>
                            <label class="switch">
                                <input type="checkbox" id="translationToggle" onchange="toggleTranslationGlobal()">
                                <span class="slider"></span>
                            </label>
                        </div>
                        <!-- Dark Mode -->
                        <div class="settings-item">
                            <span class="settings-label" id="labelDarkMode">${appConfig.ui.settings.darkMode}</span>
                            <label class="switch">
                                <input type="checkbox" id="darkModeToggle" onchange="App.toggleThemeMain()">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    <button class="danger-btn" onclick="App.resetProgress()" id="btnResetProgress">${appConfig.ui.settings.resetBtn}</button>
                    <div style="display:none; align-items:center; justify-content:space-between; margin-top:10px;">
                        <span style="font-size:12px; color:#666;">TTS Debug Info:</span>
                        <button onclick="UIManager.copyDebugInfo()" style="font-size:10px; padding:2px 5px;">Copy</button>
                    </div>
                    <div id="ttsDebugInfo" style="white-space: pre-wrap; font-size: 10px; color: #666; margin-bottom: 5px; max-height: 100px; overflow-y: auto; background: #f9f9f9; padding: 5px; border-radius: 4px; border: 1px solid #eee; display: none;"></div>
                    <div class="version-info" id="versionInfo">版本: ${appConfig.version}</div>
                </div>
            </div>`;
            document.body.insertAdjacentHTML('beforeend', settingsHTML);
        }

        if (!document.getElementById('dictationModal')) {
            const dictationHTML = `
            <div id="dictationModal" class="modal-overlay modal-full-page">
                <div class="modal-content" style="height: 100%; display: flex; flex-direction: column;">
                    <div style="padding: 15px 0; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border);">
                        <div class="dictation-header-controls">
                            <button class="icon-btn" onclick="App.toggleDictationTranslation()" id="btnDictationEye">👁️</button>
                            <button class="icon-btn" onclick="App.toggleDictationMode()" id="btnDictationMode">🧩</button>
                        </div>
                        <button class="modal-close-btn" style="position:static; width:36px; height:36px;" onclick="App.closeDictation()">✕</button>
                    </div>
                    
                    <div class="dictation-container" style="flex: 1; padding-top: 20px;">
                        <div class="dictation-question-box" id="dictationQuestion"></div>
                        
                        <div id="dictationAnswerArea"></div>
                        
                        <div id="dictationFeedbackArea" style="text-align:center; margin-bottom: 10px;"></div>

                        <div class="dictation-bubble-area" id="dictationBubbles"></div>

                        <div class="dictation-footer" id="dictationFooter">
                            <button class="dictation-btn-secondary" id="btnShowAnswer" style="display:none;" onclick="App.revealDictationAnswer()">👀 Show Answer</button>
                            <button class="dictation-btn-check" id="btnCheckAnswer" onclick="App.checkDictationAnswer()">Check Answer</button>
                        </div>
                    </div>
                </div>
            </div>`;
            document.body.insertAdjacentHTML('beforeend', dictationHTML);
        }
    },

    renderSearchResults: function (results, query) {
        const container = document.getElementById('resultContainer');
        if (!container) return;
        container.innerHTML = '';

        if (results.length === 0) {
            container.innerHTML = `<div class="no-result">${appConfig.ui.noResult}</div>`;
            return;
        }

        results.forEach(item => {
            const card = document.createElement('div');
            card.className = 'search-result-card';
            card.onclick = () => App.openDeepDive(item.catIndex, item.unitIndex, item.sentIndex);

            const highlight = (text) => {
                if (!text) return '';
                return text.replace(new RegExp(query, 'gi'), match => `<span class="highlight">${match}</span>`);
            };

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
                const targetIcon = (typeof appConfig !== 'undefined' && appConfig.icons && appConfig.icons.target) ? appConfig.icons.target : '🎯';
                const speakerIcon = (typeof appConfig !== 'undefined' && appConfig.icons && appConfig.icons.speaker) ? appConfig.icons.speaker : '🔊';

                ltHtml = `<div class="search-learning-target">
                    ${targetIcon} ${highlight(item.learningTarget.ko)} = ${highlight(item.learningTarget.zh)}
                    <button class="lt-play-btn" onclick="AudioManager.playText('${item.learningTarget.ko.replace(/'/g, "\\'")}'); event.stopPropagation();">
                        ${speakerIcon}
                    </button>
                </div>`;
            }

            const speakerIcon = (typeof appConfig !== 'undefined' && appConfig.icons && appConfig.icons.speaker) ? appConfig.icons.speaker : '🔊';

            card.innerHTML = `
                ${ltHtml}
                <div class="target-text-row">
                    <div class="target-text">${highlight(item.targetText)}</div>
                    <button class="sentence-play-btn" onclick="AudioManager.playText('${item.targetText.replace(/'/g, "\\'")}'); event.stopPropagation();">
                        ${speakerIcon}
                    </button>
                </div>
                <div class="roman-text">${highlight(item.roman)}</div>
                <div class="source-text">${highlight(item.sourceText)}</div>
                ${wordsHtml}
            `;
            container.appendChild(card);
        });
    },

    applyConfig: function (pageType) {
        document.title = appConfig.appTitle;
        const appTitleEl = document.getElementById('appTitle');
        if (appTitleEl) appTitleEl.textContent = appConfig.appTitle;

        const sidebarTitleEl = document.getElementById('sidebarTitle');
        if (sidebarTitleEl) sidebarTitleEl.textContent = appConfig.appTitle;

        const elLearn = document.getElementById('nav-text-learn');
        const elReview = document.getElementById('nav-text-review');
        const elSearch = document.getElementById('nav-text-search');
        if (elLearn) elLearn.textContent = appConfig.nav.footer.learn;
        if (elReview) elReview.textContent = appConfig.nav.footer.review;
        if (elSearch) elSearch.textContent = appConfig.nav.footer.search;

        const updateText = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        updateText('modalLabelTrans', appConfig.headers.translation);
        updateText('modalLabelRoman', appConfig.headers.roman);
        updateText('modalLabelGrammar', appConfig.headers.grammar);
        updateText('label-translation', appConfig.headers.translation);
        updateText('label-roman', appConfig.headers.roman);
        updateText('label-grammar', appConfig.headers.grammar);
        updateText('playOriginalText', appConfig.audio.playOriginal);
        updateText('playUserText', appConfig.audio.playUser);
        updateText('recordText', appConfig.recording.start);

        if (appConfig.ui.settings) {
            updateText('settingsAppTitle', appConfig.appTitle);
            updateText('labelDarkMode', appConfig.ui.settings.darkMode);
            updateText('btnResetProgress', appConfig.ui.settings.resetBtn);
            updateText('versionInfo', '版本: ' + appConfig.version);
        }

        if (appConfig.ui.dictation) {
            updateText('btnCheckAnswer', appConfig.ui.dictation.checkBtn);
            updateText('btnShowAnswer', appConfig.ui.dictation.showAnswerBtn);
        }

        if (pageType === 'index' || pageType === 'review') {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const progressText = document.getElementById('progressText');
            if (prevBtn) prevBtn.textContent = appConfig.nav.prev;
            if (nextBtn) nextBtn.textContent = appConfig.nav.next;
            if (progressText) progressText.textContent = appConfig.nav.progressPrefix;
        }
    },

    renderSentenceCard: function (container, data, config = {}) {
        const { prefix = '', showLoopControls = false, showShadowing = false, initialVisibility } = config;
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;

        if (initialVisibility) {
            Object.assign(this.visibility, initialVisibility);
        }

        const getBlurClass = (key) => this.visibility[key] ? '' : 'blurred';
        const getEyeIcon = (key) => this.visibility[key] ? appConfig.icons.eyeOpen : appConfig.icons.eyeClosed;

        let html = `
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
                    <button id="${id('shadowingBtn')}" class="shadowing-btn" onclick="App.toggleShadowing('${prefix}')" style="background:none; border:none; cursor:pointer;">
                        <span id="${id('shadowingIcon')}" class="shadowing-icon">${appConfig.icons.mic}</span>
                    </button>
                </div>` : ''}

                <!-- 2. Play TTS (Center, Primary) -->
                <button id="${id('mainPlayBtn')}" class="main-play-btn" onclick="AudioManager.playText('${data.targetText.replace(/'/g, "\\'")}')">
                    <span class="play-icon">${appConfig.icons.play}</span>
                </button>

                <!-- 3. Loop (Right) -->
                ${showLoopControls ? `
                <div class="nav-loop-control">
                    <button id="${id('navLoopBtn')}" class="loop-btn" onclick="App.updateNavLoopMode('${prefix}')" style="background:none; border:none; cursor:pointer; padding:4px;">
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

        container.innerHTML = html;

        document.getElementById(id('translationText')).textContent = data.sourceText;
        document.getElementById(id('romanizationText')).textContent = data.roman;

        const grammarEl = document.getElementById(id('grammarContent'));
        if (data.grammarNote) {
            grammarEl.innerHTML = `<b>${data.grammarNote.title}</b><br>${data.grammarNote.content}`;
        } else if (data.grammar) {
            grammarEl.innerHTML = data.grammar;
        } else {
            grammarEl.innerHTML = '';
        }

        // Apply Initial Visibility
        const transEl = document.getElementById(id('translationText'));
        const romanEl = document.getElementById(id('romanizationText'));

        if (transEl) {
            if (this.visibility.translation) transEl.classList.remove('blurred');
            else transEl.classList.add('blurred');
        }
        if (romanEl) {
            if (this.visibility.roman) romanEl.classList.remove('blurred');
            else romanEl.classList.add('blurred');
        }
        if (grammarEl) {
            if (this.visibility.grammar) grammarEl.classList.remove('blurred');
            else grammarEl.classList.add('blurred');
        }

        const sentContainer = document.getElementById(id('sentenceContainer'));

        const starBtn = document.createElement('button');
        starBtn.id = id('inlineFavBtn');
        starBtn.className = 'inline-fav-btn';
        starBtn.onclick = (e) => {
            e.stopPropagation();
            if (config.onToggleFav) config.onToggleFav();
            else if (typeof toggleFavMain === 'function') toggleFavMain();
        };
        if (config.isFav) {
            starBtn.classList.add('active');
            starBtn.innerHTML = appConfig.icons.star;
        } else {
            starBtn.innerHTML = appConfig.icons.starOutline;
        }
        sentContainer.appendChild(starBtn);

        // [Build 4] Fallback Tokenization (Lazy Load)
        if (!data.segments || data.segments.length === 0) {
            if (typeof Utils !== 'undefined' && Utils.generateFallbackSegments) {
                data.segments = Utils.generateFallbackSegments(data.targetText);
            } else {
                data.segments = []; // Safety net if Utils not loaded
            }
        }

        data.segments.forEach(segment => {
            const span = document.createElement('span');
            span.textContent = segment.word;
            span.className = 'interactive-word';
            span.onclick = function () {
                container.querySelectorAll('.interactive-word').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                UIManager.showWordDetail(segment, id);
            };
            sentContainer.appendChild(span);
        });

        // Inline speaker button removed in favor of central media control (v1.1.5build2)

        const toggle = (key) => {
            this.visibility[key] = !this.visibility[key];
            const el = document.getElementById(id(key === 'grammar' ? 'grammarContent' : key + 'Text'));
            const btn = document.getElementById(id('btn-' + key));
            if (el) { if (this.visibility[key]) el.classList.remove('blurred'); else el.classList.add('blurred'); }
            if (btn) { btn.innerHTML = this.visibility[key] ? appConfig.icons.eyeOpen : appConfig.icons.eyeClosed; btn.style.opacity = this.visibility[key] ? '1' : '0.5'; }

            if (config.onToggleVis) config.onToggleVis(key, this.visibility[key]);
        };

        // Initialize Button States
        ['translation', 'roman', 'grammar'].forEach(key => {
            const btn = document.getElementById(id('btn-' + key));
            if (btn) {
                btn.innerHTML = this.visibility[key] ? appConfig.icons.eyeOpen : appConfig.icons.eyeClosed;
                btn.style.opacity = this.visibility[key] ? '1' : '0.5';
            }
        });

        document.getElementById(id('btn-grammar')).onclick = () => toggle('grammar');

        document.getElementById(id('playWordBtn')).onclick = () => {
            const word = document.getElementById(id('detailWord')).textContent;
            if (word && typeof AudioManager !== 'undefined') AudioManager.playText(word);
        };

        if (showShadowing) {
            // Initial UI state update
            if (typeof AudioManager !== 'undefined') {
                // If we are re-rendering, we might want to reflect current state?
                // But usually re-render means new card.
                // Reset state for new card?
                // Actually App.renderSentenceCard is called on navigation.
                // We should probably reset audio state on navigation.
                // But here we just render.
                this.updateShadowingUI('idle', prefix);
            }
        }

        if (showLoopControls) {
            this.populateLoopControls(prefix);
        }

    },

    populateLoopControls: function (prefix = '') {
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;

        const navLoopBtn = document.getElementById(id('navLoopBtn'));
        if (navLoopBtn) {
            if (typeof AudioManager !== 'undefined' && typeof this.getLoopIcon === 'function') {
                const mode = AudioManager.navLoopMode || 'off';
                navLoopBtn.innerHTML = this.getLoopIcon(mode);
                navLoopBtn.style.opacity = (mode === 'off') ? '0.5' : '1';
            }
        }

        const repeatCountSelect = document.getElementById(id('repeatCountSelect'));
        if (repeatCountSelect) {
            repeatCountSelect.innerHTML = `
            <option value="1">1 ${appConfig.audio.repeatLabel}</option>
            <option value="2">2 ${appConfig.audio.repeatLabel}</option>
            <option value="3">3 ${appConfig.audio.repeatLabel}</option>
            <option value="5">5 ${appConfig.audio.repeatLabel}</option>
            `;
            if (typeof AudioManager !== 'undefined') {
                repeatCountSelect.value = AudioManager.currentRepeatCount || '1';
            } else {
                repeatCountSelect.value = '1';
            }
        }
    },

    showWordDetail: function (segment, idFunc) {
        // If idFunc is provided (from renderSentenceCard), use it to find elements
        // Otherwise assume default IDs (legacy/global)
        const getId = idFunc || ((name) => name);

        const card = document.getElementById(getId('wordDetailCard'));
        if (!card) return;

        document.getElementById(getId('detailWord')).textContent = segment.word;
        document.getElementById(getId('detailReading')).textContent = `[${segment.reading}]`;
        document.getElementById(getId('detailPos')).textContent = segment.pos;
        document.getElementById(getId('detailMeaning')).textContent = segment.meaning;

        card.classList.add('show');
        if (typeof AudioManager !== 'undefined') AudioManager.playText(segment.word);
    },

    updateShadowingUI: function (state, prefix = '') {
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;

        const btn = document.getElementById(id('shadowingBtn'));
        const icon = document.getElementById(id('shadowingIcon'));
        const retryBtn = document.getElementById(id('shadowingRetryBtn'));

        // Fallback for global ID if prefixed not found (for legacy calls)
        const globalBtn = document.getElementById('shadowingBtn');
        const globalIcon = document.getElementById('shadowingIcon');
        const globalRetry = document.getElementById('shadowingRetryBtn');

        const targetBtn = btn || globalBtn;
        const targetIcon = icon || globalIcon;
        const targetRetry = retryBtn || globalRetry;

        if (targetIcon) {
            targetIcon.innerHTML = this.getShadowingIcon(state);
        }

        if (targetBtn) {
            if (state === 'recording') targetBtn.classList.add('recording');
            else targetBtn.classList.remove('recording');
        }
    },

    // enablePlayUserBtn & disablePlayUserBtn deprecated in v1.1.5build2

    // Sidebar
    openSidebar: function () {
        const menu = document.getElementById('sidebarMenu');
        const overlay = document.getElementById('sidebarOverlay');
        if (menu && overlay) {
            overlay.classList.add('show');
            menu.classList.add('open');
        }
    },

    closeSidebar: function () {
        const menu = document.getElementById('sidebarMenu');
        const overlay = document.getElementById('sidebarOverlay');
        if (menu && overlay) {
            overlay.classList.remove('show');
            menu.classList.remove('open');
        }
    },

    // Modals
    openSettings: function () {
        this.closeSidebar();
        const modal = document.getElementById('settingsModal');
        if (modal) {
            // Sync Toggles
            const romajiToggle = document.getElementById('romanizationToggle');
            if (romajiToggle) romajiToggle.checked = localStorage.getItem('romaji_visible') !== 'false';

            const transToggle = document.getElementById('translationToggle');
            if (transToggle) transToggle.checked = localStorage.getItem('trans_visible') !== 'false';

            const darkModeToggle = document.getElementById('darkModeToggle');
            if (darkModeToggle) darkModeToggle.checked = localStorage.getItem('theme') === 'dark';
            // Populate TTS Debug Info (Hidden by default, see architecture.md)
            const debugEl = document.getElementById('ttsDebugInfo');
            if (debugEl && typeof App !== 'undefined' && App.ttsDebugInfo) {
                debugEl.textContent = App.ttsDebugInfo;
                // debugEl.style.display = 'block'; // Hidden 
            }

            // Populate Voice Dropdown
            const voiceSelect = document.getElementById('voiceSelect');
            if (voiceSelect && typeof AudioManager !== 'undefined') {
                const voices = AudioManager.getKoreanVoices();
                const hqKeywords = (typeof appConfig !== 'undefined' && appConfig.ui.tts.hqVoices) ? appConfig.ui.tts.hqVoices : [];

                let html = '<option value="">Auto (Default)</option>';
                voices.forEach(v => {
                    const isHQ = (
                        hqKeywords.some(keyword => v.name.includes(keyword)) ||
                        v.localService === false
                    );
                    const label = `${isHQ ? '★ ' : ''}${v.name}`;
                    const selected = (v.voiceURI === AudioManager.selectedVoiceURI) ? 'selected' : '';
                    html += `<option value="${v.voiceURI}" ${selected}>${label}</option>`;
                });
                voiceSelect.innerHTML = html;
            }

            modal.style.display = 'flex';
            setTimeout(() => { modal.classList.add('show'); }, 10);
        }
    },

    closeSettings: function () {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => { modal.style.display = 'none'; }, 300);
        }
    },

    closeDeepDive: function () {
        const modal = document.getElementById('deepDiveModal');
        modal.classList.remove('show');
        setTimeout(() => { modal.style.display = 'none'; }, 300);
        if (typeof AudioManager !== 'undefined') AudioManager.stopPlayback();
    },

    // Dictation UI
    renderDictationUI: function () {
        if (typeof DictationManager === 'undefined') return;

        const item = DictationManager.getCurrentItem();
        const data = item.data;
        const state = DictationManager.state;

        // Update State in Manager (usually done by Manager, but here we prep UI based on it)
        state.correctAnswer = data.targetText;
        // Note: currentAnswerParts and retryCount should be reset by Manager when starting new question, 
        // but renderDictationUI is called on refresh too. 
        // Actually App.renderDictationUI in app_core.js did reset parts/retryCount at start of render?
        // No, it did:
        // dictationState.correctAnswer = data.targetText;
        // dictationState.currentAnswerParts = [];
        // dictationState.retryCount = 0;
        // This implies renderDictationUI was initializing the question state too? 
        // That's bad separation. Manager should handle "prepareNextQuestion".
        // But for now, let's stick to the logic.
        // If I move this reset to Manager's nextQuestion/start, then renderDictationUI just renders.
        // Let's assume Manager handles state reset.

        const btnEye = document.getElementById('btnDictationEye');
        const btnMode = document.getElementById('btnDictationMode');
        if (btnEye) btnEye.innerHTML = state.isTranslationVisible ? appConfig.icons.eye : appConfig.icons.eyeSlash;
        if (btnMode) btnMode.innerHTML = state.currentMode === 'scramble' ? appConfig.icons.puzzle : appConfig.icons.keyboard;

        const blurClass = state.isTranslationVisible ? '' : 'blurred-text';
        const qBox = document.getElementById('dictationQuestion');
        if (qBox) {
            qBox.innerHTML = `
            <div class="${blurClass} dictation-source-text" style="margin-bottom:8px;">${data.sourceText}</div>
            <button id="btnDictationPlay" class="inline-audio-btn" style="margin: 0 auto;">${appConfig.icons.speaker}</button>
            `;
            document.getElementById('btnDictationPlay').onclick = () => {
                if (typeof AudioManager !== 'undefined') AudioManager.playText(data.targetText.replace(/'/g, "\\'"));
            };
        }

        const checkBtn = document.getElementById('btnCheckAnswer');
        if (checkBtn) {
            checkBtn.textContent = appConfig.ui.dictation.checkBtn;
            checkBtn.className = 'dictation-btn-check';
            checkBtn.disabled = false;
            checkBtn.onclick = () => App.checkDictationAnswer(); // Delegate to App
        }

        const showAnsBtn = document.getElementById('btnShowAnswer');
        if (showAnsBtn) showAnsBtn.style.display = 'none';

        document.getElementById('dictationFeedbackArea').innerHTML = '';

        const oldDeepBtn = document.getElementById('btnDeepDiveDictation');
        if (oldDeepBtn) oldDeepBtn.remove();

        const bubbleArea = document.getElementById('dictationBubbles');
        const slotArea = document.getElementById('dictationAnswerArea');
        if (bubbleArea) bubbleArea.innerHTML = '';

        if (state.currentMode === 'scramble') {
            if (slotArea) slotArea.innerHTML = '<div class="dictation-slot-area" id="dictationSlot"></div>';

            // We need to know if we are re-rendering existing state or new.
            // If parts are empty, maybe we should init them?
            // In original code, it split and shuffled every render.
            // We should probably rely on Manager for the parts list if we want to support re-render without reshuffle?
            // But original code:
            // const parts = data.targetText.split(/\s+/);
            // Utils.shuffleArray(parts);
            // So it reshuffles on every render call! 
            // That means renderDictationUI IS the "init question UI" function.

            // Let's keep it this way for now.
            const parts = data.targetText.split(/\s+/);
            Utils.shuffleArray(parts);
            parts.forEach((word) => {
                const bubble = document.createElement('div');
                bubble.className = 'dictation-bubble';
                bubble.textContent = word;
                bubble.dataset.word = word;
                bubble.onclick = function () { App.handleBubbleClick(this); };
                bubbleArea.appendChild(bubble);
            });
        } else {
            if (slotArea) slotArea.innerHTML = `<input type="text" id="dictationInput" class="dictation-input" placeholder="Type here..." autocomplete="off">`;
            if (bubbleArea) bubbleArea.innerHTML = '';
            setTimeout(() => {
                const input = document.getElementById('dictationInput');
                if (input) {
                    input.focus();
                    input.addEventListener('keypress', function (e) {
                        if (e.key === 'Enter') App.checkDictationAnswer();
                    });
                }
            }, 100);
        }
    },

    showDictationFeedback: function (isCorrect, correctAns, retryCount) {
        const slot = (DictationManager.state.currentMode === 'scramble') ? document.getElementById('dictationSlot') : document.getElementById('dictationInput');
        const btn = document.getElementById('btnCheckAnswer');

        if (isCorrect) {
            if (slot) slot.classList.add('correct');
            btn.textContent = appConfig.ui.dictation.nextBtn;
            btn.className = 'dictation-btn-check correct-btn';
            btn.onclick = () => App.nextDictationQuestion();

            document.getElementById('btnShowAnswer').style.display = 'none';
            this.injectDeepDiveButton();
            this.injectLearningTarget();
        } else {
            if (slot) {
                slot.classList.add('wrong');
                setTimeout(() => slot.classList.remove('wrong'), 500);
            }
            btn.textContent = appConfig.ui.dictation.retryBtn;
            btn.className = 'dictation-btn-check wrong-btn';

            if (retryCount >= 3) {
                document.getElementById('btnShowAnswer').style.display = 'inline-block';
            }
        }
    },

    revealDictationAnswer: function (correct) {
        if (DictationManager.state.currentMode === 'scramble') {
            const slot = document.getElementById('dictationSlot');
            slot.innerHTML = `<div style="font-size:20px; font-weight:bold; color:var(--success); padding:10px;">${correct}</div>`;
            slot.classList.add('correct');
        } else {
            const input = document.getElementById('dictationInput');
            if (input) {
                input.value = correct;
                input.classList.add('correct');
            }
        }

        const btn = document.getElementById('btnCheckAnswer');
        btn.textContent = appConfig.ui.dictation.nextBtn;
        btn.className = 'dictation-btn-check correct-btn';
        btn.onclick = () => App.nextDictationQuestion();

        document.getElementById('btnShowAnswer').style.display = 'none';
        this.injectDeepDiveButton();
        this.injectLearningTarget();
    },

    injectDeepDiveButton: function () {
        if (document.getElementById('btnDeepDiveDictation')) return;
        const item = DictationManager.getCurrentItem();
        const btnHTML = `<button id="btnDeepDiveDictation" class="btn-deep-dive" 
            onclick="App.openDeepDive(${item.catIndex}, ${item.unitIndex}, ${item.sentIndex})">
            ${appConfig.ui.deepDiveBtn || "🔎 詳細學習"}
        </button>`;
        document.getElementById('dictationFooter').insertAdjacentHTML('afterbegin', btnHTML);
    },

    injectLearningTarget: function () {
        const item = DictationManager.getCurrentItem();
        const data = item.data;
        if (!data.learningTarget) return;

        const tKey = appConfig.dataKeys.target;
        const sKey = appConfig.dataKeys.source;
        const badgeHTML = `
            <div class="res-learning-target-badge" style="margin-top:10px;">
                <span>🎯</span>
                <span>${data.learningTarget[tKey]}</span>
                <span class="divider">|</span>
                <span>${data.learningTarget[sKey]}</span>
            </div>`;

        document.getElementById('dictationFeedbackArea').innerHTML = badgeHTML;
    },

    openDictationModal: function () {
        const modal = document.getElementById('dictationModal');
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    closeDictationModal: function () {
        const modal = document.getElementById('dictationModal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => { modal.style.display = 'none'; }, 300);
        }
    },

    showTTSModal: function (status) {
        if (document.getElementById('ttsModal')) return;

        const isAndroid = /Android/i.test(navigator.userAgent);
        const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

        let instructions = "";
        if (isAndroid) instructions = appConfig.ui.tts.android;
        else if (isIOS) instructions = appConfig.ui.tts.ios;
        else instructions = appConfig.ui.tts.default;

        const html = `
        <div id="ttsModal" class="modal-overlay" style="display:flex; z-index: 3000;">
            <div class="modal-content">
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="font-size: 40px; margin-bottom: 10px;">${appConfig.icons.tts}</div>
                    <h2 style="margin: 0; color: var(--primary);">${appConfig.ui.tts.title}</h2>
                </div>
                <p style="line-height: 1.6; color: var(--text); margin-bottom: 20px;">
                    ${appConfig.ui.tts.message}
                </p>
                <div style="background: var(--bg); padding: 15px; border-radius: 8px; font-size: 14px; color: var(--text-light); margin-bottom: 20px;">
                    <strong>操作指引:</strong><br>
                    ${instructions}
                </div>
                <button class="dictation-btn-check" onclick="document.getElementById('ttsModal').remove()">
                    ${appConfig.ui.tts.confirmBtn}
                </button>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', html);
        setTimeout(() => { document.getElementById('ttsModal').classList.add('show'); }, 10);
    },

    copyDebugInfo: function () {
        const text = App.ttsDebugInfo || document.getElementById('ttsDebugInfo').textContent;
        if (!text) {
            alert('No debug info to copy.');
            return;
        }

        // Try Clipboard API first
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text)
                .then(() => alert('Copied to clipboard!'))
                .catch(err => {
                    console.error('Clipboard API failed:', err);
                    this.fallbackCopyTextToClipboard(text);
                });
        } else {
            this.fallbackCopyTextToClipboard(text);
        }
    },

    fallbackCopyTextToClipboard: function (text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;

        // Avoid scrolling to bottom
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        textArea.style.opacity = "0"; // Invisible

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            const successful = document.execCommand('copy');
            const msg = successful ? 'Copied to clipboard (fallback)!' : 'Unable to copy';
            alert(msg);
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
            alert('Copy failed. Please manually select and copy the text.');
        }

        document.body.removeChild(textArea);
    }
};
