import React from 'react';

const LearnMorePage = ({ onNavigate }) => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                {/* Header Section */}
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to right, #fff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        How It Works
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', lineHeight: '1.75' }}>
                        Discover how Certification Tracker simplifies professional credential management for individuals and organizations.
                    </p>
                </div>

                {/* Workflow Section */}
                <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2.5rem', fontSize: '2rem' }}>Simple 3-Step Process</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                                color: 'var(--color-primary)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                                margin: '0 auto 1.5rem'
                            }}>1</div>
                            <h3 style={{ marginBottom: '1rem' }}>Sign Up</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>Create your secure account as a Professional or Administrator.</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                                color: 'var(--color-success)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                                margin: '0 auto 1.5rem'
                            }}>2</div>
                            <h3 style={{ marginBottom: '1rem' }}>Add Certifications</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>Upload your credentials manually or have them assigned by an Admin.</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                                color: 'var(--color-warning)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                                margin: '0 auto 1.5rem'
                            }}>3</div>
                            <h3 style={{ marginBottom: '1rem' }}>Track & Renew</h3>
                            <p style={{ color: 'var(--color-text-muted)' }}>Get notified before expiry and renew directly through the platform.</p>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
                    <div className="glass-panel" style={{ padding: '2.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#60a5fa' }}>For Professionals</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                Centralized Digital Wallet
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                Automated Expiry Reminders
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                Instant Verification Links
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                Profile Customization
                            </li>
                        </ul>
                    </div>
                    <div className="glass-panel" style={{ padding: '2.5rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#f472b6' }}>For Administrators</h3>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                User Management Dashboard
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                Assign Certifications to Users
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                One-Click Renewals
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <span style={{ color: 'var(--color-success)' }}>✓</span>
                                Organization-wide Oversight
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Call to Action */}
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Ready to get started?</h2>
                    <button
                        onClick={() => onNavigate('landing')}
                        style={{
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            padding: '1rem 2.5rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '1.125rem',
                            fontWeight: '600',
                            boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
                            transition: 'transform 0.2s',
                            cursor: 'pointer'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        Join Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LearnMorePage;
