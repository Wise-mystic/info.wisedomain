import React from 'react';
    import ReactDOM from 'react-dom/client';
    import { HelmetProvider } from 'react-helmet-async';
    import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
    import App from '@/App';
    import FormPage from '@/pages/FormPage';
    import AdminDashboard from '@/pages/AdminDashboard';
    import SignIn from '@/pages/SignIn';
    import ProtectedRoute from '@/components/ProtectedRoute';
    import ClientRoute from '@/components/ClientRoute';
    import Layout from '@/components/Layout';
    import { AuthProvider } from '@/contexts/SupabaseAuthContext';
    import '@/index.css';

    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <HelmetProvider>
          <Router>
            <AuthProvider>
              <Layout>
                <Routes>
                  <Route path="/" element={<App />} />
                  <Route 
                    path="/fill-form" 
                    element={
                      <ClientRoute>
                        <FormPage />
                      </ClientRoute>
                    } 
                  />
                  <Route path="/signin" element={<SignIn />} />
                  <Route 
                    path="/admin" 
                    element={
                      <ProtectedRoute>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } 
                  />
                </Routes>
              </Layout>
            </AuthProvider>
          </Router>
        </HelmetProvider>
      </React.StrictMode>
    );