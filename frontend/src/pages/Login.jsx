import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSlots } from '../api/client';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Login failed');
      if (data.token) localStorage.setItem('token', data.token);
      try {
        const slots = await getSlots();
        if (slots && slots.length > 0) {
          navigate('/scheduled-classes');
        } else {
          navigate('/select-slots');
        }
      } catch {
        navigate('/select-slots');
      }
    } catch (err) {
      const msg = err?.message === 'Failed to fetch'
        ? 'Cannot connect to server. Make sure the backend is running (npm run dev in backend folder).'
        : (err.message || 'Invalid email or password');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
     

      <div className="auth-panel">
        <h1 className="auth-title">Login</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-container">
            <label className="auth-label">Email Id</label>
            <input
              type="email"
              className="auth-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label className="auth-label">Password</label>
            <input
              type="password"
              className="auth-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <p className="auth-link-text">
            <Link to="/signup">Create a new account</Link>
          </p>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}
