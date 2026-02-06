import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useNavigate } from 'react-router-dom';
import { Lock, HelpCircle, ChevronLeft, CreditCard, ShieldCheck } from 'lucide-react';

const Checkout: React.FC = () => {
  const { items, total, subtotal, shippingProtection } = useCart();
  const { formatPrice, currency } = useCurrency();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [error, setError] = useState('');

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Basic Validation
    if (!email || !firstName || !address || !cardNumber) {
      setError('Please fill in all required fields.');
      return;
    }

    // Mock Card Validation (4444... or 5555...)
    const cleanCard = cardNumber.replace(/\s/g, '');
    const isTestCard = /^4{13,16}$/.test(cleanCard) || /^5{13,16}$/.test(cleanCard);

    if (isTestCard) {
       // Simulate processing delay
       setTimeout(() => {
          navigate('/thank-you');
       }, 1500);
    } else {
       setError('Payment failed. Please try a different card (Hint: try 4444... or 5555...)');
    }
  };

  const protectionCostUSD = 2.99;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      
      {/* Left Column - Forms */}
      <div className="flex-1 p-4 lg:p-12 lg:pr-20 border-r border-gray-200 bg-white">
         
         <div className="max-w-xl mx-auto lg:ml-auto lg:mr-0">
             <div className="mb-8">
                 <h1 className="text-3xl font-black tracking-tighter text-gray-900 mb-6">
                    HEADLIGHT GLASSES<span className="text-[#fbbf24]">∞</span>
                 </h1>
                 
                 <div className="text-sm text-gray-500 flex gap-2 items-center mb-6">
                    <span className="text-yellow-600">Cart</span> 
                    <span>&gt;</span>
                    <span className="font-bold text-black">Information</span>
                    <span>&gt;</span>
                    <span>Shipping</span>
                    <span>&gt;</span>
                    <span>Payment</span>
                 </div>

                 <div className="text-center mb-4 text-sm text-gray-500">Express checkout</div>
                 <div className="grid grid-cols-3 gap-2 mb-4">
                     <button className="bg-[#5a31f4] text-white py-2.5 rounded font-bold italic">shop<span className="font-light">Pay</span></button>
                     <button className="bg-[#ffc439] text-[#003087] py-2.5 rounded font-bold italic">PayPal</button>
                     <button className="bg-black text-white py-2.5 rounded font-bold flex items-center justify-center gap-1"><span className="font-bold">G</span> Pay</button>
                 </div>
                 
                 <div className="relative flex items-center py-4">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OR</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                 </div>
             </div>

             <form onSubmit={handlePayment} className="space-y-8">
                {/* Contact */}
                <section>
                    <div className="flex justify-between items-center mb-4">
                       <h2 className="text-lg font-bold">Contact</h2>
                       <span className="text-sm text-blue-600 cursor-pointer">Log in</span>
                    </div>
                    <input 
                      type="text" 
                      placeholder="Email or mobile phone number" 
                      className="w-full border border-gray-300 rounded p-3 focus:ring-2 focus:ring-yellow-400 focus:outline-none transition"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="flex items-center gap-2 mt-2">
                       <input type="checkbox" id="news" className="accent-yellow-500" />
                       <label htmlFor="news" className="text-sm text-gray-600">Email me with news and offers</label>
                    </div>
                </section>

                {/* Delivery */}
                <section>
                    <h2 className="text-lg font-bold mb-4">Delivery</h2>
                    <div className="space-y-3">
                        <select className="w-full border border-gray-300 rounded p-3 bg-white">
                           <option>United Kingdom</option>
                           <option>United States</option>
                           <option>Philippines</option>
                        </select>
                        <div className="grid grid-cols-2 gap-3">
                           <input 
                             type="text" 
                             placeholder="First name (optional)" 
                             className="w-full border border-gray-300 rounded p-3"
                             value={firstName}
                             onChange={(e) => setFirstName(e.target.value)}
                           />
                           <input 
                             type="text" 
                             placeholder="Last name" 
                             className="w-full border border-gray-300 rounded p-3"
                             value={lastName}
                             onChange={(e) => setLastName(e.target.value)}
                           />
                        </div>
                        <input 
                          type="text" 
                          placeholder="Address" 
                          className="w-full border border-gray-300 rounded p-3"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                        <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full border border-gray-300 rounded p-3" />
                        <div className="grid grid-cols-2 gap-3">
                           <input 
                             type="text" 
                             placeholder="City" 
                             className="w-full border border-gray-300 rounded p-3"
                             value={city}
                             onChange={(e) => setCity(e.target.value)}
                           />
                           <input type="text" placeholder="Postcode" className="w-full border border-gray-300 rounded p-3" />
                        </div>
                        <input type="text" placeholder="Phone (optional)" className="w-full border border-gray-300 rounded p-3" />
                        
                        <div className="flex items-center gap-2 mt-2">
                           <input type="checkbox" id="sms" className="accent-yellow-500" />
                           <label htmlFor="sms" className="text-sm text-gray-600">Text me with news and offers</label>
                        </div>
                    </div>
                </section>

                {/* Shipping Method */}
                <section className="bg-gray-50 p-4 rounded border border-gray-200">
                   <p className="text-sm text-gray-500 text-center">Enter your shipping address to view available shipping methods.</p>
                </section>

                {/* Payment */}
                <section>
                    <h2 className="text-lg font-bold mb-1">Payment</h2>
                    <p className="text-sm text-gray-500 mb-4">All transactions are secure and encrypted.</p>
                    
                    <div className="border rounded overflow-hidden">
                       {/* Credit Card Header */}
                       <div className="bg-[#fcf8e3] p-4 border-b flex justify-between items-center">
                          <div className="flex items-center gap-2">
                             <div className="w-4 h-4 rounded-full border-4 border-black"></div>
                             <span className="font-bold text-sm">Credit card</span>
                          </div>
                          <div className="flex gap-1">
                             <div className="bg-white border rounded px-1"><span className="text-[10px] font-bold text-blue-800">VISA</span></div>
                             <div className="bg-white border rounded px-1"><div className="w-6 h-4 bg-red-500 rounded-sm"></div></div>
                             <div className="bg-black text-white px-1 text-[10px] rounded">+5</div>
                          </div>
                       </div>

                       {/* Credit Card Form */}
                       <div className="p-4 bg-[#fafafa] space-y-3">
                          <div className="relative">
                             <input 
                               type="text" 
                               placeholder="Card number" 
                               className="w-full border border-gray-300 rounded p-3 pr-10"
                               maxLength={19}
                               value={cardNumber}
                               onChange={(e) => setCardNumber(e.target.value)}
                             />
                             <Lock size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                             <input 
                               type="text" 
                               placeholder="Expiration date (MM / YY)" 
                               className="w-full border border-gray-300 rounded p-3"
                               value={expiry}
                               onChange={(e) => setExpiry(e.target.value)}
                             />
                             <div className="relative">
                                <input 
                                  type="text" 
                                  placeholder="Security code" 
                                  className="w-full border border-gray-300 rounded p-3 pr-10"
                                  value={cvc}
                                  onChange={(e) => setCvc(e.target.value)}
                                />
                                <HelpCircle size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                             </div>
                          </div>

                          <input 
                            type="text" 
                            placeholder="Name on card" 
                            className="w-full border border-gray-300 rounded p-3"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                          />

                          <div className="flex items-center gap-2 mt-2">
                             <input type="checkbox" defaultChecked className="accent-yellow-500" />
                             <label className="text-sm text-gray-700">Use shipping address as billing address</label>
                          </div>
                       </div>
                       
                       {/* PayPal Option */}
                       <div className="p-4 border-t flex justify-between items-center bg-white">
                          <div className="flex items-center gap-2">
                             <div className="w-4 h-4 rounded-full border border-gray-300"></div>
                             <span className="font-medium text-sm text-gray-700">PayPal</span>
                          </div>
                          <span className="font-bold italic text-blue-800">PayPal</span>
                       </div>
                    </div>
                </section>

                {error && (
                   <div className="bg-red-100 text-red-700 p-3 rounded text-sm font-bold">
                      {error}
                   </div>
                )}

                <button 
                  type="submit" 
                  className="w-full bg-[#fbbf24] hover:bg-yellow-500 text-black font-extrabold text-lg py-4 rounded shadow-md transition"
                >
                   Complete Purchase
                </button>
             </form>
             
             <div className="mt-8 text-xs text-gray-500 space-x-4 border-t pt-4">
                 <a href="#" className="underline">Refund policy</a>
                 <a href="#" className="underline">Shipping policy</a>
                 <a href="#" className="underline">Privacy policy</a>
                 <a href="#" className="underline">Terms of service</a>
             </div>
         </div>
      </div>

      {/* Right Column - Order Summary */}
      <div className="bg-gray-50 p-4 lg:p-12 lg:w-[450px] border-l border-gray-200 hidden lg:block">
          <div className="max-w-md sticky top-12">
             <div className="space-y-4 mb-6">
                {items.map(item => (
                   <div key={item.id} className="flex items-center gap-4">
                      <div className="relative">
                         <div className="w-16 h-16 border rounded bg-white overflow-hidden">
                             <img src={item.image} className="w-full h-full object-cover" />
                         </div>
                         <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                            {item.quantity}
                         </span>
                      </div>
                      <div className="flex-grow">
                         <h4 className="text-sm font-medium text-gray-800">{item.title}</h4>
                         <p className="text-xs text-gray-500">BUY 1 GET 1 FREE</p>
                      </div>
                      <div className="text-sm font-medium">
                         {formatPrice(item.price * item.quantity)}
                      </div>
                   </div>
                ))}
                
                {shippingProtection && (
                   <div className="flex items-center gap-4">
                      <div className="relative">
                         <div className="w-16 h-16 border rounded bg-white flex items-center justify-center text-blue-500">
                             <ShieldCheck size={32} />
                         </div>
                      </div>
                      <div className="flex-grow">
                         <h4 className="text-sm font-medium text-gray-800">Shipping Protection</h4>
                         <p className="text-xs text-gray-500">Protect your order</p>
                      </div>
                      <div className="text-sm font-medium">
                         {formatPrice(protectionCostUSD)}
                      </div>
                   </div>
                )}
             </div>

             <div className="flex gap-2 mb-6">
                 <input type="text" placeholder="Discount code" className="flex-grow border border-gray-300 rounded p-3" />
                 <button className="bg-gray-200 text-gray-500 font-bold px-4 rounded cursor-not-allowed">Apply</button>
             </div>

             <div className="space-y-2 border-t border-b py-4 mb-4 text-sm">
                 <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-xs text-gray-500">Enter shipping address</span>
                 </div>
                 <div className="flex justify-between">
                    <span className="text-gray-600">Total Savings</span>
                    <span className="font-medium">{formatPrice(19.99)}</span>
                 </div>
             </div>

             <div className="flex justify-between items-center">
                 <span className="text-lg font-medium text-gray-700">Total</span>
                 <div className="text-right">
                    <span className="text-gray-400 text-xs mr-2">{currency}</span>
                    <span className="text-2xl font-bold text-gray-900">{formatPrice(total)}</span>
                 </div>
             </div>
          </div>
      </div>
    </div>
  );
};

export default Checkout;