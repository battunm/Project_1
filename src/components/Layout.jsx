import React from 'react';

const Layout = ({ children, onNavigate, currentPage, user, onLogout }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <nav className="glass-panel" style={{
                position: 'fixed',
                top: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'calc(100% - 2rem)',
                maxWidth: '1200px',
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 1000
            }}>
                <div style={{ fontWeight: '700', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--color-primary)' }}>Cert</span>Tracker
                </div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    {user && (
                        <button
                            onClick={() => onNavigate(user.role === 'admin' ? 'admin' : 'dashboard')}
                            style={{
                                color: (currentPage === 'dashboard' || currentPage === 'admin') ? 'var(--color-primary)' : 'var(--color-text)',
                                fontWeight: (currentPage === 'dashboard' || currentPage === 'admin') ? '600' : '400'
                            }}
                        >
                            Dashboard
                        </button>
                    )}
                    {!user ? (
                        <button
                            onClick={() => onNavigate('landing')}
                            style={{
                                color: currentPage === 'landing' ? 'var(--color-primary)' : 'var(--color-text)',
                                fontWeight: currentPage === 'landing' ? '600' : '400'
                            }}
                        >
                            Home
                        </button>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <button
                                onClick={() => onNavigate('profile')}
                                style={{
                                    color: currentPage === 'profile' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                                    fontSize: '0.875rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    cursor: 'pointer',
                                    background: 'none',
                                    border: 'none',
                                    padding: 0
                                }}
                            >
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--color-primary)',
                                    color: 'white',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    fontWeight: '600'
                                }}>
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                                <span>{user.username}</span>
                            </button>
                            <button
                                onClick={onLogout}
                                style={{
                                    color: 'var(--color-text)',
                                    fontWeight: '500',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.5rem 1rem',
                                    borderRadius: 'var(--radius-full)',
                                    border: '1px solid var(--color-border)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.05)'
                                }}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            <main style={{ flex: 1, paddingTop: '6rem' }}>
                {children}
            </main>

            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                color: 'var(--color-text-muted)',
                fontSize: '0.875rem'
            }}>
                © {new Date().getFullYear()} CertTracker. All rights reserved.
            </footer>
        </div>
    );
};

export default Layout;
