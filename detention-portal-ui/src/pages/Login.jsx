import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/dashboard');
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) {
        setError('Wrong credentials. Please check your username and password.');
      } else if (status === 403) {
        setError('Access denied. You are not authorized to login.');
      } else {
        setError('Server error. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div className="login-card">
          <div className="login-govt-header">
            <span className="ashoka">🏛️</span>
            <h2>Criminal Detention Portal</h2>
            <p>Ministry of Home Affairs, Government of India</p>
            <p style={{ fontSize: 9, color: '#888', marginTop: 2 }}>अपराध निरोध पोर्टल | गृह मंत्रालय</p>
          </div>

          <div className="login-title">🔐 Authorised User Login</div>
       

          {error && <div className="alert alert-error">⛔ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group" style={{ marginBottom: 10 }}>
              <label>User ID / Username *</label>
              <input
                type="text"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
                required
                autoFocus
                placeholder="Enter your User ID"
              />
            </div>
            <div className="form-group" style={{ marginBottom: 14 }}>
              <label>Password *</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
                placeholder="Enter your Password"
              />
            </div>
            <button className="btn btn-primary" style={{ width: '100%', padding: '7px', fontSize: 13 }} disabled={loading}>
              {loading ? '⏳ Please Wait...' : '▶ LOGIN TO PORTAL'}
            </button>
          </form>

          <div className="login-notice">
            ℹ️ <strong>Instructions:</strong><br />
            1. This portal is for use by authorised govt. officials only.<br />
            2. Your IP address has been logged: 192.168.1.XXX<br />
            3. Password must be changed every 90 days.<br />
            4. In case of login issues, contact: <strong>helpdesk@cdp.gov.in</strong><br />
            5. Do NOT share your credentials with anyone.
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 8, fontSize: 10, color: '#333399' }}>
          © 2026 Ministry of Home Affairs, Government of India. All Rights Reserved.<br />
          Site designed, developed and maintained by NIC (National Informatics Centre)<br />
          <span style={{ color: '#cc0000' }}>Best viewed in 1024x768 resolution | IE 8.0+ / Firefox 3.6+</span>
        </div>
      </div>
    </div>
  );
}
