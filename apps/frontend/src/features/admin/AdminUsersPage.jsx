import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';

export function AdminUsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    apiRequest('/api/users').then((response) => setUsers(response.data || response)).catch(() => null);
  }, []);

  return (
    <section>
      <h2>User Management</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th></tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}><td>{user.name}</td><td>{user.email}</td><td>{user.address}</td><td>{user.role}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
