import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI, getApiError } from '../api';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await authAPI.login(formData);
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('user_email', formData.email);
      localStorage.setItem('refresh_token', response.data.refresh);
      navigate('/dashboard');
    } catch (err) {
      setError(getApiError(err, 'Login failed'));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p style={{ margin: '0 0 6px', color: '#60a5fa', fontWeight: 600 }}>
          RBAC Task Manager
        </p>
      <h1>Login</h1>
      <p style={{ margin: '0 0 20px', color: '#cbd5e1' }}>
        Secure task management with JWT authentication and role-based access control.
      </p>
      <p style={{ margin: '0 0 22px', color: '#94a3b8', fontSize: '0.95rem' }}>
    Built by <strong>Shivani Sharma</strong> for Backend Developer Internship Assignment
      </p>

    {error && <div className="message error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="primary-btn">Login</button>
        </form>

        <p style={{ marginTop: '18px' }}>
          Don&apos;t have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
