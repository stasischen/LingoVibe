// app_core.js - App Core Logic & Data Manager (v1.1 Phase 14) / 應用程式核心邏輯與數據管理器

// ----------------------------------------------------
// I. State & Global Variables / 狀態與全域變數
// ----------------------------------------------------
let processedCourseData = [];
let voices = [];
let koreanDictionary = {};

let currentCategoryIndex = 0;
let currentUnitIndex = 0;
let currentSentenceIndex = 0;
let currentModalText = "";
let currentSelectedWord = null;

let currentRate = 0.9;
let navLoopMode = 'off';
let currentRepeatCount = 1;
let currentPlayCount = 0;
let autoPlayTimeout = null;
let visibility = { translation: true, roman: true, grammar: true };

let mediaRecorder = null;
let audioChunks = [];
let userAudioBlob = null;
let userAudioUrl = null;
let isRecording = false;

// Dictation Game State / 組句練習狀態
let dictationState = {
    queue: [],
    currentIndex: 0,
    currentMode: 'scramble',
    isTranslationVisible: true,
    currentAnswerParts: [],
    correctAnswer: "",
    retryCount: 0
};

const ICON_EYE_OPEN = '<svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>';
const ICON_EYE_CLOSED = '<svg viewBox="0 0 24 24"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg>';

// ----------------------------------------------------
// II. APP Core Object / APP 核心物件
// ----------------------------------------------------
const App = {
    async init(pageType, pageSpecificInit) {
        if (typeof appConfig === 'undefined' || typeof Utils === 'undefined') {
            alert("Error: Missing core files (config, utils)."); return;
        }

        App.loadFont();

        await App.loadAllData();
        processedCourseData = Utils.consolidateCourseData(courseData);

        App.injectModalHTML();
        App.applyConfig(pageType);

        App.loadVoices();
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = App.loadVoices;
        }

        if (pageSpecificInit) {
            await pageSpecificInit();
        }

        const savedTheme = localStorage.getItem('theme') || 'light';
        const themeBtn = document.getElementById('themeBtn');
        if (themeBtn) themeBtn.textContent = savedTheme === 'dark' ? appConfig.theme.lightBtn : appConfig.theme.darkBtn;
    },

    async loadAllData() {
        if (!appConfig.dataFiles || typeof courseData === 'undefined') return;
        courseData.length = 0;
        for (const file of appConfig.dataFiles) {
            try { await Utils.loadScript(file); }
            catch (e) { console.warn(`[WARNING] Content file skipped: ${file}.`, e); }
        }
        console.log("All content files loaded.");
    },

    loadFont: function () {
        if (appConfig.font && appConfig.font.url) {
            const link = document.createElement('link');
            link.href = appConfig.font.url;
            link.rel = 'stylesheet';
            document.head.appendChild(link);
        }
    },

    injectModalHTML: function () {
        if (!document.getElementById('deepDiveModal')) {
            const deepDiveHTML = `
            <div id="deepDiveModal" class="modal-overlay">
                <div class="modal-content">
                    <button class="modal-close-btn" onclick="App.closeDeepDive()">✕</button>
                    <div id="modalCardContainer" class="result-area" style="min-height:auto; padding:0; box-shadow:none; border:none;"></div>
                </div>
            </div>`;
            document.body.insertAdjacentHTML('beforeend', deepDiveHTML);
        }

        if (!document.getElementById('settingsModal')) {
            const settingsHTML = `
            <div id="settingsModal" class="modal-overlay">
                <div class="modal-content" style="max-height: 80vh;">
                    <div class="settings-header">
                        <button class="modal-close-btn" style="position:static; width:32px; height:32px; font-size:16px;" onclick="App.closeSettings()">✕</button>
                    </div>
                    <div class="settings-branding">
                        <img src="icon.jpg" alt="Logo">
                        <span id="settingsAppTitle">LingoVibe</span>
                    </div>
                    <div class="settings-list">
                        <div class="settings-item">
                            <span class="settings-label" id="labelDarkMode">Dark Mode</span>
                            <label class="switch">
                                <input type="checkbox" id="darkModeToggle" onchange="App.toggleThemeMain()">
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                    <button class="danger-btn" onclick="App.resetProgress()" id="btnResetProgress">❌ Reset Progress</button>
                    <div class="version-info" id="versionInfo">Version 1.1</div>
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
            updateText('versionInfo', appConfig.ui.settings.version);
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

    loadCategory: function (index, reset = true) {
        currentCategoryIndex = index;
        const cat = processedCourseData[index];
        const unitSelect = document.getElementById('unitSelect');
        if (!unitSelect) return;
        unitSelect.innerHTML = '';
        cat.units.forEach((unit, uIndex) => {
            const option = document.createElement('option');
            option.value = uIndex;
            option.textContent = unit.title;
            unitSelect.appendChild(option);
        });
        if (reset) App.loadUnit(0);
    },

    loadUnit: function (index, reset = true) {
        currentUnitIndex = index;
        if (reset) currentSentenceIndex = 0;
        const unit = processedCourseData[currentCategoryIndex].units[currentUnitIndex];
        document.getElementById('unitTitleDisplay').textContent = unit.title;
    },

    loadVoices: function () { voices = speechSynthesis.getVoices(); },

    playText: function (text, isSentence, options = {}) {
        speechSynthesis.cancel();
        const rate = options.rate || currentRate;
        const loopMode = options.loopMode || 'off';
        const count = options.count || 1;
        const utterance = new SpeechSynthesisUtterance(text);
        const langCode = (typeof appConfig !== 'undefined') ? appConfig.ttsCode : 'ko-KR';
        const voice = voices.find(v => v.lang === langCode) || voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
        if (voice) utterance.voice = voice;
        utterance.lang = langCode;
        utterance.rate = rate;
        if (isSentence) {
            utterance.onend = function () {
                currentPlayCount++;
                if (currentPlayCount < count) {
                    autoPlayTimeout = setTimeout(() => { App.playText(text, true, options); }, 500);
                    return;
                }
                if (loopMode !== 'off' && typeof options.onLoopNext === 'function') {
                    autoPlayTimeout = setTimeout(options.onLoopNext, 1500);
                }
            };
        }
        speechSynthesis.speak(utterance);
    },

    playSelectedWord: function () { if (currentSelectedWord) App.playText(currentSelectedWord, false); },

    toggleThemeMain: function () {
        Utils.toggleTheme('themeBtn');
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) toggle.checked = isDark;
    },

    showWordDetail: function (segment) {
        const card = document.getElementById('modalWordCard');
        if (!card) return;
        document.getElementById('detailWord').textContent = segment.word;
        document.getElementById('detailReading').textContent = `[${segment.reading}]`;
        document.getElementById('detailPos').textContent = segment.pos;
        document.getElementById('detailMeaning').textContent = segment.meaning;
        currentSelectedWord = segment.word;
        card.style.display = 'block';
        App.playText(segment.word);
    },

    updateVisibilityUI: function (visibilityState) {
        const setBlur = (id, isVisible) => {
            const el = document.getElementById(id);
            if (el) { if (isVisible) el.classList.remove('blurred'); else el.classList.add('blurred'); }
        };
        const updateIcon = (id, isVisible) => {
            const btn = document.getElementById(id);
            if (btn) { btn.innerHTML = isVisible ? ICON_EYE_OPEN : ICON_EYE_CLOSED; btn.style.opacity = isVisible ? '1' : '0.5'; }
        };
        setBlur('translationText', visibilityState.translation);
        setBlur('romanizationText', visibilityState.roman);
        setBlur('grammarContent', visibilityState.grammar);
        updateIcon('btn-translation', visibilityState.translation);
        updateIcon('btn-roman', visibilityState.roman);
        updateIcon('btn-grammar', visibilityState.grammar);
    },

    toggleRecording: async function () {
        if (!isRecording) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorder = new MediaRecorder(stream);
                audioChunks = [];
                mediaRecorder.ondataavailable = event => audioChunks.push(event.data);
                mediaRecorder.onstop = () => {
                    userAudioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                    userAudioUrl = URL.createObjectURL(userAudioBlob);
                    const playBtn = document.getElementById('playUserBtn');
                    if (playBtn) playBtn.disabled = false;
                };
                mediaRecorder.start();
                isRecording = true;
                App.updateRecordBtnUI();
            } catch (err) {
                alert(appConfig.ui.messages.micError || "Microphone Access Error");
            }
        } else {
            mediaRecorder.stop();
            isRecording = false;
            App.updateRecordBtnUI();
        }
    },

    playUserAudio: function () { if (userAudioUrl) new Audio(userAudioUrl).play(); },

    resetRecordingUI: function () {
        isRecording = false;
        userAudioUrl = null;
        const playBtn = document.getElementById('playUserBtn');
        if (playBtn) playBtn.disabled = true;
        App.updateRecordBtnUI();
    },

    updateRecordBtnUI: function () {
        const btn = document.getElementById('recordBtn');
        const span = document.getElementById('recordText');
        if (!btn || !span) return;
        if (isRecording) {
            btn.classList.add('recording');
            span.textContent = appConfig.recording.stop;
        } else {
            btn.classList.remove('recording');
            span.textContent = appConfig.recording.start;
        }
    },

    openDeepDive: function (catIndex, unitIndex, sentIndex) {
        const data = processedCourseData[catIndex].units[unitIndex].sentences[sentIndex];
        const container = document.getElementById('modalCardContainer');

        // Render with specific config for modal
        App.renderSentenceCard(container, data, {
            prefix: 'modal',
            visibility: { translation: true, roman: true, grammar: true },
            showLoopControls: false,
            showShadowing: false, // Modal usually doesn't need shadowing, or we can enable it if requested
            isFav: Utils.isFavorite(Utils.generateCardId(catIndex, unitIndex, sentIndex)),
            onToggleFav: () => {
                const cardId = Utils.generateCardId(catIndex, unitIndex, sentIndex);
                const isFav = Utils.toggleFavorite(cardId);
                // We need to update the button in the modal AND the main view if it matches
                // The renderSentenceCard handles the modal button update via re-render or manual class toggle?
                // Actually renderSentenceCard creates the button but doesn't auto-update on click unless we tell it.
                // Let's just re-render the button or toggle class?
                // Simpler: toggle class on the button inside the modal.
                const btn = document.getElementById('modal-inlineFavBtn');
                if (btn) {
                    if (isFav) { btn.classList.add('active'); btn.textContent = "★"; }
                    else { btn.classList.remove('active'); btn.textContent = "☆"; }
                }
                // Also update main view if it's the same card
                if (catIndex === currentCategoryIndex && unitIndex === currentUnitIndex && sentIndex === currentSentenceIndex) {
                    if (typeof updateFavBtn === 'function') updateFavBtn(isFav);
                }
            }
        });

        const modal = document.getElementById('deepDiveModal');
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    closeDeepDive: function () {
        const modal = document.getElementById('deepDiveModal');
        modal.classList.remove('show');
        setTimeout(() => { modal.style.display = 'none'; }, 300);
        speechSynthesis.cancel();
    },

    // Removed playModalAudio and showModalWordDetail as they are no longer needed (handled by renderSentenceCard)

    openSettings: function () {
        const modal = document.getElementById('settingsModal');
        if (modal) {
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

    resetProgress: function () {
        if (confirm(appConfig.ui.messages.resetWarning)) {
            localStorage.removeItem(Utils.SRS_KEY);
            localStorage.removeItem(Utils.FAV_KEY);
            alert(appConfig.ui.messages.resetSuccess);
            window.location.reload();
        }
    },

    // --- v1.1 Phase 14: Sidebar Logic Restored / 側邊欄邏輯恢復 ---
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

    // --- Dictation Game Logic / 組句練習邏輯 ---

    startDictation: function (scope) {
        dictationState.queue = [];
        processedCourseData.forEach((category, catIndex) => {
            if (scope !== 'all' && scope !== 'favorites' && catIndex.toString() !== scope) return;
            category.units.forEach((unit, unitIndex) => {
                unit.sentences.forEach((sent, sentIndex) => {
                    const cardId = Utils.generateCardId(catIndex, unitIndex, sentIndex);
                    if (scope === 'favorites' && !Utils.isFavorite(cardId)) return;
                    dictationState.queue.push({
                        data: sent,
                        catIndex: catIndex,
                        unitIndex: unitIndex,
                        sentIndex: sentIndex
                    });
                });
            });
        });

        if (dictationState.queue.length === 0) {
            alert(appConfig.srs.noCards);
            return;
        }

        Utils.shuffleArray(dictationState.queue);
        dictationState.currentIndex = 0;
        dictationState.currentMode = 'scramble';
        dictationState.isTranslationVisible = true;

        App.renderDictationUI();

        const modal = document.getElementById('dictationModal');
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    renderDictationUI: function () {
        const item = dictationState.queue[dictationState.currentIndex];
        const data = item.data;
        dictationState.correctAnswer = data.targetText;
        dictationState.currentAnswerParts = [];
        dictationState.retryCount = 0;

        const btnEye = document.getElementById('btnDictationEye');
        const btnMode = document.getElementById('btnDictationMode');
        btnEye.textContent = dictationState.isTranslationVisible ? '👁️' : '🫣';
        btnMode.textContent = dictationState.currentMode === 'scramble' ? '🧩' : '⌨️';

        const blurClass = dictationState.isTranslationVisible ? '' : 'blurred-text';
        document.getElementById('dictationQuestion').innerHTML = `
            <div class="${blurClass}" style="margin-bottom:8px;">${data.sourceText}</div>
            <button onclick="App.playText('${data.targetText.replace(/'/g, "\\'")}')" style="background:none; border:none; font-size:24px; cursor:pointer;">🔊</button>
        `;

        const checkBtn = document.getElementById('btnCheckAnswer');
        checkBtn.textContent = appConfig.ui.dictation.checkBtn;
        checkBtn.className = 'dictation-btn-check';
        checkBtn.disabled = false;
        checkBtn.onclick = App.checkDictationAnswer;

        document.getElementById('btnShowAnswer').style.display = 'none';
        document.getElementById('dictationFeedbackArea').innerHTML = '';

        const oldDeepBtn = document.getElementById('btnDeepDiveDictation');
        if (oldDeepBtn) oldDeepBtn.remove();

        const bubbleArea = document.getElementById('dictationBubbles');
        const slotArea = document.getElementById('dictationAnswerArea');
        bubbleArea.innerHTML = '';

        if (dictationState.currentMode === 'scramble') {
            slotArea.innerHTML = '<div class="dictation-slot-area" id="dictationSlot"></div>';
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
            slotArea.innerHTML = `<input type="text" id="dictationInput" class="dictation-input" placeholder="Type here..." autocomplete="off">`;
            bubbleArea.innerHTML = '';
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

    toggleDictationMode: function () {
        dictationState.currentMode = (dictationState.currentMode === 'scramble') ? 'typing' : 'scramble';
        App.renderDictationUI();
    },

    toggleDictationTranslation: function () {
        dictationState.isTranslationVisible = !dictationState.isTranslationVisible;
        App.renderDictationUI();
    },

    handleBubbleClick: function (bubbleEl) {
        const slot = document.getElementById('dictationSlot');
        const bubbleArea = document.getElementById('dictationBubbles');

        if (bubbleEl.parentElement === bubbleArea) {
            slot.appendChild(bubbleEl);
            dictationState.currentAnswerParts.push(bubbleEl.dataset.word);
        } else {
            bubbleArea.appendChild(bubbleEl);
            const idx = dictationState.currentAnswerParts.indexOf(bubbleEl.dataset.word);
            if (idx > -1) dictationState.currentAnswerParts.splice(idx, 1);
        }
    },

    checkDictationAnswer: function () {
        let userAns = "";
        let inputEl = null;

        if (dictationState.currentMode === 'scramble') {
            userAns = dictationState.currentAnswerParts.join(' ');
        } else {
            inputEl = document.getElementById('dictationInput');
            userAns = inputEl ? inputEl.value : "";
        }

        const correct = dictationState.correctAnswer;
        const normUser = Utils.normalizeString(userAns);
        const normCorrect = Utils.normalizeString(correct);

        const slot = (dictationState.currentMode === 'scramble') ? document.getElementById('dictationSlot') : inputEl;
        const btn = document.getElementById('btnCheckAnswer');

        if (normUser === normCorrect) {
            if (slot) slot.classList.add('correct');
            btn.textContent = appConfig.ui.dictation.nextBtn;
            btn.className = 'dictation-btn-check correct-btn';
            btn.onclick = App.nextDictationQuestion;
            // v1.1 Phase 13: Removed voice feedback
            document.getElementById('btnShowAnswer').style.display = 'none';
            App.injectDeepDiveButton();
            App.injectLearningTarget();
        } else {
            if (slot) {
                slot.classList.add('wrong');
                setTimeout(() => slot.classList.remove('wrong'), 500);
            }
            btn.textContent = appConfig.ui.dictation.retryBtn;
            btn.className = 'dictation-btn-check wrong-btn';

            dictationState.retryCount++;
            if (dictationState.retryCount >= 3) {
                document.getElementById('btnShowAnswer').style.display = 'inline-block';
            }
        }
    },

    revealDictationAnswer: function () {
        const correct = dictationState.correctAnswer;

        if (dictationState.currentMode === 'scramble') {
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
        btn.onclick = App.nextDictationQuestion;

        document.getElementById('btnShowAnswer').style.display = 'none';
        App.injectDeepDiveButton();
        App.injectLearningTarget();
    },

    injectDeepDiveButton: function () {
        if (document.getElementById('btnDeepDiveDictation')) return;

        const item = dictationState.queue[dictationState.currentIndex];
        const btnHTML = `<button id="btnDeepDiveDictation" class="btn-deep-dive" 
            onclick="App.openDeepDive(${item.catIndex}, ${item.unitIndex}, ${item.sentIndex})">
            ${appConfig.ui.deepDiveBtn || "🔎 詳細學習"}
        </button>`;

        document.getElementById('dictationFooter').insertAdjacentHTML('afterbegin', btnHTML);
    },

    injectLearningTarget: function () {
        const item = dictationState.queue[dictationState.currentIndex];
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

    nextDictationQuestion: function () {
        dictationState.currentIndex++;
        if (dictationState.currentIndex >= dictationState.queue.length) {
            alert(appConfig.ui.messages.sessionComplete);
            App.closeDictation();
        } else {
            App.renderDictationUI();
        }
    },

    closeDictation: function () {
        const modal = document.getElementById('dictationModal');
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => { modal.style.display = 'none'; }, 300);
        }
    },

    // --- Refactoring Step 1: Shared Render Function ---
    renderSentenceCard: function (container, data, config = {}) {
        const { prefix = '', showLoopControls = false, showShadowing = false, initialVisibility } = config;
        const p = prefix ? prefix + '-' : '';
        const id = (name) => p + name;

        if (initialVisibility) {
            Object.assign(visibility, initialVisibility);
        }

        // Helper for visibility class
        const getBlurClass = (key) => visibility[key] ? '' : 'blurred';
        const getEyeIcon = (key) => visibility[key] ? ICON_EYE_OPEN : ICON_EYE_CLOSED;

        // 1. Build HTML Structure
        let html = `
            <div class="target-sentence-container">
                <div class="target-sentence" id="${id('sentenceContainer')}"></div>
            </div>

            <div class="audio-controls">
                <!-- Play button removed -->
                ${showLoopControls ? `
                <div class="repeat-control">
                    <span style="color: var(--text-light); font-size: 14px;">🔁</span>
                    <select id="${id('repeatCountSelect')}" class="loop-select" onchange="updateRepeatCount()"></select>
                </div>
                <div class="nav-loop-control">
                    <span style="color: var(--text-light); font-size: 14px;">🔄</span>
                    <select id="${id('navLoopSelect')}" class="loop-select" onchange="updateNavLoopMode()"></select>
                </div>` : ''}
            </div>

            ${showShadowing ? `
            <div class="shadowing-area">
                <button id="${id('recordBtn')}" class="record-btn" onclick="App.toggleRecording()">
                    <span class="mic-icon">🎤</span>
                    <span id="${id('recordText')}">${appConfig.recording.start}</span>
                </button>
                <button id="${id('playUserBtn')}" class="play-user-btn" onclick="App.playUserAudio()" disabled>
                    <span class="play-icon">▶️</span>
                    <span id="${id('playUserText')}">${appConfig.audio.playUser}</span>
                </button>
            </div>` : ''}

            <div id="${id('wordDetailCard')}" class="word-detail-card">
                <div style="display: flex; align-items: center; margin-bottom: 8px;">
                    <span id="${id('detailWord')}" class="word-detail-title"></span>
                    <span id="${id('detailReading')}" style="margin-left: 10px; color: var(--text-light);"></span>
                    <button id="${id('playWordBtn')}" style="margin-left: auto; background: none; border: none; cursor: pointer; font-size: 1.2em; color: var(--text);">🔊</button>
                </div>
                <div>
                    <span id="${id('detailPos')}" class="word-detail-pos"></span>
                    <span id="${id('detailMeaning')}" style="color: var(--text);"></span>
                </div>
            </div>

            <div class="grammar-section">
                <div class="section-header">
                    <span class="grammar-title" id="${id('label-grammar')}">${appConfig.headers.grammar}</span>
                    <button class="toggle-btn" id="${id('btn-grammar')}">${getEyeIcon('grammar')}</button>
                </div>
                <div class="grammar-content ${getBlurClass('grammar')}" id="${id('grammarContent')}"></div>
            </div>

            <div class="section-header">
                <span id="${id('label-translation')}">${appConfig.headers.translation}</span>
                <button class="toggle-btn" id="${id('btn-translation')}">${getEyeIcon('translation')}</button>
            </div>
            <div class="translation-text ${getBlurClass('translation')}" id="${id('translationText')}"></div>

            <div class="section-header" id="${id('romanization-header')}">
                <span id="${id('label-roman')}">${appConfig.headers.roman}</span>
                <button class="toggle-btn" id="${id('btn-roman')}">${getEyeIcon('roman')}</button>
            </div>
            <div class="romanization ${getBlurClass('roman')}" id="${id('romanizationText')}"></div>
        `;

        container.innerHTML = html;

        // 2. Populate Data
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

        // 3. Render Sentence Segments & Buttons
        const sentContainer = document.getElementById(id('sentenceContainer'));

        // Star Button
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
            starBtn.textContent = "★";
        } else {
            starBtn.textContent = "☆";
        }
        sentContainer.appendChild(starBtn);

        // Segments
        data.segments.forEach(segment => {
            const span = document.createElement('span');
            span.textContent = segment.word;
            span.className = 'interactive-word';
            span.onclick = function () {
                container.querySelectorAll('.interactive-word').forEach(el => el.classList.remove('active'));
                this.classList.add('active');

                // Show Detail
                const card = document.getElementById(id('wordDetailCard'));
                document.getElementById(id('detailWord')).textContent = segment.word;
                document.getElementById(id('detailReading')).textContent = `[${segment.reading}]`;
                document.getElementById(id('detailPos')).textContent = segment.pos;
                document.getElementById(id('detailMeaning')).textContent = segment.meaning;
                card.style.display = 'block';

                // Play Word
                App.playText(segment.word);
            };
            sentContainer.appendChild(span);
        });

        // Speaker Button
        const speakerBtn = document.createElement('button');
        speakerBtn.innerHTML = '🔊';
        speakerBtn.className = 'inline-audio-btn';
        speakerBtn.style.marginLeft = '10px';
        speakerBtn.style.border = 'none';
        speakerBtn.style.background = 'none';
        speakerBtn.style.cursor = 'pointer';
        speakerBtn.style.fontSize = '20px';
        speakerBtn.onclick = (e) => {
            e.stopPropagation();
            App.playText(data.targetText);
        };
        sentContainer.appendChild(speakerBtn);

        // 4. Bind Events (Toggles)
        const toggle = (key) => {
            visibility[key] = !visibility[key];
            // Update UI
            const el = document.getElementById(id(key === 'grammar' ? 'grammarContent' : key + 'Text'));
            const btn = document.getElementById(id('btn-' + key));
            if (el) { if (visibility[key]) el.classList.remove('blurred'); else el.classList.add('blurred'); }
            if (btn) { btn.innerHTML = visibility[key] ? ICON_EYE_OPEN : ICON_EYE_CLOSED; btn.style.opacity = visibility[key] ? '1' : '0.5'; }

            if (config.onToggleVis) config.onToggleVis(key, visibility[key]);
        };

        document.getElementById(id('btn-translation')).onclick = () => toggle('translation');
        document.getElementById(id('btn-roman')).onclick = () => toggle('roman');
        document.getElementById(id('btn-grammar')).onclick = () => toggle('grammar');

        // Bind Word Card Audio
        document.getElementById(id('playWordBtn')).onclick = () => {
            const word = document.getElementById(id('detailWord')).textContent;
            if (word) App.playText(word);
        };

        // Bind Shadowing Events (if shown)
        if (showShadowing) {
            const recBtn = document.getElementById(id('recordBtn'));
            const playUserBtn = document.getElementById(id('playUserBtn'));
            if (recBtn) recBtn.onclick = App.toggleRecording;
            if (playUserBtn) playUserBtn.onclick = App.playUserAudio;
        }

        // Hide detail card initially
        document.getElementById(id('wordDetailCard')).style.display = 'none';
    }
};
