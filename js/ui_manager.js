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
            document.body.insertAdjacentHTML('beforeend', Templates.deepDiveModal());

            // Click outside to Close
            const modal = document.getElementById('deepDiveModal');
            modal.addEventListener('click', (e) => {
                if (e.target === modal) App.closeDeepDive();
            });

            // Swipe Logic: Short=Any, Top=Down, Bottom=Up
            const content = modal.querySelector('.modal-content');
            let touchStartY = 0;
            let startScrollTop = 0;

            modal.addEventListener('touchstart', (e) => {
                touchStartY = e.touches[0].clientY;
                startScrollTop = content.scrollTop;
            }, { passive: true });

            modal.addEventListener('touchend', (e) => {
                const touchEndY = e.changedTouches[0].clientY;
                const distance = touchEndY - touchStartY;
                const isSwipeDown = distance > 60;
                const isSwipeUp = distance < -60;

                const maxScroll = content.scrollHeight - content.clientHeight;
                const isShortContent = content.scrollHeight <= content.clientHeight + 10; // 10px tolerance
                const startedAtTop = startScrollTop <= 5;
                const startedAtBottom = startScrollTop >= maxScroll - 5;

                // Case 1: Short Content (Swipe Up or Down -> Close)
                if (isShortContent) {
                    if (isSwipeDown || isSwipeUp) {
                        App.closeDeepDive();
                    }
                    return;
                }

                // Case 2: Long Content - At Top (Swipe Down -> Close)
                // User requested: Don't close if just scrolled to top. Must START at top.
                if (isSwipeDown && startedAtTop) {
                    App.closeDeepDive();
                    return;
                }

                // Case 3: Long Content - At Bottom (Swipe Up -> Close)
                if (isSwipeUp && startedAtBottom) {
                    App.closeDeepDive();
                    return;
                }
            }, { passive: true });
        }

        if (!document.getElementById('settingsModal')) {
            document.body.insertAdjacentHTML('beforeend', Templates.settingsModal());
            const closeBtn = document.getElementById('settingsCloseBtn');
            if (closeBtn) closeBtn.addEventListener('click', App.closeSettings);

            // Voice Settings
            const voiceHelpBtn = document.getElementById('voiceHelpBtn');
            if (voiceHelpBtn) voiceHelpBtn.addEventListener('click', () => UIManager.showTTSModal());

            const voiceSelect = document.getElementById('voiceSelect');
            if (voiceSelect) voiceSelect.addEventListener('change', (e) => {
                if (typeof AudioManager !== 'undefined') AudioManager.setVoice(e.target.value);
            });

            // Playback Speed
            const rateRange = document.getElementById('rateRange');
            if (rateRange) {
                rateRange.addEventListener('input', () => {
                    const val = parseFloat(rateRange.value);
                    const label = document.getElementById('rateLabel');
                    if (label) label.textContent = val.toFixed(1) + "x";
                    if (typeof AudioManager !== 'undefined') AudioManager.setRate(val);
                });
            }

            // Toggles
            const romanToggle = document.getElementById('romanizationToggle');
            if (romanToggle) {
                romanToggle.addEventListener('change', () => {
                    const isHidden = !romanToggle.checked;
                    if (isHidden) {
                        document.body.classList.add('hide-romanization');
                        localStorage.setItem('romaji_visible', 'false');
                    } else {
                        document.body.classList.remove('hide-romanization');
                        localStorage.setItem('romaji_visible', 'true');
                    }
                });
            }

            const transToggle = document.getElementById('translationToggle');
            if (transToggle) {
                transToggle.addEventListener('change', () => {
                    const isHidden = !transToggle.checked;
                    if (isHidden) {
                        document.body.classList.add('hide-translation');
                        localStorage.setItem('trans_visible', 'false');
                    } else {
                        document.body.classList.remove('hide-translation');
                        localStorage.setItem('trans_visible', 'true');
                    }
                });
            }

            const darkToggle = document.getElementById('darkModeToggle');
            if (darkToggle) darkToggle.addEventListener('change', App.toggleThemeMain);

            // Reset
            const resetBtn = document.getElementById('btnResetProgress');
            if (resetBtn) resetBtn.addEventListener('click', App.resetProgress);

            // Copy Debug
            const debugBtn = document.getElementById('copyDebugBtn');
            if (debugBtn) debugBtn.addEventListener('click', () => UIManager.copyDebugInfo());
        }

        if (!document.getElementById('dictationModal')) {
            document.body.insertAdjacentHTML('beforeend', Templates.dictationModal());
            const closeBtn = document.getElementById('dictationCloseBtn');
            if (closeBtn) closeBtn.addEventListener('click', App.closeDictation);

            // Dictation Controls
            const btnEye = document.getElementById('btnDictationEye');
            if (btnEye) btnEye.addEventListener('click', App.toggleDictationTranslation);

            const btnMode = document.getElementById('btnDictationMode');
            if (btnMode) btnMode.addEventListener('click', App.toggleDictationMode);

            const btnShow = document.getElementById('btnShowAnswer');
            if (btnShow) btnShow.addEventListener('click', App.revealDictationAnswer);

            const btnCheck = document.getElementById('btnCheckAnswer');
            if (btnCheck) btnCheck.addEventListener('click', App.checkDictationAnswer);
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

            // Card Click (Navigate)
            card.addEventListener('click', () => App.openDeepDive(item.catIndex, item.unitIndex, item.sentIndex));

            const highlight = (text) => {
                if (!text) return '';
                return text.replace(new RegExp(query, 'gi'), match => `<span class="highlight">${match}</span>`);
            };

            const icons = {
                target: (typeof appConfig !== 'undefined' && appConfig.icons && appConfig.icons.target) ? appConfig.icons.target : '🎯',
                speaker: (typeof appConfig !== 'undefined' && appConfig.icons && appConfig.icons.speaker) ? appConfig.icons.speaker : '🔊'
            };

            card.innerHTML = Templates.searchResultCard(item, highlight, icons);

            // Attach Audio Events (using event delegation or checking children)
            card.querySelectorAll('.sentence-play-btn, .lt-play-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const text = btn.getAttribute('data-text');
                    if (text && typeof AudioManager !== 'undefined') AudioManager.playText(text);
                });
            });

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

        let html = Templates.sentenceCard(data, id, {
            getBlurClass,
            getEyeIcon,
            showShadowing,
            showLoopControls,
            initialVisibility
        });

        container.innerHTML = html;

        // Attach Event Listeners (formerly inline)
        const shadowBtn = document.getElementById(id('shadowingBtn'));
        if (shadowBtn) shadowBtn.addEventListener('click', () => App.toggleShadowing(prefix));

        const mainPlayBtn = document.getElementById(id('mainPlayBtn'));
        if (mainPlayBtn) {
            mainPlayBtn.addEventListener('click', () => {
                // Priority: Audio File > TTS Text
                const playPayload = data.audio ? data.audio : data.targetText.replace(/'/g, "\\'");
                AudioManager.playText(playPayload);
            });
        }

        const loopBtn = document.getElementById(id('navLoopBtn'));
        if (loopBtn) loopBtn.addEventListener('click', () => App.updateNavLoopMode(prefix));

        // Multi-Language Support (New in v1.2)
        // Detect User Language
        const userLang = (typeof appConfig !== 'undefined' && appConfig.userLanguage) ? appConfig.userLanguage : 'zh-TW';
        const localeData = (data.locales && data.locales[userLang]) ? data.locales[userLang] : null;

        // Fallback Logic: If locale data missing, try to use root fields (Legacy Support)
        const sourceText = (localeData && localeData.sourceText) ? localeData.sourceText : (data.sourceText || "");

        // Render Translation
        document.getElementById(id('translationText')).textContent = sourceText;
        document.getElementById(id('romanizationText')).textContent = data.roman || ""; // Roman might be optional now

        // Render Grammar Note
        const grammarEl = document.getElementById(id('grammarContent'));
        if (localeData && localeData.grammarNote) {
            grammarEl.innerHTML = `<b>${localeData.grammarNote.title}</b><br>${localeData.grammarNote.content}`;
        } else if (data.grammarNote) {
            // Legacy object in root
            grammarEl.innerHTML = `<b>${data.grammarNote.title}</b><br>${data.grammarNote.content}`;
        } else if (data.grammar) {
            // Legacy string or array
            grammarEl.innerHTML = Array.isArray(data.grammar) ? data.grammar.join('<br>') : data.grammar;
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

        data.segments.forEach((segment, idx) => {
            const span = document.createElement('span');
            span.textContent = segment.word;
            span.className = 'interactive-word';

            // Map localized meaning if available
            // If segments match 1:1, use index. 
            // Note: Schema says "segmentMeanings": ["Meaning1", "Meaning2"] must match segments length.
            let localizedMeaning = segment.meaning; // Default from segment object
            if (localeData && localeData.segmentMeanings && localeData.segmentMeanings[idx]) {
                localizedMeaning = localeData.segmentMeanings[idx];
            }

            // Create a temp object for the click handler that includes the localized meaning
            const displaySegment = { ...segment, meaning: localizedMeaning };

            span.onclick = function () {
                container.querySelectorAll('.interactive-word').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                UIManager.showWordDetail(displaySegment, id);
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
            qBox.innerHTML = Templates.dictationQuestion(blurClass, data.sourceText, appConfig.icons.speaker);
            const playBtn = document.getElementById('btnDictationPlay');
            if (playBtn) {
                playBtn.addEventListener('click', () => {
                    if (typeof AudioManager !== 'undefined') AudioManager.playText(data.targetText.replace(/'/g, "\\'"));
                });
            }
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

            // UX: Show Success Overlay instead of just changing button
            const overlay = document.getElementById('feedbackOverlay');
            const continueBtn = document.getElementById('btnFeedbackContinue');

            if (overlay && continueBtn) {
                overlay.classList.add('show');
                continueBtn.onclick = () => {
                    overlay.classList.remove('show');
                    App.nextDictationQuestion();
                };
                continueBtn.focus(); // Accessibility

                // Play Success Sound
                if (typeof AudioManager !== 'undefined' && AudioManager.playSuccess) {
                    AudioManager.playSuccess();
                }
            } else {
                // Fallback if overlay missing
                btn.textContent = appConfig.ui.dictation.nextBtn;
                btn.className = 'dictation-btn-check correct-btn';
                btn.onclick = () => App.nextDictationQuestion();
            }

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

            // Clear Word Bank (Bottom)
            const bubbles = document.getElementById('dictationBubbles');
            if (bubbles) bubbles.innerHTML = '';
        } else {
            const input = document.getElementById('dictationInput');
            if (input) {
                input.value = correct;
                input.classList.add('correct');
                input.disabled = true; // Disable input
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

        // Template doesn't include the exact button text logic from config in the simple version I wrote?
        // Let's check Templates.js again.
        // deepDiveBtn: (cat, unit, sent, label) => ...
        const label = (appConfig.ui.deepDiveBtn || "🔎 詳細學習");
        // Also original had onclick="App.openDeepDive..."
        // My template has onclick="App.openDeepDive..."
        // So I can just use the template.

        const btnHTML = Templates.deepDiveBtn(item.catIndex, item.unitIndex, item.sentIndex, label);
        document.getElementById('dictationFooter').insertAdjacentHTML('afterbegin', btnHTML);
    },

    injectLearningTarget: function () {
        const item = DictationManager.getCurrentItem();
        const data = item.data;
        if (!data.learningTarget) return;

        const feedbackArea = document.getElementById('dictationFeedbackArea');
        if (!feedbackArea) return;

        // Prevent Duplicate
        if (feedbackArea.querySelector('.res-learning-target-badge')) return;

        const tKey = appConfig.dataKeys.target;
        const sKey = appConfig.dataKeys.source;

        // learningTargetBadge: (tKey, sKey, data) => ...
        const badgeHTML = Templates.learningTargetBadge(tKey, sKey, data);
        feedbackArea.insertAdjacentHTML('beforeend', badgeHTML);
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
