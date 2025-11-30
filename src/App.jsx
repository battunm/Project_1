import { useState, useEffect } from 'react'
import './App.css'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AuthPage from './pages/AuthPage'
import ProfilePage from './pages/ProfilePage'
import ContactPage from './pages/ContactPage'
import LearnMorePage from './pages/LearnMorePage'
import ApplicationPage from './pages/ApplicationPage'
import CertificateDetailsPage from './pages/CertificateDetailsPage'
import { AuthService } from './services/AuthService'

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [authRole, setAuthRole] = useState('user'); // 'user' or 'admin' for the auth page
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    const currentUser = AuthService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      // Redirect to appropriate dashboard if on landing or auth page
      if (currentPage === 'landing' || currentPage === 'auth') {
        setCurrentPage(currentUser.role === 'admin' ? 'admin' : 'dashboard');
      }
    }
  }, []);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setCurrentPage(loggedInUser.role === 'admin' ? 'admin' : 'dashboard');
  };

  const handleLogout = () => {
    AuthService.logout();
    setUser(null);
    setCurrentPage('landing');
  };

  const handleNavigate = (page, data = null) => {
    if (page === 'application' && data) {
      setSelectedJob(data);
    }

    if (page === 'certificate-details' && data) {
      setSelectedCertificate(data);
    }

    if (page === 'landing' && user) {
      setCurrentPage(page);
    } else {
      setCurrentPage(page);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onUserLogin={() => { setAuthRole('user'); setCurrentPage('auth'); }}
            onAdminLogin={() => { setAuthRole('admin'); setCurrentPage('auth'); }}
            user={user}
            onNavigate={handleNavigate}
          />
        );
      case 'auth':
        return <AuthPage role={authRole} onLoginSuccess={handleLogin} />;
      case 'dashboard':
        return user && user.role === 'user' ? <UserDashboard onNavigate={handleNavigate} /> : <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Access Denied. Please login as User.</div>;
      case 'admin':
        return user && user.role === 'admin' ? <AdminDashboard /> : <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Access Denied. Please login as Admin.</div>;
      case 'profile':
        return <ProfilePage user={user} />;
      case 'contact':
        return <ContactPage />;
      case 'learn-more':
        return <LearnMorePage onNavigate={handleNavigate} />;
      case 'application':
        return <ApplicationPage job={selectedJob} onNavigate={handleNavigate} />;
      case 'certificate-details':
        return <CertificateDetailsPage certificate={selectedCertificate} onNavigate={handleNavigate} />;
      default:
        return <div>Page Not Found</div>;
    }
  };

  const getBackgroundStyle = () => {
    switch (currentPage) {
      case 'landing':
        return 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'; // Dark Blue/Slate
      case 'auth':
        return 'linear-gradient(135deg, #2e1065 0%, #4c1d95 100%)'; // Deep Purple
      case 'dashboard':
      case 'admin':
        return 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'; // Slate Gray
      case 'profile':
        return 'linear-gradient(135deg, #312e81 0%, #4338ca 100%)'; // Indigo
      case 'contact':
        return 'linear-gradient(135deg, #064e3b 0%, #059669 100%)'; // Emerald/Teal
      case 'learn-more':
        return 'linear-gradient(135deg, #0f172a 0%, #334155 100%)'; // Darker Slate
      case 'application':
        return 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'; // Dark Slate/Black
      case 'certificate-details':
        return 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'; // Slate Gray
      default:
        return 'var(--color-background)';
    }
  };

  return (
    <div style={{ background: getBackgroundStyle(), minHeight: '100vh', transition: 'background 0.5s ease' }}>
      <Layout onNavigate={handleNavigate} currentPage={currentPage} user={user} onLogout={handleLogout}>
        {renderPage()}
      </Layout>
    </div>
  );
}

export default App
