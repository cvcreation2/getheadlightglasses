import React from 'react';
import { useCurrency } from '../context/CurrencyContext';

const Footer: React.FC = () => {
  const { currency, setCurrency } = useCurrency();

  return (
    <footer className="relative mt-20">
      {/* Curved Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 -translate-y-[98%] z-0">
        <svg
          className="relative block w-full h-[60px] md:h-[100px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-[#fbbf24]"
          ></path>
        </svg>
      </div>
      
      <div className="bg-[#fbbf24] pt-10 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-900">
          
          {/* Column 1 */}
          <div>
            <h3 className="font-bold text-xl mb-4">Customer Service</h3>
            <p className="mb-2">Have a question? Please contact us at support@getheadlightglasses.co.uk</p>
            <p>Call us: +44 7418 348424</p>
            <div className="mt-6">
                {/* Currency Selector */}
                <div className="relative inline-block text-left">
                  <select 
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as any)}
                    className="block w-full bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline cursor-pointer appearance-none"
                  >
                    <option value="USD">🇺🇸 USD</option>
                    <option value="AUD">🇦🇺 AUD</option>
                    <option value="GBP">🇬🇧 GBP</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-bold text-xl mb-4">Quick links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:underline">Track Order</a></li>
              <li><a href="#" className="hover:underline">Privacy policy</a></li>
              <li><a href="#" className="hover:underline">Terms of service</a></li>
              <li><a href="#" className="hover:underline">Shipping policy</a></li>
              <li><a href="#" className="hover:underline">Return Policy</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="font-bold text-xl mb-4">Company Info</h3>
            <p className="mb-4">getheadlightglasses.co.uk Registered in England and Wales No: 12900077</p>
            <p>71-75, Shelton Street, Covent Garden, London, WC2H 9JQ, UNITED KINGDOM</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-yellow-500/50 text-center text-xs md:text-sm">
           <div className="flex justify-center gap-2 mb-4">
             {/* Payment Icons Mock */}
             {['visa', 'mastercard', 'amex', 'paypal', 'apple-pay'].map(pay => (
                <div key={pay} className="w-10 h-6 bg-white rounded border border-gray-300 flex items-center justify-center text-[8px] font-bold text-gray-500 uppercase">
                    {pay}
                </div>
             ))}
           </div>
           <div className="flex flex-wrap justify-center gap-4 text-gray-800">
              <span>© 2026, Headlight Glasses™</span>
              <span>• Refund policy</span>
              <span>• Privacy policy</span>
              <span>• Terms of service</span>
              <span>• Shipping policy</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;