import { useState } from 'react';
import api from '../../api/axios';

export default function RegisterUser() {
  const [form, setForm] = useState({ username: '', password: '', fullName: '', role: 'POLICE' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg(''); setError('');
    try {
      await api.post('/api/auth/register', form);
      setMsg(`User "${form.username}" registered successfully.`);
      setForm({ username: '', password: '', fullName: '', role: 'OFFICER' });
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  }

  return (
    <div>
      <div className="page-title">Register New User</div>
      <div className="card" style={{ maxWidth: 500 }}>
        {msg && <div className="alert alert-success">{msg}</div>}
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Username</label>
              <input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                <option value="POLICE">Police</option>
                <option value="GOVERNMENT">Government</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary">Register User</button>
          </div>
        </form>
      </div>
    </div>
  );
}
