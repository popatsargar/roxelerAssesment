import { useState } from 'react';
import { useAuth } from '../../services/AuthContext';
import { apiRequest } from '../../services/api';

export function ProfilePage() {
  const auth = useAuth();
  const [form, setForm] = useState({ name: auth.user?.name || '', address: auth.user?.address || '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });

  const submit = async (event) => {
    event.preventDefault();
    const response = await apiRequest('/api/users/me', {
      method: 'PUT',
      body: JSON.stringify(form),
    });
    auth.user && Object.assign(auth.user, response.user);
  };

  const changePassword = async (event) => {
    event.preventDefault();
    await apiRequest('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(passwordForm),
    });
  };

  return (
    <div className="panel">
      <form onSubmit={submit}>
        <h2>Profile</h2>
        <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        <input value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
        <button type="submit">Update Profile</button>
      </form>
      <form onSubmit={changePassword} style={{ marginTop: 24 }}>
        <h3>Change Password</h3>
        <input type="password" placeholder="Current password" value={passwordForm.currentPassword} onChange={(event) => setPasswordForm({ ...passwordForm, currentPassword: event.target.value })} />
        <input type="password" placeholder="New password" value={passwordForm.newPassword} onChange={(event) => setPasswordForm({ ...passwordForm, newPassword: event.target.value })} />
        <button type="submit">Change Password</button>
      </form>
    </div>
  );
}
