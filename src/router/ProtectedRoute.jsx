import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const ProtectedRoute = ({ allowedRoles }) => {
  const { user, token } = useAuthStore();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles) {
      if(!user) {
          // Attempting to resolve if user state is empty but we have token
          return <div>Loading...</div>; // Should ideally wait for init to finish.
      }
      
      if (!allowedRoles.includes(user.role)) {
         if (user.role === 'Admin') return <Navigate to="/admin" replace />;
         if (user.role === 'Doctor') return <Navigate to="/doctor" replace />;
         if (user.role === 'Merchant') return <Navigate to="/merchant" replace />;
         return <Navigate to="/login" replace />;
      }
  }

  return <Outlet />;
};
