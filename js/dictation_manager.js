// dictation_manager.js - Dictation Game Logic (v1.1.4F)

const DictationManager = {
    state: {
        queue: [],
        currentIndex: 0,
        currentMode: 'scramble',
        isTranslationVisible: true,
        currentAnswerParts: [],
        correctAnswer: "",
        retryCount: 0
    },

    start: function (scope, courseData) {
        this.state.queue = [];
        courseData.forEach((category, catIndex) => {
            if (scope !== 'all' && scope !== 'favorites' && catIndex.toString() !== scope) return;
            category.units.forEach((unit, unitIndex) => {
                unit.sentences.forEach((sent, sentIndex) => {
                    const cardId = Utils.generateCardId(catIndex, unitIndex, sentIndex);
                    if (scope === 'favorites' && !Utils.isFavorite(cardId)) return;
                    this.state.queue.push({
                        data: sent,
                        catIndex: catIndex,
                        unitIndex: unitIndex,
                        sentIndex: sentIndex
                    });
                });
            });
        });

        if (this.state.queue.length === 0) {
            alert(appConfig.srs.noCards);
            return false;
        }

        Utils.shuffleArray(this.state.queue);
        this.state.currentIndex = 0;
        this.state.currentMode = 'scramble';
        this.state.isTranslationVisible = true;

        return true;
    },

    getCurrentItem: function () {
        return this.state.queue[this.state.currentIndex];
    },

    toggleMode: function () {
        this.state.currentMode = (this.state.currentMode === 'scramble') ? 'typing' : 'scramble';
    },

    toggleTranslation: function () {
        this.state.isTranslationVisible = !this.state.isTranslationVisible;
    },

    handleBubbleClick: function (word, isAdding) {
        if (isAdding) {
            this.state.currentAnswerParts.push(word);
        } else {
            const idx = this.state.currentAnswerParts.indexOf(word);
            if (idx > -1) this.state.currentAnswerParts.splice(idx, 1);
        }
    },

    checkAnswer: function (userAns) {
        const correct = this.state.correctAnswer;
        const normUser = Utils.normalizeString(userAns);
        const normCorrect = Utils.normalizeString(correct);

        const isCorrect = (normUser === normCorrect);

        if (!isCorrect) {
            this.state.retryCount++;
        }

        return {
            isCorrect: isCorrect,
            retryCount: this.state.retryCount,
            correctAnswer: correct
        };
    },

    nextQuestion: function () {
        this.state.currentIndex++;
        return this.state.currentIndex < this.state.queue.length;
    }
};
