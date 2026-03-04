import React, { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { EnrollmentProvider } from './context/EnrollmentContext';
import { Sidebar } from './components/Sidebar';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { EnrollmentForm } from './pages/EnrollmentForm';
import { Requirements } from './pages/Requirements';
import { ApplicationStatus } from './pages/ApplicationStatus';
import { AdminDashboard } from './pages/AdminDashboard';
import { Contact } from './pages/Contact';
function AppContent() {
  const { user, isLoading } = useAuth();
  const [activePage, setActivePage] = useState('enrollment');
  const [isLoginView, setIsLoginView] = useState(true);
  // Reset active page when role changes
  useEffect(() => {
    if (user?.role === 'admin') {
      setActivePage('adminDashboard');
    } else {
      setActivePage('enrollment');
    }
  }, [user?.role]);
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFBEB]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#BAE6FD] border-t-transparent"></div>
      </div>);

  }
  if (!user) {
    return isLoginView ?
    <LoginPage onSwitchToSignup={() => setIsLoginView(false)} /> :

    <SignupPage onSwitchToLogin={() => setIsLoginView(true)} />;

  }
  const renderPage = () => {
    switch (activePage) {
      // Student Pages
      case 'enrollment':
        return <EnrollmentForm onSuccess={() => setActivePage('status')} />;
      case 'requirements':
        return <Requirements />;
      case 'status':
        return (
          <ApplicationStatus
            onStartEnrollment={() => setActivePage('enrollment')} />);


      // Admin Pages
      case 'adminDashboard':
        return <AdminDashboard />;
      // Shared Pages
      case 'contact':
        return <Contact />;
      default:
        return user.role === 'admin' ?
        <AdminDashboard /> :

        <EnrollmentForm onSuccess={() => setActivePage('status')} />;

    }
  };
  return (
    <div className="min-h-screen bg-[#FFFBEB]">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="ml-[260px] min-h-screen transition-all duration-300">
        {renderPage()}
      </main>
    </div>);

}
export function App() {
  return (
    <AuthProvider>
      <EnrollmentProvider>
        <AppContent />
      </EnrollmentProvider>
    </AuthProvider>);

}