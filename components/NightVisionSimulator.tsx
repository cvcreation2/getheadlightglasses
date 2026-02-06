import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

const NightVisionSimulator: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    }
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  const handleMouseUp = () => setIsDragging(false);
  const handleTouchEnd = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  // Global mouse up handler
  useEffect(() => {
    const handleGlobalUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalUp);
    window.addEventListener('touchend', handleGlobalUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalUp);
      window.removeEventListener('touchend', handleGlobalUp);
    };
  }, []);

  return (
    <section className="py-16 px-4 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="bg-[#fbbf24] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
            Interactive Demo
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">See the <span className="text-[#fbbf24]">GlareCut™</span> Difference</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Drag the slider to see how our yellow-tinted lenses reduce harsh blue light and headlight glare instantly.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-700 cursor-ew-resize select-none"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* Base Image (Standard Vision) */}
          <div className="absolute inset-0">
             <img 
               src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop" 
               alt="Standard Night Driving" 
               className="w-full h-full object-cover"
             />
             <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-4 py-2 rounded-lg text-sm font-bold border border-white/20">
                Standard Vision
             </div>
          </div>

          {/* Overlay Image (Headlight Glasses Vision) */}
          {/* We use the same image but apply CSS filters to simulate the glasses */}
          <div 
            className="absolute inset-0 border-r-4 border-[#fbbf24]"
            style={{ 
              width: `${sliderPosition}%`, 
              clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 100%)`,
              filter: 'sepia(90%) saturate(150%) contrast(110%) brightness(95%) hue-rotate(-5deg)',
              backgroundColor: 'rgba(255, 200, 0, 0.1)' 
            }}
          >
            <img 
               src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop" 
               alt="GlareCut Vision" 
               className="w-full h-full object-cover"
             />
             <div className="absolute top-4 left-4 bg-[#fbbf24] text-black px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                With Headlight Glasses™
             </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-10 -ml-5 flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
             <div className="w-10 h-10 bg-[#fbbf24] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(251,191,36,0.6)] border-2 border-white">
                <MoveHorizontal size={20} className="text-black" />
             </div>
          </div>
        </div>
        
        <div className="text-center mt-6 text-sm text-gray-500">
           *Simulation of GlareCut™ technology. Actual experience may vary slightly.
        </div>
      </div>
    </section>
  );
};

export default NightVisionSimulator;