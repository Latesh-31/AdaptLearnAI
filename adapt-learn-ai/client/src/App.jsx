import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { Toast } from './components/ui';
import { useAuthStore } from './store/authStore';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Toast />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

const Home = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
    <div className="max-w-2xl text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-500 mb-6">
        <span className="text-white font-bold text-xl">A</span>
      </div>
      <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-gray-900 mb-4">
        AdaptLearn AI
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Your personalized learning platform powered by adaptive technology.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/register"
          className="px-6 py-3 rounded-lg bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors inline-block text-center"
        >
          Create Account
        </Link>
        <Link
          to="/login"
          className="px-6 py-3 rounded-lg bg-white text-gray-900 font-medium border border-gray-200 hover:bg-gray-50 transition-colors inline-block text-center"
        >
          Sign In
        </Link>
      </div>
    </div>
  </div>
);

const NotFound = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
    <div className="max-w-md text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
      <p className="text-lg text-gray-600 mb-6">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-block px-6 py-3 rounded-lg bg-brand-500 text-white font-medium hover:bg-brand-600 transition-colors"
      >
        Go Home
      </Link>
    </div>
  </div>
);

export default App;
