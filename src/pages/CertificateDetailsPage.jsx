import React from 'react';

const CertificateDetailsPage = ({ certificate, onNavigate }) => {
    if (!certificate) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <p>No certificate selected. Please return to the dashboard.</p>
                <button
                    onClick={() => onNavigate('dashboard')}
                    style={{
                        marginTop: '1rem',
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: '500'
                    }}
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'var(--color-success)';
            case 'Expiring Soon': return 'var(--color-warning)';
            case 'Expired': return 'var(--color-danger)';
            default: return 'var(--color-text-muted)';
        }
    };

    return (
        <div className="container" style={{ maxWidth: '900px', margin: '2rem auto' }}>
            <button
                onClick={() => onNavigate('dashboard')}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-text-muted)',
                    cursor: 'pointer',
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.875rem'
                }}
            >
                ← Back to Dashboard
            </button>

            <div className="glass-panel" style={{ padding: '3rem' }}>
                {/* Header */}
                <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '2rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{certificate.name}</h1>
                        <span style={{
                            fontSize: '0.875rem',
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: `${getStatusColor(certificate.status)}20`,
                            color: getStatusColor(certificate.status),
                            fontWeight: '600'
                        }}>
                            {certificate.status}
                        </span>
                    </div>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem' }}>
                        Issued by {certificate.issuer}
                    </p>
                </div>

                {/* Details Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Issue Date
                        </h3>
                        <p style={{ fontSize: '1.125rem', fontWeight: '500' }}>{certificate.issueDate}</p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Expiry Date
                        </h3>
                        <p style={{ fontSize: '1.125rem', fontWeight: '500' }}>{certificate.expiryDate}</p>
                    </div>
                    {certificate.score && (
                        <div>
                            <h3 style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Score / Grade
                            </h3>
                            <p style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--color-success)' }}>{certificate.score}</p>
                        </div>
                    )}
                </div>

                {/* Additional Information */}
                {certificate.description && (
                    <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
                        <h3 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Description</h3>
                        <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                            {certificate.description}
                        </p>
                    </div>
                )}

                {/* Certificate ID */}
                <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                        Certificate ID: <span style={{ fontFamily: 'monospace', color: 'var(--color-text)' }}>{certificate.id}</span>
                    </p>
                </div>

                {/* Action Buttons */}
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => onNavigate('dashboard')}
                        style={{
                            flex: 1,
                            padding: '0.75rem 1.5rem',
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            borderRadius: 'var(--radius-md)',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '1rem'
                        }}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CertificateDetailsPage;
