# React + Firebase Cloud Messaging (FCM) Demo

This is a modular React application integrated with Firebase Cloud Messaging (FCM) for web push notifications. It demonstrates authentication, token management, and service worker handling.

## Features

- **Modular Architecture**: Reusable `useFCM` hook and `AuthContext`.
- **Firebase Auth**: Google Sign-In and Anonymous Login.
- **FCM Integration**:
  - Request Permission UI.
  - Background notifications via Service Worker.
  - Foreground notifications using `react-hot-toast`.
  - Token storage in Firestore.
- **Protected Routes**: Dashboard accessible only after login.

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Authentication** (Google & Anonymous providers).
4. Enable **Cloud Firestore** (start in Test Mode).
5. Enable **Cloud Messaging** (Web Push).
   - Generate a **Key pair** (VAPID Key) in Project Settings -> Cloud Messaging -> Web Configuration.

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_VAPID_KEY=your_vapid_key_from_step_1
```

### 3. Service Worker Configuration

Open `public/firebase-messaging-sw.js` and manually replace the `firebaseConfig` object with your actual Firebase config values. Service workers cannot access `.env` variables directly during development without build steps.

### 4. Run Locally

```bash
npm install
npm run dev
```

**Important**: Web Push Notifications require a **secure context** (HTTPS). `localhost` is treated as secure by browsers, so it will work locally. If you deploy, ensure you serve over HTTPS.

## Project Structure

- `src/config/firebase.js`: Firebase initialization.
- `src/contexts/AuthContext.jsx`: Authentication logic (Login/Logout).
- `src/hooks/useFCM.js`: **Reusable FCM Module**. Handles permissions & listeners.
- `public/firebase-messaging-sw.js`: Background notification handler.
