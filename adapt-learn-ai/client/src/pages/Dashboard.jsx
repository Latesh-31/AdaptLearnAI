import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, GraduationCap, BookOpen, Award, TrendingUp, User } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully', {
      duration: 2000,
      style: {
        background: '#fff',
        color: '#64748b',
        border: '1px solid #e2e8f0',
        padding: '12px 16px',
        fontSize: '14px',
      },
    });
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-pulse text-slate-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-brand-500 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-lg font-semibold tracking-tight text-slate-900">
                AdaptLearn AI
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200">
                <User className="h-4 w-4 text-slate-500" />
                <span className="text-sm text-slate-700 tracking-tight">{user.username}</span>
                <span className="text-xs text-slate-500 px-2 py-0.5 bg-brand-100 border border-brand-200 tracking-tight">
                  {user.role}
                </span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Welcome back, {user.username}
          </h1>
          <p className="mt-1 text-sm text-slate-500 tracking-tight">
            Here's what's happening with your learning journey today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: 'Courses Enrolled',
              value: '4',
              icon: BookOpen,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
              border: 'border-blue-200'
            },
            {
              label: 'Completed Lessons',
              value: '24',
              icon: Award,
              color: 'text-green-600',
              bg: 'bg-green-50',
              border: 'border-green-200'
            },
            {
              label: 'Hours Learned',
              value: '32',
              icon: TrendingUp,
              color: 'text-purple-600',
              bg: 'bg-purple-50',
              border: 'border-purple-200'
            },
            {
              label: 'Current Streak',
              value: '7 days',
              icon: TrendingUp,
              color: 'text-orange-600',
              bg: 'bg-orange-50',
              border: 'border-orange-200'
            }
          ].map((stat, index) => (
            <Card key={index} className="border border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 tracking-tight">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`${stat.bg} ${stat.border} border p-2.5`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} strokeWidth={2} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="border border-slate-200">
              <CardHeader>
                <CardTitle>Continue Learning</CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: 'Introduction to React', progress: 75, lessons: '12/16 lessons' },
                    { title: 'Advanced JavaScript Patterns', progress: 40, lessons: '8/20 lessons' },
                    { title: 'Full-Stack Development', progress: 20, lessons: '4/18 lessons' }
                  ].map((course, index) => (
                    <div key={index} className="p-4 border border-slate-200 hover:border-slate-300 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-sm font-medium text-slate-900 tracking-tight">
                            {course.title}
                          </h3>
                          <p className="text-xs text-slate-500 tracking-tight mt-0.5">
                            {course.lessons}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-slate-600 tracking-tight">
                          {course.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5">
                        <div 
                          className="bg-brand-500 h-1.5 transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border border-slate-200">
              <CardHeader>
                <CardTitle>Upcoming</CardTitle>
                <CardDescription>Your schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: 'Live Q&A Session', time: 'Today at 3:00 PM' },
                    { title: 'Quiz: React Fundamentals', time: 'Tomorrow at 10:00 AM' },
                    { title: 'Project Deadline', time: 'Friday at 5:00 PM' }
                  ].map((event, index) => (
                    <div key={index} className="flex gap-3 pb-4 border-b border-slate-200 last:border-0 last:pb-0">
                      <div className="flex-shrink-0 h-2 w-2 bg-brand-500 mt-1.5" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 tracking-tight">
                          {event.title}
                        </p>
                        <p className="text-xs text-slate-500 tracking-tight mt-0.5">
                          {event.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
