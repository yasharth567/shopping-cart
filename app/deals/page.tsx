'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';

const dealsProducts = [
  {
    id: 11,
    name: 'Premium Laptop Backpack',
    price: 39.99,
    originalPrice: 79.99,
    discount: 50,
    image: 'https://readdy.ai/api/search-image?query=premium%20laptop%20backpack%2C%20modern%20design%2C%20business%20style%2C%20clean%20product%20photography%2C%20minimalist%20background%2C%20professional%20bag&width=300&height=300&seq=backpack1&orientation=squarish',
    rating: 4.7,
    reviews: 245,
    category: 'Accessories'
  },
  {
    id: 12,
    name: 'Smart Home Speaker',
    price: 59.99,
    originalPrice: 99.99,
    discount: 40,
    image: 'https://readdy.ai/api/search-image?query=smart%20home%20speaker%20device%2C%20modern%20design%2C%20clean%20white%20background%2C%20tech%20gadget%2C%20minimalist%20product%20photography&width=300&height=300&seq=speaker1&orientation=squarish',
    rating: 4.6,
    reviews: 189,
    category: 'Electronics'
  },
  {
    id: 13,
    name: 'Wireless Phone Charger',
    price: 24.99,
    originalPrice: 49.99,
    discount: 50,
    image: 'https://readdy.ai/api/search-image?query=wireless%20phone%20charging%20pad%2C%20sleek%20modern%20design%2C%20clean%20product%20photography%2C%20tech%20accessory%2C%20minimalist%20background&width=300&height=300&seq=charger1&orientation=squarish',
    rating: 4.5,
    reviews: 156,
    category: 'Electronics'
  },
  {
    id: 14,
    name: 'Premium Running Shoes',
    price: 69.99,
    originalPrice: 119.99,
    discount: 42,
    image: 'https://readdy.ai/api/search-image?query=premium%20running%20shoes%2C%20athletic%20footwear%2C%20modern%20sporty%20design%2C%20clean%20product%20photography%2C%20minimalist%20background&width=300&height=300&seq=shoes1&orientation=squarish',
    rating: 4.8,
    reviews: 312,
    category: 'Sports'
  },
  {
    id: 15,
    name: 'Bluetooth Wireless Mouse',
    price: 29.99,
    originalPrice: 59.99,
    discount: 50,
    image: 'https://readdy.ai/api/search-image?query=bluetooth%20wireless%20computer%20mouse%2C%20ergonomic%20design%2C%20modern%20tech%20accessory%2C%20clean%20white%20background%2C%20product%20photography&width=300&height=300&seq=mouse1&orientation=squarish',
    rating: 4.4,
    reviews: 203,
    category: 'Electronics'
  },
  {
    id: 16,
    name: 'Insulated Travel Mug',
    price: 19.99,
    originalPrice: 34.99,
    discount: 43,
    image: 'https://readdy.ai/api/search-image?query=premium%20insulated%20travel%20coffee%20mug%2C%20stainless%20steel%2C%20modern%20design%2C%20lifestyle%20product%2C%20clean%20background%20photography&width=300&height=300&seq=mug1&orientation=squarish',
    rating: 4.6,
    reviews: 178,
    category: 'Lifestyle'
  }
];

export default function DealsPage() {
  const [cart, setCart] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const filteredProducts = dealsProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <Header cartCount={cart.length} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-900 to-black py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-white">Hot Deals & Offers</h1>
          <p className="text-xl mb-8 text-gray-300">Limited time offers - Save up to 50% on selected items</p>
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search deals..."
                className="w-full px-4 py-3 pl-12 rounded-full bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="bg-red-600 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center text-center">
            <i className="ri-flashlight-line text-2xl mr-3"></i>
            <span className="text-xl font-bold">FLASH SALE - Ends in 24 hours!</span>
            <i className="ri-flashlight-line text-2xl ml-3"></i>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">Special Deals</h2>
            <p className="text-gray-300">{filteredProducts.length} deals available</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="relative">
                {/* Discount Badge */}
                <div className="absolute top-2 left-2 z-10 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
                  -{product.discount}%
                </div>
                <ProductCard
                  product={product}
                  onAddToCart={addToCart}
                  isInCart={cart.includes(product.id)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}