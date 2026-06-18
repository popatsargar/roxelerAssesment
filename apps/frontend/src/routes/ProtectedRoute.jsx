import { Navigate } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

export function ProtectedRoute({ children, roles }) {
  const auth = useAuth();

  if (auth.loading) {
    return <div className="page-shell">Loading...</div>;
  }

  if (!auth.user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(auth.user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
