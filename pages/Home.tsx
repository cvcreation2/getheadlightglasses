import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { ArrowRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import NightVisionSimulator from '../components/NightVisionSimulator';

const Home: React.FC = () => {
  // Use the GlareCut glasses (ID 14) as featured product
  const featuredProduct = PRODUCTS.find(p => p.id === '14') || PRODUCTS[0];
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  
  // New banner image provided in prompt
  const HERO_IMAGE = "https://images.unsplash.com/photo-1707258686278-41b258d7015b?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full bg-gray-900 text-white">
        <div className="absolute inset-0">
          <img 
            src={HERO_IMAGE}
            alt="Night Driving Road" 
            className="w-full h-full object-cover"
          />
          {/* Overlay gradient to ensure text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-end md:justify-center h-full text-center px-4 pb-12 md:pb-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Headlight Glasses UK®</h1>
          <p className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow-md font-medium">
            The official, original, regulated night driving glasses that save lives.
          </p>
          <Link 
            to="/shop" 
            className="bg-white text-gray-900 px-8 py-3 rounded font-bold text-lg hover:bg-gray-100 transition shadow-lg"
          >
            Drive with confidence...
          </Link>
        </div>
      </section>

      {/* Simulator Section */}
      <NightVisionSimulator />

      {/* Featured Product Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Images */}
          <div className="flex flex-col gap-4">
            <div className="relative">
               <img 
                 src={featuredProduct.image} 
                 alt={featuredProduct.title} 
                 className="w-full rounded-lg shadow-md border"
               />
               <span className="absolute top-4 right-4 bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold shadow animate-pulse">
                 LIVE
               </span>
               <div className="absolute bottom-0 w-full bg-red-600 text-white text-center font-bold py-1 text-sm">
                  NEW YEAR SALE IS LIVE
               </div>
            </div>
          </div>

          {/* Details */}
          <div>
             <h2 className="text-3xl font-bold mb-2">{featuredProduct.title}</h2>
             <div className="flex items-center gap-4 mb-4">
               <span className="text-[#fbbf24] text-xl font-bold">{formatPrice(featuredProduct.price)}</span>
               <span className="text-gray-500 line-through text-sm">{formatPrice(featuredProduct.originalPrice)}</span>
               <span className="bg-[#fbbf24] text-xs font-bold px-2 py-1 rounded shadow-sm">SAVE {featuredProduct.savePercent}%</span>
             </div>
             
             <button 
               onClick={() => addToCart(featuredProduct)}
               className="w-full bg-[#fbbf24] text-black font-extrabold text-lg py-4 rounded shadow-md hover:bg-yellow-500 transition mb-4 uppercase tracking-wider"
             >
               Add to Cart
             </button>
             
             <Link to={`/product/${featuredProduct.id}`} className="text-indigo-600 hover:text-indigo-800 text-sm flex items-center gap-1">
               View full details <ArrowRight size={14} />
             </Link>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Contact form</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Name" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500" />
              <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500" />
            </div>
            <input type="tel" placeholder="Phone number" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500" />
            <textarea placeholder="Comment" rows={4} className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-500"></textarea>
            <button type="button" className="w-full bg-[#fbbf24] font-bold py-3 rounded hover:bg-yellow-500 transition">
              Send
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;