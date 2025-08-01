'use client';

import { useState } from 'react';

interface PaymentGatewayProps {
  total: number;
  onPaymentComplete: (paymentDetails: any) => void;
  onClose: () => void;
}

export default function PaymentGateway({ total, onPaymentComplete, onClose }: PaymentGatewayProps) {
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [billingAddress, setBillingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'ri-bank-card-line' },
    { id: 'paypal', name: 'PayPal', icon: 'ri-paypal-line' },
    { id: 'apple', name: 'Apple Pay', icon: 'ri-apple-line' },
    { id: 'google', name: 'Google Pay', icon: 'ri-google-line' }
  ];

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const paymentDetails = {
        method: selectedMethod,
        amount: total,
        transactionId: `txn_${Date.now()}`,
        status: 'completed',
        timestamp: new Date().toISOString()
      };
      
      setIsProcessing(false);
      onPaymentComplete(paymentDetails);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h3 className="text-xl font-bold text-white">Secure Payment</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white cursor-pointer"
          >
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>

        {/* Payment Amount */}
        <div className="p-6 bg-gray-800 border-b border-gray-700">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">
              ${total.toFixed(2)}
            </div>
            <div className="text-gray-400">Total Amount</div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="p-6">
          <h4 className="text-lg font-semibold text-white mb-4">Payment Method</h4>
          <div className="space-y-3 mb-6">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full flex items-center p-3 rounded-lg border-2 transition-colors cursor-pointer ${
                  selectedMethod === method.id
                    ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <i className={`${method.icon} text-xl mr-3 ${
                  selectedMethod === method.id ? 'text-blue-400' : 'text-gray-400'
                }`}></i>
                <span className={`${
                  selectedMethod === method.id ? 'text-white' : 'text-gray-300'
                }`}>
                  {method.name}
                </span>
                {selectedMethod === method.id && (
                  <i className="ri-check-line text-blue-400 ml-auto"></i>
                )}
              </button>
            ))}
          </div>

          {/* Card Details Form */}
          {selectedMethod === 'card' && (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                  placeholder="1234 5678 9012 3456"
                  className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                    placeholder="MM/YY"
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                    placeholder="123"
                    className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                  placeholder="John Doe"
                  className="w-full p-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {/* Security Features */}
          <div className="bg-gray-800 p-4 rounded-lg mb-6">
            <div className="flex items-center mb-2">
              <i className="ri-shield-check-line text-green-400 mr-2"></i>
              <span className="text-sm font-medium text-white">Secure Payment</span>
            </div>
            <p className="text-xs text-gray-400">
              Your payment information is encrypted and secure. We use industry-standard SSL encryption.
            </p>
          </div>

          {/* Payment Button */}
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="flex items-center justify-center">
                <i className="ri-loader-4-line animate-spin mr-2"></i>
                Processing Payment...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <i className="ri-secure-payment-line mr-2"></i>
                Pay ${total.toFixed(2)}
              </div>
            )}
          </button>

          {/* Payment Security Info */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-400">
              Protected by 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}