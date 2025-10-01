
    import React from 'react';
    import { Navigate } from 'react-router-dom';
    import { useAuth } from '@/contexts/SupabaseAuthContext';
    import { Loader2 } from 'lucide-react';

    const ProtectedRoute = ({ children }) => {
      const { user, loading } = useAuth();

      if (loading) {
        return (
          <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
          </div>
        );
      }

      if (!user) {
        return <Navigate to="/signin" replace />;
      }

      return children;
    };

    export default ProtectedRoute;
  