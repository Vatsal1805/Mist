import React from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, Sparkles, Cake, Users, Gem, PartyPopper, Briefcase, Calendar } from 'lucide-react';
import banquetMain from '../assets/banquet-main.png';
import banquetSetup from '../assets/banquet-setup.png';

const BanquetsShowcase = () => {
  const amenities = [
    "Air Conditioned Hall", "Elevator (Lift)", "Premium Sound System", 
    "Comfortable Seating", "Audio-Visual Equipment", "Stage Setup", 
    "Power Backup", "Multi-cuisine Catering"
  ];

  const functions = [
    { name: "Wedding Reception", icon: <Heart size={18} /> },
    { name: "Wedding Anniversary", icon: <Sparkles size={18} /> },
    { name: "Birthday Celebration", icon: <Cake size={18} /> },
    { name: "Get Togethers", icon: <Users size={18} /> },
    { name: "Ring Ceremony", icon: <Gem size={18} /> },
    { name: "Kiddy Party", icon: <PartyPopper size={18} /> },
    { name: "Corporate Event", icon: <Briefcase size={18} /> },
    { name: "Other Events", icon: <Calendar size={18} /> }
  ];

  return (
    <section className="py-24 bg-[#FAF6F0]" id="banquet-showcase">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Section: Collage and Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          
          {/* Left: Artistic Image Collage */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 w-[85%] aspect-[4/5] rounded-lg overflow-hidden shadow-2xl border-4 border-white"
            >
              <img 
                src={banquetMain} 
                alt="Banquet Hall Main" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -right-4 top-20 z-20 w-[65%] aspect-square rounded-lg overflow-hidden shadow-2xl border-4 border-white"
            >
              <img 
                src={banquetSetup} 
                alt="Banquet Setup" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            {/* Background Decorative Line */}
            <div className="absolute -left-6 top-10 bottom-10 w-1 bg-[#B4783C]/20 -z-0"></div>
          </div>

          {/* Right: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <span className="font-sans text-[10px] tracking-[0.4em] text-[#B4783C] uppercase mb-4 block font-medium">
              THE ELEGANCE
            </span>
            
            {/* Ornamental Flourish */}
            <div className="flex justify-center mb-6">
              <svg width="120" height="20" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#B4783C]">
                <path d="M60 18C62.2091 18 64 16.2091 64 14C64 11.7909 62.2091 10 60 10C57.7909 10 56 11.7909 56 14C56 16.2091 57.7909 18 60 18Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 14H50" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                <path d="M70 14H110" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                <path d="M20 10C25 10 30 14 30 14C30 14 25 18 20 18" stroke="currentColor" strokeWidth="1"/>
                <path d="M100 10C95 10 90 14 90 14C90 14 95 18 100 18" stroke="currentColor" strokeWidth="1"/>
              </svg>
            </div>

            <h2 className="font-serif text-4xl md:text-[52px] text-[#2C1A0A] mb-8 leading-tight">
              Our Luxury Banquet Hall
            </h2>

            <div className="space-y-6 font-sans text-muted text-sm md:text-base leading-relaxed">
              <p>
                We redefine sophistication and style to curate exceptional events that leave a lasting impression. 
                Our exquisite venue is meticulously designed to cater to a diverse range of gatherings, 
                from weddings and corporate functions to private celebrations.
              </p>
              <p>
                Nestled in the heart of Vastral, Ahmedabad, our venue boasts timeless architecture and 
                opulent interiors, providing the perfect backdrop for your special occasion. With versatile 
                spaces that can be tailored to your unique vision, we ensure that every event held at 
                The Mist is a seamless blend of elegance and functionality.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section: Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Amenities Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border border-[#B4783C]/30 rounded-sm p-10 bg-white shadow-sm"
          >
            <h3 className="font-serif text-2xl text-[#2C1A0A] mb-8 text-center uppercase tracking-widest border-b border-[#B4783C]/10 pb-4">
              Amenities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
              {amenities.map((item, i) => (
                <div key={i} className="flex items-center space-x-3 group">
                  <div className="w-5 h-5 flex items-center justify-center text-[#B4783C]">
                    <Check size={16} strokeWidth={3} />
                  </div>
                  <span className="font-serif text-[15px] text-[#2C1A0A]/80">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Functions Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="border border-[#B4783C]/30 rounded-sm p-10 bg-white shadow-sm"
          >
            <h3 className="font-serif text-2xl text-[#2C1A0A] mb-8 text-center uppercase tracking-widest border-b border-[#B4783C]/10 pb-4">
              We Arrange Functions Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6">
              {functions.map((item, i) => (
                <div key={i} className="flex items-center space-x-4 group">
                  <div className="w-8 h-8 rounded-full bg-[#B4783C]/5 flex items-center justify-center text-[#B4783C] transition-colors group-hover:bg-[#B4783C] group-hover:text-white">
                    {item.icon}
                  </div>
                  <span className="font-serif text-[15px] text-[#2C1A0A]/80">{item.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Action Button */}
        <div className="text-center">
          <motion.a
            href="https://wa.me/917069919918?text=Hi, I'd like to book the banquet hall for an event."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center px-12 py-5 bg-[#8B5A2B] text-white font-sans text-xs tracking-widest uppercase rounded-sm shadow-2xl hover:bg-[#6D451E] transition-all"
          >
            Book Our Banquet Hall
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default BanquetsShowcase;
