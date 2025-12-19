import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon, Mail, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader } from '../components/ui/Card';

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuthStore((state) => ({
    logout: state.logout,
    user: state.user,
  }));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setLoading(false);
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-brand-500 mb-4 animate-pulse">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-500">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">AdaptLearn</h1>
              <p className="text-xs text-gray-500">Learning Platform</p>
            </div>
          </div>

          <Button
            variant="ghost"
            onClick={handleLogout}
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">
            Welcome back, {user?.username}!
          </h2>
          <p className="text-lg text-gray-600">
            You're all set to start your adaptive learning journey.
          </p>
        </div>

        {/* User Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Profile Card */}
          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-brand-500" />
                Profile
              </h3>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                <div>
                  <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Username
                  </dt>
                  <dd className="text-gray-900 font-medium mt-1">
                    {user?.username}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Email Card */}
          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-500" />
                Email
              </h3>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                <div>
                  <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Address
                  </dt>
                  <dd className="text-gray-900 font-medium mt-1 break-all">
                    {user?.email}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Role Card */}
          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Shield className="w-4 h-4 text-brand-500" />
                Role
              </h3>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                <div>
                  <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Account Type
                  </dt>
                  <dd className="mt-1">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-brand-50 text-brand-700 border border-brand-200">
                      {user?.role === 'teacher' ? 'Instructor' : 'Learner'}
                    </span>
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>

        {/* Getting Started Section */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-gray-900">
              Getting Started
            </h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-gray-600">
                Your AdaptLearn dashboard is ready! Here's what you can do next:
              </p>
              <ul className="space-y-3">
                {user?.role === 'student' ? (
                  <>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-brand-500">✓</span>
                      <span className="text-gray-700">
                        <strong>Browse Courses:</strong> Explore personalized learning paths
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-brand-500">✓</span>
                      <span className="text-gray-700">
                        <strong>Track Progress:</strong> Monitor your learning achievements
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-brand-500">✓</span>
                      <span className="text-gray-700">
                        <strong>Earn Certificates:</strong> Complete courses and earn badges
                      </span>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-brand-500">✓</span>
                      <span className="text-gray-700">
                        <strong>Create Content:</strong> Build engaging learning modules
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-brand-500">✓</span>
                      <span className="text-gray-700">
                        <strong>Manage Students:</strong> Track student progress and engagement
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-brand-500">✓</span>
                      <span className="text-gray-700">
                        <strong>Analytics:</strong> Gain insights into learning outcomes
                      </span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
