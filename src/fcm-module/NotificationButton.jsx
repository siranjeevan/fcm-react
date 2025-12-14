import React from 'react';

export default function NotificationButton({ permissionStatus, requestPermission }) {
    if (permissionStatus === 'granted') {
        return (
            <button disabled className="btn-enabled">
                Notifications Enabled ✅
            </button>
        );
    }

    if (permissionStatus === 'denied') {
        return (
            <button disabled className="btn-denied">
                Notifications Denied 🚫
            </button>
        );
    }

    return (
        <button onClick={requestPermission} className="btn-primary">
            Enable Notifications 🔔
        </button>
    );
}
