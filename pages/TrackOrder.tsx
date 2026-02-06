import React from 'react';

const TrackOrder: React.FC = () => {
  return (
    <div className="min-h-[60vh] bg-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-center mb-8">Track Your Order</h1>
        
        <div className="bg-red-100 border border-red-200 text-red-800 p-4 rounded text-center mb-12 text-sm">
           <strong>Announcement:</strong> Due to the high volume of orders and the holiday season, we are experiencing some shipping delays. We apologize for any inconvenience.
        </div>
        
        <div className="border rounded-lg p-8 shadow-sm">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
              
              {/* Vertical Divider for Desktop */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -ml-px"></div>
              <div className="hidden md:flex absolute left-1/2 top-1/2 -mt-3 -ml-4 bg-white text-gray-400 text-xs px-2 py-1 z-10">OR</div>
              
              <div className="space-y-4">
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Order Number</label>
                      <input type="text" className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-yellow-400 focus:outline-none" />
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email or Phone Number</label>
                      <input type="text" className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-yellow-400 focus:outline-none" />
                  </div>
                  <button className="bg-[#fbbf24] font-bold text-black py-2 px-8 rounded hover:bg-yellow-500 transition w-full md:w-auto">
                     Track
                  </button>
              </div>

              <div className="space-y-4">
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tracking Number</label>
                      <input type="text" className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-yellow-400 focus:outline-none" />
                  </div>
                  <button className="bg-[#fbbf24] font-bold text-black py-2 px-8 rounded hover:bg-yellow-500 transition w-full md:w-auto">
                     Track
                  </button>
              </div>
           </div>
           
           <div className="text-right mt-4 text-xs text-gray-400 italic">
              Powered by Track123
           </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;