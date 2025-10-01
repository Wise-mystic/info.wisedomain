import React from 'react';
    import { Navigate, useLocation } from 'react-router-dom';

    const ClientRoute = ({ children }) => {
      const location = useLocation();

      if (location.state?.fromLanding) {
        return children;
      }

      return <Navigate to="/" replace />;
    };

    export default ClientRoute;