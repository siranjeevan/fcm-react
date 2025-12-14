/**
 * Firebase Messaging Service Worker
 * Handles background notifications
 */
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

const firebaseConfig = {
    apiKey: "AIzaSyDnc6wosjsp9dSUZ3jEob-Tm_CnR6mZdic",
    authDomain: "database-7abc9.firebaseapp.com",
    projectId: "database-7abc9",
    storageBucket: "database-7abc9.firebasestorage.app",
    messagingSenderId: "634156043152",
    appId: "1:634156043152:web:9eb5e6fdb9be17389d4115",
    measurementId: "G-7KEJ0R8M24"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    // Customize notification here
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: payload.notification.icon || '/vite.svg'
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});
