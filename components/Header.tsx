
'use client';

import { useState } from 'react';
import Link from 'next/link';

interface HeaderProps {
  cartCount?: number;
}

export default function Header({ cartCount = 0 }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSocialLogin, setShowSocialLogin] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistItems, setWishlistItems] = useState<number[]>([]);

  const handleSocialLogin = (provider: string) => {
    // Simulate social login
    alert(`Redirecting to ${provider} login...`);
    setShowSocialLogin(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      // Here you could navigate to search results or filter products
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  const toggleWishlist = (productId: number) => {
    if (wishlistItems.includes(productId)) {
      setWishlistItems(wishlistItems.filter(id => id !== productId));
      alert('Removed from wishlist');
    } else {
      setWishlistItems([...wishlistItems, productId]);
      alert('Added to wishlist');
    }
  };

  return (
    <header className="bg-black shadow-lg sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/shop" className="flex items-center cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-lg font-['Pacifico']">SE</span>
            </div>
            <span className="text-2xl font-['Pacifico'] text-white">ShopEZ</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/shop" className="text-gray-300 hover:text-white font-bold cursor-pointer">
              Shop
            </Link>
            <Link href="/electronics" className="text-gray-300 hover:text-white font-bold cursor-pointer">
              Electronics
            </Link>
            <Link href="/deals" className="text-gray-300 hover:text-white font-bold cursor-pointer">
              Deals
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-white font-bold cursor-pointer">
              About
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <button 
                onClick={() => setShowSearch(!showSearch)}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-search-line text-xl"></i>
              </button>

              {showSearch && (
                <div className="absolute right-0 mt-2 w-80 bg-gray-900 border border-gray-700 rounded-lg shadow-xl p-4">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products..."
                        className="w-full px-4 py-2 pl-10 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                      />
                      <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    </div>
                    <button
                      type="submit"
                      className="w-full mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer font-bold"
                    >
                      Search
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <div className="relative">
              <button 
                onClick={() => toggleWishlist(Math.floor(Math.random() * 1000))}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-heart-line text-xl"></i>
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {wishlistItems.length}
                  </span>
                )}
              </button>
            </div>

            {/* Cart */}
            <Link href="/cart" className="relative text-gray-300 hover:text-white transition-colors cursor-pointer">
              <i className="ri-shopping-cart-line text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile with Social Login */}
            <div className="relative">
              <button 
                onClick={() => setShowSocialLogin(!showSocialLogin)}
                className="flex items-center text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <i className="ri-user-line text-xl"></i>
              </button>

              {showSocialLogin && (
                <div className="absolute right-0 mt-2 w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-xl p-4">
                  <h3 className="text-white font-bold mb-3">Quick Login</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleSocialLogin('Google')}
                      className="w-full flex items-center p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer"
                    >
                      <i className="ri-google-fill mr-3"></i>
                      Continue with Google
                    </button>
                    <button
                      onClick={() => handleSocialLogin('Facebook')}
                      className="w-full flex items-center p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      <i className="ri-facebook-fill mr-3"></i>
                      Continue with Facebook
                    </button>
                    <button
                      onClick={() => handleSocialLogin('Apple')}
                      className="w-full flex items-center p-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors cursor-pointer"
                    >
                      <i className="ri-apple-fill mr-3"></i>
                      Continue with Apple
                    </button>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <Link href="/signup" className="block text-center text-blue-400 hover:text-blue-300 font-bold cursor-pointer">
                      Create New Account
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/shop" className="text-gray-300 hover:text-white font-bold cursor-pointer">
                Shop
              </Link>
              <Link href="/electronics" className="text-gray-300 hover:text-white font-bold cursor-pointer">
                Electronics
              </Link>
              <Link href="/deals" className="text-gray-300 hover:text-white font-bold cursor-pointer">
                Deals
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white font-bold cursor-pointer">
                About
              </Link>
              
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="pt-4 border-t border-gray-700">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full px-4 py-2 pl-10 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer font-bold"
                >
                  Search
                </button>
              </form>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
