import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login() {
    const { loginWithGoogle, loginAnonymously, currentUser } = useAuth();

    if (currentUser) {
        return <Navigate to="/dashboard" />;
    }

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            toast.success("Logged in with Google!");
        } catch (error) {
            console.error("Login failed", error);
            toast.error("Google login failed");
        }
    };

    const handleAnonymousLogin = async () => {
        try {
            await loginAnonymously();
            toast.success("Logged in anonymously!");
        } catch (error) {
            console.error("Login failed", error);
            toast.error("Anonymous login failed");
        }
    };

    return (
        <div className="login-container">
            <h1>Firebase FCM Demo</h1>
            <p>Login to manage notifications</p>

            <div className="button-group">
                <button onClick={handleGoogleLogin} className="google-btn">
                    Sign in with Google
                </button>
                <button onClick={handleAnonymousLogin} className="anon-btn">
                    Guest Login
                </button>
            </div>
        </div>
    );
}
