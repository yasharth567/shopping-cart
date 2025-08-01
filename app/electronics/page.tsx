'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';

const electronicsProducts = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    image: 'https://readdy.ai/api/search-image?query=premium%20wireless%20bluetooth%20headphones%20with%20modern%20design%2C%20sleek%20black%20color%2C%20minimalist%20studio%20lighting%2C%20clean%20white%20background%2C%20product%20photography%20style%2C%20high%20quality%2C%20professional&width=300&height=300&seq=headphones1&orientation=squarish',
    rating: 4.8,
    reviews: 324,
    category: 'Electronics'
  },
  {
    id: 3,
    name: 'Smart Fitness Watch',
    price: 199.99,
    image: 'https://readdy.ai/api/search-image?query=modern%20smart%20fitness%20watch%2C%20sleek%20design%2C%20digital%20display%2C%20sport%20band%2C%20technology%20gadget%2C%20clean%20white%20background%2C%20product%20photography%2C%20professional%20lighting&width=300&height=300&seq=watch1&orientation=squarish',
    rating: 4.9,
    reviews: 521,
    category: 'Electronics'
  },
  {
    id: 7,
    name: 'Gaming Mechanical Keyboard',
    price: 129.99,
    image: 'https://readdy.ai/api/search-image?query=professional%20gaming%20mechanical%20keyboard%20with%20RGB%20lighting%2C%20modern%20design%2C%20clean%20product%20photography%2C%20minimalist%20background%2C%20high%20quality%20tech%20gadget&width=300&height=300&seq=keyboard1&orientation=squarish',
    rating: 4.7,
    reviews: 289,
    category: 'Electronics'
  },
  {
    id: 8,
    name: '4K Webcam for Streaming',
    price: 89.99,
    image: 'https://readdy.ai/api/search-image?query=high%20quality%204K%20webcam%20for%20streaming%2C%20modern%20design%2C%20professional%20tech%20equipment%2C%20clean%20white%20background%2C%20product%20photography%20style&width=300&height=300&seq=webcam1&orientation=squarish',
    rating: 4.6,
    reviews: 156,
    category: 'Electronics'
  },
  {
    id: 9,
    name: 'Portable Power Bank',
    price: 49.99,
    image: 'https://readdy.ai/api/search-image?query=sleek%20portable%20power%20bank%2C%20modern%20charging%20device%2C%20clean%20product%20photography%2C%20minimalist%20background%2C%20tech%20gadget%20styling&width=300&height=300&seq=powerbank1&orientation=squarish',
    rating: 4.5,
    reviews: 412,
    category: 'Electronics'
  },
  {
    id: 10,
    name: 'Noise Cancelling Earbuds',
    price: 159.99,
    image: 'https://readdy.ai/api/search-image?query=premium%20noise%20cancelling%20wireless%20earbuds%2C%20modern%20design%2C%20clean%20white%20background%2C%20professional%20product%20photography%2C%20high%20quality%20audio%20device&width=300&height=300&seq=earbuds1&orientation=squarish',
    rating: 4.8,
    reviews: 378,
    category: 'Electronics'
  }
];

export default function ElectronicsPage() {
  const [cart, setCart] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const filteredProducts = electronicsProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <Header cartCount={cart.length} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-white">Electronics Store</h1>
          <p className="text-xl mb-8 text-gray-300">Discover the latest technology and gadgets</p>
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search electronics..."
                className="w-full px-4 py-3 pl-12 rounded-full bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">Electronics Products</h2>
            <p className="text-gray-300">{filteredProducts.length} products found</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                isInCart={cart.includes(product.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}