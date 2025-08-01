
// Original code:
// 
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import ProductCard from '../../components/ProductCard';
import LocationSelector from '../../components/LocationSelector';
import PaymentGateway from '../../components/PaymentGateway';

const generateProducts = () => {
  const categories = ['Electronics', 'Clothing', 'Lifestyle', 'Food', 'Fitness'];
  const products = [];

  // Electronics products (200+) with accurate matching images
  const electronicsItems = [
    'Wireless Bluetooth Headphones', 'Smart Fitness Watch', 'Gaming Mechanical Keyboard', '4K Webcam for Streaming',
    'Portable Power Bank', 'Noise Cancelling Earbuds', 'USB-C Hub Multi-Port', 'Wireless Mouse', 'Gaming Headset',
    'Smartphone Tripod', 'Bluetooth Speaker', 'Laptop Stand', 'Phone Ring Holder', 'Car Phone Mount',
    'Wireless Charging Pad', 'USB Flash Drive', 'Bluetooth Keyboard', 'Tablet Case', 'Screen Protector',
    'Phone Case', 'Laptop Sleeve', 'Cable Organizer', 'Desk Lamp LED', 'Monitor Stand', 'Webcam Cover',
    'Phone Lens Kit', 'Portable SSD', 'Memory Card', 'Power Strip', 'Extension Cord', 'HDMI Cable',
    'Lightning Cable', 'Car Charger', 'Wall Adapter', 'Wireless Earphones', 'Gaming Controller',
    'VR Headset', 'Action Camera', 'Drone Mini', 'Smart Doorbell', 'Security Camera', 'Smart Bulb',
    'Smart Plug', 'Smart Thermostat', 'Robot Vacuum', 'Air Purifier', 'Humidifier', 'Electric Toothbrush',
    'Hair Dryer', 'Electric Shaver', 'Coffee Maker', 'Blender', 'Microwave', 'Rice Cooker'
  ];

  // Clothing products (200+)
  const clothingItems = [
    'Organic Cotton T-Shirt', 'Denim Jeans', 'Hoodie Sweatshirt', 'Polo Shirt', 'Button-Down Shirt',
    'Casual Shorts', 'Dress Pants', 'Sneakers', 'Dress Shoes', 'Sandals', 'Baseball Cap', 'Beanie',
    'Sunglasses', 'Watch', 'Belt', 'Wallet', 'Backpack', 'Handbag', 'Scarf', 'Gloves', 'Socks',
    'Underwear', 'Sports Bra', 'Leggings', 'Tank Top', 'Cardigan', 'Blazer', 'Dress', 'Skirt',
    'Blouse', 'Jacket', 'Coat', 'Boots', 'Flats', 'Heels', 'Jewelry Set', 'Necklace', 'Earrings',
    'Bracelet', 'Ring', 'Tie', 'Bow Tie', 'Cufflinks', 'Suit', 'Tuxedo', 'Evening Dress',
    'Cocktail Dress', 'Maxi Dress', 'Mini Dress', 'Jumpsuit', 'Romper', 'Kimono'
  ];

  // Lifestyle products (200+)
  const lifestyleItems = [
    'Eco-Friendly Water Bottle', 'Travel Mug', 'Yoga Mat', 'Meditation Cushion', 'Essential Oil Diffuser',
    'Candle Set', 'Picture Frame', 'Wall Art', 'Throw Pillow', 'Blanket', 'Plant Pot', 'Succulent Set',
    'Book Light', 'Journal', 'Pen Set', 'Desk Organizer', 'Calendar', 'Alarm Clock', 'Mirror',
    'Vase', 'Decorative Bowl', 'Coaster Set', 'Wine Glasses', 'Coffee Mug', 'Tea Set', 'Cutting Board',
    'Kitchen Utensils', 'Spice Rack', 'Storage Containers', 'Laundry Basket', 'Hangers', 'Shoe Rack',
    'Jewelry Box', 'Makeup Organizer', 'Bath Towels', 'Shower Curtain', 'Bath Mat', 'Soap Dispenser',
    'Toothbrush Holder', 'Waste Basket', 'Tissue Box', 'Night Light', 'String Lights', 'Floor Lamp',
    'Table Lamp', 'Curtains', 'Rug', 'Door Mat', 'Wall Clock', 'Weather Station'
  ];

  // Food products (200+) - Updated with specific food items including burger, pizza, etc.
  const foodItems = [
    'Gourmet Burger', 'Margherita Pizza', 'Caesar Salad', 'Chicken Wings', 'Fish Tacos', 'Spaghetti Carbonara',
    'Beef Steak', 'Grilled Salmon', 'Chicken Sandwich', 'Vegetable Curry', 'Fried Rice', 'Pad Thai',
    'Chocolate Cake', 'Cheesecake', 'Ice Cream Sundae', 'Fresh Fruit Bowl', 'Smoothie Bowl', 'Pancakes',
    'French Toast', 'Eggs Benedict', 'Avocado Toast', 'Bagel with Cream Cheese', 'Croissant', 'Muffin',
    'Premium Coffee Beans', 'Organic Tea', 'Honey Jar', 'Olive Oil', 'Balsamic Vinegar', 'Sea Salt',
    'Black Pepper', 'Vanilla Extract', 'Cinnamon', 'Turmeric', 'Protein Powder', 'Energy Bars',
    'Nuts Mix', 'Dried Fruits', 'Granola', 'Oatmeal', 'Pasta', 'Rice', 'Quinoa', 'Lentils',
    'Chickpeas', 'Black Beans', 'Coconut Oil', 'Avocado Oil', 'Maple Syrup', 'Almond Butter',
    'Peanut Butter', 'Strawberry Jam', 'Grape Preserves', 'Hot Sauce', 'BBQ Sauce', 'Soy Sauce'
  ];

  // Fitness products (200+)
  const fitnessItems = [
    'Yoga Mat Premium', 'Resistance Bands', 'Dumbbells Set', 'Kettlebell', 'Jump Rope', 'Foam Roller',
    'Exercise Ball', 'Pull-up Bar', 'Push-up Handles', 'Ab Wheel', 'Ankle Weights', 'Wrist Weights',
    'Fitness Tracker', 'Heart Rate Monitor', 'Water Bottle Sports', 'Gym Bag', 'Yoga Blocks',
    'Yoga Strap', 'Balance Board', 'Agility Ladder', 'Speed Cones', 'Medicine Ball', 'Slam Ball',
    'Battle Ropes', 'Suspension Trainer', 'Resistance Loop Bands', 'Massage Ball', 'Compression Sleeves',
    'Knee Brace', 'Ankle Brace', 'Wrist Brace', 'Athletic Tape', 'Ice Pack', 'Heating Pad',
    'Muscle Roller', 'Stretching Strap', 'Pilates Ring', 'Bosu Ball', 'Step Platform', 'Parallette Bars',
    'Gymnastics Rings', 'Climbing Rope', 'Weight Plates', 'Barbell', 'EZ Curl Bar', 'Tricep Rope',
    'Cable Machine', 'Smith Machine', 'Treadmill', 'Exercise Bike', 'Rowing Machine', 'Elliptical'
  ];

  let productId = 1;

  // Generate Electronics products with precise product-specific images
  electronicsItems.forEach((item, index) => {
    let imageQuery;

    // Specific image queries for electronics items to match exactly
    if (item.includes('Power Bank')) {
      imageQuery = 'portable power bank charger, sleek rectangular design, LED indicators, USB ports, modern tech accessory, clean white background, professional product photography';
    } else if (item.includes('Headphones')) {
      imageQuery = 'wireless bluetooth headphones, over-ear design, cushioned ear cups, adjustable headband, modern audio device, clean background, professional photography';
    } else if (item.includes('Smart Fitness Watch')) {
      imageQuery = 'smart fitness watch with digital display, sport silicone band, modern wearable technology, health tracking device, clean product photography';
    } else if (item.includes('Gaming Keyboard')) {
      imageQuery = 'mechanical gaming keyboard with backlit keys, full layout, modern gaming peripheral, RGB lighting, clean tech photography';
    } else if (item.includes('Webcam')) {
      imageQuery = '4K webcam for streaming, compact design, adjustable clip mount, modern video camera, clean white background, professional tech photography';
    } else if (item.includes('Earbuds')) {
      imageQuery = 'wireless earbuds, compact in-ear design, charging case, noise cancelling, modern audio accessory, clean product photography';
    } else if (item.includes('Bluetooth Speaker')) {
      imageQuery = 'portable bluetooth speaker, cylindrical design, fabric mesh, wireless audio device, modern tech gadget, clean background';
    } else if (item.includes('Gaming Headset')) {
      imageQuery = 'gaming headset with microphone, over-ear design, RGB lighting, professional gaming audio, clean tech photography';
    } else if (item.includes('Wireless Mouse')) {
      imageQuery = 'wireless computer mouse, ergonomic design, scroll wheel, modern PC accessory, clean white background, professional photography';
    } else {
      imageQuery = `${item.toLowerCase()}, modern electronics product photography, clean white background, high quality, professional tech product shot, detailed view`;
    }

    products.push({
      id: productId++,
      name: item,
      price: Math.floor(Math.random() * 500) + 20,
      image: `https://readdy.ai/api/search-image?query=$%7BimageQuery%7D&width=300&height=300&seq=elec${index}&orientation=squarish`,
      rating: Math.floor(Math.random() * 20) / 10 + 4,
      reviews: Math.floor(Math.random() * 500) + 50,
      category: 'Electronics'
    });
  });

  // Generate Clothing products with accurate fashion images
  clothingItems.forEach((item, index) => {
    let imageQuery;

    if (item.includes('T-Shirt')) {
      imageQuery = 'organic cotton t-shirt, soft fabric texture, casual wear, folded presentation, clean fashion photography, minimalist background';
    } else if (item.includes('Jeans')) {
      imageQuery = 'denim jeans, classic blue color, quality fabric, fashion apparel, clean product photography, folded or laid flat';
    } else if (item.includes('Sneakers')) {
      imageQuery = 'casual sneakers, athletic footwear, modern shoe design, side view, clean white background, professional shoe photography';
    } else if (item.includes('Hoodie')) {
      imageQuery = 'hoodie sweatshirt, comfortable casual wear, drawstring hood, front pocket, soft fabric, fashion photography';
    } else {
      imageQuery = `${item.toLowerCase()}, fashion clothing product photography, clean background, professional apparel photography, high quality fashion item`;
    }

    products.push({
      id: productId++,
      name: item,
      price: Math.floor(Math.random() * 200) + 15,
      image: `https://readdy.ai/api/search-image?query=$%7BimageQuery%7D&width=300&height=300&seq=cloth${index}&orientation=squarish`,
      rating: Math.floor(Math.random() * 20) / 10 + 4,
      reviews: Math.floor(Math.random() * 300) + 25,
      category: 'Clothing'
    });
  });

  // Generate Lifestyle products with accurate home and lifestyle images
  lifestyleItems.forEach((item, index) => {
    let imageQuery;

    if (item.includes('Water Bottle')) {
      imageQuery = 'eco-friendly water bottle, stainless steel or glass, reusable design, clean lifestyle photography, minimalist background';
    } else if (item.includes('Yoga Mat')) {
      imageQuery = 'yoga exercise mat, rolled or flat, non-slip surface, fitness accessory, clean product photography, neutral colors';
    } else if (item.includes('Essential Oil Diffuser')) {
      imageQuery = 'essential oil diffuser, modern home aromatherapy device, sleek design, wellness product, clean background photography';
    } else if (item.includes('Coffee Mug')) {
      imageQuery = 'ceramic coffee mug, handle design, kitchen drinkware, clean product photography, lifestyle accessory';
    } else {
      imageQuery = `${item.toLowerCase()}, lifestyle home product photography, clean modern background, professional home goods photography, minimalist style`;
    }

    products.push({
      id: productId++,
      name: item,
      price: Math.floor(Math.random() * 150) + 10,
      image: `https://readdy.ai/api/search-image?query=$%7BimageQuery%7D&width=300&height=300&seq=life${index}&orientation=squarish`,
      rating: Math.floor(Math.random() * 20) / 10 + 4,
      reviews: Math.floor(Math.random() * 250) + 30,
      category: 'Lifestyle'
    });
  });

  // Generate Food products with accurate food images
  foodItems.forEach((item, index) => {
    let imageQuery;

    // Special handling for specific food items to get perfect matching images
    if (item.toLowerCase().includes('burger')) {
      imageQuery = 'delicious gourmet burger with lettuce tomato cheese, sesame bun, professional food photography, appetizing presentation, restaurant quality';
    } else if (item.toLowerCase().includes('pizza')) {
      imageQuery = 'fresh margherita pizza with melted cheese and basil, wood-fired, professional food photography, appetizing Italian cuisine, restaurant presentation';
    } else if (item.toLowerCase().includes('salad')) {
      imageQuery = 'fresh caesar salad with croutons and parmesan cheese, mixed greens, professional food photography, healthy meal presentation';
    } else if (item.toLowerCase().includes('cake')) {
      imageQuery = 'decadent chocolate cake slice with rich frosting, dessert presentation, professional bakery photography, sweet indulgent treat';
    } else if (item.toLowerCase().includes('sandwich')) {
      imageQuery = 'gourmet chicken sandwich with fresh lettuce tomato, artisan bread, professional food photography, deli style presentation';
    } else if (item.toLowerCase().includes('wings')) {
      imageQuery = 'crispy golden chicken wings with buffalo sauce, appetizer presentation, professional food photography, restaurant bar food';
    } else if (item.toLowerCase().includes('steak')) {
      imageQuery = 'perfectly grilled beef steak with grill marks, medium rare, professional food photography, fine dining restaurant presentation';
    } else if (item.toLowerCase().includes('ice cream')) {
      imageQuery = 'colorful ice cream sundae with whipped cream and cherry, frozen dessert, professional photography, ice cream parlor style';
    } else if (item.toLowerCase().includes('coffee')) {
      imageQuery = 'premium coffee beans, dark roast, aromatic, coffee packaging or loose beans, professional product photography';
    } else if (item.toLowerCase().includes('tea')) {
      imageQuery = 'organic tea leaves or tea bags, herbal beverage, professional product photography, clean background';
    } else {
      imageQuery = `${item.toLowerCase()}, professional food photography, appetizing gourmet presentation, restaurant quality, clean background, delicious cuisine`;
    }

    products.push({
      id: productId++,
      name: item,
      price: Math.floor(Math.random() * 50) + 5,
      image: `https://readdy.ai/api/search-image?query=$%7BimageQuery%7D&width=300&height=300&seq=food${index}&orientation=squarish`,
      rating: Math.floor(Math.random() * 20) / 10 + 4,
      reviews: Math.floor(Math.random() * 400) + 40,
      category: 'Food'
    });
  });

  // Generate Fitness products with accurate fitness equipment images
  fitnessItems.forEach((item, index) => {
    let imageQuery;

    if (item.includes('Yoga Mat')) {
      imageQuery = 'premium yoga exercise mat, non-slip surface, rolled or flat, fitness equipment, clean product photography, gym accessory';
    } else if (item.includes('Dumbbells')) {
      imageQuery = 'adjustable dumbbells set, weight training equipment, gym fitness gear, professional product photography, exercise accessories';
    } else if (item.includes('Resistance Bands')) {
      imageQuery = 'resistance exercise bands, elastic fitness equipment, colorful workout bands, gym accessories, professional photography';
    } else if (item.includes('Kettlebell')) {
      imageQuery = 'cast iron kettlebell, weight training equipment, fitness gear, gym exercise tool, professional product photography';
    } else if (item.includes('Fitness Tracker')) {
      imageQuery = 'fitness activity tracker wristband, health monitoring device, sports wearable technology, clean product photography';
    } else {
      imageQuery = `${item.toLowerCase()}, professional fitness equipment photography, gym equipment, exercise accessories, clean white background, high quality sports gear`;
    }

    products.push({
      id: productId++,
      name: item,
      price: Math.floor(Math.random() * 300) + 15,
      image: `https://readdy.ai/api/search-image?query=$%7BimageQuery%7D&width=300&height=300&seq=fit${index}&orientation=squarish`,
      rating: Math.floor(Math.random() * 20) / 10 + 4,
      reviews: Math.floor(Math.random() * 350) + 35,
      category: 'Fitness'
    });
  });

  return products;
};

const products = generateProducts();

export default function ShopPage() {
  const [cart, setCart] = useState<number[]>([]);
  const [orders, setOrders] = useState<string>(['order_001', 'order_002', 'order_003']);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showToast, setShowToast] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(20);

  const categories = ['All', 'Electronics', 'Clothing', 'Lifestyle', 'Food', 'Fitness'];

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const showCartItems = () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
      return;
    }

    const cartDetails = cart.map((itemId, index) =>
      `Cart ID: cart_001 - Item ID: ${itemId}`
    ).join('\\n');

    alert(`Cart Items:\\n${cartDetails}`);
  };

  const showOrderHistory = () => {
    if (orders.length === 0) {
      alert('No order history found');
      return;
    }

    const orderList = orders.join('\\n');
    alert(`Order History:\\n${orderList}`);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty');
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
    const newOrderId = `order_${Date.now()}`;
    setOrders([...orders, newOrderId]);
    setCart([]);
    setShowPayment(false);
    setShowToast(`Order successful! Payment ID: ${paymentDetails.transactionId}`);
    setTimeout(() => setShowToast(''), 5000);
  };

  const calculateTotal = () => {
    return cart.reduce((total, itemId) => {
      const product = products.find(p => p.id === itemId);
      return total + (product?.price || 0);
    }, 0);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header cartCount={cart.length} />

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          <div className="flex items-center">
            <i className="ri-check-circle-line mr-2"></i>
            {showToast}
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

      {/* Top Action Bar */}
      <div className="bg-gray-900 shadow-lg py-4 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <h1 className="text-3xl font-bold text-white">ShopEZ Store</h1>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={showCartItems}
                className="bg-blue-900 text-blue-300 px-4 py-2 rounded-lg font-bold hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap flex items-center border border-blue-700"
              >
                <i className="ri-shopping-cart-line mr-2"></i>
                Cart ({cart.length})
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
                disabled={isCheckingOut || cart.length === 0}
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
                    Checkout
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Location Section */}
      <section className="bg-gray-800 py-6 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-bold text-white mb-3 text-center">Select Delivery Location</h3>
            <LocationSelector
              onLocationSelect={setSelectedLocation}
              selectedLocation={selectedLocation}
            />
            {selectedLocation && (
              <div className="mt-3 p-3 bg-green-900 border border-green-700 rounded-lg">
                <div className="flex items-center text-green-300">
                  <i className="ri-check-circle-line mr-2"></i>
                  <span className="text-sm font-bold">Delivery available to: {selectedLocation}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section
        className="relative py-16 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://readdy.ai/api/search-image?query=modern%20lifestyle%20collection%2C%20stylish%20young%20man%20in%20leather%20jacket%20and%20sunglasses%2C%20contemporary%20fashion%2C%20urban%20background%2C%20professional%20photography%2C%20high%20quality%20lifestyle%20image%20with%20sophisticated%20lighting&width=1200&height=400&seq=hero1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-6xl font-bold mb-4 text-white drop-shadow-lg">LIFESTYLE COLLECTION</h2>
            <h3 className="text-4xl font-bold mb-4 text-white">MEN</h3>
            <p className="text-2xl mb-2 text-white font-bold">SALE UP TO <span className="text-red-400">30% OFF</span></p>
            <p className="text-lg mb-8 text-gray-200">Get Free Shipping on orders over $99.00</p>

            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full px-4 py-3 pl-12 rounded-full bg-white bg-opacity-90 text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 text-lg"></i>
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory('Clothing')}
              className="bg-white text-black px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-gray-900 shadow-lg py-4 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white border border-blue-500'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </h2>
            <p className="text-gray-400 font-bold">{filteredProducts.length} products found</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                isInCart={cart.includes(product.id)}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-12">
              <div className="flex space-x-2">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 cursor-pointer"
                >
                  <i className="ri-arrow-left-line"></i>
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNumber = currentPage <= 3 ? i + 1 : currentPage - 2 + i;
                  if (pageNumber > totalPages) return null;

                  return (
                    <button
                      key={pageNumber}
                      onClick={() => paginate(pageNumber)}
                      className={`px-4 py-2 rounded-lg cursor-pointer ${
                        currentPage === pageNumber
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-800 text-white hover:bg-gray-700'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}

                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 cursor-pointer"
                >
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Marketing Banners */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Summer Sale Banner */}
            <div
              className="relative h-80 rounded-xl overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=new%20arrivals%20summer%20sale%20fashion%2C%20stylish%20casual%20shoes%2C%20modern%20footwear%2C%20clean%20product%20photography%2C%20lifestyle%20marketing%20banner&width=600&height=320&seq=summer1&orientation=landscape')`
              }}
            >
              <div className="absolute inset-0 flex items-center justify-end pr-8">
                <div className="text-right">
                  <p className="text-sm text-gray-200 font-bold mb-2">NEW ARRIVALS</p>
                  <h3 className="text-3xl font-bold text-white mb-2">SUMMER</h3>
                  <h4 className="text-2xl font-bold text-white mb-4">SALE 20% OFF</h4>
                  <button className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-gray-200 transition-colors cursor-pointer">
                    Shop Now <i className="ri-arrow-right-line ml-2"></i>
                  </button>
                </div>
              </div>
            </div>

            {/* Gaming Banner */}
            <div
              className="relative h-80 rounded-xl overflow-hidden bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=gaming%204K%20desktops%20and%20laptops%2C%20high-performance%20gaming%20setup%2C%20modern%20computer%20workstation%2C%20professional%20tech%20photography&width=600&height=320&seq=gaming1&orientation=landscape')`
              }}
            >
              <div className="absolute inset-0 flex items-center justify-start pl-8">
                <div className="text-left">
                  <p className="text-sm text-gray-200 font-bold mb-2">GAMING 4K</p>
                  <h3 className="text-3xl font-bold text-white mb-2">DESKTOPS &</h3>
                  <h4 className="text-2xl font-bold text-white mb-4">LAPTOPS</h4>
                  <button className="bg-white text-black px-6 py-2 rounded-lg font-bold hover:bg-gray-200 transition-colors cursor-pointer">
                    Shop Now <i className="ri-arrow-right-line ml-2"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 rounded-full flex items-center justify-center">
                <i className="ri-truck-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Fast Delivery</h3>
              <p className="text-gray-400">Start from $10</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-600 rounded-full flex items-center justify-center">
                <i className="ri-shield-check-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Money Guarantee</h3>
              <p className="text-gray-400">7 Days Back</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-600 rounded-full flex items-center justify-center">
                <i className="ri-calendar-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">365 Days</h3>
              <p className="text-gray-400">For free return</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-red-600 rounded-full flex items-center justify-center">
                <i className="ri-secure-payment-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Payment</h3>
              <p className="text-gray-400">Secure system</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
