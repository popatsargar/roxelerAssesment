import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './services/AuthContext';
import { Shell } from './components/Shell';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { LoginPage } from './features/auth/LoginPage';
import { RegisterPage } from './features/auth/RegisterPage';
import { AdminDashboard } from './features/admin/AdminDashboard';
import { AdminUsersPage } from './features/admin/AdminUsersPage';
import { AdminStoresPage } from './features/admin/AdminStoresPage';
import { UserDashboard } from './features/user/UserDashboard';
import { StoreListingPage } from './features/user/StoreListingPage';
import { OwnerDashboard } from './features/owner/OwnerDashboard';
import { ProfilePage } from './features/profile/ProfilePage';
import { useAuth } from './services/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Shell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<RoleDashboard />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="stores" element={<AdminStoresPage />} />
          <Route path="store-listing" element={<StoreListingPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

function RoleDashboard() {
  return (
    <ProtectedRoute roles={['SYSTEM_ADMIN', 'NORMAL_USER', 'STORE_OWNER']}>
      <DashboardByRole />
    </ProtectedRoute>
  );
}

function DashboardByRole() {
  const auth = useAuth();
  const role = auth.user?.role;
  if (role === 'SYSTEM_ADMIN') return <AdminDashboard />;
  if (role === 'STORE_OWNER') return <OwnerDashboard />;
  return <UserDashboard />;
}
