import React from 'react';
import { useFCM } from '../fcm-module/useFCM';
import NotificationButton from '../fcm-module/NotificationButton';
import toast from 'react-hot-toast';

export default function FCMTester() {
    const { fcmToken, permissionStatus, requestPermission } = useFCM();

    const copyToken = () => {
        if (fcmToken) {
            navigator.clipboard.writeText(fcmToken);
            toast.success("Token copied to clipboard!");
        }
    };

    return (
        <div className="dashboard-container">
            <header>
                <h2>React FCM Demo</h2>
            </header>

            <main>
                <div className="card">
                    <h3>Notification Status</h3>
                    <p className="status-text">Status: <strong>{permissionStatus}</strong></p>

                    <NotificationButton
                        permissionStatus={permissionStatus}
                        requestPermission={requestPermission}
                    />
                </div>

                {fcmToken && (
                    <div className="card token-card">
                        <h3>Your FCM Token</h3>
                        <div className="token-display">
                            {fcmToken.substring(0, 20)}...
                        </div>
                        <button onClick={copyToken} className="btn-copy">
                            Copy Full Token
                        </button>
                        <p className="hint">Use this token to send test messages from Firebase Console</p>
                    </div>
                )}
            </main>
        </div>
    );
}
