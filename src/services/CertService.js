const STORAGE_KEY_CERTS = 'cert_tracker_certs';

export const CertService = {
    getAllCertifications: () => {
        const certs = localStorage.getItem(STORAGE_KEY_CERTS);
        return certs ? JSON.parse(certs) : [];
    },

    getUserCertifications: (username) => {
        const allCerts = CertService.getAllCertifications();
        return allCerts.filter(cert => cert.username === username);
    },

    saveCertifications: (certs) => {
        localStorage.setItem(STORAGE_KEY_CERTS, JSON.stringify(certs));
    },

    addCertification: (cert, username) => {
        const certs = CertService.getAllCertifications();
        const newCert = {
            ...cert,
            id: Date.now(),
            username,
            status: 'Active', // Default status
            fileUrl: '#' // Placeholder
        };
        certs.push(newCert);
        CertService.saveCertifications(certs);
        return newCert;
    },

    renewCertification: (id, newExpiryDate) => {
        const certs = CertService.getAllCertifications();
        const updatedCerts = certs.map(cert => {
            if (cert.id === id) {
                return { ...cert, expiryDate: newExpiryDate, status: 'Active' };
            }
            return cert;
        });
        CertService.saveCertifications(updatedCerts);
        return updatedCerts.find(c => c.id === id);
    },

    deleteCertification: (id) => {
        const certs = CertService.getAllCertifications();
        const updatedCerts = certs.filter(cert => cert.id !== id);
        CertService.saveCertifications(updatedCerts);
    }
};
