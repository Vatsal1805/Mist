import React, { useState, useEffect } from 'react';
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-deep">
      {/* Slides */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ y: current % 2 === 0 ? '-100%' : '100%', zIndex: 1 }}
          animate={{ y: '0%', zIndex: 2 }}
          exit={{ opacity: 0, zIndex: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
          style={{ willChange: 'transform, opacity' }}
          className="absolute inset-0 w-full h-full"
        >
          {/* 📸 IMAGE: Hero Slide ${current + 1} */}
          {/* 🔄 TO REPLACE: Change the src prop below to your real image path or URL */}
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
            loading={current === 0 ? "eager" : "lazy"}
          />
        </motion.div>
      </AnimatePresence>

      {/* Permanent Gradient Overlay */}
      <div 
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(20,10,0,0.72) 0%, rgba(20,10,0,0.45) 50%, rgba(20,10,0,0.15) 100%)' }}
      ></div>

      {/* Noise Overlay */}
      <div className="noise-overlay"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="h-[1px] w-12 bg-spice"></div>
                <span className="font-sans text-[10px] tracking-widest uppercase text-spice">
                  {slides[current].label}
                </span>
              </div>
              
              <h1 
                className="font-serif text-5xl md:text-7xl leading-tight mb-6 whitespace-pre-line"
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}
              >
                {slides[current].title}
              </h1>
              
              <p 
                className="font-sans text-sm md:text-base text-white/80 mb-10 tracking-wide"
                style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}
              >
                {slides[current].subtitle}
              </p>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <a href="#reserve" className="px-8 py-4 bg-spice text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-burnt transition-all hover:scale-105 shadow-lg text-center">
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

      {/* Pagination & Socials */}
      <div className="absolute bottom-12 left-6 md:left-12 z-20 flex items-center space-x-4">
        <span className="font-serif text-white/60 text-lg">
          0{current + 1} / 0{slides.length}
        </span>
      </div>

      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center space-y-4">
        {slides.map((_, idx) => (
          <div key={idx} className="w-[2px] h-12 bg-white/20 relative rounded-full overflow-hidden">
            {current === idx && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute top-0 left-0 w-full bg-spice"
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center hidden md:flex">
        <div className="w-[1px] h-20 bg-white/20 mb-8"></div>
        <a href="#" className="transform -rotate-90 text-[10px] tracking-widest text-white/60 hover:text-spice transition-colors mb-20">INSTAGRAM</a>
        <a href="#" className="transform -rotate-90 text-[10px] tracking-widest text-white/60 hover:text-spice transition-colors">FACEBOOK</a>
      </div>
    </section>
  );
};

export default Hero;
