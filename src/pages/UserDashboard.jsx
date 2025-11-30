import React, { useState, useEffect } from 'react';
import { CertService } from '../services/CertService';
import { AuthService } from '../services/AuthService';
import { JobService } from '../services/JobService';
import AddCertificationModal from '../components/AddCertificationModal';

const UserDashboard = ({ onNavigate }) => {
    const [certifications, setCertifications] = useState([]);
    const [eligibleJobs, setEligibleJobs] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const currentUser = AuthService.getCurrentUser();

    useEffect(() => {
        if (currentUser) {
            const userCerts = CertService.getUserCertifications(currentUser.username);
            setCertifications(userCerts);

            const jobs = JobService.getEligibleJobs(userCerts);
            setEligibleJobs(jobs);
        }
    }, [currentUser]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'var(--color-success)';
            case 'Expiring Soon': return 'var(--color-warning)';
            case 'Expired': return 'var(--color-danger)';
            default: return 'var(--color-text-muted)';
        }
    };

    const handleAddCertification = (newCert) => {
        if (currentUser) {
            CertService.addCertification(newCert, currentUser.username);
            // Refresh list
            const userCerts = CertService.getUserCertifications(currentUser.username);
            setCertifications(userCerts);

            // Refresh jobs
            const jobs = JobService.getEligibleJobs(userCerts);
            setEligibleJobs(jobs);
        }
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>My Certifications</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <span>+</span> Add New
                </button>
            </div>

            {certifications.length === 0 ? (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    <p>No certifications found. Add your first one!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
                    {certifications.map(cert => (
                        <div key={cert.id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '4px',
                                height: '100%',
                                backgroundColor: getStatusColor(cert.status)
                            }} />

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{cert.name}</h3>
                                <span style={{
                                    fontSize: '0.75rem',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: 'var(--radius-full)',
                                    backgroundColor: `${getStatusColor(cert.status)}20`,
                                    color: getStatusColor(cert.status),
                                    fontWeight: '600',
                                    whiteSpace: 'nowrap'
                                }}>
                                    {cert.status}
                                </span>
                            </div>

                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                                Issued by {cert.issuer}
                            </p>

                            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Issued:</span>
                                    <span style={{ color: 'var(--color-text)' }}>{cert.issueDate}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Expires:</span>
                                    <span style={{ color: 'var(--color-text)' }}>{cert.expiryDate}</span>
                                </div>
                            </div>

                            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                                <button
                                    onClick={() => onNavigate('certificate-details', cert)}
                                    style={{
                                        flex: 1,
                                        padding: '0.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--color-border)',
                                        color: 'var(--color-text)',
                                        fontSize: '0.875rem',
                                        cursor: 'pointer'
                                    }}
                                >
                                    View
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Eligible Jobs Section */}
            {eligibleJobs.length > 0 && (
                <div style={{ marginTop: '3rem' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Eligible Opportunities</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                        Based on your certifications, you are eligible for the following roles:
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                        {eligibleJobs.map(job => (
                            <div key={job.id} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{job.role}</h3>
                                    <p style={{ color: 'var(--color-primary)', fontWeight: '500' }}>{job.company}</p>
                                </div>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>
                                    {job.description}
                                </p>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>Required Skills:</p>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        {job.requiredCerts.map((cert, idx) => (
                                            <span key={idx} style={{
                                                fontSize: '0.75rem',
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
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                    <span style={{ fontWeight: '600', color: 'var(--color-success)' }}>{job.salary}</span>
                                    <button
                                        onClick={() => onNavigate('application', job)}
                                        style={{
                                            backgroundColor: 'var(--color-primary)',
                                            color: 'white',
                                            padding: '0.5rem 1.25rem',
                                            borderRadius: 'var(--radius-full)',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}
                                    >
                                        Apply Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <AddCertificationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleAddCertification}
                isAdmin={false}
            />
        </div>
    );
};

export default UserDashboard;
