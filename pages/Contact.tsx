import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-[60vh] bg-white">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-12">Get in touch</h1>
        
        <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                 <input type="text" placeholder="Name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500 placeholder-gray-500" />
              </div>
              <div>
                 <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500 placeholder-gray-500" />
              </div>
            </div>
            
            <div>
               <input type="tel" placeholder="Phone number" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500 placeholder-gray-500" />
            </div>
            
            <div>
               <textarea placeholder="Comment" rows={6} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500 placeholder-gray-500"></textarea>
            </div>
            
            <button type="button" className="w-full bg-[#fbbf24] font-bold py-3 rounded hover:bg-yellow-500 transition text-black">
              Send
            </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;