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
        if (!processedCourseData || processedCourseData.length === 0) return;

        // Safety check index
        if (index < 0 || index >= processedCourseData.length) index = 0;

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

        // Default to first unit, unless explicit sentence index is set (e.g. restoration)
        if (this.state.categoryIndex !== index) {
            // Only reset if actually changing category (protection)
            this.loadUnit(0);
        } else {
            this.loadUnit(0);
        }
    },

    // New Helper: Restore State
    restoreLastPosition: function () {
        if (typeof StorageManager === 'undefined') return;

        // Safety: If no data loaded (e.g. fetch error on file://), stop here.
        if (!processedCourseData || processedCourseData.length === 0) {
            console.warn("No course data loaded. Navigation disabled.");
            return;
        }

        const lastPos = StorageManager.getLastPosition();
        if (lastPos && processedCourseData[lastPos.category]) {
            console.log("Restoring last position:", lastPos);
            this.state.categoryIndex = lastPos.category;

            // Sync UI: Category Select
            const catSelect = document.getElementById('categorySelect');
            if (catSelect) catSelect.value = this.state.categoryIndex;

            // Re-render Unit Select if needed (Edge case: init sequence)
            const unitSelect = document.getElementById('unitSelect');
            if (unitSelect) { // Re-populate based on category
                const cat = processedCourseData[this.state.categoryIndex];
                unitSelect.innerHTML = '';
                cat.units.forEach((unit, uIndex) => {
                    const option = document.createElement('option');
                    option.value = uIndex;
                    option.textContent = unit.title;
                    unitSelect.appendChild(option);
                });
            }

            this.state.unitIndex = lastPos.unit;
            // Pass sentence index explicitly to loadUnit
            this.loadUnit(this.state.unitIndex, lastPos.sentence);
        } else {
            this.loadCategory(0); // Default start
        }
    },

    loadUnit: function (index, sentenceIndex = 0) {
        if (!processedCourseData || processedCourseData.length === 0) return;

        this.state.unitIndex = index;
        this.state.sentenceIndex = sentenceIndex;

        const unitSelect = document.getElementById('unitSelect');
        if (unitSelect) unitSelect.value = index;

        // check bounds
        const unit = this.getCurrentUnit();
        if (!unit) return; // Safety

        if (this.state.sentenceIndex >= unit.sentences.length) {
            this.state.sentenceIndex = 0;
        }

        this.renderCurrentCard();

        // Save state (auto-save on unit change)
        if (typeof StorageManager !== 'undefined') {
            StorageManager.saveLastPosition(this.state.categoryIndex, this.state.unitIndex, this.state.sentenceIndex);
        }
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

        // Save State
        if (typeof StorageManager !== 'undefined') {
            StorageManager.saveLastPosition(this.state.categoryIndex, this.state.unitIndex, this.state.sentenceIndex);
        }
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
            translation: (typeof StorageManager !== 'undefined') ? StorageManager.getVisibility('translation') : true,
            roman: (typeof StorageManager !== 'undefined') ? StorageManager.getVisibility('roman') : true,
            grammar: (typeof StorageManager !== 'undefined') ? StorageManager.getVisibility('grammar') : true
        };

        const cardId = Utils.generateCardId(this.state.categoryIndex, this.state.unitIndex, currentIndex);

        UIManager.renderSentenceCard(container, data, {
            prefix: '',
            showLoopControls: true,
            showShadowing: true,
            initialVisibility: savedVis,
            isFav: Utils.isFavorite(cardId),
            onToggleVis: (key, val) => {
                if (typeof StorageManager !== 'undefined') StorageManager.saveVisibility(key, val);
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
            // Use App.loopMode as the source of truth, fallback to AudioManager.navLoopMode
            const loopMode = (typeof App !== 'undefined' && App.loopMode) ? App.loopMode :
                (typeof AudioManager !== 'undefined' ? AudioManager.navLoopMode : 'off');

            console.log("[CardManager] Loop callback triggered. Mode:", loopMode);

            if (loopMode === 'one') {
                AudioManager.currentPlayCount = 0;
                this.playCurrentAudio();
            } else if (loopMode === 'unit' || loopMode === 'all') {
                const unit = this.getCurrentUnit();
                if (this.state.sentenceIndex >= unit.sentences.length - 1) {
                    console.log("[CardManager] At last sentence, looping back to first");
                    this.state.sentenceIndex = 0;
                    this.renderCurrentCard();
                } else {
                    this.changeCard(1, false);
                }
                setTimeout(() => this.playCurrentAudio(), 800);
            }
        };

        if (typeof AudioManager !== 'undefined') {
            const audioPath = data.audio || text;
            AudioManager.playText(audioPath, true, {
                rate: AudioManager.currentRate,
                count: AudioManager.currentRepeatCount,
                fallbackText: text,
                onLoopNext: loopCallback
            });
        }
    }
};
