import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    title: 'Live Music Every Evening',
    text: 'Acclaimed local artists perform live every evening, turning your dinner into an unforgettable memory.',
    desktopInitial: { x: '-120%', rotate: -8, opacity: 0 },
    mobileInitial: { y: 40, opacity: 0 },
    delay: 0
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800',
    title: 'Unlimited Rooftop Buffet',
    text: 'Dine under the open sky with unlimited spreads of North Indian, Chinese and Continental delights.',
    desktopInitial: { y: 80, rotate: 4, opacity: 0 },
    mobileInitial: { y: 40, opacity: 0 },
    delay: 0.15
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
    title: 'Celebration Specialists',
    text: 'From intimate birthdays to grand anniversaries — our team creates magical moments tailored just for you.',
    desktopInitial: { x: '120%', rotate: 8, opacity: 0 },
    mobileInitial: { y: 40, opacity: 0 },
    delay: 0.3
  }
];

const Experience = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsDesktop(window.innerWidth > 1024);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  return (
    <section className="py-24 bg-[#FAF6F0] overflow-hidden relative" id="experience">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-[10px] tracking-widest text-[#B4783C] uppercase mb-4 block">Our Offerings</span>
            <h2 className="font-serif text-3xl md:text-[42px] text-[#2C1A0A] mb-4 uppercase tracking-wide">
              The <span className="text-[#B4783C] italic">Mist</span> Experience
            </h2>
            <div className="h-[2px] w-12 bg-[#B4783C] mx-auto mb-6"></div>
            <p className="font-sans text-sm md:text-base text-[#2C1A0A]/60 italic">More than a meal — an evening to remember</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 relative">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              initial={isDesktop ? exp.desktopInitial : exp.mobileInitial}
              whileInView={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.7, 
                delay: exp.delay,
                type: isDesktop ? "spring" : "tween",
                stiffness: isDesktop ? 100 : undefined,
                damping: isDesktop ? 12 : undefined,
                ease: isDesktop ? undefined : "easeOut"
              }}
              whileHover={isDesktop ? { 
                y: -8, 
                transition: { duration: 0.3, ease: "easeOut" }
              } : {}}
              className="group bg-white border border-[#E5D9C3] rounded-xl overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(44,26,10,0.15)] transition-all duration-300"
            >
              <div className="w-full aspect-video overflow-hidden">
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col items-center text-center">
                <div className="font-serif text-2xl text-[#B4783C] mb-6 flex items-center justify-center space-x-3 group-hover:scale-110 transition-transform duration-500">
                   <span className="w-6 h-[1px] bg-[#B4783C]/30"></span>
                   <span>0{exp.id}</span>
                   <span className="w-6 h-[1px] bg-[#B4783C]/30"></span>
                </div>
                <h3 className="font-serif text-2xl text-[#2C1A0A] mb-4 group-hover:text-[#B4783C] transition-colors leading-tight">
                  {exp.title}
                </h3>
                <p className="font-sans text-sm text-[#2C1A0A]/70 leading-relaxed mb-8">
                  {exp.text}
                </p>
                <a href="#" className="font-sans text-xs tracking-[0.2em] uppercase text-[#B4783C] font-semibold hover:text-[#8B5A2B] transition-colors inline-flex items-center group/link">
                  Learn More 
                  <span className="ml-3 transition-transform group-hover/link:translate-x-2">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
