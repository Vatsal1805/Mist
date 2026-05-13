import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const menuData = [
  {
    title: "Soups & Appetizers",
    pageNum: 1,
    items: [
      { name: "Manchow Soup", price: "140", desc: "A dark brown soup prepared with various vegetables" },
      { name: "Sweet Corn Soup", price: "130", desc: "Creamy corn soup with chopped vegetables" },
      { name: "Paneer Tikka", price: "280", desc: "Cottage cheese marinated in spices and grilled in a tandoor" }
    ]
  },
  {
    title: "South Indian Starters",
    pageNum: 2,
    items: [
      { name: "Idli Sambhar", price: "120", desc: "Steamed rice cakes served with sambhar & chutney" },
      { name: "Medu Vada", price: "140", desc: "Crispy fried lentil donuts" },
      { name: "Mini Idli Fry", price: "160", desc: "Mini idlis tossed in gun powder and ghee" }
    ]
  },
  {
    title: "Traditional Dosais",
    pageNum: 3,
    items: [
      { name: "Plain Dosa", price: "140", desc: "Classic thin rice crepe served with chutneys" },
      { name: "Masala Dosa", price: "180", desc: "Rice crepe stuffed with spiced potato masala" },
      { name: "Mysore Masala Dosa", price: "210", desc: "Spicy chutney smeared inside with potato filling" }
    ]
  },
  {
    title: "Special Dosais",
    pageNum: 4,
    items: [
      { name: "Rava Masala Dosa", price: "200", desc: "Crispy semolina crepe with onions and potato filling" },
      { name: "Chulha Dosa", price: "240", desc: "Signature smoky dosa cooked on a traditional clay oven" },
      { name: "Mixed Veg Uttapam", price: "190", desc: "Thick rice pancake topped with fresh vegetables" }
    ]
  },
  {
    title: "Main Course",
    pageNum: 5,
    items: [
      { name: "Dal Makhani", price: "220", desc: "Black lentils simmered overnight with butter and cream" },
      { name: "Paneer Butter Masala", price: "290", desc: "Cottage cheese in rich tomato gravy" },
      { name: "Jeera Rice", price: "160", desc: "Basmati rice tossed with roasted cumin seeds" }
    ]
  },
  {
    title: "Desserts & Drinks",
    pageNum: 6,
    items: [
      { name: "Gulab Jamun", price: "110", desc: "Fried milk dumplings in sugar syrup" },
      { name: "Sizzling Brownie", price: "250", desc: "Hot brownie with vanilla ice cream and chocolate sauce" },
      { name: "Virgin Mojito", price: "150", desc: "Refreshing lime and mint cooler" }
    ]
  }
];

const CoverContent = () => (
  <div className="absolute inset-0 bg-[#2C1A0A] border-[6px] md:border-[8px] border-[#B4783C] flex flex-col justify-center items-center text-center shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]">
    <div className="absolute inset-3 md:inset-4 border border-[#B4783C]/50 pointer-events-none"></div>
    <h3 className="font-serif text-3xl md:text-5xl text-[#B4783C] mb-2 md:mb-4 uppercase tracking-tighter font-medium">The Mist</h3>
    <p className="font-sans text-[9px] md:text-xs tracking-[0.2em] uppercase text-white/60 mb-6 md:mb-8 font-light">Restaurant & Banquets</p>
    <div className="w-12 h-[1px] bg-[#B4783C]/30 mb-4"></div>
    <p className="font-serif italic text-xl md:text-2xl text-white/90">Menu</p>
  </div>
);

const Page = ({ page }) => (
  <div className="absolute inset-0 bg-[#F5ECD7] flex flex-col p-6 md:p-12 overflow-hidden shadow-inner">
    <div className="absolute inset-3 md:inset-5 border-[3px] md:border-[6px] border-double border-[#B4783C]/20 pointer-events-none"></div>
    <div className="relative z-10 flex flex-col h-full">
      <h3 className="font-serif text-lg md:text-2xl text-[#2C1A0A] mb-4 md:mb-8 border-b border-[#B4783C]/30 pb-3 md:pb-4 text-center uppercase tracking-wide">
        {page.title}
      </h3>
      <div className="flex-grow flex flex-col space-y-3 md:space-y-6">
        {page.items.map((item, i) => (
          <div key={i} className="group">
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-serif text-xs md:text-lg text-[#2C1A0A] group-hover:text-[#B4783C] transition-colors">{item.name}</span>
              <span className="font-sans text-[10px] md:text-sm text-[#B4783C] font-semibold">{item.price}</span>
            </div>
            <p className="font-sans text-[8px] md:text-xs text-[#2C1A0A]/60 leading-relaxed italic font-light">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-auto text-center font-sans text-[8px] md:text-xs text-[#2C1A0A]/30 tracking-widest font-light">
        — {page.pageNum} —
      </div>
    </div>
  </div>
);

const MenuFlipbook = () => {
  const [menuState, setMenuState] = useState('closed'); 
  const [currentSpread, setCurrentSpread] = useState(0);
  const [currentPage, setCurrentPage] = useState(0); 
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next');
  const [isMobile, setIsMobile] = useState(false);
  const [showPages, setShowPages] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleOpen = () => {
    if (menuState !== 'closed') return;
    setMenuState('opening');
    setTimeout(() => setShowPages(true), 300);
    setTimeout(() => setMenuState('open'), 1200);
  };

  const handleClose = () => {
    if (menuState !== 'open') return;
    setMenuState('closing');
    setTimeout(() => setShowPages(false), 800);
    setTimeout(() => {
      setMenuState('closed');
      setCurrentPage(0);
      setCurrentSpread(0);
    }, 1000);
  };

  const handleNext = () => {
    if (isFlipping) return;
    if (isMobile) {
      if (currentPage < 5) {
        setFlipDirection('next');
        setIsFlipping(true);
        setTimeout(() => {
          setCurrentPage(prev => prev + 1);
          setIsFlipping(false);
        }, 400);
      }
    } else {
      if (currentSpread < 2) {
        setFlipDirection('next');
        setIsFlipping(true);
        setTimeout(() => {
          setCurrentSpread(prev => prev + 1);
          setIsFlipping(false);
        }, 600);
      }
    }
  };

  const handlePrev = () => {
    if (isFlipping) return;
    if (isMobile) {
      if (currentPage > 0) {
        setFlipDirection('prev');
        setIsFlipping(true);
        setTimeout(() => {
          setCurrentPage(prev => prev - 1);
          setIsFlipping(false);
        }, 400);
      }
    } else {
      if (currentSpread > 0) {
        setFlipDirection('prev');
        setIsFlipping(true);
        setTimeout(() => {
          setCurrentSpread(prev => prev - 1);
          setIsFlipping(false);
        }, 600);
      }
    }
  };

  const handleDragEnd = (e, info) => {
    if (menuState !== 'open' || isFlipping) return;
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) {
      handleNext();
    } else if (info.offset.x > swipeThreshold) {
      handlePrev();
    }
  };

  return (
    <section className="py-12 md:py-20 bg-[#FAF6F0] overflow-hidden relative min-h-[700px] flex flex-col justify-center" id="menu">
      <div className="max-w-7xl mx-auto px-4 md:px-12 flex flex-col items-center w-full">
        
        <div className="text-center mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-[42px] text-[#2C1A0A] mb-3 uppercase tracking-wide font-normal">
              The <span className="text-[#B4783C] italic">Mist</span> Menu
            </h2>
            <div className="h-[2px] w-12 bg-[#B4783C] mx-auto"></div>
          </motion.div>
        </div>

        <div className="relative w-full flex flex-col items-center">
          
          {/* Side Arrows (Desktop/Tablet Only) */}
          <AnimatePresence>
            {menuState === 'open' && !isMobile && (
              <>
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onClick={handlePrev}
                  disabled={currentSpread === 0 || isFlipping}
                  className="absolute left-0 lg:-left-20 top-1/2 -translate-y-1/2 z-[60] w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-[#B4783C] disabled:opacity-0 hover:bg-[#B4783C] hover:text-white transition-all transform hover:scale-110"
                >
                  <ChevronLeft size={24} />
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onClick={handleNext}
                  disabled={currentSpread === 2 || isFlipping}
                  className="absolute right-0 lg:-right-20 top-1/2 -translate-y-1/2 z-[60] w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-[#B4783C] disabled:opacity-0 hover:bg-[#B4783C] hover:text-white transition-all transform hover:scale-110"
                >
                  <ChevronRight size={24} />
                </motion.button>
              </>
            )}
          </AnimatePresence>

          {/* Close Button (Integrated at top-right of book) */}
          <AnimatePresence>
            {menuState === 'open' && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={handleClose}
                className="absolute -top-12 right-0 md:-top-10 md:right-0 z-[70] p-2 bg-[#2C1A0A] text-white rounded-full hover:bg-[#B4783C] transition-all shadow-lg flex items-center justify-center"
                title="Close Menu"
              >
                <X size={20} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Book Wrapper with Drag/Swipe Support */}
          <motion.div 
            className="relative cursor-grab active:cursor-grabbing"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            style={{ 
              perspective: '2000px',
              width: isMobile ? 'min(85vw, 320px)' : (window.innerWidth < 1024 ? '680px' : '800px'),
              height: isMobile ? '480px' : (window.innerWidth < 1024 ? '500px' : '580px'),
              aspectRatio: isMobile ? '2/3' : 'auto'
            }}
          >
            {/* Pages Layer */}
            <div 
              className="absolute inset-0 w-full h-full flex transition-opacity duration-700 pointer-events-none"
              style={{ opacity: showPages ? 1 : 0, transformStyle: 'preserve-3d' }}
            >
              {isMobile ? (
                <div className="relative w-full h-full overflow-hidden">
                   <Page page={menuData[currentPage]} />
                   <AnimatePresence>
                     {isFlipping && (
                       <motion.div
                         key={currentPage + flipDirection}
                         initial={{ x: flipDirection === 'next' ? '100%' : '-100%', scale: 0.95, opacity: 0 }}
                         animate={{ x: 0, scale: 1, opacity: 1 }}
                         exit={{ opacity: 0 }}
                         transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                         className="absolute inset-0 z-20"
                         style={{ boxShadow: flipDirection === 'next' ? '-8px 0 24px rgba(44,26,10,0.2)' : '8px 0 24px rgba(44,26,10,0.2)' }}
                       >
                         <Page page={menuData[currentPage + (flipDirection === 'next' ? 1 : -1)]} />
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              ) : (
                <div className="relative w-full h-full flex" style={{ transformStyle: 'preserve-3d' }}>
                  <div className="absolute left-0 top-0 w-1/2 h-full z-10">
                    <Page page={menuData[currentSpread * 2]} />
                  </div>
                  <div className="absolute left-1/2 top-0 w-1/2 h-full z-10">
                    <Page page={menuData[currentSpread * 2 + 1]} />
                  </div>
                  {isFlipping && (
                    <motion.div
                      key={currentSpread + flipDirection}
                      initial={{ rotateY: flipDirection === 'next' ? 0 : -180 }}
                      animate={{ rotateY: flipDirection === 'next' ? -180 : 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className="absolute top-0 left-1/2 w-1/2 h-full z-50"
                      style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                    >
                      <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}>
                        <Page page={menuData[currentSpread * 2 + (flipDirection === 'next' ? 1 : 0)]} />
                      </div>
                      <div className="absolute inset-0" style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}>
                        <Page page={menuData[(currentSpread + (flipDirection === 'next' ? 1 : -1)) * 2 + (flipDirection === 'next' ? 0 : 1)]} />
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>

            {/* Front Cover */}
            <div 
              className="absolute inset-0 z-[55] cursor-pointer shadow-2xl w-full h-full"
              style={{
                transformOrigin: 'left center',
                transform: (menuState === 'open' || menuState === 'opening') ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                transition: `transform ${menuState === 'closing' ? '1000ms' : '1200ms'} ease-in-out`,
                backfaceVisibility: 'hidden',
                pointerEvents: menuState === 'closed' ? 'auto' : 'none'
              }}
              onClick={handleOpen}
            >
              <CoverContent />
              {menuState === 'closed' && (
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
                  <span className="font-sans text-[10px] tracking-[0.3em] text-[#B4783C] uppercase animate-pulse">Click to Open</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Swipe Hint / Counter */}
          {menuState === 'open' && (
            <div className="mt-8 md:mt-10 flex flex-col items-center">
              <div className="font-serif italic text-[#2C1A0A] text-lg mb-2">
                {isMobile ? `Page ${currentPage + 1} / 6` : `Spread ${currentSpread + 1} / 3`}
              </div>
              <p className="font-sans text-[10px] tracking-[0.2em] text-[#2C1A0A]/40 uppercase">
                Swipe or use arrows to flip
              </p>
            </div>
          )}

          {/* Mobile Arrows (Compact) */}
          <AnimatePresence>
            {menuState === 'open' && isMobile && (
              <div className="flex items-center space-x-16 mt-6">
                <button 
                  onClick={handlePrev}
                  disabled={currentPage === 0 || isFlipping}
                  className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-[#B4783C] disabled:opacity-20"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={handleNext}
                  disabled={currentPage === 5 || isFlipping}
                  className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-[#B4783C] disabled:opacity-20"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
};

export default MenuFlipbook;
