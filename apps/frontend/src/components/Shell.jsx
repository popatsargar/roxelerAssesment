import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

export function Shell() {
  const auth = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1>Store Rating Platform</h1>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {auth.user?.role === 'SYSTEM_ADMIN' && <NavLink to="/users">Users</NavLink>}
          {auth.user?.role === 'SYSTEM_ADMIN' && <NavLink to="/stores">Stores</NavLink>}
          {auth.user?.role === 'NORMAL_USER' && <NavLink to="/store-listing">Stores</NavLink>}
          <NavLink to="/profile">Profile</NavLink>
        </nav>
        <button onClick={auth.logout}>Logout</button>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
