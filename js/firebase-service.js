// Firebase Service (v1.2 Cloud Migration)
// Bridging App Core with Firebase SDK (Compat)

class FirebaseService {
    constructor() {
        this.db = null;
        this.auth = null;
        this.isOnline = navigator.onLine;

        // Bind methods to ensure 'this' context
        this._handleNetworkChange = this._handleNetworkChange.bind(this);

        // Listen for network status changes
        window.addEventListener('online', this._handleNetworkChange);
        window.addEventListener('offline', this._handleNetworkChange);
    }

    /**
     * Initialize Firestore and Auth
     * Must be called after firebase-config.js has initialized the app.
     */
    async init() {
        if (typeof firebase === 'undefined') {
            console.error("Firebase SDK is missing. Cannot initialize FirebaseService.");
            return;
        }

        try {
            // 1. Initialize Firestore
            this.db = firebase.firestore();

            // 2. Enable Offline Persistence (Crucial for PWA)
            try {
                await this.db.enablePersistence();
                console.log("[FirebaseService] Firestore Persistence Enabled");
            } catch (err) {
                if (err.code == 'failed-precondition') {
                    // Multiple tabs open, persistence can only be enabled in one tab at a time.
                    console.warn("[FirebaseService] Persistence failed: Multiple tabs open.");
                } else if (err.code == 'unimplemented') {
                    // The current browser does not support all of the features required to enable persistence
                    console.warn("[FirebaseService] Persistence failed: Browser not supported.");
                }
            }

            // 3. Initialize Auth
            this.auth = firebase.auth();

            console.log("[FirebaseService] Fully Initialized");

        } catch (error) {
            console.error("[FirebaseService] Initialization Error:", error);
        }
    }

    /**
     * Google Sign-In (Placeholder / Implementation)
     */
    async login() {
        if (!this.auth) {
            console.error("Firebase Auth not initialized.");
            return;
        }

        const provider = new firebase.auth.GoogleAuthProvider();
        try {
            const result = await this.auth.signInWithPopup(provider);
            console.log("[FirebaseService] User logged in:", result.user.email);
            return result.user;
        } catch (error) {
            console.error("[FirebaseService] Login Failed:", error);
            throw error;
        }
    }

    /**
     * Sign Out
     */
    async logout() {
        if (!this.auth) return;
        try {
            await this.auth.signOut();
            console.log("[FirebaseService] User logged out");
        } catch (error) {
            console.error("[FirebaseService] Logout Failed:", error);
        }
    }

    /**
     * Get Current User
     * @returns {Object|null} Firebase User object or null
     */
    getUser() {
        return this.auth ? this.auth.currentUser : null;
    }

    /**
     * Update online status tracking
     */
    _handleNetworkChange() {
        this.isOnline = navigator.onLine;
        console.log(`[FirebaseService] Network Status: ${this.isOnline ? 'Online' : 'Offline'}`);
    }
}

// Create and export a global instance
const firebaseService = new FirebaseService();
// We will call firebaseService.init() in app_core.js later, or here if we want auto-init.
// For now, let's keep it manual or call it if the scripts are loaded.
// Given strict ordering, we can try to init immediately if we are sure config is done.
// But usually better to let App.init trigger it to control flow.
// For this step, we just define it.
