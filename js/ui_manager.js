// ui_manager.js - UI Rendering & DOM Management (v1.1.6 build4)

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
    },

    getLoopIcon: function (mode) {
        if (typeof appConfig === 'undefined' || !appConfig.icons) return '🔄';
        if (mode === 'one') return appConfig.icons.loopOne;
        if (mode === 'all') return appConfig.icons.loopAll; // 'unit' -> 'all'
        return appConfig.icons.loopOff;
    },

    getShadowingIcon: function (state) {
        if (typeof appConfig === 'undefined' || !appConfig.icons) return '🎤';
        if (state === 'recording') return appConfig.icons.stop;
        if (state === 'processing') return appConfig.icons.loading;
        return appConfig.icons.record; // idle
    },

    injectModalHTML: function () {
        if (!document.getElementById('deepDiveModal')) {
            document.body.insertAdjacentHTML('beforeend', Templates.deepDiveModal());
            const modal = document.getElementById('deepDiveModal');
            modal.addEventListener('click', (e) => {
                if (e.target === modal) App.closeDeepDive();
            });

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
                const isShortContent = content.scrollHeight <= content.clientHeight + 10;
                const startedAtTop = startScrollTop <= 5;
                const startedAtBottom = startScrollTop >= maxScroll - 5;

                if (isShortContent) {
                    if (isSwipeDown || isSwipeUp) App.closeDeepDive();
                    return;
                }
                if (isSwipeDown && startedAtTop) {
                    App.closeDeepDive();
                    return;
                }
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

            const voiceHelpBtn = document.getElementById('voiceHelpBtn');
            if (voiceHelpBtn) voiceHelpBtn.addEventListener('click', () => UIManager.showTTSModal());

            const voiceSelect = document.getElementById('voiceSelect');
            if (voiceSelect) voiceSelect.addEventListener('change', (e) => {
                if (typeof AudioManager !== 'undefined') AudioManager.setVoice(e.target.value);
            });

            const rateRange = document.getElementById('rateRange');
            if (rateRange) {
                rateRange.addEventListener('input', () => {
                    const val = parseFloat(rateRange.value);
                    const label = document.getElementById('rateLabel');
                    if (label) label.textContent = val.toFixed(1) + "x";
                    if (typeof AudioManager !== 'undefined') AudioManager.setRate(val);
                });
            }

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

            const resetBtn = document.getElementById('btnResetProgress');
            if (resetBtn) resetBtn.addEventListener('click', App.resetProgress);

            const debugBtn = document.getElementById('copyDebugBtn');
            if (debugBtn) debugBtn.addEventListener('click', () => UIManager.copyDebugInfo());

            const languageSelect = document.getElementById('languageSelect');
            if (languageSelect) {
                const currentLang = localStorage.getItem('uiLanguage') || 'zh-TW';
                languageSelect.value = currentLang;
                languageSelect.addEventListener('change', (e) => {
                    localStorage.setItem('uiLanguage', e.target.value);
                    location.reload(); // Reload to apply new language
                });
            }
        }

        if (!document.getElementById('dictationModal')) {
            document.body.insertAdjacentHTML('beforeend', Templates.dictationModal());
            const closeBtn = document.getElementById('dictationCloseBtn');
            if (closeBtn) closeBtn.addEventListener('click', App.closeDictation);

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
            updateText('versionInfo', t('common.version') + ': ' + appConfig.version);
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
            showLoopControls
        });
        container.innerHTML = html;

        this.renderSentenceCardContent(data, id);

        ['translation', 'roman', 'grammar'].forEach(key => {
            const btn = document.getElementById(id('btn-' + key));
            if (btn) btn.onclick = () => this.toggle(key, id, config);
        });

        if (showLoopControls) {
            this.populateLoopControls(prefix);
            const navLoopBtn = document.getElementById(id('navLoopBtn'));
            if (navLoopBtn) navLoopBtn.onclick = () => App.updateNavLoopMode(prefix);
        }

        if (showShadowing) {
            this.updateShadowingUI('idle', prefix);
            const shadowBtn = document.getElementById(id('shadowingBtn'));
            if (shadowBtn) shadowBtn.onclick = () => App.toggleShadowing(prefix);
        }
    },

    toggle: function (key, idFunc, config) {
        this.visibility[key] = !this.visibility[key];
        const elIdMap = {
            'translation': 'translationText',
            'roman': 'romanizationText',
            'grammar': 'grammarContent'
        };
        const elId = elIdMap[key];
        if (!elId) return;

        const el = document.getElementById(idFunc(elId));
        const btn = document.getElementById(idFunc('btn-' + key));

        if (el) {
            if (this.visibility[key]) {
                el.classList.remove('blurred');
            } else {
                el.classList.add('blurred');
            }
        }

        if (btn) {
            btn.innerHTML = this.visibility[key] ? appConfig.icons.eyeOpen : appConfig.icons.eyeClosed;
        }
    },

    renderDeepDive: function (container, data, config) {
        const { prefix = 'modal' } = config;
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;

        container.innerHTML = Templates.deepDiveContent(data, id, config);
        this.renderSentenceCardContent(data, id);
    },

    renderSentenceCardContent: function (data, id) {
        // A. Interactive Words
        const sentenceContainer = document.getElementById(id('sentenceContainer'));
        if (sentenceContainer) {
            let segments = data.segments;
            if (segments && segments.length > 0 && typeof segments[0] === 'string') {
                segments = segments.map(s => ({ word: s, meaning: '' }));
            }
            if (!segments && typeof Utils !== 'undefined' && Utils.generateFallbackSegments) {
                segments = Utils.generateFallbackSegments(data.targetText);
            }

            if (segments) {
                const userLang = (typeof appConfig !== 'undefined' && appConfig.userLanguage) ? appConfig.userLanguage : 'zh-TW';
                let localeMeanings = [];
                if (data.locales && data.locales[userLang] && data.locales[userLang].segmentMeanings) {
                    localeMeanings = data.locales[userLang].segmentMeanings;
                }

                segments.forEach((segment, idx) => {
                    const span = document.createElement('span');
                    span.textContent = segment.word;
                    span.className = 'interactive-word';
                    const localizedMeaning = localeMeanings[idx] || segment.meaning;
                    span.onclick = () => {
                        this.showWordDetail(segment, localizedMeaning, id);
                    };
                    sentenceContainer.appendChild(span);
                });
            }
        }

        // B. Romanization
        const romanText = document.getElementById(id('romanizationText'));
        if (romanText) romanText.textContent = data.roman;

        // C. Translation
        const transText = document.getElementById(id('translationText'));
        const userLang = (typeof appConfig !== 'undefined' && appConfig.userLanguage) ? appConfig.userLanguage : 'zh-TW';
        let localeData = (data.locales && data.locales[userLang]) ? data.locales[userLang] : null;

        if (!localeData && data.locales) {
            if (data.locales['zh-TW']) localeData = data.locales['zh-TW'];
            else if (data.locales['en-US']) localeData = data.locales['en-US'];
        }

        if (transText) {
            transText.textContent = (localeData && localeData.sourceText)
                ? localeData.sourceText
                : (data.sourceText || "");
        }

        // D. Grammar Note
        const grammarContent = document.getElementById(id('grammarContent'));
        if (grammarContent) {
            let gNote = localeData ? localeData.grammarNote : data.grammarNote;
            if (gNote) {
                if (typeof gNote === 'object' && gNote.title) {
                    grammarContent.innerHTML = `<b>${gNote.title}</b><br>${gNote.content}`;
                } else {
                    let text = (typeof gNote === 'string') ? gNote : JSON.stringify(gNote);
                    text = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
                    grammarContent.innerHTML = text;
                }
            } else {
                grammarContent.textContent = "";
            }
        }

        // Audio Main (Common) - Inline button next to sentence
        const mainPlayBtn = document.getElementById(id('mainPlayBtn'));
        const playFn = () => {
            // Reset play count before each playback
            if (typeof AudioManager !== 'undefined') {
                AudioManager.currentPlayCount = 0;
            }

            const params = { fallbackText: data.targetText };
            params.onLoopNext = () => {
                const loopMode = (typeof App !== 'undefined') ? App.loopMode : 'off';
                console.log("[UIManager] Loop Callback triggered. Mode:", loopMode);

                if (loopMode === 'one') {
                    console.log("[UIManager] Loop One: Replaying in 1000ms");
                    setTimeout(playFn, 1000);
                } else if (loopMode === 'all') {
                    console.log("[UIManager] Loop All: Next Card");

                    // Use CardManager to properly handle navigation and get fresh data
                    if (typeof CardManager !== 'undefined') {
                        const unit = CardManager.getCurrentUnit();
                        const isLastSentence = CardManager.state.sentenceIndex >= unit.sentences.length - 1;

                        if (isLastSentence) {
                            console.log("[UIManager] At last sentence, looping back to first");
                            CardManager.state.sentenceIndex = 0;
                            CardManager.renderCurrentCard();
                        } else {
                            CardManager.nextCard();
                        }

                        // Play the new card's audio after it renders
                        setTimeout(() => {
                            CardManager.playCurrentAudio();
                        }, 800);
                    }
                } else {
                    console.log("[UIManager] Loop Off: No action");
                }
            };

            console.log("[UIManager] Playing audio. Src:", data.audio || "TTS", "LoopMode:", (typeof App !== 'undefined') ? App.loopMode : 'N/A');
            if (data.audio && typeof AudioManager !== 'undefined') {
                AudioManager.playText(data.audio, true, params);
            } else if (typeof AudioManager !== 'undefined') {
                AudioManager.playText(data.targetText, true, params);
            }
        };

        if (mainPlayBtn) {
            mainPlayBtn.onclick = () => playFn();
        }

        // Audio Controls Play Button (mainPlayBtn2)
        const mainPlayBtn2 = document.getElementById(id('mainPlayBtn2'));
        if (mainPlayBtn2) {
            mainPlayBtn2.onclick = () => playFn();
        }
    },

    showWordDetail: function (segment, meaning, idFunc) {
        const getId = idFunc || ((name) => name);
        const card = document.getElementById(getId('wordDetailCard'));
        if (!card) return;

        const icon = segment.icon ? segment.icon + ' ' : '';
        const wordEl = document.getElementById(getId('detailWord'));
        if (wordEl) wordEl.textContent = icon + segment.word;

        const readingEl = document.getElementById(getId('detailReading'));
        if (readingEl) readingEl.textContent = segment.romanization || '';

        const posEl = document.getElementById(getId('detailPos'));
        if (posEl) posEl.textContent = segment.pos ? `[${segment.pos}] ` : '';

        const meaningEl = document.getElementById(getId('detailMeaning'));
        if (meaningEl) meaningEl.textContent = meaning || segment.meaning;

        card.classList.add('show');

        const playBtn = document.getElementById(getId('playWordBtn'));
        if (playBtn) {
            playBtn.onclick = () => {
                if (typeof AudioManager !== 'undefined') AudioManager.playText(segment.word);
            };
        }
        if (typeof AudioManager !== 'undefined') AudioManager.playText(segment.word);
    },

    populateLoopControls: function (prefix) {
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;
        const icon = document.getElementById(id('navLoopIcon'));

        if (icon && typeof App !== 'undefined') {
            const mode = App.loopMode || 'off';
            const icons = (typeof appConfig !== 'undefined' && appConfig.icons) ? appConfig.icons : {};
            let svg = icons.loopOff || icons.loop || '➡️';
            if (mode === 'one') svg = icons.loopOne || '🔂';
            else if (mode === 'all') svg = icons.loopAll || '🔁';
            icon.innerHTML = svg;
        }
    },

    updateShadowingUI: function (state, prefix = '') {
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;

        const btn = document.getElementById(id('shadowingBtn'));
        const icon = document.getElementById(id('shadowingIcon'));
        const retryBtn = document.getElementById(id('shadowingRetryBtn'));

        // Fallback for global ID if prefixed not found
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

    openSidebar: function () {
        const menu = DOMCache.get('sidebarMenu');
        const overlay = DOMCache.get('sidebarOverlay');
        if (menu && overlay) {
            overlay.classList.add('show');
            menu.classList.add('open');
        }
    },

    closeSidebar: function () {
        const menu = DOMCache.get('sidebarMenu');
        const overlay = document.getElementById('sidebarOverlay');
        if (menu && overlay) {
            overlay.classList.remove('show');
            menu.classList.remove('open');
        }
    },

    openSettings: function () {
        this.closeSidebar();
        const modal = DOMCache.get('settingsModal');
        if (modal) {
            const romajiToggle = DOMCache.get('romanizationToggle');
            if (romajiToggle) romajiToggle.checked = localStorage.getItem('romaji_visible') !== 'false';

            const transToggle = document.getElementById('translationToggle');
            if (transToggle) transToggle.checked = localStorage.getItem('trans_visible') !== 'false';

            const darkModeToggle = document.getElementById('darkModeToggle');
            if (darkModeToggle) darkModeToggle.checked = localStorage.getItem('theme') === 'dark';

            const debugEl = document.getElementById('ttsDebugInfo');
            if (debugEl && typeof App !== 'undefined' && App.ttsDebugInfo) {
                debugEl.textContent = App.ttsDebugInfo;
            }

            const voiceSelect = document.getElementById('voiceSelect');
            if (voiceSelect && typeof AudioManager !== 'undefined') {
                const voices = AudioManager.getKoreanVoices();
                const hqKeywords = (typeof appConfig !== 'undefined' && appConfig.ui.tts.hqVoices) ? appConfig.ui.tts.hqVoices : [];
                let html = '<option value="">Auto (Default)</option>';
                voices.forEach(v => {
                    const isHQ = (hqKeywords.some(keyword => v.name.includes(keyword)) || v.localService === false);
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
        const modal = DOMCache.get('settingsModal');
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

    renderDictationUI: function () {
        if (typeof DictationManager === 'undefined') return;

        const item = DictationManager.getCurrentItem();
        const data = item.data;
        const state = DictationManager.state;

        state.correctAnswer = data.targetText;

        const btnEye = document.getElementById('btnDictationEye');
        const btnMode = document.getElementById('btnDictationMode');
        if (btnEye) btnEye.innerHTML = state.isTranslationVisible ? appConfig.icons.eye : appConfig.icons.eyeSlash;
        if (btnMode) btnMode.innerHTML = state.currentMode === 'scramble' ? appConfig.icons.puzzle : appConfig.icons.keyboard;

        const blurClass = state.isTranslationVisible ? '' : 'blurred-text';

        if (state.currentMode === 'scramble') {
            const bubbleArea = DOMCache.get('dictationBubbles');
            const slotArea = DOMCache.get('dictationAnswerArea');

            if (slotArea) slotArea.innerHTML = '<div class="dictation-slot-area" id="dictationSlot"></div>';
            if (bubbleArea) bubbleArea.innerHTML = '';

            const parts = data.targetText.split(/\s+/);
            if (typeof Utils !== 'undefined') Utils.shuffleArray(parts);

            parts.forEach((word) => {
                const bubble = document.createElement('div');
                bubble.className = 'dictation-bubble';
                bubble.textContent = word;
                bubble.dataset.word = word;
                bubble.onclick = function () { App.handleBubbleClick(this); };
                bubbleArea.appendChild(bubble);
            });
        } else {
            const slotArea = document.getElementById('dictationAnswerArea');
            const bubbleArea = document.getElementById('dictationBubbles');
            if (slotArea) slotArea.innerHTML = `<input type="text" id="dictationInput" class="dictation-input" placeholder="${t('common.typeHere')}" autocomplete="off">`;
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

        const sourceText = (data.locales && data.locales[appConfig.userLanguage])
            ? data.locales[appConfig.userLanguage].sourceText
            : data.sourceText;

        // This part was implicit in original code but important for rendering logic consistency
        const qBox = document.getElementById('dictationQuestionBox');
        if (qBox) {
            qBox.innerHTML = Templates.dictationQuestion(blurClass, sourceText || "", appConfig.icons.speaker);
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
            checkBtn.onclick = () => App.checkDictationAnswer();
        }

        const showAnsBtn = document.getElementById('btnShowAnswer');
        if (showAnsBtn) showAnsBtn.style.display = 'none';

        const feedbackArea = document.getElementById('dictationFeedbackArea');
        if (feedbackArea) feedbackArea.innerHTML = '';

        const oldDeepBtn = document.getElementById('btnDeepDiveDictation');
        if (oldDeepBtn) oldDeepBtn.remove();
    },

    showDictationFeedback: function (isCorrect, correctAns, retryCount) {
        const slot = (DictationManager.state.currentMode === 'scramble') ? document.getElementById('dictationSlot') : document.getElementById('dictationInput');
        const btn = document.getElementById('btnCheckAnswer');

        if (isCorrect) {
            if (slot) slot.classList.add('correct');

            const overlay = document.getElementById('feedbackOverlay');
            const continueBtn = document.getElementById('btnFeedbackContinue');

            if (overlay && continueBtn) {
                overlay.classList.add('show');
                continueBtn.onclick = () => {
                    overlay.classList.remove('show');
                    App.nextDictationQuestion();
                };
                continueBtn.focus();
                if (typeof AudioManager !== 'undefined' && AudioManager.playSuccess) {
                    AudioManager.playSuccess();
                }
            } else {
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
            const bubbles = document.getElementById('dictationBubbles');
            if (bubbles) bubbles.innerHTML = '';
        } else {
            const input = document.getElementById('dictationInput');
            if (input) {
                input.value = correct;
                input.classList.add('correct');
                input.disabled = true;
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
        const label = (appConfig.ui.deepDiveBtn || "🔎 Detailed Learning");
        const btnHTML = Templates.deepDiveBtn(item.catIndex, item.unitIndex, item.sentIndex, label);
        document.getElementById('dictationFooter').insertAdjacentHTML('afterbegin', btnHTML);
    },

    injectLearningTarget: function () {
        const item = DictationManager.getCurrentItem();
        const data = item.data;
        if (!data.learningTarget) return;

        const feedbackArea = document.getElementById('dictationFeedbackArea');
        if (!feedbackArea) return;
        if (feedbackArea.querySelector('.res-learning-target-badge')) return;

        const tKey = appConfig.dataKeys.target;
        const sKey = appConfig.dataKeys.source;
        const badgeHTML = Templates.learningTargetBadge(tKey, sKey, data);
        feedbackArea.insertAdjacentHTML('beforeend', badgeHTML);
    },

    openDictationModal: function () {
        const modal = DOMCache.get('dictationModal');
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    closeDictationModal: function () {
        const modal = DOMCache.get('dictationModal');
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
                    <strong>Instructions:</strong><br>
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
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            const successful = document.execCommand('copy');
            const msg = successful ? 'Copied to clipboard (fallback)!' : 'Unable to copy';
            alert(msg);
        } catch (err) {
            console.error('Fallback: Unable to copy', err);
            alert(t('common.copyFailed') + '.');
        }

        document.body.removeChild(textArea);
    }
};
