import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI, tasksAPI, getApiError } from '../api';

function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'low',
    due_date: '',
  });

  const userEmail = localStorage.getItem('user_email') || 'Logged in user';

  const fetchTasks = useCallback(async () => {
    try {
      setError('');
      const response = await tasksAPI.getAll();
      setTasks(response.data);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user_email');
        navigate('/login');
        return;
      }
      setError(getApiError(err, 'Failed to fetch tasks'));
    }
  }, [navigate]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleLogout = async () => {
    try {
      const refresh = localStorage.getItem('refresh_token');
      if (refresh) {
        await authAPI.logout(refresh);
      }
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user_email');
      navigate('/login');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'pending',
      priority: 'low',
      due_date: '',
    });
    setEditingTask(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      if (editingTask) {
        await tasksAPI.update(editingTask.id, formData);
        setMessage('Task updated successfully.');
      } else {
        await tasksAPI.create(formData);
        setMessage('Task created successfully.');
      }
      resetForm();
      fetchTasks();
    } catch (err) {
      setError(getApiError(err, 'Failed to save task'));
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'pending',
      priority: task.priority || 'low',
      due_date: task.due_date || '',
    });
    setShowForm(true);
    setMessage('');
    setError('');
  };

  const handleDelete = async (id) => {
    setMessage('');
    setError('');

    try {
      await tasksAPI.delete(id);
      setMessage('Task deleted successfully.');
      fetchTasks();
    } catch (err) {
      setError(getApiError(err, 'Failed to delete task'));
    }
  };

  const getCreatorText = (task) => {
    const fullName = `${task.owner_first_name || ''} ${task.owner_last_name || ''}`.trim();
    if (fullName) return fullName;
    if (task.owner_email) return task.owner_email;
    if (task.owner) return `User #${task.owner}`;
    return 'Unknown';
  };

  return (
    <div className="page">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <p style={{ margin: '0 0 6px', color: '#60a5fa', fontWeight: 600 }}>
              RBAC Task Manager
            </p>
            <h1 style={{ margin: 0 }}>Welcome back</h1>
            <p style={{ margin: '10px 0 0', color: '#cbd5e1', maxWidth: '720px' }}>
              Secure task management with JWT authentication, protected routes, role-based
              access control, and PostgreSQL persistence.
            </p>
            <p style={{ margin: '10px 0 0', color: '#94a3b8' }}>
              Logged in as: <strong>{userEmail}</strong> | Total Tasks: <strong>{tasks.length}</strong>
            </p>
            <p style={{ margin: '8px 0 0', color: '#94a3b8' }}>
              Built by <strong>Shivani Sharma</strong> for Backend Developer Internship Assignment
            </p>
          </div>

          <div className="top-actions">
            <button className="primary-btn" onClick={() => setShowForm(true)}>
              Create New Task
            </button>
            <button className="secondary-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        {message && <div className="message success">{message}</div>}
        {error && <div className="message error">{error}</div>}

        {showForm && (
          <div className="panel">
            <h2>{editingTask ? 'Edit Task' : 'Create Task'}</h2>
            <p style={{ marginTop: 0, color: '#cbd5e1' }}>
              Add and manage tasks with secure ownership and role-based access.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select name="priority" value={formData.priority} onChange={handleChange}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  name="due_date"
                  value={formData.due_date}
                  onChange={handleChange}
                />
              </div>

              <div className="top-actions">
                <button type="submit" className="primary-btn">
                  {editingTask ? 'Update Task' : 'Create Task'}
                </button>
                <button type="button" className="secondary-btn" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <h2>Tasks</h2>

        {tasks.length === 0 ? (
          <div className="empty-state">No tasks found. Create your first task.</div>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                <h3>{task.title}</h3>
                <p>{task.description || 'No description provided.'}</p>

                <div className="task-meta">
                  <strong>Status:</strong> {task.status}
                </div>
                <div className="task-meta">
                  <strong>Priority:</strong> {task.priority}
                </div>
                {task.due_date && (
                  <div className="task-meta">
                    <strong>Due Date:</strong> {task.due_date}
                  </div>
                )}
                <div className="task-meta">
                  <strong>Created By:</strong> {getCreatorText(task)}
                </div>
                {task.owner_email && (
                  <div className="task-meta" style={{ color: '#94a3b8' }}>
                    {task.owner_email}
                  </div>
                )}

                <div className="task-actions">
                  <button className="secondary-btn" onClick={() => handleEdit(task)}>
                    Edit
                  </button>
                  <button className="danger-btn" onClick={() => handleDelete(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: '28px', color: '#94a3b8', fontSize: '0.95rem' }}>
          Frontend: React | Backend: Django REST Framework | Auth: JWT | Database: PostgreSQL
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
