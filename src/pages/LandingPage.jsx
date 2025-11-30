import React from 'react';

const LandingPage = ({ onUserLogin, onAdminLogin, user, onNavigate }) => {
    return (
        <div className="container">
            <section style={{
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: '2rem'
            }}>
                <div style={{ maxWidth: '800px' }}>
                    <h1 style={{
                        fontSize: '4rem',
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to right, #fff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Track Your Professional Growth
                    </h1>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: '2.5rem',
                        lineHeight: '1.75'
                    }}>
                        The ultimate platform for professionals to manage certifications, track renewals, and verify credentials in one secure place.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {user ? (
                            <button
                                onClick={() => onNavigate(user.role === 'admin' ? 'admin' : 'dashboard')}
                                style={{
                                    backgroundColor: 'var(--color-primary)',
                                    color: 'white',
                                    padding: '1rem 2rem',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: '1.125rem',
                                    fontWeight: '600',
                                    boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
                                    transition: 'transform 0.2s',
                                    minWidth: '200px'
                                }}
                                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                Go to Dashboard
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={onUserLogin}
                                    style={{
                                        backgroundColor: 'var(--color-primary)',
                                        color: 'white',
                                        padding: '1rem 2rem',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '1.125rem',
                                        fontWeight: '600',
                                        boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
                                        transition: 'transform 0.2s',
                                        minWidth: '160px'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    User Login
                                </button>
                                <button
                                    onClick={onAdminLogin}
                                    style={{
                                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                        color: 'white',
                                        padding: '1rem 2rem',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '1.125rem',
                                        fontWeight: '600',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        transition: 'transform 0.2s',
                                        minWidth: '160px'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    Admin Login
                                </button>
                            </>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
                        <button
                            onClick={() => onNavigate('learn-more')}
                            style={{
                                color: 'var(--color-text-muted)',
                                padding: '0.75rem 1.5rem',
                                fontSize: '1rem',
                                fontWeight: '500',
                                background: 'transparent',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-full)',
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-text)';
                                e.currentTarget.style.color = 'var(--color-text)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-border)';
                                e.currentTarget.style.color = 'var(--color-text-muted)';
                            }}
                        >
                            Learn More
                        </button>
                        <button
                            onClick={() => onNavigate('contact')}
                            style={{
                                color: 'var(--color-text-muted)',
                                padding: '0.75rem 1.5rem',
                                fontSize: '1rem',
                                fontWeight: '500',
                                background: 'transparent',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-full)',
                                transition: 'all 0.2s',
                                cursor: 'pointer'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-text)';
                                e.currentTarget.style.color = 'var(--color-text)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.borderColor = 'var(--color-border)';
                                e.currentTarget.style.color = 'var(--color-text-muted)';
                            }}
                        >
                            Contact Us
                        </button>
                    </div>
                </div>

                {/* Stats / Features Preview */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem',
                    width: '100%',
                    marginTop: '4rem'
                }}>
                    {[
                        { title: 'Secure Storage', desc: 'Keep your certificates safe and accessible anytime.' },
                        { title: 'Smart Reminders', desc: 'Never miss a renewal deadline with automated alerts.' },
                        { title: 'Easy Verification', desc: 'Share verifiable links with employers instantly.' }
                    ].map((feature, index) => (
                        <div key={index} className="glass-panel" style={{ padding: '2rem', textAlign: 'left' }}>
                            <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
