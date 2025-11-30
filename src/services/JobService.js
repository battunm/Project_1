
export const JobService = {
    getAllJobs: () => {
        return [
            {
                id: 1,
                company: 'TechCorp Solutions',
                role: 'Senior React Developer',
                description: 'We are looking for an experienced React developer to lead our frontend team.',
                requiredCerts: ['React', 'JavaScript', 'Frontend'],
                salary: '$120,000 - $150,000'
            },
            {
                id: 2,
                company: 'CloudSystems Inc.',
                role: 'Cloud Architect',
                description: 'Design and manage scalable cloud infrastructure on AWS.',
                requiredCerts: ['AWS', 'Cloud', 'DevOps'],
                salary: '$130,000 - $160,000'
            },
            {
                id: 3,
                company: 'SecureNet',
                role: 'Cybersecurity Analyst',
                description: 'Monitor and protect our network infrastructure from threats.',
                requiredCerts: ['Security+', 'Cybersecurity', 'Network+'],
                salary: '$90,000 - $110,000'
            },
            {
                id: 4,
                company: 'DataFlow Analytics',
                role: 'Data Scientist',
                description: 'Analyze large datasets to drive business decisions.',
                requiredCerts: ['Python', 'Data Science', 'Machine Learning'],
                salary: '$110,000 - $140,000'
            },
            {
                id: 5,
                company: 'WebWizards',
                role: 'Full Stack Developer',
                description: 'Build dynamic web applications using the MERN stack.',
                requiredCerts: ['Full Stack', 'Node.js', 'React'],
                salary: '$100,000 - $130,000'
            },
            {
                id: 6,
                company: 'Microsoft Corporation',
                role: 'Azure Solutions Architect',
                description: 'Design enterprise-level cloud solutions using Microsoft Azure.',
                requiredCerts: ['Azure', 'Cloud', 'Microsoft'],
                salary: '$140,000 - $180,000'
            },
            {
                id: 7,
                company: 'Google LLC',
                role: 'Cloud Platform Engineer',
                description: 'Build and maintain infrastructure on Google Cloud Platform.',
                requiredCerts: ['GCP', 'Cloud', 'Kubernetes'],
                salary: '$150,000 - $190,000'
            },
            {
                id: 8,
                company: 'Amazon Web Services',
                role: 'DevOps Engineer',
                description: 'Automate deployment pipelines and manage AWS infrastructure.',
                requiredCerts: ['AWS', 'DevOps', 'CI/CD'],
                salary: '$125,000 - $165,000'
            },
            {
                id: 9,
                company: 'Oracle Corporation',
                role: 'Database Administrator',
                description: 'Manage and optimize Oracle database systems for enterprise clients.',
                requiredCerts: ['Oracle', 'Database', 'SQL'],
                salary: '$95,000 - $130,000'
            },
            {
                id: 10,
                company: 'Cisco Systems',
                role: 'Network Security Engineer',
                description: 'Implement and maintain network security protocols and systems.',
                requiredCerts: ['CCNA', 'Network+', 'Security+'],
                salary: '$100,000 - $135,000'
            },
            {
                id: 11,
                company: 'IBM',
                role: 'AI/ML Engineer',
                description: 'Develop machine learning models and AI solutions for enterprise applications.',
                requiredCerts: ['Machine Learning', 'Python', 'TensorFlow'],
                salary: '$130,000 - $170,000'
            },
            {
                id: 12,
                company: 'Salesforce',
                role: 'Salesforce Developer',
                description: 'Customize and develop solutions on the Salesforce platform.',
                requiredCerts: ['Salesforce', 'CRM', 'Apex'],
                salary: '$110,000 - $145,000'
            },
            {
                id: 13,
                company: 'Red Hat',
                role: 'Linux System Administrator',
                description: 'Manage and maintain Linux-based server infrastructure.',
                requiredCerts: ['Linux', 'RHCE', 'System Administration'],
                salary: '$85,000 - $115,000'
            },
            {
                id: 14,
                company: 'VMware',
                role: 'Virtualization Specialist',
                description: 'Design and implement virtualization solutions for enterprise clients.',
                requiredCerts: ['VMware', 'Virtualization', 'Cloud'],
                salary: '$105,000 - $140,000'
            },
            {
                id: 15,
                company: 'SAP',
                role: 'SAP Consultant',
                description: 'Implement and customize SAP solutions for business processes.',
                requiredCerts: ['SAP', 'ERP', 'Business Intelligence'],
                salary: '$115,000 - $155,000'
            },
            {
                id: 16,
                company: 'CompTIA',
                role: 'IT Support Specialist',
                description: 'Provide technical support and troubleshooting for IT systems.',
                requiredCerts: ['A+', 'Network+', 'IT Support'],
                salary: '$55,000 - $75,000'
            },
            {
                id: 17,
                company: 'Docker Inc.',
                role: 'Container Engineer',
                description: 'Build and manage containerized applications using Docker and Kubernetes.',
                requiredCerts: ['Docker', 'Kubernetes', 'DevOps'],
                salary: '$120,000 - $155,000'
            },
            {
                id: 18,
                company: 'MongoDB Inc.',
                role: 'NoSQL Database Developer',
                description: 'Design and optimize NoSQL database solutions.',
                requiredCerts: ['MongoDB', 'NoSQL', 'Database'],
                salary: '$100,000 - $135,000'
            },
            {
                id: 19,
                company: 'Atlassian',
                role: 'Agile Project Manager',
                description: 'Lead agile development teams using Jira and Confluence.',
                requiredCerts: ['Scrum', 'Agile', 'Project Management'],
                salary: '$95,000 - $125,000'
            },
            {
                id: 20,
                company: 'HashiCorp',
                role: 'Infrastructure as Code Engineer',
                description: 'Automate infrastructure provisioning using Terraform and Vault.',
                requiredCerts: ['Terraform', 'DevOps', 'Cloud'],
                salary: '$125,000 - $160,000'
            }
        ];
    },

    getEligibleJobs: (userCertifications) => {
        const allJobs = JobService.getAllJobs();

        // If user has no active certifications, return empty
        const activeCerts = userCertifications.filter(cert => cert.status === 'Active' || cert.status === 'Expiring Soon');
        if (activeCerts.length === 0) return [];

        // Simple matching logic: If user has a cert that contains any of the required cert keywords
        return allJobs.filter(job => {
            return job.requiredCerts.some(reqCert =>
                activeCerts.some(userCert =>
                    userCert.name.toLowerCase().includes(reqCert.toLowerCase())
                )
            );
        });
    }
};
