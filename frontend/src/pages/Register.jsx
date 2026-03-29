import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI, getApiError } from '../api';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await authAPI.register(formData);
      setMessage('Registration successful. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(getApiError(err, 'Registration failed'));
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
  <p style={{ margin: '0 0 6px', color: '#60a5fa', fontWeight: 600 }}>
    RBAC Task Manager
  </p>
  <h1>Register</h1>
  <p style={{ margin: '0 0 20px', color: '#cbd5e1' }}>
    Create an account to access a secure task dashboard with role-based permissions.
  </p>
  <p style={{ margin: '0 0 22px', color: '#94a3b8', fontSize: '0.95rem' }}>
    Built by <strong>Shivani Sharma</strong> for Backend Developer Internship Assignment
  </p>

  {message && <div className="message success">{message}</div>}
  {error && <div className="message error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>First Name</label>
            <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
          </div>

          <button type="submit" className="primary-btn">Register</button>
        </form>

        <p style={{ marginTop: '18px' }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
