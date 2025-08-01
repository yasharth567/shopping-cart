
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import LocationSelector from '../../components/LocationSelector';
import PaymentGateway from '../../components/PaymentGateway';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  cart_id: string;
  item_id: number;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  timestamp: string;
  status: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showToast, setShowToast] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    const mockCartItems: CartItem[] = [
      {
        id: 1,
        name: 'Wireless Bluetooth Headphones',
        price: 79.99,
        image: 'https://readdy.ai/api/search-image?query=premium%20wireless%20bluetooth%20headphones%20with%20modern%20design%2C%20sleek%20black%20color%2C%20minimalist%20studio%20lighting%2C%20clean%20white%20background%2C%20product%20photography%20style%2C%20high%20quality%2C%20professional&width=200&height=200&seq=headphones2&orientation=squarish',
        quantity: 1,
        cart_id: 'cart_001',
        item_id: 1
      },
      {
        id: 2,
        name: 'Smart Fitness Watch',
        price: 199.99,
        image: 'https://readdy.ai/api/search-image?query=modern%20smart%20fitness%20watch%2C%20sleek%20design%2C%20digital%20display%2C%20sport%20band%2C%20technology%20gadget%2C%20clean%20white%20background%2C%20product%20photography%2C%20professional%20lighting&width=200&height=200&seq=watch2&orientation=squarish',
        quantity: 2,
        cart_id: 'cart_001',
        item_id: 3
      },
      {
        id: 3,
        name: 'Organic Cotton T-Shirt',
        price: 29.99,
        image: 'https://readdy.ai/api/search-image?query=premium%20organic%20cotton%20t-shirt%2C%20soft%20fabric%20texture%2C%20casual%20wear%2C%20neutral%20color%2C%20clean%20product%20photography%2C%20minimal%20background%2C%20fashion%20apparel%2C%20high%20quality%20studio%20lighting&width=200&height=200&seq=tshirt2&orientation=squarish',
        quantity: 1,
        cart_id: 'cart_001',
        item_id: 2
      }
    ];
    setCartItems(mockCartItems);

    const mockOrders: Order[] = [
      {
        id: 'order_001',
        items: [
          { id: 4, name: 'Eco-Friendly Water Bottle', price: 24.99, image: '', quantity: 1, cart_id: 'cart_prev_001', item_id: 4 }
        ],
        total: 24.99,
        timestamp: '2024-01-15T10:30:00Z',
        status: 'delivered'
      },
      {
        id: 'order_002',
        items: [
          { id: 5, name: 'Premium Coffee Beans', price: 18.99, image: '', quantity: 2, cart_id: 'cart_prev_002', item_id: 5 }
        ],
        total: 37.98,
        timestamp: '2024-01-10T14:20:00Z',
        status: 'shipped'
      }
    ];
    setOrders(mockOrders);
  }, []);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const showCartItems = () => {
    const cartDetails = cartItems.map(item => 
      `Cart ID: ${item.cart_id} - Item ID: ${item.item_id} - ${item.name} (Qty: ${item.quantity})`
    ).join('\\n');
    
    if (cartItems.length === 0) {
      setShowToast('Your cart is empty');
    } else {
      alert(`Cart Items:\\n${cartDetails}`);
    }
  };

  const showOrderHistory = () => {
    if (orders.length === 0) {
      alert('No order history found');
      return;
    }
    
    const orderDetails = orders.map(order => 
      `Order ID: ${order.id} - Total: $${order.total} - Status: ${order.status} - Date: ${new Date(order.timestamp).toLocaleDateString()}`
    ).join('\\n');
    
    alert(`Order History:\\n${orderDetails}`);
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      setShowToast('Your cart is empty');
      setTimeout(() => setShowToast(''), 3000);
      return;
    }

    if (!selectedLocation) {
      setShowToast('Please select a delivery location first');
      setTimeout(() => setShowToast(''), 3000);
      return;
    }

    setShowPayment(true);
  };

  const handlePaymentComplete = (paymentDetails: any) => {
    const newOrder: Order = {
      id: `order_${Date.now()}`,
      items: [...cartItems],
      total: calculateTotal(),
      timestamp: new Date().toISOString(),
      status: 'processing'
    };

    setOrders([newOrder, ...orders]);
    setCartItems([]); 
    setShowPayment(false);
    setShowToast(`Order successful! Payment ID: ${paymentDetails.transactionId}. Your order will be delivered to ${selectedLocation}.`);
    
    setTimeout(() => setShowToast(''), 5000);
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header cartCount={cartItems.length} />
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg max-w-sm">
          <div className="flex items-start">
            <i className="ri-check-circle-line mr-2 mt-0.5"></i>
            <span className="text-sm font-bold">{showToast}</span>
          </div>
        </div>
      )}

      {/* Payment Gateway Modal */}
      {showPayment && (
        <PaymentGateway
          total={calculateTotal() * 1.08} 
          onPaymentComplete={handlePaymentComplete}
          onClose={() => setShowPayment(false)}
        />
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="bg-gray-900 rounded-xl shadow-lg p-6 mb-6 border border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Shopping Cart</h1>
              <p className="text-gray-300 font-bold">Review your items and proceed to secure checkout</p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={showCartItems}
                className="bg-blue-900 text-blue-300 px-4 py-2 rounded-lg font-bold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap flex items-center border border-blue-700"
              >
                <i className="ri-shopping-cart-line mr-2"></i>
                Cart Details
              </button>
              
              <button
                onClick={showOrderHistory}
                className="bg-purple-900 text-purple-300 px-4 py-2 rounded-lg font-bold hover:bg-purple-800 transition-colors cursor-pointer whitespace-nowrap flex items-center border border-purple-700"
              >
                <i className="ri-history-line mr-2"></i>
                Order History
              </button>
              
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut || cartItems.length === 0 || !selectedLocation}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap flex items-center disabled:opacity-50 border border-green-500"
              >
                {isCheckingOut ? (
                  <>
                    <i className="ri-loader-4-line animate-spin mr-2"></i>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="ri-secure-payment-line mr-2"></i>
                    Secure Checkout
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Delivery Location Section */}
        <div className="bg-gray-900 rounded-xl shadow-lg p-6 mb-6 border border-gray-800">
          <h3 className="text-xl font-bold text-white mb-4">Delivery Location</h3>
          <LocationSelector
            onLocationSelect={setSelectedLocation}
            selectedLocation={selectedLocation}
          />
          {selectedLocation && (
            <div className="mt-4 p-4 bg-green-900 border border-green-700 rounded-lg">
              <div className="flex items-center text-green-300">
                <i className="ri-check-circle-line mr-2"></i>
                <span className="font-bold">Delivery available to: {selectedLocation}</span>
              </div>
              <p className="text-green-400 text-sm mt-1">Estimated delivery: 2-3 business days</p>
            </div>
          )}
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="bg-gray-900 rounded-xl shadow-lg p-12 text-center border border-gray-800">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-800 rounded-full flex items-center justify-center">
              <i className="ri-shopping-cart-line text-4xl text-gray-400"></i>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-300 mb-8 font-bold">Start shopping to add items to your cart</p>
            <Link href="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap border border-blue-500">
              Continue Shopping
            </Link>
          </div>
        ) : (
          /* Cart Items */
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2">
              <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-gray-800">
                <div className="p-6 border-b border-gray-800">
                  <h2 className="text-2xl font-bold text-white">Cart Items ({cartItems.length})</h2>
                </div>
                
                <div className="divide-y divide-gray-800">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6 hover:bg-gray-800 transition-colors">
                      <div className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover object-top rounded-lg border border-gray-700"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-white mb-1">
                            {item.name}
                          </h3>
                          <p className="text-gray-400 text-sm mb-2 font-bold">
                            Cart ID: {item.cart_id} | Item ID: {item.item_id}
                          </p>
                          <div className="flex items-center space-x-4">
                            <span className="text-2xl font-bold text-blue-400">
                              ${item.price}
                            </span>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-gray-600 rounded-lg bg-gray-800">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-2 hover:bg-gray-700 transition-colors cursor-pointer text-white"
                              >
                                <i className="ri-subtract-line"></i>
                              </button>
                              <span className="px-4 py-2 font-bold text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-2 hover:bg-gray-700 transition-colors cursor-pointer text-white"
                              >
                                <i className="ri-add-line"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-xl font-bold text-white mb-2">
                            ${(item.price * item.quantity).toFixed(2)}
                          </div>
                          <button
                            onClick={() => updateQuantity(item.id, 0)}
                            className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                          >
                            <i className="ri-delete-bin-line text-lg"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900 rounded-xl shadow-lg p-6 sticky top-24 border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-300 font-bold">
                    <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300 font-bold">
                    <span>Shipping</span>
                    <span className="text-green-400">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-300 font-bold">
                    <span>Tax</span>
                    <span>${(calculateTotal() * 0.08).toFixed(2)}</span>
                  </div>
                  <hr className="border-gray-700" />
                  <div className="flex justify-between text-2xl font-bold text-white">
                    <span>Total</span>
                    <span>${(calculateTotal() * 1.08).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut || !selectedLocation}
                  className="w-full bg-green-600 text-white py-4 px-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 border border-green-500"
                >
                  {isCheckingOut ? (
                    <div className="flex items-center justify-center">
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Processing Order...
                    </div>
                  ) : !selectedLocation ? (
                    <div className="flex items-center justify-center">
                      <i className="ri-map-pin-line mr-2"></i>
                      Select Location First
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <i className="ri-secure-payment-line mr-2"></i>
                      Secure Checkout
                    </div>
                  )}
                </button>

                <div className="mt-4 text-center">
                  <Link href="/shop" className="text-blue-400 hover:text-blue-300 font-bold cursor-pointer">
                    <i className="ri-arrow-left-line mr-1"></i>
                    Continue Shopping
                  </Link>
                </div>

                {/* Security Badge */}
                <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
                  <div className="flex items-center justify-center text-green-400 mb-2">
                    <i className="ri-shield-check-line mr-2"></i>
                    <span className="text-sm font-bold">Secure Checkout</span>
                  </div>
                  <p className="text-xs text-gray-400 text-center">
                    256-bit SSL encryption • PCI DSS compliant
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
