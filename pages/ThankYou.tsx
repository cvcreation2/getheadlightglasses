import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const ThankYou: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-lg w-full p-8 rounded-lg shadow-lg text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
             <CheckCircle size={48} className="text-green-500" />
          </div>
        </div>
        
        <h1 className="text-3xl font-black mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for your purchase. Your order is being processed and we will send you an email confirmation shortly.
        </p>
        
        <div className="bg-gray-50 p-4 rounded text-left mb-8 text-sm text-gray-500">
           <p className="mb-2"><strong>Order #:</strong> HG-28491</p>
           <p><strong>Payment method:</strong> Credit Card ending in 4444</p>
        </div>

        <Link 
          to="/" 
          className="inline-block w-full bg-[#fbbf24] text-black font-bold py-3 rounded hover:bg-yellow-500 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ThankYou;