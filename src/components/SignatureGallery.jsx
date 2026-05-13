import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const gallery = [
  { id: 1, name: "Smoked Paneer Tikka", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600" },
  { id: 2, name: "Manchow Soup", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600" },
  { id: 3, name: "Chulha Masala Dosa", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600" },
  { id: 4, name: "Signature Mocktail", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600" },
  { id: 5, name: "Mexican Sizzler", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600" },
  { id: 6, name: "Dal Makhani Special", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600" },
  { id: 7, name: "Restaurant Ambience", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600" },
  { id: 8, name: "Rooftop Buffet Spread", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600" },
];

const TiltCard = ({ item, isDesktop }) => {
  const [isTapped, setIsTapped] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsTapped(false);
  };

  const handleTap = () => {
    if (!isDesktop) {
      setIsTapped(!isTapped);
    }
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleTap}
      whileHover={!isDesktop ? { scale: 1.03 } : {}}
      whileTap={!isDesktop ? { scale: 0.98 } : {}}
      style={{
        rotateX: isDesktop ? rotateX : 0,
        rotateY: isDesktop ? rotateY : 0,
        transformStyle: isDesktop ? "preserve-3d" : "flat",
        perspective: isDesktop ? "600px" : "none",
      }}
      className={`relative w-full h-full group cursor-pointer overflow-hidden ${isDesktop ? 'rounded-lg' : 'rounded-none'} bg-[#2C1A0A]`}
    >
      <motion.img
        src={item.image}
        alt={item.name}
        className="w-full h-full object-cover"
        animate={isDesktop ? { scale: 1 } : {}}
        whileHover={isDesktop ? { scale: 1.04 } : {}}
        transition={{ duration: 0.1 }}
      />
      
      <div 
        className={`absolute inset-0 bg-[#2C1A0A]/60 flex items-center justify-center p-4 text-center transition-opacity duration-300 ${
          isDesktop ? 'opacity-0 group-hover:opacity-100' : (isTapped ? 'opacity-100' : 'opacity-0')
        }`}
        style={{ transform: isDesktop ? "translateZ(30px)" : "none" }}
      >
        <span className="font-serif italic text-white text-sm md:text-[18px]">
          {item.name}
        </span>
      </div>
    </motion.div>
  );
};

const SignatureGallery = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsDesktop(window.innerWidth >= 768);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden" id="gallery">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl md:text-[42px] text-[#2C1A0A] mb-4 uppercase tracking-wide">
              Signature <span className="text-[#B4783C] italic">Creations</span>
            </h2>
            <div className="h-[2px] w-12 bg-[#B4783C] mx-auto"></div>
          </motion.div>
        </div>

        {isDesktop ? (
          /* Desktop Mosaic Layout */
          <div className="flex flex-col gap-4">
             <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px]">
                <div className="col-span-2 row-span-2">
                  <TiltCard item={gallery[0]} isDesktop={isDesktop} />
                </div>
                <div className="h-full">
                  <TiltCard item={gallery[1]} isDesktop={isDesktop} />
                </div>
                <div className="h-full">
                  <TiltCard item={gallery[2]} isDesktop={isDesktop} />
                </div>
                <div className="h-full">
                  <TiltCard item={gallery[3]} isDesktop={isDesktop} />
                </div>
                <div className="h-full">
                  <TiltCard item={gallery[4]} isDesktop={isDesktop} />
                </div>
             </div>
             <div className="grid grid-cols-3 gap-4 h-[300px]">
                <TiltCard item={gallery[5]} isDesktop={isDesktop} />
                <TiltCard item={gallery[6]} isDesktop={isDesktop} />
                <TiltCard item={gallery[7]} isDesktop={isDesktop} />
             </div>
          </div>
        ) : (
          /* Mobile Asymmetric Editorial Grid */
          <div className="flex flex-col gap-[3px] bg-white">
             {/* Row 1: 2fr + 1fr */}
             <div className="grid grid-cols-[2fr_1fr] gap-[3px] h-[140px]">
                <TiltCard item={gallery[0]} isDesktop={isDesktop} />
                <TiltCard item={gallery[1]} isDesktop={isDesktop} />
             </div>
             
             {/* Row 2: 1fr + 2fr */}
             <div className="grid grid-cols-[1fr_2fr] gap-[3px] h-[110px]">
                <TiltCard item={gallery[2]} isDesktop={isDesktop} />
                <TiltCard item={gallery[3]} isDesktop={isDesktop} />
             </div>
             
             {/* Row 3: 1fr + 1fr + 1fr */}
             <div className="grid grid-cols-3 gap-[3px] h-[90px]">
                <TiltCard item={gallery[4]} isDesktop={isDesktop} />
                <TiltCard item={gallery[5]} isDesktop={isDesktop} />
                <TiltCard item={gallery[6]} isDesktop={isDesktop} />
             </div>

             {/* Row 4: Full strip */}
             <div className="h-[80px]">
                <TiltCard item={gallery[7]} isDesktop={isDesktop} />
             </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SignatureGallery;
