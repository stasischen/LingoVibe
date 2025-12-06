// utils.js - Core Utility Library (v1.1.4F)

const Utils = {
    // --- 1. Data Handling / 資料處理 ---
    consolidateCourseData: function (rawCourseData, manifest = null) {
        const groupedCategories = {};

        // Helper to process a single item (Sentence Object or Legacy Block)
        const processItem = (item, parentFilePath = null) => {
            // Case A: Array of Items (Recursion)
            if (Array.isArray(item)) {
                // If the array has a _filePath property (injected by app_core), pass it down
                const currentFilePath = item._filePath || parentFilePath;
                item.forEach(subItem => processItem(subItem, currentFilePath));
                return;
            }

            // Case B: Legacy Block (already has category/units)
            if (item.category && item.units) {
                const categoryName = item.category;
                if (!groupedCategories[categoryName]) {
                    groupedCategories[categoryName] = { category: categoryName, units: [] };
                }
                const existingUnits = groupedCategories[categoryName].units;
                item.units.forEach(newUnit => {
                    const isDuplicate = existingUnits.some(u =>
                        (u.title && u.title === newUnit.title) ||
                        (u.unitName && u.unitName === newUnit.unitName)
                    );
                    if (!isDuplicate) existingUnits.push(newUnit);
                });
                return;
            }

            // Case C: New Flat Sentence Object (using manifest + meta fields)
            if (item.id || item.targetText) {
                let catName = "Default";
                let unitName = "Default";

                // Manifest-Driven: Use meta.course and meta.unit fields
                if (manifest && item.meta && item.meta.course !== undefined) {
                    const courseId = item.meta.course;  // e.g., "survival"
                    const unitNum = item.meta.unit;     // e.g., 1

                    // Find course in manifest
                    const course = manifest.courses.find(c =>
                        c.id.includes(courseId) || c.id === `course_${courseId}`
                    );

                    if (course) {
                        catName = course.title;  // e.g., "Survival Korean"

                        // Find unit in course
                        const unit = course.units.find(u =>
                            u.unitId.includes(`unit_0${unitNum}`) ||
                            u.unitId.endsWith(`_0${unitNum}`)
                        );

                        if (unit) {
                            unitName = unit.unitId;  // e.g., "unit_01_survival"
                        } else {
                            unitName = `unit_${String(unitNum).padStart(2, '0')}`;
                        }
                    }
                }
                // Fallback: Path-based inference (for legacy data)
                else {
                    const filePath = item._filePath || parentFilePath;

                    if (filePath) {
                        const parts = filePath.split('/');
                        if (parts.length >= 5) {
                            catName = parts[parts.length - 3]; // e.g., "A1"
                            unitName = parts[parts.length - 2]; // e.g., "demo"
                        }
                    } else if (item.meta && item.meta.level) {
                        catName = item.meta.level;
                        if (item.meta.topics && item.meta.topics.length > 0) {
                            unitName = item.meta.topics[0];
                        }
                    }
                }

                // Create or find category
                if (!groupedCategories[catName]) {
                    groupedCategories[catName] = { category: catName, units: [] };
                }

                // Find or Create Unit
                let targetUnit = groupedCategories[catName].units.find(u => u.title === unitName);
                if (!targetUnit) {
                    targetUnit = { title: unitName, sentences: [] };
                    groupedCategories[catName].units.push(targetUnit);
                }

                targetUnit.sentences.push(item);
            }
        };

        // Process all raw items
        rawCourseData.forEach(item => processItem(item));

        return Object.values(groupedCategories);
    },

    generateCardId: function (catIndex, unitIndex, sentIndex) {
        return `C${catIndex}_U${unitIndex}_S${sentIndex}`;
    },

    // --- 2. Search Helpers / 搜尋輔助 ---
    escapeRegExp: function (string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },
    highlightText: function (text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${Utils.escapeRegExp(query)})`, 'gi');
        return text.replace(regex, `<span class="highlight">$1</span>`);
    },

    // --- 3. History Records / 歷史紀錄 ---
    getSearchHistory: function () {
        if (typeof StorageManager !== 'undefined') return StorageManager.getSearchHistory();
        return [];
    },
    saveSearchHistory: function (keyword) {
        if (!keyword || typeof StorageManager === 'undefined') return;
        let history = StorageManager.getSearchHistory();
        history = history.filter(item => item !== keyword);
        history.unshift(keyword);
        if (history.length > 5) history = history.slice(0, 5);
        StorageManager.saveSearchHistory(history);
    },
    deleteHistoryItem: function (keyword) {
        if (typeof StorageManager === 'undefined') return;
        let history = StorageManager.getSearchHistory();
        history = history.filter(item => item !== keyword);
        StorageManager.saveSearchHistory(history);
    },

    // --- 4. UI Helpers / 介面輔助 ---
    toggleTheme: function (btnId) {
        const html = document.documentElement;
        if (typeof StorageManager === 'undefined') return;

        const current = StorageManager.getTheme();
        const next = current === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', next);
        StorageManager.saveTheme(next);
        if (btnId && typeof appConfig !== 'undefined') {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.textContent = next === 'dark' ? appConfig.theme.lightBtn : appConfig.theme.darkBtn;
            }
        }
    },

    debounce: function (func, delay) {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(this, args);
            }, delay);
        };
    },

    // --- 5. SRS Core Algorithm / SRS 核心演算法 ---
    getSRSState: function () {
        if (typeof StorageManager !== 'undefined') return StorageManager.getSRSState();
        return {};
    },
    getCardState: function (cardId) {
        const allState = Utils.getSRSState();
        return allState[cardId] || {
            status: 'NEW', interval: 0, easeFactor: 2.5, dueDate: 0, streak: 0
        };
    },
    updateCardState: function (cardId, grade) {
        if (typeof StorageManager === 'undefined') return;
        const allState = StorageManager.getSRSState();
        let card = allState[cardId] || { status: 'NEW', interval: 0, easeFactor: 2.5, dueDate: 0, streak: 0 };
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;

        if (grade === 1) {
            card.status = 'RELEARNING';
            card.streak = 0;
            card.interval = 0;
            card.dueDate = now + (1 * 60 * 1000);
        } else {
            if (grade === 2) card.easeFactor -= 0.2;
            if (grade === 4) card.easeFactor += 0.15;
            if (card.easeFactor < 1.3) card.easeFactor = 1.3;

            if (card.status === 'NEW' || card.status === 'RELEARNING') {
                card.interval = (grade === 4) ? 4 : 1;
            } else {
                if (grade === 2) card.interval = Math.max(1, Math.floor(card.interval * 1.2));
                else if (grade === 3) card.interval = Math.floor(card.interval * card.easeFactor);
                else if (grade === 4) card.interval = Math.floor(card.interval * card.easeFactor * 1.3);
            }
            card.status = 'REVIEW';
            card.streak++;
            card.dueDate = now + (card.interval * oneDay);
        }
        allState[cardId] = card;
        StorageManager.saveSRSState(allState);
    },

    // --- 6. Favorites Function / 收藏功能 ---
    getFavorites: function () {
        if (typeof StorageManager !== 'undefined') return StorageManager.getFavorites();
        return [];
    },
    isFavorite: function (cardId) {
        const favs = Utils.getFavorites();
        return favs.includes(cardId);
    },
    toggleFavorite: function (cardId) {
        if (typeof StorageManager === 'undefined') return false;
        let favs = StorageManager.getFavorites();
        if (favs.includes(cardId)) {
            favs = favs.filter(id => id !== cardId);
        } else {
            favs.push(cardId);
        }
        StorageManager.saveFavorites(favs);
        return favs.includes(cardId);
    },

    // --- 7. Gesture Control / 手勢控制 ---
    enableSwipe: function (elementId, onLeft, onRight, onUp, onDown) {
        let touchstartX = 0;
        let touchstartY = 0;
        let touchendX = 0;
        let touchendY = 0;
        const element = elementId ? document.getElementById(elementId) : document.body;
        if (!element) return;

        element.addEventListener('touchstart', function (event) {
            touchstartX = event.changedTouches[0].screenX;
            touchstartY = event.changedTouches[0].screenY;
        }, { passive: true });

        element.addEventListener('touchend', function (event) {
            touchendX = event.changedTouches[0].screenX;
            touchendY = event.changedTouches[0].screenY;
            handleGesture();
        }, { passive: true });

        function handleGesture() {
            // [Phase 1] Global Input Control
            // 1. If any modal is open, disable swipe / 若開啟任何 Modal，停用滑動
            if (document.querySelector('.modal-overlay.show')) return;
            if (document.querySelector('.modal.show')) return;

            // 2. If on Review Page, disable Down Swipe / 若在複習頁面，停用下滑
            // const isReviewPage = window.location.pathname.includes('review.html');

            const xDiff = touchendX - touchstartX;
            const yDiff = touchendY - touchstartY;
            const threshold = 50;

            if (Math.abs(xDiff) > Math.abs(yDiff)) {
                if (Math.abs(xDiff) > threshold) {
                    if (xDiff < 0) { if (onLeft) onLeft(); } else { if (onRight) onRight(); }
                }
            } else {
                if (Math.abs(yDiff) > threshold) {
                    if (yDiff < 0) { if (onUp) onUp(); }
                    else {
                        if (onDown) onDown();
                    }
                }
            }
        }
    },

    // --- 8. Dynamic Script Loading / 動態載入腳本 ---
    loadScript: function (src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    },

    // --- 9. Dictation Mode Helpers (New in Phase 1) ---
    // Fisher-Yates Shuffle Algorithm / Fisher-Yates 洗牌演算法
    shuffleArray: function (array) {
        let currentIndex = array.length, randomIndex;
        // While there remain elements to shuffle.
        while (currentIndex != 0) {
            // Pick a remaining element.
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            // And swap it with the current element.
            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }
        return array;
    },

    // String Normalization: Remove punctuation & whitespace, lowercase (For Typing Mode) / 字串標準化：移除標點符號與空白，轉小寫 (用於 Typing 模式判定)
    normalizeString: function (str) {
        if (!str) return "";
        return str.replace(/[.,?!;\s]/g, "").toLowerCase();
    },

    // --- 10. Deep Dive Utilities (New in Build 4) ---
    generateFallbackSegments: function (targetText) {
        if (!targetText) return [];
        // Split by space, keeping punctuation attached for now (simple approach)
        // Or cleaner: split by space, and let the user click the chunk.
        return targetText.split(/\s+/).map(token => ({
            word: token,
            reading: "",
            meaning: "N/A",
            pos: "N/A"
        }));
    }
};