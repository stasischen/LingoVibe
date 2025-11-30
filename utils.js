// utils.js - 核心工具函式庫 (最終修復版)

const Utils = {
    // --- 1. 資料處理 (Data Handling) ---
    consolidateCourseData: function(rawCourseData) {
        const groupedCategories = {};
        rawCourseData.forEach(categoryBlock => {
            const categoryName = categoryBlock.category;
            const units = categoryBlock.units;
            if (groupedCategories[categoryName]) {
                groupedCategories[categoryName].units.push(...units);
            } else {
                groupedCategories[categoryName] = {
                    category: categoryName,
                    units: [...units]
                };
            }
        });
        return Object.values(groupedCategories);
    },

    generateCardId: function(catIndex, unitIndex, sentIndex) {
        return `C${catIndex}_U${unitIndex}_S${sentIndex}`;
    },

    // --- 2. 搜尋輔助 (Search Helpers) ---
    escapeRegExp: function(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },

    highlightText: function(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${Utils.escapeRegExp(query)})`, 'gi');
        return text.replace(regex, `<span class="highlight">$1</span>`);
    },

    // --- 3. 歷史紀錄 (Search History) ---
    HISTORY_KEY: 'lingo_search_history_list',

    getSearchHistory: function() {
        return JSON.parse(localStorage.getItem(Utils.HISTORY_KEY) || '[]');
    },

    saveSearchHistory: function(keyword) {
        if (!keyword) return;
        let history = Utils.getSearchHistory();
        history = history.filter(item => item !== keyword);
        history.unshift(keyword);
        if (history.length > 5) history = history.slice(0, 5);
        localStorage.setItem(Utils.HISTORY_KEY, JSON.stringify(history));
    },
    
    deleteHistoryItem: function(keyword) {
        let history = Utils.getSearchHistory();
        history = history.filter(item => item !== keyword);
        localStorage.setItem(Utils.HISTORY_KEY, JSON.stringify(history));
    },

    // --- 4. 介面輔助 (UI Helpers) ---
    toggleTheme: function(btnId) {
        const html = document.documentElement;
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        if (btnId && typeof appConfig !== 'undefined') {
            document.getElementById(btnId).textContent = 
                next === 'dark' ? appConfig.theme.lightBtn : appConfig.theme.darkBtn;
        }
    },

    // --- 5. SRS 核心演算法 (Anki System) ---
    SRS_KEY: 'lingo_srs_state',

    getSRSState: function() {
        return JSON.parse(localStorage.getItem(Utils.SRS_KEY) || '{}');
    },

    getCardState: function(cardId) {
        const allState = Utils.getSRSState();
        return allState[cardId] || {
            status: 'NEW', interval: 0, easeFactor: 2.5, dueDate: 0, streak: 0
        };
    },

    updateCardState: function(cardId, grade) {
        const allState = Utils.getSRSState();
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
        localStorage.setItem(Utils.SRS_KEY, JSON.stringify(allState));
    },

    // --- 6. 收藏功能 (Favorites) ---
    FAV_KEY: 'lingo_favorites',

    getFavorites: function() {
        return JSON.parse(localStorage.getItem(Utils.FAV_KEY) || '[]');
    },

    isFavorite: function(cardId) {
        const favs = Utils.getFavorites();
        return favs.includes(cardId);
    },

    toggleFavorite: function(cardId) {
        let favs = Utils.getFavorites();
        if (favs.includes(cardId)) {
            favs = favs.filter(id => id !== cardId);
        } else {
            favs.push(cardId);
        }
        localStorage.setItem(Utils.FAV_KEY, JSON.stringify(favs));
        return favs.includes(cardId);
    },
    
    // --- 7. 手勢控制 (Gesture Control) ---
    enableSwipe: function(elementId, onLeft, onRight, onUp, onDown) {
        let touchstartX = 0;
        let touchstartY = 0;
        let touchendX = 0;
        let touchendY = 0;
        
        const element = elementId ? document.getElementById(elementId) : document.body;
        if (!element) return;

        element.addEventListener('touchstart', function(event) {
            touchstartX = event.changedTouches[0].screenX;
            touchstartY = event.changedTouches[0].screenY;
        }, {passive: true});

        element.addEventListener('touchend', function(event) {
            touchendX = event.changedTouches[0].screenX;
            touchendY = event.changedTouches[0].screenY;
            handleGesture();
        }, {passive: true});

        function handleGesture() {
            const xDiff = touchendX - touchstartX;
            const yDiff = touchendY - touchstartY;
            const threshold = 50; 

            if (Math.abs(xDiff) > Math.abs(yDiff)) {
                if (Math.abs(xDiff) > threshold) {
                    if (xDiff < 0) {
                        if (onLeft) onLeft();
                    } else {
                        if (onRight) onRight();
                    }
                }
            } else {
                if (Math.abs(yDiff) > threshold) {
                    if (yDiff < 0) {
                        if (onUp) onUp();
                    } else {
                        if (onDown) onDown();
                    }
                }
            }
        }
    }, 

    // --- 8. 動態載入腳本 (Data Loader) ---
    // 目的：用於異步載入 data_content/ 內的所有內容檔案
    loadScript: function(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

}; 