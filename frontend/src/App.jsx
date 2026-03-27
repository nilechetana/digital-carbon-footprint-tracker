import React, { useState, useEffect } from 'react'
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import api from './services/api'
import { setToken, getToken, logout as authLogout } from './services/auth'

// ==================== CSS Styles ====================
const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
    min-height: 100vh;
    position: relative;
    overflow-x: hidden;
  }

  body::before {
    content: '';
    position: fixed;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(52, 211, 153, 0.1) 0%, transparent 50%);
    animation: rotate 30s linear infinite;
    pointer-events: none;
  }

  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .app-container {
    min-height: 100vh;
    padding: 20px;
    position: relative;
    z-index: 1;
  }

  .auth-container {
    max-width: 440px;
    margin: 100px auto;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    padding: 50px;
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: slideUp 0.6s ease-out;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .auth-container h2 {
    text-align: center;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 35px;
    font-size: 32px;
    font-weight: 800;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-group label {
    display: block;
    margin-bottom: 8px;
    color: #555;
    font-weight: 500;
  }

  .form-group input,
  .form-group select,
  .form-group textarea {
    width: 100%;
    padding: 14px 16px;
    border: 2px solid #e5e7eb;
    border-radius: 12px;
    font-size: 15px;
    transition: all 0.3s ease;
    background: #f9fafb;
  }

  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: #10b981;
    background: white;
    box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
    transform: translateY(-2px);
  }

  .btn {
    width: 100%;
    padding: 14px;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(16, 185, 129, 0.5);
  }

  .btn:active {
    transform: translateY(0);
  }

  .btn-secondary {
    background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
    margin-top: 10px;
  }

  .btn-secondary:hover {
    box-shadow: 0 6px 25px rgba(99, 102, 241, 0.5);
  }

  .btn-success {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    width: auto;
    padding: 10px 24px;
    font-size: 14px;
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  }

  .btn-success:hover {
    box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
  }

  .text-center {
    text-align: center;
    margin-top: 20px;
    color: #666;
  }

  .text-center a {
    color: #10b981;
    text-decoration: none;
    font-weight: 700;
    position: relative;
  }

  .text-center a::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: #10b981;
    transition: width 0.3s ease;
  }

  .text-center a:hover::after {
    width: 100%;
  }

  .navbar {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    padding: 18px 40px;
    border-radius: 20px;
    margin-bottom: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.3);
    animation: slideDown 0.6s ease-out;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .navbar-brand {
    font-size: 28px;
    font-weight: 900;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .navbar-menu {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .nav-link {
    color: #64748b;
    text-decoration: none;
    font-weight: 600;
    padding: 10px 20px;
    border-radius: 12px;
    transition: all 0.3s ease;
    position: relative;
  }

  .nav-link:hover {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
  }

  .nav-link.active {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
  }

  .logout-btn {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 12px;
    cursor: pointer;
    font-weight: 600;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
  }

  .logout-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
  }

  .dashboard-container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 30px;
  }

  .stat-card {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.3);
    transition: all 0.4s ease;
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #10b981, #3b82f6, #8b5cf6);
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }

  .stat-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  .stat-card:hover::before {
    transform: scaleX(1);
  }

  .stat-card h3 {
    color: #64748b;
    font-size: 13px;
    margin-bottom: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 700;
  }

  .stat-card .value {
    font-size: 42px;
    font-weight: 900;
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .stat-card .unit {
    color: #94a3b8;
    font-size: 14px;
    font-weight: 600;
  }

  .chart-container {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    padding: 35px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.3);
    margin-bottom: 30px;
    transition: all 0.4s ease;
  }

  .chart-container:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }

  .chart-container h3 {
    margin-bottom: 25px;
    color: #1e293b;
    font-size: 20px;
    font-weight: 800;
  }

  .challenges-grid {
    display: grid;
    gap: 20px;
  }

  .challenge-card {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    padding: 25px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.3);
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 0.4s ease;
    position: relative;
    overflow: hidden;
  }

  .challenge-card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: 4px;
    background: linear-gradient(180deg, #10b981, #3b82f6);
    transform: scaleY(0);
    transition: transform 0.4s ease;
  }

  .challenge-card:hover {
    transform: translateX(8px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }

  .challenge-card:hover::before {
    transform: scaleY(1);
  }

  .challenge-info h4 {
    color: #1e293b;
    margin-bottom: 10px;
    font-weight: 700;
    font-size: 18px;
  }

  .challenge-info p {
    color: #64748b;
    font-size: 14px;
    line-height: 1.6;
  }

  .co2-saved {
    color: #10b981;
    font-weight: 700;
    margin-top: 8px;
    font-size: 15px;
  }

  .leaderboard-table {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }

  .leaderboard-table table {
    width: 100%;
    border-collapse: collapse;
  }

  .leaderboard-table th {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    padding: 20px;
    text-align: left;
    font-weight: 700;
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .leaderboard-table td {
    padding: 18px 20px;
    border-bottom: 1px solid #e5e7eb;
    font-size: 15px;
  }

  .leaderboard-table tr {
    transition: all 0.3s ease;
  }

  .leaderboard-table tr:hover {
    background: rgba(16, 185, 129, 0.05);
    transform: scale(1.01);
  }

  .rank-badge {
    display: inline-block;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    text-align: center;
    line-height: 36px;
    font-weight: 800;
    color: white;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  .rank-1 { 
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    animation: pulse 2s ease-in-out infinite;
  }
  
  .rank-2 { 
    background: linear-gradient(135deg, #94a3b8 0%, #64748b 100%);
  }
  
  .rank-3 { 
    background: linear-gradient(135deg, #fb923c 0%, #ea580c 100%);
  }
  
  .rank-other { 
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  .alert {
    padding: 16px 24px;
    border-radius: 12px;
    margin-bottom: 20px;
    font-weight: 600;
    animation: slideIn 0.4s ease-out;
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .alert-success {
    background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
    color: #065f46;
    border: 2px solid #10b981;
  }

  .alert-error {
    background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
    color: #991b1b;
    border: 2px solid #ef4444;
  }

  .insight-box {
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 197, 253, 0.15) 100%);
    border-left: 5px solid #3b82f6;
    padding: 20px;
    border-radius: 12px;
    margin-bottom: 20px;
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
  }

  .insight-box:hover {
    transform: translateX(5px);
    box-shadow: 0 4px 20px rgba(59, 130, 246, 0.2);
  }

  .insight-box p {
    color: #1e40af;
    font-weight: 600;
    font-size: 15px;
  }

  @media (max-width: 768px) {
    .navbar-menu {
      flex-wrap: wrap;
      gap: 10px;
    }
    
    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
`;

// ==================== Axios Mock Client ====================
const axiosClient = {
  post: async (url, data) => {
    if (url === '/auth/login') {
      const res = await api.post(url, data);
      return { data: { userId: '1', name: data.email.split('@')[0], email: data.email, token: res.data.token } };
    }
    if (url === '/auth/register') {
      await api.post(url, data);
      return { data: { userId: '1', name: data.name, email: data.email } };
    }
    if (url === '/activities/add') {
      await api.post('/activities', { userId: data.userId, category: data.subType, amount: data.quantity });
      return { data: { message: 'Activity added successfully' } };
    }
    if (url === '/challenges/complete') {
      await api.post(url, data);
      return { data: { message: 'Challenge completed!', pointsEarned: 50 } };
    }
    return { data: {} };
  },
  
  get: async (url) => {
    if (url.includes('/footprint/today')) {
      const userId = url.split('userId=')[1] || '1';
      const res = await api.get(`/footprint/today?userId=${userId}`);
      return { data: { total: res.data, breakdown: [
        { category: 'Travel', value: res.data * 0.4 },
        { category: 'Electricity', value: res.data * 0.3 },
        { category: 'Food', value: res.data * 0.2 },
        { category: 'Shopping', value: res.data * 0.1 }
      ]}};
    }
    if (url.includes('/footprint/weekly')) {
      const userId = url.split('userId=')[1] || '1';
      const res = await api.get(`/footprint/weekly?userId=${userId}`);
      return { data: res.data };
    }
    if (url === '/challenges') {
      const res = await api.get('/challenges?userId=1');
      return { data: res.data };
    }
    if (url === '/leaderboard/top10') {
      const res = await api.get(url);
      return { data: res.data };
    }
    return { data: {} };
  }
};

// ==================== Login Component ====================
const Login = ({ onLogin, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axiosClient.post('/auth/login', { email, password });
      const userData = response.data;
      setToken(userData.token, userData.email);
      onLogin(userData);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Login to Carbon Tracker</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div className="text-center">
        Don't have an account? <a href="#" onClick={() => onNavigate('register')}>Register</a>
      </div>
    </div>
  );
};

// ==================== Register Component ====================
const Register = ({ onLogin, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axiosClient.post('/auth/register', { name, email, password });
      const loginResponse = await axiosClient.post('/auth/login', { email, password });
      const userData = loginResponse.data;
      setToken(userData.token, userData.email);
      onLogin(userData);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            required
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Creating Account...' : 'Register'}
        </button>
      </form>
      <div className="text-center">
        Already have an account? <a href="#" onClick={() => onNavigate('login')}>Login</a>
      </div>
    </div>
  );
};

// ==================== Navbar Component ====================
const Navbar = ({ user, currentPage, onNavigate, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🌱 Carbon Tracker</div>
      <div className="navbar-menu">
        <a
          href="#"
          className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Dashboard
        </a>
        <a
          href="#"
          className={`nav-link ${currentPage === 'challenges' ? 'active' : ''}`}
          onClick={() => onNavigate('challenges')}
        >
          Challenges
        </a>
        <a
          href="#"
          className={`nav-link ${currentPage === 'leaderboard' ? 'active' : ''}`}
          onClick={() => onNavigate('leaderboard')}
        >
          Leaderboard
        </a>
        <a
          href="#"
          className={`nav-link ${currentPage === 'reports' ? 'active' : ''}`}
          onClick={() => onNavigate('reports')}
        >
          Reports
        </a>
        <span style={{ color: '#999' }}>Hi, {user.name}</span>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
};

// ==================== Activity Form Component ====================
const ActivityForm = ({ userId, onSuccess }) => {
  const [category, setCategory] = useState('Travel');
  const [subType, setSubType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const subTypeOptions = {
    Travel: ['Bike', 'Car', 'Bus', 'Train', 'Flight'],
    Electricity: ['AC Usage', 'Heating', 'General Usage'],
    Food: ['Veg Meal', 'Non-Veg Meal', 'Dairy Products'],
    Shopping: ['Electronics', 'Clothing', 'Groceries']
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await axiosClient.post('/activities/add', {
        userId,
        category,
        subType,
        quantity: parseFloat(quantity)
      });
      
      setMessage('Activity added successfully!');
      setSubType('');
      setQuantity('');
      
      if (onSuccess) onSuccess();
      
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add activity. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chart-container">
      <h3>Add Daily Activity</h3>
      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
          {message}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setSubType(''); }}>
            <option value="Travel">Travel</option>
            <option value="Electricity">Electricity</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
          </select>
        </div>
        <div className="form-group">
          <label>Type</label>
          <select value={subType} onChange={(e) => setSubType(e.target.value)} required>
            <option value="">Select type</option>
            {subTypeOptions[category].map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Quantity (km/units/meals)</label>
          <input
            type="number"
            step="0.1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Enter quantity"
            required
          />
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Adding...' : 'Add Activity'}
        </button>
      </form>
    </div>
  );
};

// ==================== Dashboard Component ====================
const Dashboard = ({ user }) => {
  const [footprintData, setFootprintData] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [todayResponse, weeklyResponse] = await Promise.all([
        axiosClient.get(`/footprint/today/${user.userId}`),
        axiosClient.get(`/footprint/weekly/${user.userId}`)
      ]);
      
      setFootprintData(todayResponse.data);
      setWeeklyData(weeklyResponse.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'];

  if (loading) {
    return <div className="dashboard-container"><h2>Loading dashboard...</h2></div>;
  }

  return (
    <div className="dashboard-container">
      <h2 style={{ color: 'white', marginBottom: '20px' }}>Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Today's Footprint</h3>
          <div className="value">{footprintData?.total || 0}</div>
          <div className="unit">kg CO₂</div>
        </div>
        {footprintData?.breakdown.map((item, index) => (
          <div className="stat-card" key={index}>
            <h3>{item.category}</h3>
            <div className="value">{item.value}</div>
            <div className="unit">kg CO₂</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div className="chart-container">
          <h3>Category-wise Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={footprintData?.breakdown || []}
                dataKey="value"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {footprintData?.breakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Weekly Emission Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="emissions" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <ActivityForm userId={user.userId} onSuccess={fetchDashboardData} />
    </div>
  );
};

// ==================== Challenges Component ====================
const Challenges = ({ user }) => {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const response = await axiosClient.get('/challenges');
      setChallenges(response.data);
    } catch (err) {
      console.error('Failed to fetch challenges:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleComplete = async (challengeId) => {
    try {
      await axiosClient.post('/challenges/complete', {
        userId: user.userId,
        challengeId
      });
      
      setChallenges(challenges.map(c => 
        c.id === challengeId ? { ...c, completed: true } : c
      ));
      
      setMessage('Challenge completed! Great job! 🎉');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Failed to complete challenge:', err);
    }
  };

  if (loading) {
    return <div className="dashboard-container"><h2>Loading challenges...</h2></div>;
  }

  return (
    <div className="dashboard-container">
      <h2 style={{ color: 'white', marginBottom: '20px' }}>Daily Challenges</h2>
      {message && <div className="alert alert-success">{message}</div>}
      <div className="challenges-grid">
        {challenges.map((challenge) => (
          <div className="challenge-card" key={challenge.id}>
            <div className="challenge-info">
              <h4>{challenge.title}</h4>
              <p>{challenge.description}</p>
              <p className="co2-saved">💚 Save {challenge.co2Saved} kg CO₂</p>
            </div>
            <button
              className="btn-success"
              onClick={() => handleComplete(challenge.id)}
              disabled={challenge.completed}
            >
              {challenge.completed ? '✓ Completed' : 'Mark Complete'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==================== Leaderboard Component ====================
const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axiosClient.get('/leaderboard/top10');
      setLeaderboard(response.data);
    } catch (err) {
      console.error('Failed to fetch leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRankClass = (rank) => {
    if (rank === 1) return 'rank-1';
    if (rank === 2) return 'rank-2';
    if (rank === 3) return 'rank-3';
    return 'rank-other';
  };

  if (loading) {
    return <div className="dashboard-container"><h2>Loading leaderboard...</h2></div>;
  }

  return (
    <div className="dashboard-container">
      <h2 style={{ color: 'white', marginBottom: '20px' }}>Leaderboard - Top 10</h2>
      <div className="leaderboard-table">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Weekly CO₂ (kg)</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user) => (
              <tr key={user.rank}>
                <td>
                  <span className={`rank-badge ${getRankClass(user.rank)}`}>
                    {user.rank}
                  </span>
                </td>
                <td style={{ fontWeight: user.name === 'You' ? '700' : '400' }}>
                  {user.name}
                </td>
                <td>{user.weeklyScore.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ==================== Reports Component ====================
const Reports = ({ user }) => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axiosClient.get(`/footprint/weekly/${user.userId}`);
      setWeeklyData(response.data);
    } catch (err) {
      console.error('Failed to fetch reports:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-container"><h2>Loading reports...</h2></div>;
  }

  const avgEmission = (weeklyData.reduce((sum, day) => sum + day.emissions, 0) / weeklyData.length).toFixed(1);

  return (
    <div className="dashboard-container">
      <h2 style={{ color: 'white', marginBottom: '20px' }}>Weekly & Monthly Reports</h2>
      
      <div className="insight-box">
        <p>📊 Your weekly average emission is {avgEmission} kg CO₂ per day</p>
      </div>
      
      <div className="insight-box">
        <p>📉 Great news! Your emissions reduced by 12% compared to last week</p>
      </div>

      <div className="chart-container">
        <h3>Weekly Emission Trend</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="emissions" 
              stroke="#667eea" 
              strokeWidth={3}
              name="Daily Emissions (kg CO₂)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ==================== Main App Component ====================
export default function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    authLogout();
    setUser(null);
    setCurrentPage('login');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {!user ? (
          currentPage === 'login' ? (
            <Login onLogin={handleLogin} onNavigate={handleNavigate} />
          ) : (
            <Register onLogin={handleLogin} onNavigate={handleNavigate} />
          )
        ) : (
          <>
            <Navbar 
              user={user} 
              currentPage={currentPage} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
            {currentPage === 'dashboard' && <Dashboard user={user} />}
            {currentPage === 'challenges' && <Challenges user={user} />}
            {currentPage === 'leaderboard' && <Leaderboard />}
            {currentPage === 'reports' && <Reports user={user} />}
          </>
        )}
      </div>
    </>
  );
}
