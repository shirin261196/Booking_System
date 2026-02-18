import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contactCountryCode: '+91',
    contactNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          contactCountryCode: form.contactCountryCode,
          contactNumber: form.contactNumber,
          password: form.password,
          confirmPassword: form.confirmPassword,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Sign up failed');
      if (data.token) localStorage.setItem('token', data.token);
      navigate('/select-slots');
    } catch (err) {
      const msg = err?.message === 'Failed to fetch'
        ? 'Cannot connect to server. Make sure the backend is running (npm run dev in backend folder).'
        : (err.message || 'Sign up failed');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
     

      <div className="auth-panel auth-panel--signup">
        <h1 className="auth-title">Sign Up</h1>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form-container auth-form-container--signup">
            <div className="auth-row">
              <div className="auth-field">
                <label className="auth-label">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className="auth-input"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="auth-field">
                <label className="auth-label">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="auth-input"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label className="auth-label">Email Id</label>
            <input
              type="email"
              name="email"
              className="auth-input"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label className="auth-label">Contact Number</label>
            <div className="auth-contact-row">
              <select
                name="contactCountryCode"
                className="auth-input auth-input--country"
                value={form.contactCountryCode}
                onChange={handleChange}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+61">+61</option>
              </select>
              <input
                type="tel"
                name="contactNumber"
                className="auth-input auth-input--phone"
                placeholder="Contact number"
                value={form.contactNumber}
                onChange={handleChange}
                required
              />
            </div>

            <label className="auth-label">Password</label>
            <input
              type="password"
              name="password"
              className="auth-input"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />

            <label className="auth-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className="auth-input"
              placeholder="Confirm password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <p className="auth-link-text">
            Already have an Account? <Link to="/login">Login</Link>
          </p>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
      </div>
    </div>
  );
}
