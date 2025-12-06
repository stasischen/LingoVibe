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
        processedCourseData = Utils.consolidateCourseData(courseData);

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

        console.log("Loading content from manifest...", appConfig.contentManifest);

        for (const file of appConfig.contentManifest) {
            try {
                const response = await fetch(file);
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();

                // Add filename metadata for debugging
                data.metadata = { sourceFile: file };

                rawItems.push(data);
            } catch (e) {
                console.warn(`[WARNING] Content file failed to load: ${file}.`, e);
            }
        }

        // Consolidate: Convert flat list of items into structured Course -> Unit -> Sentence hierarchy
        // Note: Utils.consolidateCourseData might need adjustment if it expects the old format.
        // For now, we assume rawItems is an array of Sentence Objects.
        // We need to check if Utils.consolidateCourseData can handle this or if we need to pre-process.
        // Old format: courseData.push({...}); where courseData was a flat array.
        // So passing rawItems (flat array) to consolidateCourseData should work if the objects inside are compatible.

        // However, the new Schema has 'locales' which the old Utils might not expect, but it shouldn't crash it.
        // The critical part is 'learningTarget' (used for grouping).
        // Our new schema doesn't strictly have 'learningTarget' in the root, it has 'meta'.
        // We might need to map 'meta' to 'learningTarget' for compatibility or update Utils.

        // For Phase 2 compatibility, let's map new fields to old structure in memory if needed,
        // OR update Utils.js.
        // Let's assume we update Utils.js later or now. 
        // For this step, we just load.

        processedCourseData = Utils.consolidateCourseData(rawItems);
        console.log("All content files loaded and consolidated.", processedCourseData);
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
        if (typeof AudioManager !== 'undefined') {
            const newMode = AudioManager.toggleLoopMode();

            // Update UI
            if (typeof UIManager !== 'undefined') {
                UIManager.populateLoopControls(prefix);
            }

            if (newMode !== 'off') {
                if (prefix === 'modal') {
                    App.playModalSentence();
                } else {
                    if (typeof CardManager !== 'undefined') CardManager.playCurrentAudio();
                }
            } else {
                AudioManager.stopPlayback();
            }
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

    // --- Deep Dive ---
    openDeepDive: function (catIndex, unitIndex, sentIndex) {
        const data = processedCourseData[catIndex].units[unitIndex].sentences[sentIndex];



        const container = document.getElementById('modalCardContainer');

        App.currentModalData = data;

        UIManager.renderSentenceCard(container, data, {
            prefix: 'modal',
            initialVisibility: {
                translation: (typeof StorageManager !== 'undefined') ? StorageManager.getVisibility('translation') : true,
                roman: (typeof StorageManager !== 'undefined') ? StorageManager.getVisibility('roman') : true,
                grammar: (typeof StorageManager !== 'undefined') ? StorageManager.getVisibility('grammar') : true
            },
            showLoopControls: true,
            showShadowing: true,
            isFav: Utils.isFavorite(Utils.generateCardId(catIndex, unitIndex, sentIndex)),
            onToggleFav: () => {
                const cardId = Utils.generateCardId(catIndex, unitIndex, sentIndex);
                const isFav = Utils.toggleFavorite(cardId);
                const btn = document.getElementById('modal-inlineFavBtn');
                if (btn) {
                    if (isFav) { btn.classList.add('active'); btn.innerHTML = appConfig.icons.star; }
                    else { btn.classList.remove('active'); btn.innerHTML = appConfig.icons.starOutline; }
                }
                if (typeof CardManager !== 'undefined' &&
                    catIndex === CardManager.state.categoryIndex &&
                    unitIndex === CardManager.state.unitIndex &&
                    sentIndex === CardManager.state.sentenceIndex) {
                    CardManager.updateFavBtnUI(isFav);
                }
            }
        });

        const modal = document.getElementById('deepDiveModal');
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    closeDeepDive: function () { UIManager.closeDeepDive(); },

    // --- Dictation Game ---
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
                    const ltKo = sent.learningTarget ? sent.learningTarget.ko.toLowerCase() : '';
                    const ltZh = sent.learningTarget ? sent.learningTarget.zh.toLowerCase() : '';

                    let priority = 0;
                    if (ltKo.includes(q) || ltZh.includes(q)) {
                        priority = 2;
                    } else if (sent.targetText.toLowerCase().includes(q) ||
                        sent.sourceText.toLowerCase().includes(q) ||
                        (sent.roman && sent.roman.toLowerCase().includes(q))) {
                        priority = 1;
                    }

                    if (priority > 0) {
                        results.push({ ...sent, catIndex, unitIndex, sentIndex, priority });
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

    // Shared Render Function Delegate
    renderSentenceCard: function (container, data, config) {
        UIManager.renderSentenceCard(container, data, config);
    }
};
