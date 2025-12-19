import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// import api from '../api/api'; // Can be used to fetch protected data from backend

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    } catch (e) {
      console.error('Failed to parse user data from localStorage', e);
      setError('Failed to load user data. Please log in again.');
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      navigate('/login');
    } finally {
      setLoading(false);
    }

    // Example of fetching protected data (uncomment and implement if needed)
    // const fetchProtectedData = async () => {
    //   try {
    //     const res = await api.get('/protected'); // Assuming a /api/protected endpoint in your server.js
    //     console.log('Protected data:', res.data);
    //     // You might want to display this data on the dashboard
    //   } catch (err) {
    //     console.error('Failed to fetch protected data:', err.response?.data?.msg || err.message);
    //     setError('Failed to fetch dashboard data.');
    //     if (err.response && err.response.status === 401) {
    //       // Token expired, clear and redirect to login
    //       localStorage.removeItem('token');
    //       localStorage.removeItem('user');
    //       navigate('/login');
    //     }
    //   }
    // };
    // fetchProtectedData();

  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="container">Loading dashboard...</div>;
  }

  if (error) {
    return (
      <div className="container">
        <p className="error-message">{error}</p>
        <button onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Welcome to your Dashboard, {user?.username}!</h1>
      <p>Your role: {user?.role}</p>
      <p>Your email: {user?.email}</p>
      <p>This is a protected route. Only logged-in users can see this content.</p>
      <p style={{ marginTop: '20px', fontWeight: 'bold' }}>Ready to build AI features and more!</p>
      <button onClick={handleLogout} style={{ marginTop: '20px' }}>Logout</button>
    </div>
  );
};

export default Dashboard;