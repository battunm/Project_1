export const mockCertifications = [
    {
        id: 1,
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        issueDate: '2023-01-15',
        expiryDate: '2026-01-15',
        status: 'Active',
        fileUrl: '#'
    },
    {
        id: 2,
        name: 'Google Project Management Certificate',
        issuer: 'Google',
        issueDate: '2022-05-20',
        expiryDate: '2025-05-20',
        status: 'Expiring Soon',
        fileUrl: '#'
    },
    {
        id: 3,
        name: 'Certified Scrum Master (CSM)',
        issuer: 'Scrum Alliance',
        issueDate: '2021-03-10',
        expiryDate: '2023-03-10',
        status: 'Expired',
        fileUrl: '#'
    }
];

export const mockUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', certifications: 3 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', certifications: 5 },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', certifications: 2 },
];
