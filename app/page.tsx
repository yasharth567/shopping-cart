
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSocialLogin, setShowSocialLogin] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    setIsLoading(true);

    // Simulate login process with validation
    setTimeout(() => {
      // Mock validation - in real app this would be actual authentication
      if (username.length < 3) {
        setError('Login failed. Please check your credentials.');
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      // Navigate to List Items screen (shop page) on successful login
      router.push('/shop');
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }, 1000);
  };

  const handleSocialLogin = (provider: string) => {
    setIsLoading(true);
    // Simulate social login process
    setTimeout(() => {
      router.push('/shop');
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Logo and Brand */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-[\\\'Pacifico\\\']">SE</span>
            </div>
          </div>
          <h1 className="text-5xl font-[\\\'Pacifico\\\'] text-white mb-2">ShopEZ</h1>
          <p className="text-gray-300 text-xl font-bold">Sign in to start your shopping journey</p>
          <p className="text-sm text-gray-400 mt-2 font-bold">Enter your details to view and shop our latest items. Secure login with encrypted payments.</p>
        </div>

        {/* Login Form */}
        <div className="bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-800">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-900 border border-red-700 rounded-lg p-3">
                <div className="flex items-center">
                  <i className="ri-error-warning-line text-red-400 mr-2"></i>
                  <span className="text-red-300 text-sm font-bold">{error}</span>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-bold text-gray-300 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-user-line text-gray-400 text-lg"></i>
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-800 text-white font-bold"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-lock-line text-gray-400 text-lg"></i>
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-gray-800 text-white font-bold"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-600 bg-gray-800 text-blue-600 focus:ring-blue-500" />
                <span className="ml-2 text-sm text-gray-300 font-bold">Remember me</span>
              </label>
              <a href="#" className="text-sm text-blue-400 hover:text-blue-300 font-bold">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-bold hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 disabled:opacity-70 whitespace-nowrap cursor-pointer border border-blue-500"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Signing in...
                </div>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-300 text-sm font-bold">
              Don't have an account?{' '}
              <Link href="/signup" className="text-blue-400 hover:text-blue-300 font-bold cursor-pointer">
                Sign Up
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="text-center">
              <p className="text-xs text-gray-400 mb-3 font-bold">Or continue with</p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => handleSocialLogin('Google')}
                  disabled={isLoading}
                  className="p-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer bg-gray-800 disabled:opacity-50"
                >
                  <i className="ri-google-fill text-red-500 text-lg"></i>
                </button>
                <button
                  onClick={() => handleSocialLogin('Facebook')}
                  disabled={isLoading}
                  className="p-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer bg-gray-800 disabled:opacity-50"
                >
                  <i className="ri-facebook-fill text-blue-600 text-lg"></i>
                </button>
                <button
                  onClick={() => handleSocialLogin('Apple')}
                  disabled={isLoading}
                  className="p-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer bg-gray-800 disabled:opacity-50"
                >
                  <i className="ri-apple-fill text-white text-lg"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-400 font-bold">
            Secure Shopping • Encrypted Payments • Fast Delivery
          </p>
        </div>
      </div>
    </div>
  );
}
