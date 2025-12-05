// storage_manager.js - Centralized Data Persistence (v1.1.6 Build 4)

const StorageManager = {
    // Keys
    KEYS: {
        SRS_STATE: 'lingo_srs_state',
        FAVORITES: 'lingo_favorites',
        THEME: 'theme',
        SEARCH_HISTORY: 'lingo_search_history_list',
        LAST_POSITION: 'lingo_last_position', // { category, unit, sentence }
        VISIBILITY_TRANS: 'trans_visible',
        VISIBILITY_ROMAN: 'romaji_visible',
        VISIBILITY_GRAMMAR: 'vis_grammar'
    },

    // --- Core Methods ---

    get: function (key, defaultValue = null) {
        try {
            const val = localStorage.getItem(key);
            if (val === null) return defaultValue;
            // Attempt to parse JSON, if fails return string
            try {
                return JSON.parse(val);
            } catch (e) {
                return val;
            }
        } catch (e) {
            console.warn(`[StorageManager] Failed to get ${key}`, e);
            return defaultValue;
        }
    },

    set: function (key, value) {
        try {
            const valToStore = typeof value === 'object' ? JSON.stringify(value) : value;
            localStorage.setItem(key, valToStore);
        } catch (e) {
            console.warn(`[StorageManager] Failed to set ${key}`, e);
        }
    },

    remove: function (key) {
        localStorage.removeItem(key);
    },

    // --- Domain Specific Helpers ---

    // 1. SRS State
    getSRSState: function () {
        return this.get(this.KEYS.SRS_STATE, {});
    },
    saveSRSState: function (state) {
        this.set(this.KEYS.SRS_STATE, state);
    },

    // 2. Favorites
    getFavorites: function () {
        return this.get(this.KEYS.FAVORITES, []);
    },
    saveFavorites: function (favs) {
        this.set(this.KEYS.FAVORITES, favs);
    },

    // 3. Search History
    getSearchHistory: function () {
        return this.get(this.KEYS.SEARCH_HISTORY, []);
    },
    saveSearchHistory: function (history) {
        this.set(this.KEYS.SEARCH_HISTORY, history);
    },

    // 4. Theme
    getTheme: function () {
        return this.get(this.KEYS.THEME, 'light');
    },
    saveTheme: function (theme) {
        this.set(this.KEYS.THEME, theme);
    },

    // 5. Visibility Preferences
    getVisibility: function (type) {
        // type: 'translation' | 'roman' | 'grammar'
        let key;
        if (type === 'translation') key = this.KEYS.VISIBILITY_TRANS;
        else if (type === 'roman') key = this.KEYS.VISIBILITY_ROMAN;
        else if (type === 'grammar') key = this.KEYS.VISIBILITY_GRAMMAR;

        if (!key) return true;
        // Default to true if not set (checking !== 'false')
        return localStorage.getItem(key) !== 'false';
    },
    saveVisibility: function (type, isVisible) {
        let key;
        if (type === 'translation') key = this.KEYS.VISIBILITY_TRANS;
        else if (type === 'roman') key = this.KEYS.VISIBILITY_ROMAN;
        else if (type === 'grammar') key = this.KEYS.VISIBILITY_GRAMMAR;

        if (key) this.set(key, isVisible); // set handles string conversion
    },

    // 6. Last Position (New in Build 4)
    getLastPosition: function () {
        return this.get(this.KEYS.LAST_POSITION, null);
    },
    saveLastPosition: function (catIndex, unitIndex, sentIndex) {
        this.set(this.KEYS.LAST_POSITION, {
            category: catIndex,
            unit: unitIndex,
            sentence: sentIndex
        });
    }
};
