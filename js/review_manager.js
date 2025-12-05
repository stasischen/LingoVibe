// review_manager.js - SRS Review Logic & Queue Management (v1.1.4F)

const ReviewManager = {
    state: {
        reviewQueue: [],
        currentCardIndex: 0,
        isFlipped: false,
        scope: 'all' // 'all', 'favorites', or categoryIndex
    },

    init: function () {
        this.initUI();
        this.refreshDashboard();

        // Setup Swipe
        Utils.enableSwipe(null, null, null,
            () => this.flipCard(),
            () => {
                if (this.state.isFlipped) {
                    this.unflipCard();
                }
            }
        );
    },

    initUI: function () {
        const select = document.getElementById('reviewScopeSelect');
        if (!select) return;

        select.innerHTML = '';
        const allLabel = (typeof appConfig !== 'undefined' && appConfig.srs.scopeAll) ? appConfig.srs.scopeAll : "📚 所有已學卡片 (All Master)";
        const favLabel = (typeof appConfig !== 'undefined' && appConfig.srs.scopeFavorites) ? appConfig.srs.scopeFavorites : "⭐ 我的收藏 (Favorites)";
        const catPrefix = (typeof appConfig !== 'undefined' && appConfig.srs.scopeCategoryPrefix) ? appConfig.srs.scopeCategoryPrefix : "📂 ";

        select.innerHTML += `<option value="all">${allLabel}</option>`;
        select.innerHTML += `<option value="favorites">${favLabel}</option>`;

        processedCourseData.forEach((cat, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `${catPrefix}${cat.category}`;
            select.appendChild(option);
        });

        // Load Config Texts
        if (typeof appConfig !== 'undefined') {
            const setText = (id, txt) => {
                const el = document.getElementById(id);
                if (el && txt) el.textContent = txt;
            };

            setText('scopeLabel', appConfig.srs.scopeLabel);
            setText('dashboardTitle', appConfig.srs.dashboardTitle);
            setText('progressTitle', appConfig.srs.progressTitle);
            setText('startReviewBtn', appConfig.srs.startBtn);
            setText('startDictationBtn', appConfig.ui.dictation.title);
            setText('noCardsMsg', appConfig.srs.noCards);
            setText('showAnswerBtn', appConfig.srs.showAnswerBtn);

            // Legend
            if (appConfig.srs.legend) {
                setText('legendMastered', appConfig.srs.legend.mastered);
                setText('legendReview', appConfig.srs.legend.review);
                setText('legendLearning', appConfig.srs.legend.learning);
                setText('legendNew', appConfig.srs.legend.new);
            }

            const grades = appConfig.srs.grades;
            const buttons = document.querySelectorAll('.grade-btn');
            [1, 2, 3, 4].forEach((gradeNum, index) => {
                const btn = buttons[index];
                if (btn && grades[gradeNum]) {
                    btn.innerHTML = `${gradeNum} <span>${grades[gradeNum].label}</span>`;
                    btn.style.backgroundColor = grades[gradeNum].color;
                }
            });
        }
    },

    // --- Dashboard Logic ---

    refreshDashboard: function () {
        const select = document.getElementById('reviewScopeSelect');
        if (select) ReviewManager.state.scope = select.value;

        ReviewManager.calculateDueCards();
        ReviewManager.renderStats();
    },

    calculateDueCards: function () {
        const scope = ReviewManager.state.scope;
        const now = Date.now();
        ReviewManager.state.reviewQueue = [];

        processedCourseData.forEach((category, catIndex) => {
            if (scope !== 'all' && scope !== 'favorites' && catIndex.toString() !== scope) return;

            category.units.forEach((unit, unitIndex) => {
                unit.sentences.forEach((sent, sentIndex) => {
                    const cardId = Utils.generateCardId(catIndex, unitIndex, sentIndex);

                    if (scope === 'favorites') {
                        if (Utils.isFavorite(cardId)) {
                            const state = Utils.getCardState(cardId);
                            this.state.reviewQueue.push({ id: cardId, data: sent, state: state, catIndex, unitIndex, sentIndex });
                        }
                        return;
                    }

                    const state = Utils.getCardState(cardId);
                    if (state.status === 'NEW' || state.status === 'RELEARNING' || state.dueDate <= now) {
                        this.state.reviewQueue.push({
                            id: cardId,
                            data: sent, state: state, catIndex, unitIndex, sentIndex
                        });
                    }
                });
            });
        });

        const dueCountEl = document.getElementById('dueCountDisplay');
        if (dueCountEl) dueCountEl.textContent = this.state.reviewQueue.length;

        const startBtn = document.getElementById('startReviewBtn');
        const startDictBtn = document.getElementById('startDictationBtn');
        const msg = document.getElementById('noCardsMsg');

        if (this.state.reviewQueue.length > 0) {
            if (startBtn) startBtn.style.display = 'block';
            if (startDictBtn) startDictBtn.style.display = 'block';
            if (msg) msg.style.display = 'none';
        } else {
            if (startBtn) startBtn.style.display = 'none';
            if (startDictBtn) startDictBtn.style.display = 'none';
            if (msg) {
                msg.style.display = 'block';
                msg.textContent = appConfig.srs.noCards;
            }
        }
    },

    renderStats: function () {
        const scope = this.state.scope;
        let totalCards = 0;
        let counts = { new: 0, learning: 0, review: 0, mastered: 0 };

        processedCourseData.forEach((category, catIndex) => {
            if (scope !== 'all' && scope !== 'favorites' && catIndex.toString() !== scope) return;

            category.units.forEach((unit, unitIndex) => {
                unit.sentences.forEach((sent, sentIndex) => {
                    const cardId = Utils.generateCardId(catIndex, unitIndex, sentIndex);
                    if (scope === 'favorites' && !Utils.isFavorite(cardId)) return;

                    totalCards++;
                    const state = Utils.getCardState(cardId);

                    if (state.status === 'NEW') counts.new++;
                    else if (state.interval > 21) counts.mastered++;
                    else if (state.status === 'REVIEW') counts.review++;
                    else counts.learning++;
                });
            });
        });

        const setWidth = (id, pct) => {
            const el = document.getElementById(id);
            if (el) el.style.width = pct + '%';
        };
        const setText = (id, txt) => {
            const el = document.getElementById(id);
            if (el) el.textContent = txt;
        };

        const totalLabel = (typeof appConfig !== 'undefined' && appConfig.srs.totalLabel) ? appConfig.srs.totalLabel : 'Total';
        setText('totalCardsDisplay', `${totalLabel}: ${totalCards}`);
        setText('countMastered', counts.mastered);
        setText('countReview', counts.review);
        setText('countLearning', counts.learning);
        setText('countNew', counts.new);

        if (totalCards > 0) {
            setWidth('barMastered', (counts.mastered / totalCards) * 100);
            setWidth('barReview', (counts.review / totalCards) * 100);
            setWidth('barLearning', (counts.learning / totalCards) * 100);
        } else {
            setWidth('barMastered', 0);
            setWidth('barReview', 0);
            setWidth('barLearning', 0);
        }
    },

    // --- Session Logic ---

    startSession: function () {
        if (this.state.reviewQueue.length === 0) return;

        // Shuffle
        this.state.reviewQueue.sort(() => Math.random() - 0.5);

        document.getElementById('dashboardView').style.display = 'none';
        document.getElementById('reviewView').style.display = 'flex';

        const showAnswerBtn = document.getElementById('showAnswerBtn');
        if (showAnswerBtn) showAnswerBtn.style.display = 'block';

        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) settingsBtn.style.display = 'none';

        const exitBtn = document.getElementById('exitSessionBtn');
        if (exitBtn) exitBtn.style.display = 'block';

        this.state.currentCardIndex = 0;
        this.showCard();
    },

    showCard: function () {
        speechSynthesis.cancel();

        if (this.state.currentCardIndex >= this.state.reviewQueue.length) {
            alert(appConfig.ui.messages.sessionComplete);
            this.quitSession();
            return;
        }

        const item = this.state.reviewQueue[this.state.currentCardIndex];
        this.state.isFlipped = false;



        const cardBack = document.getElementById('cardBack');
        const gradingArea = document.getElementById('gradingArea');
        const showAnswerBtn = document.getElementById('showAnswerBtn');

        if (cardBack) cardBack.classList.remove('show');
        if (gradingArea) gradingArea.classList.remove('show');
        if (showAnswerBtn) {
            showAnswerBtn.disabled = false;
            showAnswerBtn.style.display = 'block';
        }

        const cardFront = document.getElementById('cardFront');
        const targetText = item.data.targetText;

        // Front
        console.log("DEBUG: rendering front for", targetText);
        // alert("DEBUG: rendering front for " + targetText); // Enable if desperate

        cardFront.innerHTML = Templates.reviewCardFront(targetText, appConfig.icons.speaker);
        const frontAudio = document.getElementById('reviewFrontAudioBtn');
        if (frontAudio) {
            frontAudio.addEventListener('click', (e) => {
                e.stopPropagation();
                console.log("DEBUG: Play clicked for", targetText);
                if (typeof App !== 'undefined' && App.playText) {
                    App.playText(targetText, false);
                } else {
                    alert("App.playText missing!");
                }
            });
        } else {
            console.error("DEBUG: reviewFrontAudioBtn not found immediately after innerHTML set!");
        }

        // Auto-play audio if enabled
        if (appConfig.srs.autoPlayAudio) {
            setTimeout(() => {
                if (typeof App !== 'undefined' && App.playText) {
                    App.playText(targetText, false);
                }
            }, 300);
        }

        // const cardBack = document.getElementById('cardBack'); // This line was duplicated, removed.

        // Back
        let ltHtml = '';
        if (item.data.learningTarget) {
            const tKey = (appConfig.learningTarget && appConfig.learningTarget.targetKey) ? appConfig.learningTarget.targetKey : 'korean';
            const sKey = (appConfig.learningTarget && appConfig.learningTarget.sourceKey) ? appConfig.learningTarget.sourceKey : 'chinese';
            ltHtml = `<div style="margin-top:10px; padding:10px; background:var(--bg); border-radius:8px; font-size:14px;">
                🎯 ${item.data.learningTarget[tKey]} = ${item.data.learningTarget[sKey]}
            </div>`;
        }

        // Deep Dive Button (Template)
        const ddLabel = appConfig.ui.deepDiveBtn || "🔎 詳細學習";
        const deepDiveBtnHtml = Templates.deepDiveBtn(item.catIndex, item.unitIndex, item.sentIndex, ddLabel);

        const backHtml = Templates.reviewCardBack(item.data.sourceText, item.data.grammar, deepDiveBtnHtml, ltHtml);

        if (cardBack) cardBack.innerHTML = backHtml;

        const progressEl = document.getElementById('reviewProgress');
        if (progressEl) progressEl.textContent = `${this.state.currentCardIndex + 1} / ${this.state.reviewQueue.length}`;
    },

    flipCard: function () {
        if (this.state.isFlipped) return;
        this.state.isFlipped = true;

        const cardBack = document.getElementById('cardBack');
        const gradingArea = document.getElementById('gradingArea');
        const showAnswerBtn = document.getElementById('showAnswerBtn');

        if (cardBack) cardBack.classList.add('show');
        if (gradingArea) gradingArea.classList.add('show');
        if (showAnswerBtn) {
            showAnswerBtn.disabled = true;
            showAnswerBtn.style.display = 'none';
        }
    },

    unflipCard: function () {
        if (!this.state.isFlipped) return;
        this.state.isFlipped = false;

        const cardBack = document.getElementById('cardBack');
        const gradingArea = document.getElementById('gradingArea');
        const showAnswerBtn = document.getElementById('showAnswerBtn');

        if (cardBack) cardBack.classList.remove('show');
        if (gradingArea) gradingArea.classList.remove('show');
        if (showAnswerBtn) {
            showAnswerBtn.disabled = false;
            showAnswerBtn.style.display = 'block';
        }
    },

    processGrade: function (grade) {
        // Audio Feedback (v1.1.6)
        if (typeof AudioManager !== 'undefined') {
            if (grade >= 3) AudioManager.playSuccess();
            else AudioManager.playFailure();
        }

        const item = this.state.reviewQueue[this.state.currentCardIndex];
        const cardId = item.id;
        Utils.updateCardState(cardId, grade);
        this.state.currentCardIndex++;
        this.showCard();
    },

    quitSession: function () {
        document.getElementById('reviewView').style.display = 'none';
        document.getElementById('dashboardView').style.display = 'flex';

        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) settingsBtn.style.display = 'block';

        const exitBtn = document.getElementById('exitSessionBtn');
        if (exitBtn) exitBtn.style.display = 'none';

        this.refreshDashboard();
    }
};
