import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../services/AuthContext';

export function RegisterPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });

  const submit = async (event) => {
    event.preventDefault();
    await auth.register({ ...form });
    navigate('/dashboard');
  };

  return (
    <form className="auth-card" onSubmit={submit}>
      <h2>Register</h2>
      <input placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
      <input placeholder="Email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
      <input placeholder="Address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
      <input placeholder="Password" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
      <button type="submit">Create account</button>
    </form>
  );
}
