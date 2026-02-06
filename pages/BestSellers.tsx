import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const BestSellers: React.FC = () => {
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-extrabold text-center mb-12">Products</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group flex flex-col rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
              <div className="relative">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.title} className="w-full h-64 object-cover" />
                </Link>
                {product.savePercent > 0 && (
                  <span className="absolute bottom-2 left-2 bg-[#fbbf24] text-black text-xs font-bold px-2 py-1 rounded-sm flex items-center gap-1 shadow-sm">
                    <span className="transform rotate-45 text-[10px] w-2 h-2 bg-black inline-block"></span>
                    SAVE {product.savePercent}%
                  </span>
                )}
              </div>
              
              <div className="p-4 flex flex-col flex-grow text-center">
                <Link to={`/product/${product.id}`}>
                   <h3 className="text-sm font-bold mb-3 group-hover:text-yellow-600 transition min-h-[40px] leading-tight text-gray-900">{product.title}</h3>
                </Link>
                
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="text-[#fbbf24] font-bold text-lg">{formatPrice(product.price)}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-gray-400 text-xs line-through font-bold">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
                
                <button 
                  onClick={() => addToCart(product)}
                  className="mt-auto w-full bg-[#fbbf24] font-bold text-sm py-3 rounded hover:bg-yellow-500 transition shadow-sm"
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination Mock */}
        <div className="flex justify-center mt-12 gap-6 text-sm font-medium border-t pt-8 w-full">
          <span className="border-b-2 border-black pb-1 cursor-pointer">1</span>
          <span className="text-gray-500 cursor-pointer hover:text-black">2</span>
          <span className="text-gray-500 cursor-pointer hover:text-black">&gt;</span>
        </div>
      </div>
    </div>
  );
};

export default BestSellers;