// card_manager.js - Card Navigation & State Management (v1.1.4F)

const CardManager = {
    state: {
        categoryIndex: 0,
        unitIndex: 0,
        sentenceIndex: 0,
        // mode: 'browse' // Future expansion
    },

    init: function () {
        // Initial setup if needed
    },

    // --- Navigation ---

    loadCategory: function (index) {
        this.state.categoryIndex = index;
        const cat = processedCourseData[index];

        // Update Unit Select DOM (This part is slightly UI coupled, but keeps logic here)
        const unitSelect = document.getElementById('unitSelect');
        if (unitSelect) {
            unitSelect.innerHTML = '';
            cat.units.forEach((unit, uIndex) => {
                const option = document.createElement('option');
                option.value = uIndex;
                option.textContent = unit.title;
                unitSelect.appendChild(option);
            });
        }

        // Default to first unit
        this.loadUnit(0);
    },

    loadUnit: function (index) {
        this.state.unitIndex = index;
        this.state.sentenceIndex = 0; // Reset to first sentence

        const unit = this.getCurrentUnit();
        const titleEl = document.getElementById('unitTitleDisplay');
        if (titleEl) titleEl.textContent = unit.title;

        // Update Select Dropdown UI to match state (if changed programmatically)
        const unitSelect = document.getElementById('unitSelect');
        if (unitSelect) unitSelect.value = index;

        this.renderCurrentCard();
    },

    nextCard: function () {
        this.changeCard(1);
    },

    prevCard: function () {
        this.changeCard(-1);
    },

    changeCard: function (direction, stopAudio = true) {
        if (stopAudio && typeof AudioManager !== 'undefined') AudioManager.stopPlayback();
        if (typeof AudioManager !== 'undefined' && AudioManager.isRecording) AudioManager.stopRecording();

        const unit = this.getCurrentUnit();
        let nextIndex = this.state.sentenceIndex + direction;

        if (nextIndex < 0) nextIndex = 0;
        if (nextIndex >= unit.sentences.length) nextIndex = unit.sentences.length - 1;

        this.state.sentenceIndex = nextIndex;
        this.renderCurrentCard();
    },

    // --- Data Access ---

    getCurrentCategory: function () {
        return processedCourseData[this.state.categoryIndex];
    },

    getCurrentUnit: function () {
        return this.getCurrentCategory().units[this.state.unitIndex];
    },

    getCurrentSentence: function () {
        return this.getCurrentUnit().sentences[this.state.sentenceIndex];
    },

    // --- Rendering ---

    renderCurrentCard: function () {
        const unit = this.getCurrentUnit();
        const data = this.getCurrentSentence();
        const currentIndex = this.state.sentenceIndex;
        const total = unit.sentences.length;

        // Update Progress UI
        const currentNumEl = document.getElementById('currentNum');
        const totalNumEl = document.getElementById('totalNum');
        if (currentNumEl) currentNumEl.textContent = currentIndex + 1;
        if (totalNumEl) totalNumEl.textContent = total;

        // Update Buttons State
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex === total - 1;

        // Render Card
        const container = document.querySelector('.result-area');
        if (!container) return;

        // Load saved visibility preferences
        const savedVis = {
            translation: localStorage.getItem('trans_visible') !== 'false',
            roman: localStorage.getItem('romaji_visible') !== 'false',
            grammar: localStorage.getItem('vis_grammar') !== 'false'
        };

        const cardId = Utils.generateCardId(this.state.categoryIndex, this.state.unitIndex, currentIndex);

        UIManager.renderSentenceCard(container, data, {
            prefix: '',
            showLoopControls: true,
            showShadowing: true,
            initialVisibility: savedVis,
            isFav: Utils.isFavorite(cardId),
            onToggleVis: (key, val) => {
                if (key === 'translation') localStorage.setItem('trans_visible', val);
                else if (key === 'roman') localStorage.setItem('romaji_visible', val);
                else localStorage.setItem('vis_' + key, val);
            },
            onToggleFav: () => {
                this.toggleFavorite();
            }
        });

        if (typeof App !== 'undefined' && typeof App.resetShadowing === 'function') App.resetShadowing();
        this.updateFavBtnUI(Utils.isFavorite(cardId));
    },

    // --- Actions ---

    toggleFavorite: function () {
        const cardId = Utils.generateCardId(this.state.categoryIndex, this.state.unitIndex, this.state.sentenceIndex);
        const isFav = Utils.toggleFavorite(cardId);
        this.updateFavBtnUI(isFav);
    },

    updateFavBtnUI: function (isFav) {
        const btn = document.getElementById('favBtn');
        const inlineBtn = document.getElementById('inlineFavBtn');
        const update = (el) => {
            if (!el) return;
            if (isFav) {
                el.classList.add('active');
                el.innerHTML = (typeof appConfig !== 'undefined' && appConfig.icons) ? appConfig.icons.star : "★";
            } else {
                el.classList.remove('active');
                el.innerHTML = (typeof appConfig !== 'undefined' && appConfig.icons) ? appConfig.icons.starOutline : "☆";
            }
        };
        update(btn);
        update(inlineBtn);
    },

    playCurrentAudio: function () {
        const data = this.getCurrentSentence();
        const text = data.targetText;

        if (typeof AudioManager !== 'undefined') AudioManager.currentPlayCount = 0;

        const loopCallback = () => {
            if (AudioManager.navLoopMode === 'one') {
                AudioManager.currentPlayCount = 0;
                this.playCurrentAudio();
            } else if (AudioManager.navLoopMode === 'unit') {
                const unit = this.getCurrentUnit();
                if (this.state.sentenceIndex >= unit.sentences.length - 1) {
                    this.state.sentenceIndex = 0;
                    this.renderCurrentCard();
                } else {
                    this.changeCard(1, false);
                }
                setTimeout(() => this.playCurrentAudio(), 300);
            }
        };

        if (typeof AudioManager !== 'undefined') {
            AudioManager.playText(text, true, {
                rate: AudioManager.currentRate,
                count: AudioManager.currentRepeatCount,
                loopMode: AudioManager.navLoopMode,
                onLoopNext: loopCallback
            });
        }
    }
};
