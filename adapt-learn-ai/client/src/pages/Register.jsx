import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, AlertCircle, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { username, email, password, role } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!username) {
      newErrors.username = 'Username is required';
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters long';
    }
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async e => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const res = await api.post('/auth/register', { username, email, password, role });
      
      if (res.data.success) {
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        
        toast.success('Account created successfully!', {
          duration: 2000,
          style: {
            background: '#10b981',
            color: '#fff',
            border: '1px solid #059669',
            padding: '12px 16px',
            fontSize: '14px',
          },
        });
        
        setTimeout(() => navigate('/dashboard'), 500);
      }
    } catch (err) {
      console.error(err.response ? err.response.data : err.message);
      
      const errorMessage = err.response?.data?.error?.message || 'Registration failed. Please try again.';
      
      if (err.response?.data?.error?.details) {
        const fieldErrors = {};
        err.response.data.error.details.forEach(detail => {
          fieldErrors[detail.field] = detail.message;
        });
        setErrors(fieldErrors);
      }
      
      toast.error(errorMessage, {
        duration: 4000,
        icon: <AlertCircle className="h-5 w-5" />,
        style: {
          background: '#fff',
          color: '#dc2626',
          border: '1px solid #fecaca',
          padding: '12px 16px',
          fontSize: '14px',
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="h-8 w-8 bg-brand-500 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-lg font-semibold tracking-tight text-slate-900">
                AdaptLearn AI
              </span>
            </div>
            
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-slate-500 tracking-tight">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="font-medium text-brand-500 hover:text-brand-600 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <Input
              label="Username"
              type="text"
              name="username"
              value={username}
              onChange={onChange}
              error={errors.username}
              placeholder="johndoe"
              autoComplete="username"
            />

            <Input
              label="Email address"
              type="email"
              name="email"
              value={email}
              onChange={onChange}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />

            <Input
              label="Password"
              type="password"
              name="password"
              value={password}
              onChange={onChange}
              error={errors.password}
              placeholder="••••••••"
              autoComplete="new-password"
            />

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5 tracking-tight">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'student' })}
                  className={`
                    flex items-center justify-center px-4 py-3 border text-sm font-medium tracking-tight transition-all
                    ${role === 'student' 
                      ? 'bg-brand-50 border-brand-500 text-brand-700' 
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }
                  `}
                >
                  {role === 'student' && <Check className="h-4 w-4 mr-2" />}
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'teacher' })}
                  className={`
                    flex items-center justify-center px-4 py-3 border text-sm font-medium tracking-tight transition-all
                    ${role === 'teacher' 
                      ? 'bg-brand-50 border-brand-500 text-brand-700' 
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }
                  `}
                >
                  {role === 'teacher' && <Check className="h-4 w-4 mr-2" />}
                  Teacher
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-brand-500 focus:ring-brand-500 border-slate-300"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-slate-700 tracking-tight">
                I agree to the{' '}
                <a href="#" className="text-brand-500 hover:text-brand-600">
                  Terms of Service
                </a>
                {' '}and{' '}
                <a href="#" className="text-brand-500 hover:text-brand-600">
                  Privacy Policy
                </a>
              </label>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              isLoading={isLoading}
            >
              Create account
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 border-l border-slate-200 p-12">
        <div className="max-w-md space-y-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 mb-4">
              Why choose AdaptLearn AI?
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: 'Personalized Learning Paths',
                  description: 'AI-powered curriculum that adapts to your learning style and pace.'
                },
                {
                  title: 'Real-time Progress Tracking',
                  description: 'Monitor your growth with detailed analytics and insights.'
                },
                {
                  title: 'Expert-Curated Content',
                  description: 'Learn from industry professionals and top educators worldwide.'
                }
              ].map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 h-6 w-6 bg-brand-100 border border-brand-200 flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-brand-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 tracking-tight mt-0.5">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-slate-200">
            <p className="text-xs text-slate-500 tracking-tight">
              Join thousands of learners and educators who trust AdaptLearn AI to deliver exceptional educational experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
