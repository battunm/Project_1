import React, { useState } from 'react';
import { AuthService } from '../services/AuthService';

const AuthPage = ({ role, onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [formData, setFormData] = useState({ email: '', username: '', password: '' });
    const [resetData, setResetData] = useState({ email: '', newPassword: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleResetChange = (e) => {
        setResetData({ ...resetData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const user = AuthService.login(role, formData.email, formData.password);
                onLoginSuccess(user);
            } else {
                AuthService.register(role, formData.email, formData.username, formData.password);
                setIsLogin(true);
                setSuccessMsg('Account created successfully! Please login with your email.');
                setFormData({ email: '', username: '', password: '' });
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        setError('');

        if (resetData.newPassword !== resetData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (resetData.newPassword.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        try {
            AuthService.resetPassword(role, resetData.email, resetData.newPassword);
            setSuccessMsg('Password reset successful! Please login with your new password.');
            setResetData({ email: '', newPassword: '', confirmPassword: '' });
            setIsForgotPassword(false);
            setIsLogin(true);
        } catch (err) {
            setError(err.message);
        }
    };

    // If in forgot password mode
    if (isForgotPassword) {
        return (
            <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
                <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                        Reset Password
                    </h2>
                    <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                        Enter your email and new password
                    </p>

                    {error && (
                        <div style={{
                            backgroundColor: 'rgba(239, 68, 68, 0.1)',
                            color: 'var(--color-danger)',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            marginBottom: '1rem',
                            fontSize: '0.875rem',
                            textAlign: 'center'
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={resetData.email}
                                onChange={handleResetChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    color: 'var(--color-text)',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                New Password
                            </label>
                            <input
                                type="password"
                                name="newPassword"
                                value={resetData.newPassword}
                                onChange={handleResetChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    color: 'var(--color-text)',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={resetData.confirmPassword}
                                onChange={handleResetChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    color: 'var(--color-text)',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <button
                            type="submit"
                            style={{
                                marginTop: '1rem',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                backgroundColor: 'var(--color-primary)',
                                color: 'white',
                                fontWeight: '600',
                                transition: 'background-color 0.2s'
                            }}
                        >
                            Reset Password
                        </button>
                    </form>

                    <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                        <button
                            onClick={() => { setIsForgotPassword(false); setError(''); }}
                            style={{ color: 'var(--color-primary)', fontWeight: '500' }}
                        >
                            ← Back to Login
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
                    {role === 'admin' ? 'Admin' : 'User'} {isLogin ? 'Login' : 'Sign Up'}
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                    {isLogin ? 'Welcome back!' : 'Create your account to get started.'}
                </p>

                {successMsg && (
                    <div style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        color: 'var(--color-success)',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1rem',
                        fontSize: '0.875rem',
                        textAlign: 'center'
                    }}>
                        {successMsg}
                    </div>
                )}

                {error && (
                    <div style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--color-danger)',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1rem',
                        fontSize: '0.875rem',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                color: 'var(--color-text)',
                                outline: 'none'
                            }}
                        />
                    </div>
                    {!isLogin && (
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                Username
                            </label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                    color: 'var(--color-text)',
                                    outline: 'none'
                                }}
                            />
                        </div>
                    )}
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--color-border)',
                                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                color: 'var(--color-text)',
                                outline: 'none'
                            }}
                        />
                    </div>

                    {isLogin && (
                        <div style={{ textAlign: 'right', marginTop: '-0.5rem' }}>
                            <button
                                type="button"
                                onClick={() => { setIsForgotPassword(true); setError(''); setSuccessMsg(''); }}
                                style={{
                                    color: 'var(--color-primary)',
                                    fontSize: '0.875rem',
                                    fontWeight: '500'
                                }}
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    <button
                        type="submit"
                        style={{
                            marginTop: '1rem',
                            padding: '0.75rem',
                            borderRadius: 'var(--radius-md)',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            fontWeight: '600',
                            transition: 'background-color 0.2s'
                        }}
                    >
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--color-text-muted)' }}>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                    </span>
                    <button
                        onClick={() => { setIsLogin(!isLogin); setError(''); setSuccessMsg(''); }}
                        style={{ color: 'var(--color-primary)', fontWeight: '500' }}
                    >
                        {isLogin ? 'Sign Up' : 'Login'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
