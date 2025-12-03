// review_manager.js - SRS Review Logic & Queue Management / SRS 複習邏輯與佇列管理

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
                if (this.state.reviewQueue.length > 0 && this.state.currentCardIndex < this.state.reviewQueue.length) {
                    const item = this.state.reviewQueue[this.state.currentCardIndex];
                    App.playText(item.data.targetText, false);
                }
            }
        );
    },

    initUI: function () {
        const select = document.getElementById('reviewScopeSelect');
        if (!select) return;

        select.innerHTML = '';
        select.innerHTML += `<option value="all">📚 所有已學卡片 (All Master)</option>`;
        select.innerHTML += `<option value="favorites">⭐ 我的收藏 (Favorites)</option>`;

        processedCourseData.forEach((cat, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = `📂 ${cat.category}`;
            select.appendChild(option);
        });

        // Load Config Texts
        if (typeof appConfig !== 'undefined') {
            const titleEl = document.getElementById('dashboardTitle');
            if (titleEl) titleEl.textContent = appConfig.srs.dashboardTitle || "今日到期";

            const startBtn = document.getElementById('startReviewBtn');
            if (startBtn) startBtn.textContent = appConfig.srs.startBtn || "📖 開始複習";

            const dictBtn = document.getElementById('startDictationBtn');
            if (dictBtn) dictBtn.textContent = appConfig.ui.dictation.title;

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
        if (select) this.state.scope = select.value;

        this.calculateDueCards();
        this.renderStats();
    },

    calculateDueCards: function () {
        const scope = this.state.scope;
        const now = Date.now();
        this.state.reviewQueue = [];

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

        setText('totalCardsDisplay', `Total: ${totalCards}`);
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

        const targetText = item.data.targetText || 'Error: No Text';

        const cardFront = document.getElementById('cardFront');
        if (cardFront) {
            cardFront.innerHTML = `
                <div class="card-content-wrapper">
                    <div class="card-front-text">${targetText}</div>
                    <button class="inline-audio-btn" onclick="App.playText('${targetText.replace(/'/g, "\\'")}', false); event.stopPropagation();">🔊</button>
                </div>
            `;
        }

        let backHtml = `<div style="font-size:14px; margin-bottom:5px;">${item.data.roman || ''}</div>`;
        backHtml += `<div style="color:var(--primary); font-weight:bold;">${item.data.sourceText || ''}</div>`;

        if (item.data.learningTarget) {
            const tKey = appConfig.dataKeys.target;
            const sKey = appConfig.dataKeys.source;
            backHtml += `<div style="margin-top:10px; font-size:13px; padding:4px 8px; background:var(--bg); border-radius:4px; display:inline-block;">
            🎯 ${item.data.learningTarget[tKey]} = ${item.data.learningTarget[sKey]}
            </div>`;
        }

        backHtml += `<button onclick="App.openDeepDive(${item.catIndex}, ${item.unitIndex}, ${item.sentIndex})" class="btn-deep-dive">
            ${appConfig.ui.deepDiveBtn || "🔎 詳細學習"}
        </button>`;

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

    processGrade: function (grade) {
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
