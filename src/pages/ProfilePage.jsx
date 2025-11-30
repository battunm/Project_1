import React, { useState, useRef } from 'react';
import { AuthService } from '../services/AuthService';

const ProfilePage = ({ user }) => {
    const [currentUser, setCurrentUser] = useState(user);
    const fileInputRef = useRef(null);
    const [error, setError] = useState('');

    if (!currentUser) return null;

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Check size (limit to 50KB)
        if (file.size > 50000) {
            setError('Image size must be less than 50KB');
            return;
        }
        setError('');

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result;
            const updatedUser = { ...currentUser, profileImage: base64String };

            try {
                AuthService.updateUser(updatedUser);
                setCurrentUser(updatedUser);
                // Force a reload or notify parent to update global state if needed, 
                // but for now local state update is enough for this page.
                // Ideally, App.js should listen to changes or we reload.
                // Let's just update local state.
            } catch (err) {
                setError('Failed to save image');
            }
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="container">
            <div className="glass-panel" style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div
                        onClick={handleImageClick}
                        style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontSize: '3rem',
                            fontWeight: '700',
                            margin: '0 auto 1rem',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'hidden',
                            border: '4px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        {currentUser.profileImage ? (
                            <img
                                src={currentUser.profileImage}
                                alt="Profile"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        ) : (
                            currentUser.username.charAt(0).toUpperCase()
                        )}

                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            backgroundColor: 'rgba(0,0,0,0.6)',
                            fontSize: '0.75rem',
                            padding: '0.25rem',
                            opacity: 0,
                            transition: 'opacity 0.2s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                            onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                        >
                            Change
                        </div>
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        style={{ display: 'none' }}
                    />

                    {error && <p style={{ color: 'var(--color-danger)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{error}</p>}

                    <h2>{currentUser.username}</h2>
                    <span style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.875rem',
                        color: 'var(--color-text-muted)'
                    }}>
                        {currentUser.role === 'admin' ? 'Administrator' : 'Professional User'}
                    </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>User ID</label>
                        <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-md)' }}>
                            {currentUser.id}
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Username</label>
                        <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-md)' }}>
                            {currentUser.username}
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Account Type</label>
                        <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-md)', textTransform: 'capitalize' }}>
                            {currentUser.role}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
