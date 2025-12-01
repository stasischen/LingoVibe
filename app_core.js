// app_core.js - 應用程式核心邏輯與數據管理器

// ----------------------------------------------------
// I. 狀態與全域變數 (Global State)
// ----------------------------------------------------
let processedCourseData = [];
let voices = [];
let koreanDictionary = {};

// 頁面狀態
let currentCategoryIndex = 0;
let currentUnitIndex = 0;
let currentSentenceIndex = 0;
let currentModalText = ""; 
let currentSelectedWord = null; 

// 控制狀態
let currentRate = 0.9;
let navLoopMode = 'off';
let currentRepeatCount = 1; 
let currentPlayCount = 0;   
let autoPlayTimeout = null;
let visibility = { translation: true, roman: true, grammar: true };

// 錄音狀態
let mediaRecorder = null;
let audioChunks = [];
let userAudioBlob = null;
let userAudioUrl = null;
let isRecording = false;

// SVG Icons
const ICON_EYE_OPEN = '<svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>';
const ICON_EYE_CLOSED = '<svg viewBox="0 0 24 24"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg>';

// ----------------------------------------------------
// II. APP 核心物件 (App Shell Logic)
// ----------------------------------------------------
const App = {
    // A. 初始化與數據流
    async init(pageType, pageSpecificInit) {
        if (typeof appConfig === 'undefined' || typeof Utils === 'undefined') {
            alert("Error: Missing core files (config, utils)."); return;
        }

        await App.loadAllData(); 
        processedCourseData = Utils.consolidateCourseData(courseData);
        
        // 注入 Modal HTML (包含喇叭按鈕)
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
        const filesToLoad = appConfig.dataFiles;
        
        for (const file of filesToLoad) {
            try {
                await Utils.loadScript(file);
            } catch (e) {
                console.warn(`[WARNING] Content file skipped: ${file}.`, e);
            }
        }
        console.log("All content files loaded.");
    },

    // ✅ 修改：Modal HTML 模板 (加入喇叭按鈕)
    injectModalHTML: function() {
        // 檢查是否已存在，避免重複注入
        if (document.getElementById('deepDiveModal')) return;

        const modalHTML = `
        <div id="deepDiveModal" class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close-btn" onclick="App.closeDeepDive()">✕</button>
                <div class="result-area">
                    <div class="target-sentence" id="modalSentenceContainer"></div>
                    <div class="audio-controls">
                        <button class="play-main-btn" onclick="App.playModalAudio()">
                            <span>🔊 Play</span>
                        </button>
                    </div>
                    
                    <div id="modalWordCard" class="word-detail-card">
                        <div style="display: flex; align-items: center; margin-bottom: 8px;">
                            <span id="modalWordTitle" class="word-detail-title"></span>
                            <span id="modalWordReading" style="margin-left: 10px; color: var(--text-light);"></span>
                            
                            <button onclick="App.playSelectedWord()" style="margin-left: auto; background: none; border: none; cursor: pointer; font-size: 1.2em; color: var(--text);">🔊</button>
                        </div>
                        <div>
                            <span id="modalWordPos" class="word-detail-pos"></span>
                            <span id="modalWordMeaning" style="color: var(--text);"></span>
                        </div>
                    </div>
                    
                    <div class="grammar-section">
                        <div class="section-header">
                            <span class="grammar-title" id="modalLabelGrammar">Grammar</span>
                        </div>
                        <div class="grammar-content" id="modalGrammar"></div>
                    </div>
                    <div class="section-header"><span id="modalLabelTrans">Translation</span></div>
                    <div class="translation-text" id="modalTranslation"></div>
                    <div class="section-header"><span id="modalLabelRoman">Romanization</span></div>
                    <div class="romanization" id="modalRoman"></div>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    applyConfig: function(pageType) {
        document.title = appConfig.appTitle;
        const appTitleEl = document.getElementById('appTitle');
        if (appTitleEl) appTitleEl.textContent = appConfig.appTitle;
        
        const elLearn = document.getElementById('nav-text-learn');
        const elReview = document.getElementById('nav-text-review');
        const elSearch = document.getElementById('nav-text-search');
        if (elLearn) elLearn.textContent = appConfig.nav.footer.learn;
        if (elReview) elReview.textContent = appConfig.nav.footer.review;
        if (elSearch) elSearch.textContent = appConfig.nav.footer.search;
        
        // 確保 Modal 裡的標題也吃到設定
        const modalTrans = document.getElementById('modalLabelTrans');
        const modalRoman = document.getElementById('modalLabelRoman');
        const modalGrammar = document.getElementById('modalLabelGrammar');
        if (modalTrans) modalTrans.textContent = appConfig.headers.translation;
        if (modalRoman) modalRoman.textContent = appConfig.headers.roman;
        if (modalGrammar) modalGrammar.textContent = appConfig.headers.grammar;

        if (pageType === 'index' || pageType === 'review') {
             const prevBtn = document.getElementById('prevBtn');
             const nextBtn = document.getElementById('nextBtn');
             const progressText = document.getElementById('progressText');
             
             if (prevBtn) prevBtn.textContent = appConfig.nav.prev;
             if (nextBtn) nextBtn.textContent = appConfig.nav.next;
             if (progressText) progressText.textContent = appConfig.nav.progressPrefix;
        }
    },
    
    // B. 數據導航
    loadCategory: function(index, reset = true) {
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

    loadUnit: function(index, reset = true) {
        currentUnitIndex = index;
        if (reset) currentSentenceIndex = 0;
        const unit = processedCourseData[currentCategoryIndex].units[currentUnitIndex];
        document.getElementById('unitTitleDisplay').textContent = unit.title;
    },
    
    // C. 通用播放邏輯
    loadVoices: function() { voices = speechSynthesis.getVoices(); },

    playText: function(text, isSentence, options = {}) {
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
            utterance.onend = function() {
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
    
    playSelectedWord: function() {
        if (currentSelectedWord) App.playText(currentSelectedWord, false);
    },

    // D. 通用 UI 邏輯
    toggleThemeMain: function() { Utils.toggleTheme('themeBtn'); },

    showWordDetail: function(segment) {
        // 處理一般頁面 (index.html) 的單字卡
        const card = document.getElementById('wordDetailCard');
        if (card) {
            document.getElementById('detailWord').textContent = segment.word;
            document.getElementById('detailReading').textContent = `[${segment.reading}]`;
            document.getElementById('detailPos').textContent = segment.pos;
            document.getElementById('detailMeaning').textContent = segment.meaning;
            currentSelectedWord = segment.word;
            card.style.display = 'block';
        }
        App.playText(segment.word); 
    },

    updateVisibilityUI: function(visibilityState) {
        const setBlur = (id, isVisible) => { 
            const el = document.getElementById(id); 
            if (el) {
                if (isVisible) el.classList.remove('blurred'); else el.classList.add('blurred');
            }
        };
        const updateIcon = (id, isVisible) => { 
            const btn = document.getElementById(id); 
            if (btn) {
                btn.innerHTML = isVisible ? ICON_EYE_OPEN : ICON_EYE_CLOSED; 
                btn.style.opacity = isVisible ? '1' : '0.5'; 
            }
        };
        
        setBlur('translationText', visibilityState.translation);
        setBlur('romanizationText', visibilityState.roman);
        setBlur('grammarContent', visibilityState.grammar);
        updateIcon('btn-translation', visibilityState.translation);
        updateIcon('btn-roman', visibilityState.roman);
        updateIcon('btn-grammar', visibilityState.grammar);
    },

    // E. 錄音邏輯
    toggleRecording: async function() {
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
            } catch (err) { alert("無法存取麥克風 (需 HTTPS)。"); }
        } else {
            mediaRecorder.stop();
            isRecording = false;
            App.updateRecordBtnUI();
        }
    },
    
    playUserAudio: function() { if (userAudioUrl) new Audio(userAudioUrl).play(); },
    
    resetRecordingUI: function() {
        isRecording = false;
        userAudioUrl = null;
        const playBtn = document.getElementById('playUserBtn');
        if (playBtn) playBtn.disabled = true;
        App.updateRecordBtnUI();
    },
    
    updateRecordBtnUI: function() {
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

    // F. Modal Logic (中央化)
    openDeepDive: function(catIndex, unitIndex, sentIndex) {
        const data = processedCourseData[catIndex].units[unitIndex].sentences[sentIndex];
        currentModalText = data.targetText;

        document.getElementById('modalTranslation').textContent = data.sourceText;
        document.getElementById('modalRoman').textContent = data.roman;
        
        if (data.grammarNote) {
             document.getElementById('modalGrammar').innerHTML = `<b>${data.grammarNote.title}</b><br>${data.grammarNote.content}`;
        } else if (data.grammar) {
             document.getElementById('modalGrammar').innerHTML = data.grammar;
        }

        const container = document.getElementById('modalSentenceContainer');
        container.innerHTML = '';
        data.segments.forEach(segment => {
            const span = document.createElement('span');
            span.textContent = segment.word;
            span.className = 'interactive-word';
            span.onclick = function() {
                container.querySelectorAll('.interactive-word').forEach(el => el.classList.remove('active'));
                this.classList.add('active');
                App.showModalWordDetail(segment);
            };
            container.appendChild(span);
        });

        document.getElementById('modalWordCard').style.display = 'none';
        const modal = document.getElementById('deepDiveModal');
        modal.style.display = 'flex';
        setTimeout(() => { modal.classList.add('show'); }, 10);
    },

    closeDeepDive: function() {
        const modal = document.getElementById('deepDiveModal');
        modal.classList.remove('show');
        setTimeout(() => { modal.style.display = 'none'; }, 300);
        speechSynthesis.cancel();
    },

    playModalAudio: function() { App.playText(currentModalText); },

    // Modal 專用的單字詳情顯示邏輯
    showModalWordDetail: function(segment) {
        const card = document.getElementById('modalWordCard');
        if (!card) return; // 安全檢查
        
        document.getElementById('modalWordTitle').textContent = segment.word;
        document.getElementById('modalWordReading').textContent = `[${segment.reading}]`;
        document.getElementById('modalWordPos').textContent = segment.pos;
        document.getElementById('modalWordMeaning').textContent = segment.meaning;
        
        currentSelectedWord = segment.word; // 更新選中單字，供按鈕使用
        card.style.display = 'block';
        App.playText(segment.word);
    }
};