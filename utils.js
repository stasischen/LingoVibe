// utils.js - 核心工具函式庫

const Utils = {
    // --- 1. 資料處理 (Data Handling) ---
    
    // Purpose: 將重複的 Category 進行合併 (處理 data.js 的 push 結構)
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

    // Purpose: 生成穩定的複合式 ID (Category_Unit_Sentence)
    // 這是 SRS 系統追蹤進度的關鍵 Key
    generateCardId: function(catIndex, unitIndex, sentIndex) {
        return `C${catIndex}_U${unitIndex}_S${sentIndex}`;
    },

    // --- 2. 搜尋輔助 (Search Helpers) ---

    // Purpose: Regex 跳脫字元
    escapeRegExp: function(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    },

    // Purpose: 關鍵字高亮 HTML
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
    
    // Purpose: 切換深色模式並更新按鈕圖示
    toggleTheme: function(btnId) {
        const html = document.documentElement;
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        
        // 如果有傳入按鈕 ID，更新圖示
        if (btnId && typeof appConfig !== 'undefined') {
            document.getElementById(btnId).textContent = 
                next === 'dark' ? appConfig.theme.lightBtn : appConfig.theme.darkBtn;
        }
    },

    // Purpose: 初始化主題 (防止閃爍)
    initTheme: function() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }
};