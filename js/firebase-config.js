// Firebase Configuration (v1.2 Cloud Migration)
// This file initializes the Firebase App global instance.

const firebaseConfig = {
    apiKey: "YOUR_API_KEY", // Replace with 'apiKey' from Firebase Console -> Project Settings
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
// Note: We are using the 'compat' libraries, so 'firebase' is available globally.
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    console.log("Firebase App Initialized");
} else {
    console.error("Firebase SDK not loaded. Make sure script tags are included before this file.");
}
