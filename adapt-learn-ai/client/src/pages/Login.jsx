import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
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
      const res = await api.post('/auth/login', { email, password });
      
      if (res.data.success) {
        localStorage.setItem('token', res.data.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.data.user));
        
        toast.success('Welcome back!', {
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
      
      const errorMessage = err.response?.data?.error?.message || 'Login failed. Please check your credentials.';
      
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
              Sign in to your account
            </h1>
            <p className="mt-2 text-sm text-slate-500 tracking-tight">
              Don't have an account?{' '}
              <Link 
                to="/register" 
                className="font-medium text-brand-500 hover:text-brand-600 transition-colors"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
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
              autoComplete="current-password"
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-brand-500 focus:ring-brand-500 border-slate-300"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700 tracking-tight">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-brand-500 hover:text-brand-600 transition-colors tracking-tight">
                  Forgot password?
                </a>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              isLoading={isLoading}
            >
              Sign in
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wide">
                <span className="bg-white px-2 text-slate-500">Trusted by educators worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 border-l border-slate-200 p-12">
        <div className="max-w-md">
          <blockquote className="space-y-4">
            <p className="text-lg text-slate-700 leading-relaxed tracking-tight">
              "AdaptLearn AI has transformed how we approach personalized learning. The platform's ability to adapt to each student's pace and style is remarkable."
            </p>
            <footer className="flex items-center gap-3">
              <div className="h-10 w-10 bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-sm font-semibold">
                SM
              </div>
              <div>
                <div className="text-sm font-medium text-slate-900 tracking-tight">Sarah Mitchell</div>
                <div className="text-xs text-slate-500 tracking-tight">Head of Curriculum, Stanford Online</div>
              </div>
            </footer>
          </blockquote>

          <div className="mt-12 grid grid-cols-3 gap-8">
            <div>
              <div className="text-2xl font-semibold text-slate-900 tracking-tight">10k+</div>
              <div className="text-xs text-slate-500 tracking-tight mt-1">Active learners</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-slate-900 tracking-tight">500+</div>
              <div className="text-xs text-slate-500 tracking-tight mt-1">Educators</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-slate-900 tracking-tight">95%</div>
              <div className="text-xs text-slate-500 tracking-tight mt-1">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
