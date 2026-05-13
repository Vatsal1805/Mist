import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

const Banquets = () => {
  return (
    <section className="relative py-24 bg-deep overflow-hidden" id="banquets">
      {/* Noise Texture Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-repeat" style={{ backgroundImage: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAAAAAB8fHxERER1dXVXV1eIiIj///9gE7+qAAAACXBIWXMAAAsTAAALEwEAmpwYAAABZklEQVQ4y2XQwW3EIBBEUYYG8DE24B4bwLw0wD3WgPkF1gA/0qD8n8iH2l9gP7+zH1Pz37X3v0/vf//99///+9//P9//v///9/v///f/+/1/v//+9/v///3///9/v///f///3///f///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/v///3+///9///7///f///3+///9///7///f/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PwAAAABJRU5ErkJggg==")' }}></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="font-sans text-[10px] tracking-widest text-spice uppercase mb-6 block">Private Events & Banquets</span>
          
          <h2 className="font-serif text-4xl md:text-5xl lg:text-[56px] text-white leading-tight mb-6">
            Make Your Next Celebration Unforgettable
          </h2>
          
          <p className="font-sans text-white/60 tracking-wider uppercase text-xs mb-8">
            Birthdays · Anniversaries · Corporate Dinners · Private Parties
          </p>
          
          <p className="font-sans text-white/80 md:text-lg leading-relaxed mb-12 max-w-3xl mx-auto">
            Our dedicated events team will craft a personalised experience tailored to you. 
            Fully customisable menus, live music, and elegant décor for every occasion.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="https://wa.me/917069919918" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-spice text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-burnt transition-all hover:scale-105 shadow-lg flex items-center justify-center"
            >
              <MessageCircle size={18} className="mr-3" /> WhatsApp Us
            </a>
            
            <a 
              href="tel:+917069919918" 
              className="w-full sm:w-auto px-8 py-4 border border-white/40 text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-white/10 transition-all flex items-center justify-center"
            >
              <Phone size={18} className="mr-3" /> Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banquets;
