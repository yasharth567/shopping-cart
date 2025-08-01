
'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
  isInCart: boolean;
}

export default function ProductCard({ product, onAddToCart, isInCart }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    setTimeout(() => {
      onAddToCart(product.id);
      setIsLoading(false);
    }, 300);
  };

  const handleWishlistClick = () => {
    setIsWishlisted(!isWishlisted);
    if (!isWishlisted) {
      alert(`${product.name} added to wishlist!`);
    } else {
      alert(`${product.name} removed from wishlist!`);
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <i key="half" className="ri-star-half-fill text-yellow-400 text-sm"></i>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <i key={`empty-${i}`} className="ri-star-line text-gray-500 text-sm"></i>
      );
    }

    return stars;
  };

  return (
    <div className="bg-gray-900 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-800 overflow-hidden group">
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Interactive Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full shadow-md transition-all duration-200 cursor-pointer ${
            isWishlisted 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-black bg-opacity-50 hover:bg-red-500'
          }`}
        >
          <i className={`${isWishlisted ? 'ri-heart-fill text-white' : 'ri-heart-line text-white'} text-lg transition-all duration-200`}></i>
        </button>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-bold">
            {product.category}
          </span>
        </div>

        {/* Quick View Button */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <button className="opacity-0 group-hover:opacity-100 bg-white text-black px-4 py-2 rounded-lg font-bold transition-all duration-300 cursor-pointer whitespace-nowrap">
            <i className="ri-eye-line mr-2"></i>
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-bold text-white mb-2 line-clamp-2 hover:text-blue-400 cursor-pointer transition-colors">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center mr-2">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm text-gray-400 font-bold">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-white">
            ${product.price}
          </span>
          <span className="text-sm text-gray-500 line-through font-bold">
            ${(product.price * 1.2).toFixed(2)}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isLoading || isInCart}
          className={`w-full py-2.5 px-4 rounded-lg font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
            isInCart
              ? 'bg-green-900 text-green-300 border border-green-700'
              : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 hover:shadow-lg'
          } disabled:opacity-70`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <i className="ri-loader-4-line animate-spin mr-2"></i>
              Adding...
            </div>
          ) : isInCart ? (
            <div className="flex items-center justify-center">
              <i className="ri-check-line mr-2"></i>
              Added to Cart
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <i className="ri-shopping-cart-line mr-2"></i>
              Add to Cart
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
