# React + FCM (Firebase Cloud Messaging) Master Guide

This is a complete web application that demonstrates how to implement Push Notifications in React using Firebase (FCM). It is built as a **Reusable Module** so you can easily take the notification logic and use it in any other project.

---

## ⚡️ Master Command List

Here are all the commands you can run in your terminal for this project:

| Command | Description |
| :--- | :--- |
| **`npm install`** | **First Step**. Installs all the libraries (node_modules) needed for the app to work. |
| **`npm run dev`** | **Start App**. Runs the local development server. Open `http://localhost:5173` to see it. |
| **`npm run build`** | **Production Build**. Compiles the code into the `dist/` folder for deployment. |
| **`npm run preview`** | **Test Build**. Runs the built version (`dist/`) locally to check if the production build works. |
| **`npm run lint`** | **Check Code**. Scans your code for errors or bad practices. |

---

## 🧪 How to Test with Firebase (Step-by-Step)

Follow this exact checklist to verify the notifications are working.

### Phase 1: In the App
1.  **Start the Server**:
    ```bash
    npm run dev
    ```
2.  **Open Browser**: Go to [http://localhost:5173](http://localhost:5173).
3.  **Enable Notifications**:
    -   Click the **"Enable Notifications 🔔"** button.
    -   **Important**: A browser popup will ask "Allow Notifications?". Click **Allow**.
4.  **Copy Token**:
    -   Once allowed, a green box will appear with a long text string (Token).
    -   Click the **"Copy Full Token"** button.

### Phase 2: In Firebase Console
1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Select your project (**database-7abc9**).
3.  On the left sidebar, scroll down to **Run** (or Engage) -> **Messaging**.
4.  Click **"Create your first campaign"** (or "New Campaign") -> select **"Notifications"**.
5.  **Draft your Message**:
    -   **Notification title**: `Hello React`
    -   **Notification text**: `This is a test message!`
6.  **Target**:
    -   Click **"Send test message"** (button usually on the right side).
    -   Paste the **Token** you copied from the app.
    -   Click the **+ (Plus)** button to add it.
    -   Click **"Test"**.

### Phase 3: Viewing the Result
-   **Scenario A: App is Open (Foreground)**
    -   Look at your React App.
    -   You will see a **White Toast Popup** appear at the top-right corner with your message.
-   **Scenario B: App is Hidden (Background)**
    -   Minimize your browser window (or switch to a different tab completely).
    -   Send the test message again from Firebase.
    -   You will see a **System Notification** (like a native Mac/Windows alert) slide into the screen.

---

## 📚 Project Structure & reusable Module

We have organized the code so you can copy the **FCM logic** to any project.

### The Reusable Folder: `src/fcm-module/`
Copy this folder to use notifications elsewhere.

-   **`firebase.js`**: Connects to Google.
-   **`useFCM.jsx`**: The magic hook. Handles permissions and listening.
-   **`NotificationButton.jsx`**: The button UI.

### The Tester Component: `src/components/FCMTester.jsx`
This is the simple UI you see on the screen that allows you to test if permissions and tokens are working.

### The Service Worker: `public/firebase-messaging-sw.js`
This file is required for **Background Notifications**. It lives in the `public` folder and must be copied to the `public` folder of any new project.

---

## ⚠️ Common Notes

-   **HTTPS**: Notifications work on `localhost` and `https://`. They do **NOT** work on `http://` (unsecure) sites when deployed.
-   **Service Worker Errors**: If you don't see background notifications, check the updates in `public/firebase-messaging-sw.js` to ensure the credentials match your project.
