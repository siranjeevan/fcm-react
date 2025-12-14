import { useState, useEffect } from "react";
import { getToken, onMessage } from "firebase/messaging";
import { messaging, db } from "./firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast";

export function useFCM(currentUser) {
    const [fcmToken, setFcmToken] = useState(null);
    const [permissionStatus, setPermissionStatus] = useState(Notification.permission);

    // 1. Request Permission & Get Token
    const requestPermission = async () => {
        try {
            const permission = await Notification.requestPermission();
            setPermissionStatus(permission);

            if (permission === "granted") {
                const token = await getToken(messaging, {
                    vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
                });
                console.log("FCM Token:", token);
                setFcmToken(token);

                // Save to Firestore if user is logged in
                if (currentUser && token) {
                    saveTokenToFirestore(currentUser, token);
                }
            } else {
                toast.error("Notification permission denied");
            }
        } catch (error) {
            console.error("Error requesting permission:", error);
            toast.error("Failed to enable notifications");
        }
    };

    // 2. Save Token to Firestore
    const saveTokenToFirestore = async (user, token) => {
        try {
            await setDoc(doc(db, "fcmTokens", user.uid), {
                token: token,
                email: user.email,
                updatedAt: serverTimestamp(),
            });
            console.log("Token saved to Firestore");
        } catch (error) {
            console.error("Error saving token:", error);
        }
    };

    // 3. Foreground Message Listener
    useEffect(() => {
        if (permissionStatus === "granted") {
            const unsubscribe = onMessage(messaging, (payload) => {
                console.log("Foreground Message:", payload);
                toast(
                    (t) => (
                        <div onClick={() => toast.dismiss(t.id)}>
                            <strong>{payload.notification?.title}</strong>
                            <div style={{ fontSize: '0.9em' }}>
                                {payload.notification?.body}
                            </div>
                        </div>
                    ),
                    { duration: 5000, icon: '🔔' }
                );
            });

            return () => unsubscribe();
        }
    }, [permissionStatus, messaging]);

    return { fcmToken, permissionStatus, requestPermission };
}
