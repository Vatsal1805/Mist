import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600',
    label: 'Live Music Every Evening',
    title: 'Where Every Meal\nBecomes a Memory',
    subtitle: 'North Indian · Chinese · Continental · Ahmedabad',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600',
    label: 'Rooftop Buffet Experience',
    title: 'Dine Under\nthe Open Sky',
    subtitle: 'Unlimited Spreads · Fresh Flavours · Vastral Lake Views',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600',
    label: 'Celebrations & Banquets',
    title: 'Your Special Moments\nDeserve a Special Place',
    subtitle: 'Birthdays · Anniversaries · Corporate Events',
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    nextSlide();
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#140A00]">
      {/* CSS for Ken Burns Effect */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes kenburns {
          from { transform: scale(1); }
          to { transform: scale(1.08); }
        }
        .ken-burns-img {
          animation: kenburns 5s linear forwards;
        }
      `}} />

      {/* Slides Container */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={`slide-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover ken-burns-img"
            />
            {/* Warm Gradient Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(to right, rgba(20,10,0,0.72) 0%, rgba(20,10,0,0.45) 50%, rgba(20,10,0,0.15) 100%)' }}
            ></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
        <div className="max-w-3xl text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.3,
                exit: { duration: 0.4, delay: 0 } 
              }}
              className="pointer-events-auto"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="h-[1px] w-12 bg-[#B4783C]"></div>
                <span className="font-sans text-[10px] tracking-widest uppercase text-[#B4783C]">
                  {slides[current].label}
                </span>
              </div>
              
              <h1 
                className="font-serif text-3xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-6 whitespace-pre-line"
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
              >
                {slides[current].title}
              </h1>
              
              <p 
                className="font-sans text-sm md:text-lg text-white/80 mb-10 tracking-wide max-w-xl"
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
              >
                {slides[current].subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                <a href="#reserve" className="px-8 py-4 bg-[#B4783C] text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-[#8B5A2B] transition-all hover:scale-105 shadow-lg text-center">
                  Reserve a Table
                </a>
                <a href="#menu" className="px-8 py-4 border border-white/30 text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-white/10 transition-all text-center">
                  View Menu
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute right-6 md:right-12 bottom-12 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-20 flex md:flex-col items-center space-x-4 md:space-x-0 md:space-y-4">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-white/20 text-white hover:bg-[#B4783C] hover:border-[#B4783C] transition-all rounded-full group bg-black/20 md:bg-transparent"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
        </button>
        <button 
          onClick={handleNext}
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-white/20 text-white hover:bg-[#B4783C] hover:border-[#B4783C] transition-all rounded-full group bg-black/20 md:bg-transparent"
        >
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-12 left-6 md:left-12 z-20">
        <span className="font-serif text-white/60 text-lg md:text-xl">
          0{current + 1} / 0{slides.length}
        </span>
      </div>

      {/* Social Links (Desktop Only) */}
      <div className="absolute left-6 bottom-32 z-20 flex flex-col items-center hidden md:flex">
        <div className="w-[1px] h-20 bg-white/20 mb-8"></div>
        <a href="#" className="transform -rotate-90 text-[10px] tracking-widest text-white/60 hover:text-[#B4783C] transition-colors mb-20">INSTAGRAM</a>
        <a href="#" className="transform -rotate-90 text-[10px] tracking-widest text-white/60 hover:text-[#B4783C] transition-colors">FACEBOOK</a>
      </div>
    </section>
  );
};

export default Hero;
