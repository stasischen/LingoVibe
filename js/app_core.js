// app_core.js - Core Application Logic (v1.1.5F)

// ----------------------------------------------------
// I. State & Global Variables / 狀態與全域變數
// ----------------------------------------------------
let processedCourseData = [];
// voices, koreanDictionary, etc. moved to Managers or kept if needed globally
// For backward compatibility, we might keep some globals if other files rely on them, 
// but ideally we should use Managers.
// processedCourseData is used by Managers, so we keep it here or move it to a DataManager.
// For now, keep it here as the "Source of Truth" for data.

// ----------------------------------------------------
// II. APP Core Object / APP 核心物件
// ----------------------------------------------------
const App = {
    currentModalData: null,
    loopMode: 'off', // Loop state: 'off' | 'one' | 'all'

    async init(pageType, pageSpecificInit) {
        if (typeof appConfig === 'undefined' || typeof Utils === 'undefined') {
            alert("Error: Missing core files (config, utils)."); return;
        }

        // Init Managers
        if (typeof AudioManager !== 'undefined') AudioManager.init();
        if (typeof UIManager !== 'undefined') UIManager.init();

        App.loadFont();

        if (typeof UIManager !== 'undefined') {
            UIManager.applyConfig(pageType);
        }

        await App.loadAllData();
        // processedCourseData is now populated inside loadAllData

        if (pageSpecificInit) {
            await pageSpecificInit();
        }

        const savedTheme = (typeof StorageManager !== 'undefined') ? StorageManager.getTheme() : 'light';
        const themeBtn = document.getElementById('themeBtn');
        if (themeBtn) themeBtn.textContent = savedTheme === 'dark' ? appConfig.theme.lightBtn : appConfig.theme.darkBtn;
    },

    async loadAllData() {
        if (!appConfig.contentManifest) return;

        // Clear existing data
        processedCourseData = [];
        const rawItems = [];

        // Global Callback for JSONP (JSON files must be wrapped in 'window.courseDataCallback(...)')
        window.courseDataCallback = (data) => {
            if (Array.isArray(data)) {
                rawItems.push(...data);
            } else {
                rawItems.push(data);
            }
        };

        console.log("Loading content from manifest...", appConfig.contentManifest);

        for (const file of appConfig.contentManifest) {
            console.log(`[App] Loading data file: ${file}`);
            try {
                await Utils.loadScript(file);
                console.log(`[App] Successfully loaded: ${file}`);
            } catch (e) {
                console.error(`[App] Failed to load script: ${file}`, e);
            }
        }

        if (rawItems.length > 0) {
            processedCourseData = Utils.consolidateCourseData(rawItems);
            console.log(`All content files loaded and consolidated. (${processedCourseData.length} categories)`);
        } else {
            console.error("No content loaded.");
        }

        delete window.courseDataCallback;
    },

    loadFont: function () {
        if (appConfig.font && appConfig.font.url) {
            const link = document.createElement('link');
            link.href = appConfig.font.url;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }
    },

    // --- Audio Delegates ---
    loadVoices: function () { AudioManager.loadVoices(); },
    playText: function (text, isSentence, options) { AudioManager.playText(text, isSentence, options); },

    toggleShadowing: async function (prefix) {
        if (typeof AudioManager !== 'undefined' && typeof UIManager !== 'undefined') {
            const onPlayEnd = () => {
                App.resetShadowing(prefix);
            };
            const newState = await AudioManager.toggleShadowing(onPlayEnd);
            UIManager.updateShadowingUI(newState, prefix);
        }
    },

    playUserAudio: function () { AudioManager.playUserAudio(); },

    resetShadowing: function (prefix) {
        if (typeof AudioManager !== 'undefined' && typeof UIManager !== 'undefined') {
            const newState = AudioManager.resetShadowing();
            UIManager.updateShadowingUI(newState, prefix);
        }
    },

    // --- Loop & Audio Controls ---
    updateRepeatCount: function (prefix) {
        const id = prefix ? prefix + '-repeatCountSelect' : 'repeatCountSelect';
        const el = document.getElementById(id);
        if (el && typeof AudioManager !== 'undefined') {
            AudioManager.currentRepeatCount = parseInt(el.value);
        }
    },

    updateNavLoopMode: function (prefix) {
        // Cycle: off -> one -> all -> off
        if (this.loopMode === 'off') this.loopMode = 'one';
        else if (this.loopMode === 'one') this.loopMode = 'all';
        else this.loopMode = 'off';

        // Sync with AudioManager for backward compatibility
        if (typeof AudioManager !== 'undefined') {
            AudioManager.navLoopMode = this.loopMode;
        }

        // Update UI
        if (typeof UIManager !== 'undefined') {
            UIManager.populateLoopControls(prefix);
        }

        console.log('[App] Loop mode changed to:', this.loopMode);
    },

    openDeepDive: function (catIndex, unitIndex, sentIndex) {
        if (!processedCourseData[catIndex] || !processedCourseData[catIndex].units[unitIndex]) return;
        const item = processedCourseData[catIndex].units[unitIndex].sentences[sentIndex];
        App.currentModalData = item;

        const modal = document.getElementById('deepDiveModal');
        // Render content
        if (typeof UIManager !== 'undefined') {
            UIManager.renderDeepDive(modal.querySelector('.modal-content'), item, { prefix: 'modal' });
        }

        // Show modal
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    closeDeepDive: function () {
        if (typeof UIManager !== 'undefined') {
            UIManager.closeDeepDive();
        }
    },

    playModalSentence: function () {
        if (!this.currentModalData) return;
        const text = this.currentModalData.targetText;
        if (typeof AudioManager === 'undefined') return;

        AudioManager.currentPlayCount = 0;

        const loopCallback = () => {
            if (AudioManager.navLoopMode === 'one') {
                AudioManager.currentPlayCount = 0;
                App.playModalSentence();
            }
            // Unit loop not supported in modal for now
        };

        App.playText(text, true, {
            rate: AudioManager.currentRate,
            count: AudioManager.currentRepeatCount,
            loopMode: AudioManager.navLoopMode,
            onLoopNext: loopCallback
        });
    },

    // --- UI Delegates ---
    toggleThemeMain: function () {
        Utils.toggleTheme('themeBtn');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) toggle.checked = isDark;
    },

    updateVisibilityUI: function (vis) { UIManager.visibility = vis; /* Force update? */ }, // Legacy support if needed

    openSidebar: function () { UIManager.openSidebar(); },
    closeSidebar: function () { UIManager.closeSidebar(); },
    openSettings: function () { UIManager.openSettings(); },
    closeSettings: function () { UIManager.closeSettings(); },



    resetProgress: function () {
        if (confirm(appConfig.ui.messages.resetWarning)) {
            if (typeof StorageManager !== 'undefined') {
                StorageManager.remove(StorageManager.KEYS.SRS_STATE);
                StorageManager.remove(StorageManager.KEYS.FAVORITES);
                StorageManager.remove(StorageManager.KEYS.LAST_POSITION); // Also reset position
            }
            alert(appConfig.ui.messages.resetSuccess);
            window.location.reload();
        }
    },

    startDictation: function (scope) {
        const success = DictationManager.start(scope, processedCourseData);
        if (success) {
            // Reset question state in Manager? 
            // DictationManager.start already resets queue and index.
            // But we need to prep the first question.
            DictationManager.state.currentAnswerParts = [];
            DictationManager.state.retryCount = 0;

            App.renderDictationUI();
            UIManager.openDictationModal();
        }
    },

    renderDictationUI: function () {
        UIManager.renderDictationUI();
    },

    toggleDictationMode: function () {
        DictationManager.toggleMode();
        App.renderDictationUI();
    },

    toggleDictationTranslation: function () {
        DictationManager.toggleTranslation();
        App.renderDictationUI();
    },



    handleBubbleClick: function (bubbleEl) {
        const slot = document.getElementById('dictationSlot');
        const bubbleArea = document.getElementById('dictationBubbles');
        const word = bubbleEl.dataset.word;

        // 1. First: Get starting position
        const firstRect = bubbleEl.getBoundingClientRect();

        if (bubbleEl.parentElement === bubbleArea) {
            slot.appendChild(bubbleEl);
            DictationManager.handleBubbleClick(word, true);
            // Play Audio (User Request: Only when moving Bottom -> Top)
            if (typeof AudioManager !== 'undefined') AudioManager.playText(word);
        } else {
            bubbleArea.appendChild(bubbleEl);
            DictationManager.handleBubbleClick(word, false);
        }

        // 2. Last: Get final position
        const lastRect = bubbleEl.getBoundingClientRect();

        // 3. Invert: Calculate change
        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;

        // Apply transform to put it back to start
        bubbleEl.style.transition = 'none';
        bubbleEl.style.transform = `translate(${deltaX}px, ${deltaY}px)`;

        // 4. Play: Force reflow and remove transform
        requestAnimationFrame(() => {
            // Force Layout
            bubbleEl.getBoundingClientRect();

            // Enable transition
            bubbleEl.style.transition = 'transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)';
            bubbleEl.style.transform = '';

            // Clean up transition after it ends
            const handler = () => {
                bubbleEl.style.transition = '';
                bubbleEl.removeEventListener('transitionend', handler);
            };
            bubbleEl.addEventListener('transitionend', handler);
        });
    },

    checkDictationAnswer: function () {
        let userAns = "";
        if (DictationManager.state.currentMode === 'scramble') {
            userAns = DictationManager.state.currentAnswerParts.join(' ');
        } else {
            const inputEl = document.getElementById('dictationInput');
            userAns = inputEl ? inputEl.value : "";
        }

        const result = DictationManager.checkAnswer(userAns);
        UIManager.showDictationFeedback(result.isCorrect, result.correctAnswer, result.retryCount);
    },

    revealDictationAnswer: function () {
        const correct = DictationManager.state.correctAnswer;
        UIManager.revealDictationAnswer(correct);
    },

    nextDictationQuestion: function () {
        // Reset state for next question
        DictationManager.state.currentAnswerParts = [];
        DictationManager.state.retryCount = 0;

        const hasNext = DictationManager.nextQuestion();
        if (hasNext) {
            App.renderDictationUI();
        } else {
            alert(appConfig.ui.messages.sessionComplete);
            App.closeDictation();
        }
    },

    closeDictation: function () {
        UIManager.closeDictationModal();
    },

    // --- Search ---
    search: function (query) {
        if (!query) return;
        const results = [];
        const q = query.toLowerCase();

        processedCourseData.forEach((cat, catIndex) => {
            cat.units.forEach((unit, unitIndex) => {
                unit.sentences.forEach((sent, sentIndex) => {
                    let priority = 0;

                    // 1. Target Text (Korean)
                    if (sent.targetText && sent.targetText.toLowerCase().includes(q)) priority = 2;

                    // 2. Source Text (Locales)
                    if (sent.locales) {
                        Object.values(sent.locales).forEach(loc => {
                            if (loc.sourceText && loc.sourceText.toLowerCase().includes(q)) priority = 2;
                            if (loc.segmentMeanings && loc.segmentMeanings.some(m => m.toLowerCase().includes(q))) priority = 1;
                        });
                    }
                    // Legacy SourceText
                    else if (sent.sourceText && sent.sourceText.toLowerCase().includes(q)) priority = 2;

                    // 3. Romanization (Segments or Legacy)
                    if (sent.segments) {
                        const romanFull = sent.segments.map(s => s.romanization).join(' ').toLowerCase();
                        const words = sent.segments.map(s => s.word).join(' ').toLowerCase();
                        if (romanFull.includes(q)) priority = 1;
                        if (words.includes(q)) priority = 2;
                    } else if (sent.roman && sent.roman.toLowerCase().includes(q)) {
                        priority = 1;
                    }

                    // 4. Meaning / Meta
                    if (sent.meta) {
                        if (sent.meta.topics && sent.meta.topics.some(t => t.toLowerCase().includes(q))) priority = 1;
                    } else if (sent.learningTarget) {
                        // Legacy Learning Target
                        const ltKo = sent.learningTarget.ko.toLowerCase();
                        const ltZh = sent.learningTarget.zh.toLowerCase();
                        if (ltKo.includes(q) || ltZh.includes(q)) priority = 2;
                    }

                    if (priority > 0) {
                        // Inject display data for result list if missing (for renderSearchResults)
                        const displaySent = { ...sent };

                        // Allow UI to render using current dataKeys even if result is mixed
                        // But easier to pre-fill 'sourceText' for the result item if it's missing (lazy fix for UI)
                        if (!displaySent.sourceText && displaySent.locales) {
                            // Use UserLang or fallback to any
                            const userLang = (typeof appConfig !== 'undefined' && appConfig.userLanguage) ? appConfig.userLanguage : 'zh-TW';
                            const loc = displaySent.locales[userLang] || Object.values(displaySent.locales)[0];
                            if (loc) {
                                displaySent.sourceText = loc.sourceText;
                            }
                        }

                        results.push({ ...displaySent, catIndex, unitIndex, sentIndex, priority });
                    }
                });
            });
        });

        // Sort by priority descending
        results.sort((a, b) => b.priority - a.priority);

        if (typeof UIManager !== 'undefined') {
            UIManager.renderSearchResults(results, query);
        }
    },

    closeSidebar: function () { UIManager.closeSidebar(); },
    openSettings: function () { UIManager.openSettings(); },
    closeSettings: function () { UIManager.closeSettings(); },

    resetProgress: function () {
        if (confirm(appConfig.ui.messages.resetWarning)) {
            if (typeof StorageManager !== 'undefined') {
                StorageManager.remove(StorageManager.KEYS.SRS_STATE);
                StorageManager.remove(StorageManager.KEYS.FAVORITES);
                StorageManager.remove(StorageManager.KEYS.LAST_POSITION); // Also reset position
            }
            alert(appConfig.ui.messages.resetSuccess);
            window.location.reload();
        }
    },

    handleBubbleClick: function (bubbleEl) {
        const slot = document.getElementById('dictationSlot');
        const bubbleArea = document.getElementById('dictationBubbles');
        const word = bubbleEl.dataset.word;

        // 1. First: Get starting position
        const firstRect = bubbleEl.getBoundingClientRect();

        if (bubbleEl.parentElement === bubbleArea) {
            slot.appendChild(bubbleEl);
            DictationManager.handleBubbleClick(word, true);
            // Play Audio (User Request: Only when moving Bottom -> Top)
            if (typeof AudioManager !== 'undefined') AudioManager.playText(word);
        } else {
            bubbleArea.appendChild(bubbleEl);
            DictationManager.handleBubbleClick(word, false);
        }

        // 2. Last: Get final position
        const lastRect = bubbleEl.getBoundingClientRect();

        // 3. Invert: Calculate change
        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;

        // Apply transform to put it back to start
        bubbleEl.style.transition = 'none';
        bubbleEl.style.transform = `translate(${deltaX}px, ${deltaY}px)`;

        // 4. Play: Force reflow and remove transform
        requestAnimationFrame(() => {
            // Force Layout
            bubbleEl.getBoundingClientRect();

            // Enable transition
            bubbleEl.style.transition = 'transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)';
            bubbleEl.style.transform = '';

            // Clean up transition after it ends
            const handler = () => {
                bubbleEl.style.transition = '';
                bubbleEl.removeEventListener('transitionend', handler);
            };
            bubbleEl.addEventListener('transitionend', handler);
        });
    },

    checkDictationAnswer: function () {
        let userAns = "";
        if (DictationManager.state.currentMode === 'scramble') {
            userAns = DictationManager.state.currentAnswerParts.join(' ');
        } else {
            const inputEl = document.getElementById('dictationInput');
            userAns = inputEl ? inputEl.value : "";
        }

        const result = DictationManager.checkAnswer(userAns);
        UIManager.showDictationFeedback(result.isCorrect, result.correctAnswer, result.retryCount);
    },

    revealDictationAnswer: function () {
        const correct = DictationManager.state.correctAnswer;
        UIManager.revealDictationAnswer(correct);
    },

    nextDictationQuestion: function () {
        // Reset state for next question
        DictationManager.state.currentAnswerParts = [];
        DictationManager.state.retryCount = 0;

        const hasNext = DictationManager.nextQuestion();
        if (hasNext) {
            App.renderDictationUI();
        } else {
            alert(appConfig.ui.messages.sessionComplete);
            App.closeDictation();
        }
    },

    closeDictation: function () {
        UIManager.closeDictationModal();
    },

    // --- Search ---
    search: function (query) {
        if (!query) return;
        const results = [];
        const q = query.toLowerCase();

        processedCourseData.forEach((cat, catIndex) => {
            cat.units.forEach((unit, unitIndex) => {
                unit.sentences.forEach((sent, sentIndex) => {
                    let priority = 0;

                    // 1. Target Text (Korean)
                    if (sent.targetText && sent.targetText.toLowerCase().includes(q)) priority = 2;

                    // 2. Source Text (Locales)
                    if (sent.locales) {
                        Object.values(sent.locales).forEach(loc => {
                            if (loc.sourceText && loc.sourceText.toLowerCase().includes(q)) priority = 2;
                            if (loc.segmentMeanings && loc.segmentMeanings.some(m => m.toLowerCase().includes(q))) priority = 1;
                        });
                    }
                    // Legacy SourceText
                    else if (sent.sourceText && sent.sourceText.toLowerCase().includes(q)) priority = 2;

                    // 3. Romanization (Segments or Legacy)
                    if (sent.segments) {
                        const romanFull = sent.segments.map(s => s.romanization).join(' ').toLowerCase();
                        const words = sent.segments.map(s => s.word).join(' ').toLowerCase();
                        if (romanFull.includes(q)) priority = 1;
                        if (words.includes(q)) priority = 2;
                    } else if (sent.roman && sent.roman.toLowerCase().includes(q)) {
                        priority = 1;
                    }

                    // 4. Meaning / Meta
                    if (sent.meta) {
                        if (sent.meta.topics && sent.meta.topics.some(t => t.toLowerCase().includes(q))) priority = 1;
                    } else if (sent.learningTarget) {
                        // Legacy Learning Target
                        const ltKo = sent.learningTarget.ko.toLowerCase();
                        const ltZh = sent.learningTarget.zh.toLowerCase();
                        if (ltKo.includes(q) || ltZh.includes(q)) priority = 2;
                    }

                    if (priority > 0) {
                        // Inject display data for result list if missing (for renderSearchResults)
                        const displaySent = { ...sent };

                        // Allow UI to render using current dataKeys even if result is mixed
                        // But easier to pre-fill 'sourceText' for the result item if it's missing (lazy fix for UI)
                        if (!displaySent.sourceText && displaySent.locales) {
                            // Use UserLang or fallback to any
                            const userLang = (typeof appConfig !== 'undefined' && appConfig.userLanguage) ? appConfig.userLanguage : 'zh-TW';
                            const loc = displaySent.locales[userLang] || Object.values(displaySent.locales)[0];
                            if (loc) {
                                displaySent.sourceText = loc.sourceText;
                            }
                        }

                        results.push({ ...displaySent, catIndex, unitIndex, sentIndex, priority });
                    }
                });
            });
        });

        // Sort by priority descending
        results.sort((a, b) => b.priority - a.priority);

        if (typeof UIManager !== 'undefined') {
            UIManager.renderSearchResults(results, query);
        }
    },

    // --- Loop Logic ---
    loopMode: 'off',
    updateNavLoopMode: function (prefix) {
        // Order: Off -> One (Single) -> All (Unit) -> Off
        if (this.loopMode === 'off') this.loopMode = 'one';
        else if (this.loopMode === 'one') this.loopMode = 'all';
        else this.loopMode = 'off';

        if (typeof UIManager !== 'undefined' && UIManager.populateLoopControls) {
            UIManager.populateLoopControls(prefix);
        }

        // Trigger generic "onLoopModeChanged" or similar if needed
        // For now, relies on AudioManager handling completion
    },

    // --- Shadowing Logic ---
    shadowingState: 'idle',
    toggleShadowing: function (prefix) {
        if (!this.shadowingState) this.shadowingState = 'idle';

        if (this.shadowingState === 'idle') {
            this.shadowingState = 'recording';
            if (typeof UIManager !== 'undefined') UIManager.updateShadowingUI('recording', prefix);
            if (typeof AudioManager !== 'undefined' && AudioManager.startRecording) {
                AudioManager.startRecording();
            } else {
                console.warn("AudioManager.startRecording not found");
            }
        } else if (this.shadowingState === 'recording') {
            this.shadowingState = 'processing';
            if (typeof UIManager !== 'undefined') UIManager.updateShadowingUI('processing', prefix);

            if (typeof AudioManager !== 'undefined' && AudioManager.stopRecording) {
                AudioManager.stopRecording((blob) => {
                    const audio = new Audio(URL.createObjectURL(blob));
                    audio.play();
                    audio.onended = () => {
                        this.shadowingState = 'idle';
                        if (typeof UIManager !== 'undefined') UIManager.updateShadowingUI('idle', prefix);
                    };
                });
            } else {
                setTimeout(() => {
                    this.shadowingState = 'idle';
                    if (typeof UIManager !== 'undefined') UIManager.updateShadowingUI('idle', prefix);
                }, 1000);
            }
        }
    },

    // Shared Render Function Delegate
    renderSentenceCard: function (container, data, config) {
        UIManager.renderSentenceCard(container, data, config);
    }
};
