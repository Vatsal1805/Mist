import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MenuFlipbook = () => {
  // STRICT STATE SYSTEM: exactly 3 values. Single source of truth.
  const [menuState, setMenuState] = useState('closed'); // 'closed' | 'open' | 'back'
  
  const coverRef = useRef(null);
  const rightPageRef = useRef(null);
  const leftPageRef = useRef(null);
  const containerRef = useRef(null);

  const handleOpen = () => {
    if (menuState !== 'closed') return;
    
    if (coverRef.current) {
      coverRef.current.style.transitionDuration = '1.2s';
      coverRef.current.style.opacity = '1';
    }
    if (containerRef.current) {
      containerRef.current.style.transitionDuration = '1.2s';
    }
    if (rightPageRef.current) {
      rightPageRef.current.style.opacity = '1';
      rightPageRef.current.style.transform = 'rotateY(0deg) translateZ(1px)';
    }
    
    setMenuState('open');
  };

  const handleClose = () => {
    if (menuState !== 'open') return;
    
    // STEP 1: Right inner page folds over to left (duration 0.6s)
    if (rightPageRef.current) {
      rightPageRef.current.style.transitionDuration = '0.6s';
      rightPageRef.current.style.transform = 'rotateY(-180deg) translateZ(1px)';
    }
    
    // STEP 2: After step 1 completes (600ms delay), cover swings back
    setTimeout(() => {
      // Fade out the left-side pages as the cover swings away so they don't stick out
      if (rightPageRef.current) rightPageRef.current.style.opacity = '0';
      if (leftPageRef.current) leftPageRef.current.style.opacity = '0';

      if (coverRef.current) {
        coverRef.current.style.transitionDuration = '1s';
        coverRef.current.style.transform = 'rotateY(0deg) translateZ(2px)';
      }
      if (containerRef.current) {
        containerRef.current.style.transitionDuration = '1s';
        containerRef.current.style.transform = 'translateX(-25%)';
      }
      
      // STEP 3: After both animations complete (1000ms delay), set permanent 'back' state
      setTimeout(() => {
        setMenuState('back');
      }, 1000);
    }, 600);
  };

  const isClosedOrBack = menuState === 'closed' || menuState === 'back';

  return (
    <section className="py-24 bg-[#FAF6F0] overflow-hidden relative" id="menu">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-[48px] text-[#2C1A0A] mb-2">
              Delicious <span className="text-[#B4783C] italic">Menu</span>
            </h2>
            <p className="font-sans text-[#2C1A0A]/60">A culinary journey awaits</p>
          </motion.div>
        </div>

        {/* Action Button */}
        <AnimatePresence>
          {menuState === 'open' && (
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onClick={handleClose}
              className="absolute top-32 right-12 z-50 px-6 py-2 bg-[#2C1A0A] text-white uppercase tracking-widest text-xs rounded-sm hover:bg-[#B4783C] transition-colors shadow-lg"
            >
              Close Menu
            </motion.button>
          )}
        </AnimatePresence>

        {/* 3D Scene Wrapper - Parent must have perspective */}
        <div 
          className="w-full flex justify-center mt-8"
          style={{ perspective: '2000px' }}
        >
          
          {/* Book Container */}
          <div 
            ref={containerRef}
            className="relative w-full max-w-[800px] aspect-[4/3] md:h-[600px] md:aspect-auto"
            style={{
              transformStyle: 'preserve-3d',
              transitionProperty: 'transform',
              transitionTimingFunction: 'ease-in-out',
              // translateX(-25%) perfectly centers the right half (the cover) on the screen
              transform: isClosedOrBack ? 'translateX(-25%)' : 'translateX(0)',
            }}
          >
            
            {/* LEFT PAGE SLOT: Strictly conditional on 'open' state */}
            {menuState === 'open' && (
              <motion.div 
                ref={leftPageRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-0 w-1/2 h-full z-10"
                style={{ transition: 'opacity 0.4s ease-out' }}
              >
                <div className="h-full bg-[#F5ECD7] shadow-[inset_-10px_0_20px_rgba(44,26,10,0.05)] border border-[#E8D9C8] p-4 md:p-8 flex flex-col justify-between relative">
                  <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
                  
                  <div className="text-center border-[8px] border-double border-[#B4783C]/20 h-full p-4 md:p-8 flex flex-col">
                    <h3 className="font-serif text-2xl md:text-3xl text-[#2C1A0A] mb-6 border-b border-[#B4783C]/30 pb-4">Starters</h3>
                    <div className="space-y-4 md:space-y-6 text-left flex-grow">
                      <div>
                        <div className="flex justify-between items-end mb-1">
                          <span className="font-serif text-lg md:text-xl text-[#2C1A0A]">Paneer Tikka</span>
                          <span className="font-sans text-xs md:text-sm text-[#B4783C]">280</span>
                        </div>
                        <p className="font-sans text-[10px] md:text-xs text-[#2C1A0A]/60">Cottage cheese marinated in spices and grilled</p>
                      </div>
                      <div>
                        <div className="flex justify-between items-end mb-1">
                          <span className="font-serif text-lg md:text-xl text-[#2C1A0A]">Medu Vada</span>
                          <span className="font-sans text-xs md:text-sm text-[#B4783C]">140</span>
                        </div>
                        <p className="font-sans text-[10px] md:text-xs text-[#2C1A0A]/60">Crispy fried lentil donuts</p>
                      </div>
                      <div>
                        <div className="flex justify-between items-end mb-1">
                          <span className="font-serif text-lg md:text-xl text-[#2C1A0A]">Sweet Corn Soup</span>
                          <span className="font-sans text-xs md:text-sm text-[#B4783C]">130</span>
                        </div>
                        <p className="font-sans text-[10px] md:text-xs text-[#2C1A0A]/60">Creamy corn soup with chopped vegetables</p>
                      </div>
                    </div>
                    <div className="text-center font-sans text-xs text-[#2C1A0A]/40">- 1 -</div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* RIGHT PAGE SLOT: The permanent inner page */}
            <div 
              ref={rightPageRef}
              className="absolute top-0 right-0 w-1/2 h-full z-20"
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: 'left center',
                transitionProperty: 'transform, opacity',
                transitionTimingFunction: 'ease-in-out',
                opacity: 1, // Will fade to 0 during close
                // React baseline transform aligns with imperative state
                transform: menuState === 'back' ? 'rotateY(-180deg) translateZ(1px)' : 'rotateY(0deg) translateZ(1px)',
              }}
            >
              {/* Front Face */}
              <div 
                className="absolute inset-0 bg-[#F5ECD7] shadow-[inset_10px_0_20px_rgba(44,26,10,0.05)] border border-[#E8D9C8] p-4 md:p-8 flex flex-col justify-between"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
                
                <div className="text-center border-[8px] border-double border-[#B4783C]/20 h-full p-4 md:p-8 flex flex-col">
                  <h3 className="font-serif text-2xl md:text-3xl text-[#2C1A0A] mb-6 border-b border-[#B4783C]/30 pb-4">Main Course</h3>
                  <div className="space-y-4 md:space-y-6 text-left flex-grow">
                    <div>
                      <div className="flex justify-between items-end mb-1">
                        <span className="font-serif text-lg md:text-xl text-[#2C1A0A]">Dal Makhani</span>
                        <span className="font-sans text-xs md:text-sm text-[#B4783C]">220</span>
                      </div>
                      <p className="font-sans text-[10px] md:text-xs text-[#2C1A0A]/60">Black lentils simmered with butter and cream</p>
                    </div>
                    <div>
                      <div className="flex justify-between items-end mb-1">
                        <span className="font-serif text-lg md:text-xl text-[#2C1A0A]">Paneer Butter Masala</span>
                        <span className="font-sans text-xs md:text-sm text-[#B4783C]">290</span>
                      </div>
                      <p className="font-sans text-[10px] md:text-xs text-[#2C1A0A]/60">Cottage cheese in rich tomato gravy</p>
                    </div>
                  </div>
                  <div className="text-center font-sans text-xs text-[#2C1A0A]/40">- 2 -</div>
                </div>
              </div>

              {/* Back Face (Revealed when folded to left) */}
              <div 
                className="absolute inset-0 bg-[#F5ECD7] shadow-[inset_-10px_0_20px_rgba(44,26,10,0.05)] border border-[#E8D9C8]"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* COVER SLOT */}
            <div 
              ref={coverRef}
              className={`absolute top-0 right-0 w-1/2 h-full z-30 ${menuState === 'closed' ? 'cursor-pointer' : ''}`}
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: 'left center',
                transitionProperty: 'transform',
                transitionTimingFunction: 'ease-in-out',
                // React baseline transform aligns with imperative state
                transform: menuState === 'open' ? 'rotateY(-180deg) translateZ(2px)' : 'rotateY(0deg) translateZ(2px)',
              }}
              onClick={handleOpen}
            >
              {/* Front Face (Cover & Back Cover content) */}
              <div 
                className="absolute inset-0 bg-[#2C1A0A] border-[4px] md:border-[8px] border-[#B4783C] flex flex-col justify-center items-center text-center shadow-2xl overflow-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="absolute inset-2 md:inset-4 border border-[#B4783C]/50 pointer-events-none"></div>
                
                <AnimatePresence mode="wait">
                  {menuState !== 'back' ? (
                    <motion.div
                      key="front"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 flex flex-col justify-center items-center"
                    >
                      <h3 className="font-serif text-3xl md:text-5xl text-[#B4783C] mb-2 md:mb-4">The Mist</h3>
                      <p className="font-sans text-[8px] md:text-xs tracking-widest uppercase text-white/60 mb-6 md:mb-8">Restaurant & Banquets</p>
                      <p className="font-serif italic text-xl md:text-2xl text-white/90">Menu</p>
                      
                      {menuState === 'closed' && (
                        <div className="absolute bottom-8 md:bottom-12 font-sans text-[8px] md:text-[10px] tracking-widest text-[#B4783C] animate-pulse uppercase">
                          CLICK TO OPEN
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1 }}
                      className="absolute inset-0 flex flex-col justify-center items-center"
                    >
                      <div className="w-12 md:w-16 h-[1px] bg-[#B4783C]/40 mb-4"></div>
                      <p className="font-serif italic text-base md:text-lg text-[#B4783C]">The Mist</p>
                      <div className="w-12 md:w-16 h-[1px] bg-[#B4783C]/40 mt-4"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              {/* Empty back face ensures transparency when rotated -180deg */}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuFlipbook;
