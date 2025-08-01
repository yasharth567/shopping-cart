'use client';

import Header from '../../components/Header';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-black py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">About ShopEZ</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your trusted partner for seamless online shopping experiences. We bring you quality products 
            with secure payments and fast delivery worldwide.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-white">Our Story</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Founded in 2020, ShopEZ emerged from a simple vision: to make online shopping 
                accessible, secure, and enjoyable for everyone. What started as a small team 
                of passionate entrepreneurs has grown into a trusted platform serving millions 
                of customers worldwide.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We believe in the power of technology to connect people with products they love, 
                while ensuring every transaction is secure, every delivery is timely, and every 
                customer experience exceeds expectations.
              </p>
              <div className="flex space-x-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">1M+</div>
                  <div className="text-gray-400">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400">50K+</div>
                  <div className="text-gray-400">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">100+</div>
                  <div className="text-gray-400">Countries</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=modern%20e-commerce%20team%20working%20together%20in%20office%2C%20diverse%20group%20of%20professionals%2C%20technology%20startup%20environment%2C%20clean%20modern%20workspace%2C%20professional%20business%20photography&width=600&height=400&seq=team1&orientation=landscape"
                alt="Our Team"
                className="rounded-xl shadow-2xl object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Security First</h3>
              <p className="text-gray-400">
                Your data and transactions are protected with industry-leading security measures 
                and encryption protocols.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-customer-service-2-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Customer Excellence</h3>
              <p className="text-gray-400">
                We go above and beyond to ensure every customer receives exceptional service 
                and support throughout their journey.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-rocket-line text-2xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">Innovation</h3>
              <p className="text-gray-400">
                We continuously evolve our platform with cutting-edge technology to provide 
                the best shopping experience possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Meet Our Leadership</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="ri-user-line text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Sarah Johnson</h3>
              <p className="text-blue-400 mb-2">CEO & Founder</p>
              <p className="text-gray-400 text-sm">10+ years in e-commerce</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="ri-user-line text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Michael Chen</h3>
              <p className="text-green-400 mb-2">CTO</p>
              <p className="text-gray-400 text-sm">Tech innovation expert</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="ri-user-line text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Emma Rodriguez</h3>
              <p className="text-purple-400 mb-2">Head of Operations</p>
              <p className="text-gray-400 text-sm">Supply chain specialist</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                <i className="ri-user-line text-4xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">David Wilson</h3>
              <p className="text-red-400 mb-2">Head of Customer Success</p>
              <p className="text-gray-400 text-sm">Customer experience guru</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-white">Get In Touch</h2>
            <p className="text-gray-300 mb-8">
              Have questions or feedback? We'd love to hear from you. 
              Our team is here to help make your shopping experience amazing.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
                Contact Support
              </button>
              <button className="border border-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                Send Feedback
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}