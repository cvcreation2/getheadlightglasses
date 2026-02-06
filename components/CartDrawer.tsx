import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { X, Plus, Minus, Trash2, ShieldCheck, Lock, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CartDrawer: React.FC = () => {
  const { 
    items, isOpen, closeCart, updateQuantity, removeFromCart, 
    subtotal, total, shippingProtection, setShippingProtection 
  } = useCart();
  
  const { formatPrice, convertPrice, symbol } = useCurrency();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(480); // 8 minutes in seconds

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (!isOpen) return null;

  const freeShippingThresholdUSD = 50;
  const subtotalFormatted = formatPrice(subtotal);
  const totalFormatted = formatPrice(total);
  const protectionCostUSD = 2.99;
  
  const progress = Math.min((subtotal / freeShippingThresholdUSD) * 100, 100);
  const remainingForFreeShipping = Math.max(freeShippingThresholdUSD - subtotal, 0);

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 transition-opacity" 
        onClick={closeCart}
      ></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Cart • {items.length}</h2>
          <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* BOGO Timer */}
        <div className="bg-[#fff9e6] p-3 text-center text-sm border-b border-[#ffeeba]">
          <p className="font-bold text-gray-800">
            Our BOGO deal will expire soon! <span className="text-red-600 font-mono text-base">{formatTime(timeLeft)}</span>
          </p>
          <p className="text-xs text-gray-600">Complete the order now to secure this offer.</p>
        </div>

        {/* Free Shipping Progress */}
        <div className="p-4 bg-white border-b">
           <div className="flex items-center gap-2 text-sm font-bold mb-2 justify-center">
              {remainingForFreeShipping > 0 ? (
                 <>Spend <span className="text-red-500">{formatPrice(remainingForFreeShipping)}</span> more for Free Shipping</>
              ) : (
                 <span className="text-green-600 flex items-center gap-1"><Truck size={16}/> Free Shipping Unlocked!</span>
              )}
           </div>
           <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#fbbf24] transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
           </div>
           {remainingForFreeShipping > 0 && (
             <div className="flex justify-end mt-1">
               <Truck size={16} className="text-[#fbbf24]" />
             </div>
           )}
        </div>

        {/* Items List */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              <p className="mb-4">Your cart is empty</p>
              <button 
                onClick={closeCart} 
                className="bg-[#fbbf24] text-black font-bold py-2 px-6 rounded"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 border-b pb-4">
                <div className="w-20 h-20 flex-shrink-0 border rounded overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-gray-800 line-clamp-2">{item.title}</h3>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  {item.savePercent > 0 && (
                    <div className="text-green-600 text-xs font-bold mt-1">
                      Save {formatPrice(item.originalPrice - item.price)}
                    </div>
                  )}

                  <div className="flex justify-between items-end mt-2">
                    <div className="flex items-center border rounded">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-2 text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-gray-100"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 line-through">{formatPrice(item.originalPrice * item.quantity)}</div>
                      <div className="font-bold">{formatPrice(item.price * item.quantity)}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Shipping Protection */}
          {items.length > 0 && (
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded border">
               <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-full text-blue-500">
                     <ShieldCheck size={24} />
                  </div>
                  <div>
                     <p className="font-bold text-sm">Shipping Protection</p>
                     <p className="text-xs text-gray-500">Protect your order from damage, loss, or theft!</p>
                  </div>
               </div>
               <div className="flex flex-col items-end gap-1">
                  <span className="font-bold text-sm">{formatPrice(protectionCostUSD)}</span>
                  <div 
                    className={`w-10 h-5 rounded-full p-1 cursor-pointer transition-colors ${shippingProtection ? 'bg-[#fbbf24]' : 'bg-gray-300'}`}
                    onClick={() => setShippingProtection(!shippingProtection)}
                  >
                     <div className={`bg-white w-3 h-3 rounded-full shadow-sm transform transition-transform ${shippingProtection ? 'translate-x-5' : 'translate-x-0'}`}></div>
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-4 bg-white">
            <div className="flex justify-between items-center mb-4 text-sm">
               <span className="text-gray-600">Discounts</span>
               <span className="font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded">BUY 1 GET 1 FREE applied</span>
            </div>
            <div className="flex justify-between items-center mb-4 text-lg font-bold">
               <span>Subtotal</span>
               <span>{subtotalFormatted}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-[#fbbf24] hover:bg-yellow-500 text-black font-extrabold py-4 rounded shadow-lg flex items-center justify-center gap-2 transition"
            >
              <Lock size={18} />
              Checkout • {totalFormatted}
            </button>

            <div className="flex justify-center gap-2 mt-4 opacity-70">
               {['apple-pay', 'google-pay', 'paypal', 'visa', 'mastercard'].map(p => (
                 <div key={p} className="h-6 w-10 bg-gray-200 rounded border"></div>
               ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;