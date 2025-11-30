import React, { useState, useEffect } from 'react';
import { CertService } from '../services/CertService';
import { AuthService } from '../services/AuthService';
import AddCertificationModal from '../components/AddCertificationModal';

const AdminDashboard = () => {
    const [certifications, setCertifications] = useState([]);
    const [users, setUsers] = useState([]);
    const [filterUser, setFilterUser] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [renewModalOpen, setRenewModalOpen] = useState(false);
    const [selectedCert, setSelectedCert] = useState(null);
    const [newExpiryDate, setNewExpiryDate] = useState('');

    const [notifyModalOpen, setNotifyModalOpen] = useState(false);
    const [notifyData, setNotifyData] = useState(null);

    useEffect(() => {
        loadCertifications();
        loadUsers();
    }, []);

    const loadCertifications = () => {
        const allCerts = CertService.getAllCertifications();
        setCertifications(allCerts);
    };

    const loadUsers = () => {
        const allUsers = AuthService.getUsers();
        setUsers(allUsers);
    };

    const handleAddCertification = (certData) => {
        const targetUser = certData.username || 'admin';
        CertService.addCertification(certData, targetUser);
        loadCertifications();

        // Prepare notification data
        if (targetUser !== 'admin') {
            const user = users.find(u => u.username === targetUser);
            if (user && user.email) {
                setNotifyData({
                    email: user.email,
                    certName: certData.name,
                    expiryDate: certData.expiryDate,
                    username: user.username
                });
                setNotifyModalOpen(true);
            }
        }
    };

    const sendNotificationEmail = () => {
        if (!notifyData) return;

        const subject = encodeURIComponent(`New Certificate Assigned: ${notifyData.certName}`);
        const body = encodeURIComponent(
            `Hello ${notifyData.username},\n\n` +
            `You have been assigned a new certificate: ${notifyData.certName}.\n` +
            `Please ensure you complete the necessary requirements before the expiry date: ${notifyData.expiryDate}.\n\n` +
            `Best regards,\nAdmin Team`
        );

        window.location.href = `mailto:${notifyData.email}?subject=${subject}&body=${body}`;
        setNotifyModalOpen(false);
    };

    const handleRenewClick = (cert) => {
        setSelectedCert(cert);
        setNewExpiryDate(cert.expiryDate); // Pre-fill
        setRenewModalOpen(true);
    };

    const handleRenewSubmit = (e) => {
        e.preventDefault();
        if (selectedCert) {
            CertService.renewCertification(selectedCert.id, newExpiryDate);
            setRenewModalOpen(false);
            loadCertifications();
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'var(--color-success)';
            case 'Expiring Soon': return 'var(--color-warning)';
            case 'Expired': return 'var(--color-danger)';
            default: return 'var(--color-text-muted)';
        }
    };

    const filteredCertifications = filterUser === 'All'
        ? certifications
        : certifications.filter(cert => cert.username === filterUser);

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2>Admin Dashboard</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Manage all certification records.</p>
                </div>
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

            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <label style={{ color: 'var(--color-text-muted)', fontWeight: '500' }}>Filter by User:</label>
                <select
                    value={filterUser}
                    onChange={(e) => setFilterUser(e.target.value)}
                    style={{
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: 'var(--color-text)',
                        outline: 'none',
                        minWidth: '200px'
                    }}
                >
                    <option value="All" style={{ color: 'black' }}>All Users</option>
                    {users.map(user => (
                        <option key={user.id} value={user.username} style={{ color: 'black' }}>
                            {user.username} ({user.role})
                        </option>
                    ))}
                </select>
            </div>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <th style={{ padding: '1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>User</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>Certification</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>Issuer</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>Expiry</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>Status</th>
                            <th style={{ padding: '1rem', fontWeight: '600', color: 'var(--color-text-muted)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCertifications.map(cert => (
                            <tr key={cert.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                <td style={{ padding: '1rem' }}>{cert.username}</td>
                                <td style={{ padding: '1rem' }}>{cert.name}</td>
                                <td style={{ padding: '1rem', color: 'var(--color-text-muted)' }}>{cert.issuer}</td>
                                <td style={{ padding: '1rem' }}>{cert.expiryDate}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        backgroundColor: `${getStatusColor(cert.status)}20`,
                                        color: getStatusColor(cert.status),
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: '0.875rem',
                                        fontWeight: '500'
                                    }}>
                                        {cert.status}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <button
                                        onClick={() => handleRenewClick(cert)}
                                        style={{
                                            color: 'var(--color-primary)',
                                            marginRight: '1rem',
                                            fontSize: '0.875rem',
                                            fontWeight: '500'
                                        }}
                                    >
                                        Renew
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredCertifications.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                    No certifications found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddCertificationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleAddCertification}
                isAdmin={true}
                users={users}
            />

            {/* Renew Modal */}
            {renewModalOpen && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2000,
                    backdropFilter: 'blur(5px)'
                }}>
                    <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Renew Certification</h3>
                        <form onSubmit={handleRenewSubmit}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>
                                    New Expiry Date
                                </label>
                                <input
                                    type="date"
                                    value={newExpiryDate}
                                    onChange={(e) => setNewExpiryDate(e.target.value)}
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
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                <button
                                    type="button"
                                    onClick={() => setRenewModalOpen(false)}
                                    style={{
                                        padding: '0.75rem 1.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        color: 'var(--color-text)',
                                        fontWeight: '500'
                                    }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    style={{
                                        padding: '0.75rem 1.5rem',
                                        borderRadius: 'var(--radius-md)',
                                        backgroundColor: 'var(--color-primary)',
                                        color: 'white',
                                        fontWeight: '600'
                                    }}
                                >
                                    Renew
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Notification Modal */}
            {notifyModalOpen && notifyData && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 2000,
                    backdropFilter: 'blur(5px)'
                }}>
                    <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '2rem', textAlign: 'center' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Notify User?</h3>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                            Do you want to send an email to <strong>{notifyData.username}</strong> regarding this new assignment?
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button
                                onClick={() => setNotifyModalOpen(false)}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--color-text)',
                                    fontWeight: '500',
                                    border: '1px solid var(--color-border)',
                                    background: 'transparent'
                                }}
                            >
                                No, Skip
                            </button>
                            <button
                                onClick={sendNotificationEmail}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: 'var(--radius-md)',
                                    backgroundColor: 'var(--color-primary)',
                                    color: 'white',
                                    fontWeight: '600'
                                }}
                            >
                                Yes, Send Email
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
