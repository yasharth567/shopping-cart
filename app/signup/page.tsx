
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    setIsLoading(true);

    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      // Show success message
      setSuccessMessage('Account created successfully! Redirecting to shop...');
      // Navigate to shop page and force reload
      setTimeout(() => {
        router.push('/shop');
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
            <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-[\'Pacifico\']">SE</span>
            </div>
          </div>
          <h1 className="text-5xl font-[\'Pacifico\'] text-white mb-2">ShopEZ</h1>
          <p className="text-gray-300 text-xl font-bold">Create your account</p>
          <p className="text-sm text-gray-400 mt-2 font-bold">Join thousands of satisfied customers with secure shopping experience</p>
        </div>

        {/* Registration Form */}
        <div className="bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-800">
          <form onSubmit={handleSignup} className="space-y-6">
            {error && (
              <div className="bg-red-900 border border-red-700 rounded-lg p-3">
                <div className="flex items-center">
                  <i className="ri-error-warning-line text-red-400 mr-2"></i>
                  <span className="text-red-300 text-sm font-bold">{error}</span>
                </div>
              </div>
            )}

            {successMessage && (
              <div className="bg-green-900 border border-green-700 rounded-lg p-3">
                <div className="flex items-center">
                  <i className="ri-check-circle-line text-green-400 mr-2"></i>
                  <span className="text-green-300 text-sm font-bold">{successMessage}</span>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="fullname" className="block text-sm font-bold text-gray-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-user-line text-gray-400 text-lg"></i>
                </div>
                <input
                  id="fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-gray-800 text-white font-bold"
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-mail-line text-gray-400 text-lg"></i>
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-gray-800 text-white font-bold"
                  placeholder="Enter your email"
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
                  className="w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-gray-800 text-white font-bold"
                  placeholder="Create a password"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-gray-300 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="ri-lock-line text-gray-400 text-lg"></i>
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-gray-800 text-white font-bold"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                required
                className="rounded border-gray-600 bg-gray-800 text-green-600 focus:ring-green-500"
              />
              <span className="ml-2 text-sm text-gray-300 font-bold">
                I agree to the Terms of Service and Privacy Policy
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg font-bold hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 disabled:opacity-70 whitespace-nowrap cursor-pointer border border-green-500"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  Creating Account...
                </div>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-300 text-sm font-bold">
              Already have an account?{' '}
              <Link href="/" className="text-green-400 hover:text-green-300 font-bold cursor-pointer">
                Sign In
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="text-center">
              <p className="text-xs text-gray-400 mb-3 font-bold">Or sign up with</p>
              <div className="flex justify-center space-x-4">
                <button className="p-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer bg-gray-800">
                  <i className="ri-google-fill text-red-500 text-lg"></i>
                </button>
                <button className="p-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer bg-gray-800">
                  <i className="ri-facebook-fill text-blue-600 text-lg"></i>
                </button>
                <button className="p-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer bg-gray-800">
                  <i className="ri-apple-fill text-white text-lg"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-400 font-bold">
            Secure Registration • Encrypted Data • Protected Shopping
          </p>
        </div>
      </div>
    </div>
  );
}
