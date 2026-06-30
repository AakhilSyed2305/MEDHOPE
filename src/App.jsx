import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DatabaseProvider } from './context/DatabaseContext';
import { ToastProvider } from './components/Toast';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Campaigns from './pages/Campaigns';
import CampaignDetails from './pages/CampaignDetails';
import CreateFundraiser from './pages/CreateFundraiser';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

// Protected Route simulator
import { useAuth } from './context/AuthContext';
import { useToast } from './components/Toast';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, allowedRoles = [] }) {
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  if (!currentUser) {
    // Notify they need to log in
    showToast("Please sign in to access this page", "info");
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
    showToast("Unauthorized access role", "error");
    return <Navigate to="/" replace />;
  }

  return children;
}

// Scroll restoration helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <DatabaseProvider>
            
            {/* Scroll restoration */}
            <ScrollToTop />

            {/* Layout Wrapper */}
            <div className="flex flex-col min-h-screen">
              <Navbar />
              
              <main className="flex-grow">
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/campaigns" element={<Campaigns />} />
                  <Route path="/campaign/:id" element={<CampaignDetails />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />

                  {/* Patient Protected Dashboard */}
                  <Route 
                    path="/dashboard" 
                    element={
                      <ProtectedRoute allowedRoles={['patient']}>
                        <PatientDashboard />
                      </ProtectedRoute>
                    } 
                  />

                  {/* Create Fundraiser Wizard */}
                  <Route 
                    path="/create" 
                    element={
                      <ProtectedRoute allowedRoles={['patient']}>
                        <CreateFundraiser />
                      </ProtectedRoute>
                    } 
                  />

                  {/* Admin Protected Dashboard */}
                  <Route 
                    path="/admin" 
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } 
                  />

                  {/* Profile portal */}
                  <Route 
                    path="/profile" 
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    } 
                  />

                  {/* Fallback */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>

              <Footer />
            </div>

          </DatabaseProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}
