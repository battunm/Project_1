import React, { useState } from 'react';

const ApplicationPage = ({ job, onNavigate }) => {
    const [resume, setResume] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    if (!job) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
                <p>No job selected. Please return to the dashboard.</p>
                <button
                    onClick={() => onNavigate('dashboard')}
                    style={{
                        marginTop: '1rem',
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        border: 'none',
                        cursor: 'pointer'
                    }}
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setResume(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);

            // Redirect after 2 seconds
            setTimeout(() => {
                onNavigate('dashboard');
            }, 2000);
        }, 1500);
    };

    if (submitted) {
        return (
            <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', maxWidth: '500px' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(16, 185, 129, 0.2)',
                        color: 'var(--color-success)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '3rem',
                        margin: '0 auto 1.5rem'
                    }}>
                        ✓
                    </div>
                    <h2 style={{ marginBottom: '1rem' }}>Application Submitted!</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>
                        Your application for <strong>{job.role}</strong> at <strong>{job.company}</strong> has been received.
                    </p>
                    <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                        Redirecting to dashboard...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: '800px', margin: '2rem auto' }}>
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
                    gap: '0.5rem'
                }}
            >
                ← Back to Dashboard
            </button>

            <div className="glass-panel" style={{ padding: '2.5rem' }}>
                <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{job.role}</h1>
                    <h3 style={{ color: 'var(--color-primary)', fontWeight: '500' }}>{job.company}</h3>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ marginBottom: '0.75rem', color: 'var(--color-text-muted)' }}>Job Description</h4>
                    <p style={{ lineHeight: '1.6' }}>{job.description}</p>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ marginBottom: '0.75rem', color: 'var(--color-text-muted)' }}>Required Skills</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {job.requiredCerts.map((cert, idx) => (
                            <span key={idx} style={{
                                fontSize: '0.875rem',
                                padding: '0.25rem 0.75rem',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                color: 'var(--color-text)'
                            }}>
                                {cert}
                            </span>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Submit Your Application</h3>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '500' }}>
                            Upload Resume / CV
                        </label>
                        <div style={{
                            border: '2px dashed var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: '2rem',
                            textAlign: 'center',
                            backgroundColor: 'rgba(255, 255, 255, 0.02)',
                            cursor: 'pointer',
                            position: 'relative'
                        }}>
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleFileChange}
                                required
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    opacity: 0,
                                    cursor: 'pointer'
                                }}
                            />
                            {resume ? (
                                <div>
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📄</div>
                                    <p style={{ fontWeight: '500' }}>{resume.name}</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                        {(resume.size / 1024).toFixed(2)} KB
                                    </p>
                                </div>
                            ) : (
                                <div>
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>☁️</div>
                                    <p style={{ fontWeight: '500' }}>Click or drag to upload resume</p>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                                        PDF, DOC, DOCX (Max 5MB)
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!resume || isSubmitting}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            backgroundColor: resume && !isSubmitting ? 'var(--color-primary)' : 'var(--color-border)',
                            color: 'white',
                            borderRadius: 'var(--radius-md)',
                            border: 'none',
                            fontSize: '1.125rem',
                            fontWeight: '600',
                            cursor: resume && !isSubmitting ? 'pointer' : 'not-allowed',
                            transition: 'background-color 0.2s'
                        }}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ApplicationPage;
