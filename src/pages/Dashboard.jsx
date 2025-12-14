import React, { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useFCM } from '../fcm-module/useFCM';
import NotificationButton from '../fcm-module/NotificationButton';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Dashboard() {
    const { currentUser, logout } = useAuth();
    const { fcmToken, permissionStatus, requestPermission } = useFCM(currentUser);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
            toast.success("Logged out");
        } catch (error) {
            toast.error("Logout failed");
        }
    };

    const copyToken = () => {
        if (fcmToken) {
            navigator.clipboard.writeText(fcmToken);
            toast.success("Token copied to clipboard!");
        }
    };

    return (
        <div className="dashboard-container">
            <header>
                <h2>Dashboard</h2>
                <div className="user-info">
                    <span>{currentUser?.email || "Anonymous User"}</span>
                    <button onClick={handleLogout} className="btn-logout">Logout</button>
                </div>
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
