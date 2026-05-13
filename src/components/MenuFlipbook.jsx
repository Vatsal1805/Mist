import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PageFlip } from 'page-flip';

const CoverContent = () => (
  <div className="absolute inset-0 bg-[#2C1A0A] border-[6px] md:border-[8px] border-[#B4783C] flex flex-col justify-center items-center text-center shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')]">
    <div className="absolute inset-3 md:inset-4 border border-[#B4783C]/50 pointer-events-none"></div>
    <h3 className="font-serif text-4xl md:text-5xl text-[#B4783C] mb-2 md:mb-4">The Mist</h3>
    <p className="font-sans text-[9px] md:text-xs tracking-widest uppercase text-white/60 mb-6 md:mb-8">Restaurant & Banquets</p>
    <p className="font-serif italic text-xl md:text-2xl text-white/90">Menu</p>
  </div>
);

const menuData = [
  {
    title: "Soups & Appetizers",
    gradientPos: "left",
    pageNum: 1,
    items: [
      { name: "Manchow Soup", price: "140", desc: "A dark brown soup prepared with various vegetables" },
      { name: "Sweet Corn Soup", price: "130", desc: "Creamy corn soup with chopped vegetables" },
      { name: "Paneer Tikka", price: "280", desc: "Cottage cheese marinated in spices and grilled in a tandoor" }
    ]
  },
  {
    title: "South Indian Starters",
    gradientPos: "right",
    pageNum: 2,
    items: [
      { name: "Idli Sambhar", price: "120", desc: "Steamed rice cakes served with sambhar & chutney" },
      { name: "Medu Vada", price: "140", desc: "Crispy fried lentil donuts" },
      { name: "Mini Idli Fry", price: "160", desc: "Mini idlis tossed in gun powder and ghee" }
    ]
  },
  {
    title: "Traditional Dosais",
    gradientPos: "left",
    pageNum: 3,
    items: [
      { name: "Plain Dosa", price: "140", desc: "Classic thin rice crepe served with chutneys" },
      { name: "Masala Dosa", price: "180", desc: "Rice crepe stuffed with spiced potato masala" },
      { name: "Mysore Masala Dosa", price: "210", desc: "Spicy chutney smeared inside with potato filling" }
    ]
  },
  {
    title: "Special Dosais",
    gradientPos: "right",
    pageNum: 4,
    items: [
      { name: "Rava Masala Dosa", price: "200", desc: "Crispy semolina crepe with onions and potato filling" },
      { name: "Chulha Dosa", price: "240", desc: "Signature smoky dosa cooked on a traditional clay oven" },
      { name: "Mixed Veg Uttapam", price: "190", desc: "Thick rice pancake topped with fresh vegetables" }
    ]
  },
  {
    title: "Main Course",
    gradientPos: "left",
    pageNum: 5,
    items: [
      { name: "Dal Makhani", price: "220", desc: "Black lentils simmered overnight with butter and cream" },
      { name: "Paneer Butter Masala", price: "290", desc: "Cottage cheese in rich tomato gravy" },
      { name: "Jeera Rice", price: "160", desc: "Basmati rice tossed with roasted cumin seeds" }
    ]
  },
  {
    title: "Desserts & Drinks",
    gradientPos: "right",
    pageNum: 6,
    items: [
      { name: "Gulab Jamun", price: "110", desc: "Fried milk dumplings in sugar syrup" },
      { name: "Sizzling Brownie", price: "250", desc: "Hot brownie with vanilla ice cream and chocolate sauce" },
      { name: "Virgin Mojito", price: "150", desc: "Refreshing lime and mint cooler" }
    ]
  }
];

const MenuFlipbook = () => {
  const [menuState, setMenuState] = useState('closed'); 
  const [flipKey, setFlipKey] = useState(0);
  
  const bookRef = useRef(null);
  const flipInstance = useRef(null);

  useEffect(() => {
    if (!bookRef.current) return;
    
    const timer = setTimeout(() => {
      if (!bookRef.current) return;
      const pages = bookRef.current.querySelectorAll('.my-page');
      
      if (pages.length === 0) return;

      const flip = new PageFlip(bookRef.current, {
        width: 400,
        height: 600,
        size: 'stretch',
        // CRITICAL FIX: minWidth 200 makes it IMPOSSIBLE to render 2 pages on a mobile screen (<400px container),
        // forcing it flawlessly into Single-Page Portrait mode. Desktop (>800px) remains unaffected.
        minWidth: 200, 
        maxWidth: 600,
        minHeight: 200,
        maxHeight: 800,
        maxShadowOpacity: 0.5,
        showCover: false, 
        usePortrait: true, 
      });

      flip.loadFromHTML(Array.from(pages));
      flipInstance.current = flip;
    }, 50);

    const handleResize = () => {
        if (flipInstance.current && typeof flipInstance.current.update === 'function') {
            try { flipInstance.current.update(); } catch(e) {}
        }
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (flipInstance.current) {
        flipInstance.current.destroy();
        flipInstance.current = null;
      }
    };
  }, [flipKey]);

  const handleOpen = () => {
    if (menuState !== 'closed') return;
    setMenuState('opening');
    
    setTimeout(() => {
      setMenuState('open');
    }, 1200);
  };

  const handleClose = () => {
    if (menuState !== 'open') return;
    
    setMenuState('closing');
    
    setTimeout(() => {
      setMenuState('closed');
      setFlipKey(k => k + 1);
    }, 1200);
  };

  const handleNext = () => {
    if (flipInstance.current) flipInstance.current.flipNext();
  };

  const handlePrev = () => {
    if (flipInstance.current) flipInstance.current.flipPrev();
  };

  return (
    <section className="pt-16 pb-32 md:py-24 bg-[#FAF6F0] overflow-hidden relative" id="menu">
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center mb-20 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-[48px] text-[#2C1A0A] mb-2">
              Delicious <span className="text-[#B4783C] italic">Menu</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-[#2C1A0A]/60">A culinary journey awaits</p>
          </motion.div>
        </div>

        <div className="relative max-w-5xl mx-auto w-full flex justify-center">
          
          <AnimatePresence>
            {menuState === 'open' && (
              <motion.button
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onClick={handleClose}
                className="hidden md:flex absolute -top-16 right-12 z-50 px-6 py-2 bg-[#2C1A0A] text-white uppercase tracking-widest text-xs rounded-sm hover:bg-[#B4783C] transition-colors shadow-lg items-center space-x-2"
              >
                <X size={14} />
                <span>Close Menu</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* 3D Scene Wrapper */}
          <div className="w-full flex justify-center" style={{ perspective: '2000px' }}>
            
            {/* 
              REFINED MOBILE CONTAINER:
              - Reduced from w-full to w-[85%] and aspect-[4/5] so it looks more like a classic menu card,
                not overwhelmingly large.
            */}
            <div 
              className={`relative w-[85%] max-w-[340px] aspect-[4/5] md:w-full md:max-w-[800px] md:h-[600px] md:aspect-auto transition-transform duration-[1200ms] ease-in-out ${
                (menuState === 'closed' || menuState === 'closing') ? 'md:-translate-x-1/4 translate-x-0' : 'translate-x-0'
              }`}
            >
              
              {/* PageFlip Library Engine (Inner Pages) */}
              <div 
                className="absolute inset-0 z-10 transition-opacity duration-300 shadow-2xl"
                style={{ opacity: menuState === 'closed' ? 0 : 1 }}
              >
                <div id="book" ref={bookRef} key={flipKey} className="w-full h-full relative">
                  {menuData.map((page, index) => (
                    <div key={index} className="my-page bg-[#F5ECD7]">
                      <div className="absolute inset-2 md:inset-4 border-[4px] md:border-[8px] border-double border-[#B4783C]/20 pointer-events-none"></div>
                      
                      <div className="absolute inset-5 md:inset-8 flex flex-col">
                        <div 
                           className={`absolute top-0 bottom-0 w-8 pointer-events-none ${
                             page.gradientPos === 'left' ? '-left-4 bg-gradient-to-r' : '-right-4 bg-gradient-to-l'
                           } from-black/5 to-transparent`} 
                        />
                        
                        <h3 className="font-serif text-lg md:text-2xl text-[#2C1A0A] mb-3 md:mb-6 border-b border-[#B4783C]/30 pb-2 md:pb-4 text-center">
                          {page.title}
                        </h3>
                        
                        <div className="flex-grow flex flex-col gap-3 md:gap-5 text-left">
                          {page.items.map((item, i) => (
                            <div key={i}>
                              <div className="flex justify-between items-start mb-1 gap-2">
                                <span className="font-serif text-sm md:text-lg text-[#2C1A0A] leading-tight">{item.name}</span>
                                <span className="font-sans text-[10px] md:text-sm text-[#B4783C] whitespace-nowrap pt-1">{item.price}</span>
                              </div>
                              <p className="font-sans text-[10px] md:text-xs text-[#2C1A0A]/60 m-0 leading-tight pr-2">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                        
                        <div className="mt-auto pt-2 md:pt-4 text-center font-sans text-[10px] md:text-xs text-[#2C1A0A]/40">
                          - {page.pageNum} -
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom CSS 3D Cover */}
              <div 
                className="absolute top-0 right-0 h-full z-50 cursor-pointer shadow-2xl w-full md:w-1/2"
                style={{
                  transformOrigin: 'left center',
                  transform: (menuState === 'opening' || menuState === 'open') ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                  transition: 'transform 1200ms ease-in-out',
                  backfaceVisibility: 'hidden',
                  pointerEvents: menuState === 'closed' ? 'auto' : 'none'
                }}
                onClick={handleOpen}
              >
                <CoverContent />
                
                <div 
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 font-sans text-[10px] tracking-widest text-[#B4783C] uppercase transition-opacity duration-300"
                  style={{ opacity: menuState === 'closed' ? 1 : 0 }}
                >
                  <span className="animate-pulse">CLICK TO OPEN</span>
                </div>
              </div>

            </div>
          </div>

          <AnimatePresence>
            {menuState === 'open' && (
              <>
                <motion.button 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={handlePrev}
                  className="absolute left-[2%] md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-12 z-20 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#B4783C] hover:bg-[#B4783C] hover:text-white transition-all"
                >
                  <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
                </motion.button>

                <motion.button 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={handleNext}
                  className="absolute right-[2%] md:right-0 top-1/2 -translate-y-1/2 md:translate-x-12 z-20 w-8 h-8 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#B4783C] hover:bg-[#B4783C] hover:text-white transition-all"
                >
                  <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
                </motion.button>
              </>
            )}
          </AnimatePresence>

          {/* Mobile Close Button (Floating Below Flipbook) */}
          <AnimatePresence>
            {menuState === 'open' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex md:hidden absolute -bottom-24 left-1/2 -translate-x-1/2 z-[100] w-fit justify-center pointer-events-auto"
              >
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-3 bg-[#2C1A0A] text-white uppercase tracking-widest text-[10px] rounded-sm hover:bg-[#B4783C] transition-colors shadow-lg flex items-center space-x-2 cursor-pointer active:scale-95"
                  style={{ touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
                >
                  <X size={14} />
                  <span>Close Menu</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};

export default MenuFlipbook;
