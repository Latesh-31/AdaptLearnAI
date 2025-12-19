import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import api from '../api/api';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const Login = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post('/auth/login', formData);
      const { token, user } = response.data;

      setAuth(token, user);
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      toast.success('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 500);
    } catch (error) {
      const errorMessage =
        error.response?.data?.error?.message ||
        error.response?.data?.msg ||
        'Login failed. Please try again.';

      toast.error(errorMessage);
      setErrors({ submit: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-12 sm:py-16">
        <div className="w-full max-w-md mx-auto">
          {/* Header */}
          <div className="mb-8 sm:mb-10">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-500 mb-4">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-2">
              Welcome back
            </h1>
            <p className="text-gray-600 text-sm">
              Sign in to your AdaptLearn account to continue learning.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email address"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              disabled={isLoading}
              autoComplete="email"
            />

            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              disabled={isLoading}
              autoComplete="current-password"
            />

            {errors.submit && (
              <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-sm font-medium text-red-800">{errors.submit}</p>
              </div>
            )}

            <Button
              type="submit"
              isLoading={isLoading}
              disabled={isLoading}
              className="w-full"
              size="md"
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="font-semibold text-brand-500 hover:text-brand-600 transition-colors"
                >
                  Create one
                </Link>
              </p>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                By signing in, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-brand-50 to-gray-50 flex-col justify-center items-center px-12 py-16 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-brand-500 opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-brand-400 opacity-3 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-sm text-center">
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-brand-500 bg-opacity-10">
              <span className="text-4xl">🎓</span>
            </div>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
            Learn at your pace
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Adaptive learning experiences tailored to your unique learning style. Master new skills with personalized paths.
          </p>

          {/* Feature list */}
          <div className="space-y-4 text-left">
            {[
              { icon: '⚡', title: 'Adaptive', desc: 'Content adjusts to your level' },
              { icon: '📊', title: 'Insightful', desc: 'Track progress with detailed analytics' },
              { icon: '🎯', title: 'Focused', desc: 'Learn what matters most' },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-2xl mt-1">{feature.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900">{feature.title}</p>
                  <p className="text-sm text-gray-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
