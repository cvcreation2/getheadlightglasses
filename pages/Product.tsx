import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS, FAQ_ITEMS, GALLERY_IMAGES } from '../constants';
import { Star, CheckCircle, Plus, Minus, ChevronDown, ChevronUp, ShieldCheck, Truck, Check, X as XIcon, Lock, Quote } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

const Product: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  // Default to Headlight Glasses (ID 14) if no ID or random ID
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS.find(p => p.id === '14') || PRODUCTS[0];
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const [selectedBundle, setSelectedBundle] = useState<'bogo' | 'buy2' | 'single'>('bogo');
  const [mainImage, setMainImage] = useState(GALLERY_IMAGES[0]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Prices are now derived dynamically using formatPrice. 
  // We approximate the logic: BOGO = 1 item price, Buy 2 Get 2 = ~1.3x price (adjusting based on constant data logic)
  const singlePrice = product.price;
  const singleOriginal = product.originalPrice;
  const buy2Price = product.price * 1.3; 
  const buy2Original = product.originalPrice * 2;
  const limitedPrice = product.price * 0.8;

  const CUSTOMER_REVIEWS = [
    {
      title: "The glare reduction is fantastic",
      text: "\"I never realized how much strain I was putting on my eyes while driving at night until I tried NightSight. The difference was night and day – literally. The glare reduction is fantastic and my night driving is much more comfortable now.\"",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgN9uCqx_3RSCHI7RBFJPCjrogENIjAEMVCA&s", // Close up glasses
    },
    {
      title: "I feel much safer on the road.",
      text: "\"As someone who often drives late, these glasses have been a game-changer. The yellow tint really helps in rainy conditions, making everything appear clearer. I feel much safer on the road.\"",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRVkTxhgSWBvxm-T2BDyNM1Nts3a80Cd5dRA&s", // Man wearing glasses
    },
    {
      title: "Confidence Restored After Cataract Surgery",
      text: "\"After cataract surgery, I was sensitive to light, but Headlight Glasses helped me regain confidence on the road.\"",
      image: "https://picsum.photos/seed/cataract_review/400/300", // Placeholder for user selfie
    }
  ];

  return (
    <div className="bg-white">
      {/* Product Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Gallery */}
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
             <img src={mainImage} alt={product.title} className="w-full h-auto" />
             <div className="absolute top-4 left-4">
                <div className="bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold flex items-center gap-1 shadow-sm">
                   SEE CLEARLY OR YOUR MONEY BACK!
                </div>
             </div>
             <div className="absolute top-4 right-4">
                <div className="bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-xs font-bold shadow animate-pulse">
                   LIVE
                </div>
             </div>
             <div className="absolute bottom-0 left-0 right-0 bg-[#A52A2A] text-white text-center py-2 font-bold uppercase tracking-wider text-sm">
               NEW YEAR SALE IS LIVE
             </div>
          </div>
          <div className="grid grid-cols-5 gap-2">
             {GALLERY_IMAGES.map((img, i) => (
                 <div 
                    key={i} 
                    className={`rounded border overflow-hidden cursor-pointer hover:opacity-80 aspect-square ${mainImage === img ? 'border-yellow-500 ring-1 ring-yellow-500' : 'border-gray-200'}`}
                    onClick={() => setMainImage(img)}
                 >
                    <img src={img} className="w-full h-full object-cover" alt="thumb" />
                 </div>
             ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-4 mb-2">
            <div className="bg-white border px-2 py-0.5 rounded text-xs font-bold text-gray-700">"EXCELLENT"</div>
             <div className="flex text-green-500 gap-0.5">
               {[1,2,3,4,5].map(i => <div key={i} className="bg-green-500 text-white p-0.5 rounded-sm"><Star size={10} fill="currentColor" strokeWidth={0} /></div>)}
            </div>
            <span className="text-xs font-bold text-green-600">Trustpilot</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold mb-4 leading-tight">{product.title.toUpperCase()}</h1>
          
          <p className="text-gray-700 mb-4 font-medium text-sm leading-relaxed">
             Every Winter, <span className="text-orange-500 font-bold">Night Driving Gets Tougher.</span> The Glare, the Rain, the Blinding Lights...
          </p>

          <ul className="space-y-1.5 mb-6 text-sm text-gray-700 font-medium">
             {['Fits Over Prescription Glasses', 'Cut Blinding Headlights', 'Free Carry Case Included', 'Universal Size', '180-Day Money-Back Guarantee'].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                   <div className="bg-yellow-500 rounded-full p-0.5 flex-shrink-0"><Check size={10} className="text-white" strokeWidth={4} /></div>
                   {item}
                </li>
             ))}
          </ul>

          <div className="text-center mb-4">
             <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">NEW YEAR BUNDLES</div>
             <div className="bg-[#fbbf24]/20 border border-[#fbbf24] p-2 text-center text-xs font-bold rounded mb-4">
                Order within 14:55 to claim your free gifts
             </div>
          </div>

          {/* Bundle Selector */}
          <div className="space-y-3 mb-6">
             {/* BOGO Option */}
             <div 
                className={`relative border-2 rounded p-3 cursor-pointer transition-all ${selectedBundle === 'bogo' ? 'border-yellow-500 bg-yellow-50/50' : 'border-gray-200'}`}
                onClick={() => setSelectedBundle('bogo')}
             >
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-3">
                       <img src={GALLERY_IMAGES[0]} className="w-12 h-12 object-cover rounded border bg-white" />
                       <div>
                          <div className="font-bold text-sm">BUY 1 GET 1 FREE</div>
                       </div>
                   </div>
                   <div className="text-right">
                       <div className="font-bold">{formatPrice(singlePrice)}</div>
                       <div className="text-xs text-gray-400 line-through">{formatPrice(singleOriginal)}</div>
                   </div>
                </div>
                {selectedBundle === 'bogo' && <div className="absolute top-2 right-2 text-yellow-500"><CheckCircle size={16} fill="currentColor" className="text-white" /></div>}
             </div>

             {/* Buy 2 Get 2 Option */}
             <div 
                className={`relative border-2 rounded p-3 cursor-pointer transition-all ${selectedBundle === 'buy2' ? 'border-yellow-500 bg-yellow-50/50' : 'border-gray-200'}`}
                onClick={() => setSelectedBundle('buy2')}
             >
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-[10px] font-bold px-2 py-0.5 rounded shadow-sm flex items-center gap-1">
                   <Star size={10} fill="black" /> Most Popular
                </div>
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-3">
                       <img src={GALLERY_IMAGES[2]} className="w-12 h-12 object-cover rounded border bg-white" />
                       <div>
                          <div className="font-bold text-sm">BUY 2 GET 2 FREE</div>
                          <div className="text-[10px] text-gray-500">2x Headlight Glasses + 2x SunGlare Glasses</div>
                       </div>
                   </div>
                   <div className="text-right">
                       <div className="font-bold">{formatPrice(buy2Price)}</div>
                       <div className="text-xs text-gray-400 line-through">{formatPrice(buy2Original)}</div>
                   </div>
                </div>
             </div>

             {/* Limited Time Deal Option */}
             <div 
                className={`relative border-2 rounded p-3 cursor-pointer transition-all ${selectedBundle === 'single' ? 'border-yellow-500 bg-yellow-50/50' : 'border-gray-200'}`}
                onClick={() => setSelectedBundle('single')}
             >
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-3">
                       <div className="w-12 h-12 bg-black flex items-center justify-center rounded text-white font-bold text-xs">Deal</div>
                       <div className="font-bold text-sm">LIMITED TIME DEAL</div>
                   </div>
                   <div className="text-right">
                       <div className="font-bold">{formatPrice(limitedPrice)}</div>
                       <div className="text-xs text-gray-400 line-through">{formatPrice(singlePrice)}</div>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded p-4 mb-6">
              <div className="text-center font-bold text-sm mb-3 flex items-center justify-center gap-2">
                 <span className="text-xl">🎁</span> Free gifts with your order <span className="text-xl">✨</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                 <div className="bg-white border rounded p-2 flex flex-col items-center">
                    <img src="https://picsum.photos/seed/cases/100/100" className="w-10 h-10 object-contain mb-1 rounded" />
                    <span className="text-[10px] leading-tight font-bold">Free Protective Cases</span>
                 </div>
                 <div className="bg-white border rounded p-2 flex flex-col items-center">
                    <img src="https://picsum.photos/seed/cloths/100/100" className="w-10 h-10 object-contain mb-1 rounded" />
                    <span className="text-[10px] leading-tight font-bold">Free Cleaning Cloths</span>
                 </div>
                 <div className="bg-white border rounded p-2 flex flex-col items-center">
                    <div className="w-10 h-10 flex items-center justify-center bg-yellow-100 rounded mb-1 text-yellow-600">
                        <Truck size={20} />
                    </div>
                    <span className="text-[10px] leading-tight font-bold">Free shipping</span>
                 </div>
              </div>
          </div>

          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-[#fbbf24] text-black font-extrabold text-xl py-4 rounded hover:bg-yellow-500 transition mb-4 shadow-lg uppercase"
          >
             ADD TO CART
          </button>

          <div className="flex gap-2 justify-center mb-6 opacity-80 grayscale">
             {['visa', 'mastercard', 'amex', 'paypal', 'apple-pay', 'google-pay'].map(p => (
                <div key={p} className="h-5 w-8 bg-gray-200 rounded border"></div>
             ))}
          </div>

          <div className="flex items-center gap-2 justify-center mb-6 text-center">
             <div className="bg-green-100 p-1 rounded-full"><CheckCircle size={14} className="text-green-600"/></div>
             <span className="text-xs font-bold text-green-700">Eliminate Glare or Get your money back!</span>
          </div>

          <div className="mb-6 text-sm text-gray-600 italic border-l-4 border-yellow-400 pl-4">
             "These glasses have restored my confidence in night driving. The clarity they provide, especially on poorly lit roads, is remarkable."
             <div className="not-italic font-bold text-gray-800 mt-1">- Mike J. <span className="text-yellow-500">★★★★★</span></div>
          </div>

          <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded text-center font-bold mb-4">
             BEWARE of cheap replicas – Headlight Glasses offers the only authentic and high-quality Night Driving Glasses to ensure you get real results.
          </div>

          <div className="border-t pt-4">
             <button className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-black">
                <CheckCircle size={16} /> Specifications <ChevronDown size={14} />
             </button>
          </div>
        </div>
      </div>

      {/* Content Blocks */}
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-16">
         
         {/* Block 1 */}
         <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-orange-500">
               Drive Confidently At Night <span className="text-black">With Glare-Free Vision</span>
            </h2>
            <div className="relative mt-6 mb-4">
               <img src="https://picsum.photos/seed/nightdrive1/800/500" alt="Driving Night" className="w-full rounded-lg shadow-lg" />
               <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-sm font-bold rounded">iPhone Camera</div>
            </div>
            <p className="text-gray-700 font-medium">Do you experience stress from being blinded by oncoming headlight glare, and feeling unsafe as a result?</p>
         </div>

         {/* Block 2 */}
         <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Make Night Driving Easy</h2>
            <img src="https://picsum.photos/seed/nightdrive2/800/400" alt="Easy Driving" className="w-full rounded-lg shadow-lg mb-4" />
            <p className="text-gray-600">
               Headlight Glasses could be the ideal solution for you. <span className="font-bold">Thousands of customers have shared how their vision and confidence drastically improved while driving at night</span> with Headlight Glasses on.
            </p>
         </div>

         {/* Block 3 */}
         <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">World's First: Night Driving Glasses Designed For LED Headlights</h2>
            <img src="https://picsum.photos/seed/led/800/400" alt="LED headlights" className="w-full rounded-lg shadow-lg mb-4" />
            <p className="text-gray-600 text-sm">Reduce headlight glare by up to 300%!</p>
         </div>

         {/* Block 4 */}
         <div>
             <h2 className="text-2xl md:text-3xl font-bold mb-4">Turn Blinding Headlights Into Soft Orange</h2>
             <div className="relative mb-4">
               <img src="https://picsum.photos/seed/orange/800/400" className="w-full rounded-lg shadow-lg" />
               <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-sm font-bold rounded">iPhone Camera</div>
             </div>
             <p className="text-gray-600 mb-2">Headlight Glasses have orange lenses, which completely cut down the glare of oncoming headlights, because of "GlareCut" Technology.</p>
             <p className="text-gray-600 mb-2">This works by adding an orange color to all bright white light (without making the night look darker).</p>
             <p className="font-bold text-gray-800">Our eyes blend orange into the background far easier than white. As a result, this cuts blinding bright light – especially from LED headlights.</p>
         </div>

         {/* Block 5 */}
         <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Comfortable with or without prescription glasses!</h2>
            <img src="https://picsum.photos/seed/prescription/800/400" className="w-full rounded-lg shadow-lg mb-4" />
            <p className="text-gray-600 mb-2">Headlight Glasses have a unique fit-over design to wear comfortably, over (or without) prescription glasses.</p>
            <p className="font-bold text-gray-800">Also, the side lenses allow your peripheral vision to be glare-free.</p>
         </div>

         {/* Comparison Image */}
         <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Will This Work For Me?</h2>
            <div className="grid grid-cols-2 gap-1 rounded-lg overflow-hidden relative">
               <div className="relative">
                  <img src="https://picsum.photos/seed/normal/400/300" className="w-full h-full object-cover grayscale" />
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-[#003087] text-white px-4 py-1 rounded-full text-sm font-bold">Normal Lens</div>
               </div>
               <div className="relative">
                  <img src="https://picsum.photos/seed/glarecut/400/300" className="w-full h-full object-cover sepia" />
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-[#fbbf24] text-black px-4 py-1 rounded-full text-sm font-bold">"GlareCut" Lens</div>
               </div>
            </div>
            <div className="mt-8 text-sm text-gray-600 space-y-4">
               <p>On average, 65-year-olds get blinded by headlight glare for 9 seconds. For 15 year olds, this is 2 seconds.</p>
               <p>Older eyes have fewer rod cells, as our retina changes with age. This means light receptors (responsible for black-and-white vision) become less effective naturally, over time.</p>
               <p className="font-bold">As Headlight Glasses turn all bright white light into a soft orange, this means Headlight Glasses will help you see safely when driving at night, with glare-free vision - no matter how old your eyes are!</p>
            </div>
         </div>

         <div className="bg-black text-white p-8 rounded-xl text-center">
            <h2 className="text-2xl font-bold mb-6">Zero Risk, Money-Back Guarantee</h2>
            <div className="flex justify-center mb-6">
                <img src={mainImage} alt="Glasses" className="w-48 h-auto border-4 border-yellow-400 rounded-lg object-cover" />
            </div>
            <p className="mb-4">If you don't feel safe driving at night or are not 100% happy for any reason after wearing Headlight Glasses, please let us know:</p>
            <p className="font-bold mb-8">support@getheadlightglasses.co.uk</p>
            
            {/* Fake FB Comments */}
            <div className="bg-white text-black p-4 rounded text-left text-xs space-y-3">
               <div className="flex gap-2">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div>
                     <p className="font-bold text-blue-800">Barbara-Grace Amhurst</p>
                     <p>These glasses have been a game changer/lifesaver for me... I never drive after dark, yet twice/month I have to... I wear mine over my glasses.</p>
                  </div>
               </div>
               <div className="flex gap-2">
                   <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                   <div>
                      <p className="font-bold text-blue-800">George Morris</p>
                      <p>They work. Very pleased with them, <span className="bg-yellow-100">before and after cataract surgery.</span></p>
                   </div>
               </div>
            </div>
         </div>

         {/* Comparison Chart */}
         <div className="flex flex-col md:flex-row gap-0 border rounded-xl overflow-hidden shadow-lg">
            <div className="flex-1 bg-white p-6 text-center border-b md:border-b-0 md:border-r">
               <div className="mb-4">
                   <h3 className="font-black text-xl mb-1">HEADLIGHT</h3>
                   <h3 className="font-black text-xl mb-4">GLASSES<span className="text-yellow-500">∞</span></h3>
                   <img src={mainImage} className="w-32 h-20 object-contain mx-auto" />
               </div>
               <div className="space-y-4 text-xs font-bold">
                  <div className="flex flex-col items-center gap-1">
                     <div className="bg-green-500 text-white rounded-full p-1"><Check size={16} /></div>
                     <span>CUTS HEADLIGHT GLARE</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                     <div className="bg-green-500 text-white rounded-full p-1"><Check size={16} /></div>
                     <span>WEAR OVER PRESCRIPTION GLASSES</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                     <div className="bg-green-500 text-white rounded-full p-1"><Check size={16} /></div>
                     <span>PERIPHERAL VISION PROTECTION</span>
                  </div>
               </div>
            </div>
            
            <div className="flex-1 bg-yellow-500 p-6 text-center">
               <div className="mb-4">
                   <h3 className="font-black text-xl mb-8">OTHERS</h3>
                   <img src="https://picsum.photos/seed/otherglasses/200/100" className="w-32 h-20 object-contain mx-auto mix-blend-multiply opacity-50" />
               </div>
               <div className="space-y-4 text-xs font-bold">
                  <div className="flex flex-col items-center gap-1">
                     <div className="bg-red-500 text-white rounded-full p-1"><XIcon size={16} /></div>
                     <span>CHANGES HEADLIGHT GLARE</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                     <div className="bg-red-500 text-white rounded-full p-1"><XIcon size={16} /></div>
                     <span>CAN'T WEAR OVER PRESCRIPTION GLASSES</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                     <div className="bg-red-500 text-white rounded-full p-1"><XIcon size={16} /></div>
                     <span>PERIPHERAL VISION NOT PROTECTION</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Reviews */}
         <div className="mt-16 border-t pt-12">
            <h2 className="text-3xl font-bold text-center mb-12">See What Customers Are Saying!</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {CUSTOMER_REVIEWS.map((review, i) => (
                    <div key={i} className="bg-white rounded-xl overflow-hidden shadow-lg flex flex-col">
                        <div className="relative h-64">
                           <img src={review.image} alt="Customer" className="w-full h-full object-cover" />
                           <div className="absolute -bottom-6 right-6 w-12 h-12 bg-[#fbbf24] rounded-full flex items-center justify-center shadow-lg">
                              <Quote size={20} className="text-black fill-current" />
                           </div>
                        </div>
                        <div className="p-6 pt-10 text-center flex-grow flex flex-col">
                           <div className="flex justify-center mb-3">
                              {[1,2,3,4,5].map(s => (
                                 <Star key={s} size={18} className="text-[#fbbf24] fill-current" />
                              ))}
                           </div>
                           <h3 className="font-bold text-lg mb-4">{review.title}</h3>
                           <p className="text-gray-600 text-sm leading-relaxed italic">{review.text}</p>
                        </div>
                    </div>
                ))}
            </div>
         </div>

         {/* FAQ */}
         <div>
             <h2 className="text-3xl font-bold text-center mb-8">I Still Have Questions...</h2>
             <div className="space-y-2">
                 {FAQ_ITEMS.map((item, index) => (
                     <div key={index} className="border rounded">
                         <button 
                           onClick={() => toggleFaq(index)}
                           className="w-full flex justify-between items-center p-4 bg-white hover:bg-gray-50 text-left font-bold text-sm"
                         >
                            <span className="flex items-center gap-2">
                                <span className="bg-gray-200 p-0.5 rounded text-gray-600"><CheckCircle size={12}/></span> 
                                {item.q}
                            </span>
                            {openFaq === index ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
                         </button>
                         {openFaq === index && (
                             <div className="p-4 bg-gray-50 text-sm text-gray-600 border-t">
                                 {item.a}
                             </div>
                         )}
                     </div>
                 ))}
             </div>
         </div>
      </div>
    </div>
  );
};

export default Product;