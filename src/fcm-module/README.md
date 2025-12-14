# FCM Reusable Module

This module isolates the Firebase Cloud Messaging logic for easy reuse in other React projects.

## Contents

- `firebase.js`: Firebase configuration (Authentication, Firestore, Messaging).
- `useFCM.jsx`: Custom hook for handling permissions, token generation, and listening for messages.
- `NotificationButton.jsx`: UI component to trigger permission requests.

## How to Reuse

1.  **Copy the Folder**: Copy the entire `fcm-module` folder into your project's `src/` directory.
2.  **Install Dependencies**:
    ```bash
    npm install firebase react-hot-toast
    ```
3.  **Environment Variables**: Ensure your `.env` contains the required `VITE_FIREBASE_*` keys:
    - `VITE_FIREBASE_API_KEY`
    - `VITE_FIREBASE_AUTH_DOMAIN`
    - `VITE_FIREBASE_PROJECT_ID`
    - ...etc
4.  **Service Worker**: Copy `public/firebase-messaging-sw.js` from this project to your new project's `public/` folder.
    - *Note*: You must manually update the config in the service worker itself as it doesn't access `.env`.

## Usage

```jsx
import { useFCM } from './fcm-module/useFCM';
import NotificationButton from './fcm-module/NotificationButton';

// In your component
const { fcmToken, permissionStatus, requestPermission } = useFCM(userObject);

return (
  <NotificationButton 
    permissionStatus={permissionStatus} 
    requestPermission={requestPermission} 
  />
);
```
