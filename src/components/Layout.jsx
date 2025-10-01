
    import React from 'react';
    import { Link, useLocation } from 'react-router-dom';
    import { motion } from 'framer-motion';
    import { useAuth } from '@/contexts/SupabaseAuthContext';
    import { Button } from '@/components/ui/button';
    import { LayoutDashboard, LogOut, LogIn, Home } from 'lucide-react';

    const Layout = ({ children }) => {
      const { user, signOut } = useAuth();
      const location = useLocation();

      const isLandingPage = location.pathname === '/';

      if (isLandingPage) {
        return <main>{children}</main>;
      }

      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 text-gray-800">
          <header className="sticky top-0 z-50 glass-effect-nav shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
              <Link to="/" className="flex items-center gap-2">
                <motion.div
                  whileHover={{ rotate: 15 }}
                  className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center"
                >
                   <Home className="w-5 h-5 text-white" />
                </motion.div>
                <span className="font-bold text-xl text-gray-700 hidden sm:inline">Church Form</span>
              </Link>
              <div className="flex items-center gap-2 sm:gap-4">
                {user ? (
                  <>
                    {location.pathname !== '/admin' && (
                      <Button asChild variant="ghost" size="sm">
                        <Link to="/admin">
                          <LayoutDashboard className="w-4 h-4 sm:mr-2" />
                          <span className="hidden sm:inline">Dashboard</span>
                        </Link>
                      </Button>
                    )}
                    <Button onClick={signOut} variant="outline" size="sm">
                      <LogOut className="w-4 h-4 sm:mr-2" />
                      <span className="hidden sm:inline">Sign Out</span>
                    </Button>
                  </>
                ) : (
                  location.pathname !== '/signin' && (
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/signin">
                        <LogIn className="w-4 h-4 sm:mr-2" />
                        <span className="hidden sm:inline">Admin Login</span>
                      </Link>
                    </Button>
                  )
                )}
              </div>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      );
    };

    export default Layout;
  