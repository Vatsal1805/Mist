import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Banquets', href: '#banquets' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-surface py-3 shadow-[0_2px_20px_rgba(44,26,10,0.08)]' 
          : 'bg-gradient-to-b from-black/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex flex-col">
          <a href="#" className={`font-serif text-2xl leading-none transition-colors duration-300 ${scrolled ? 'text-spice' : 'text-white'}`}>The Mist</a>
          <span className={`font-sans text-[9px] tracking-widest mt-1 uppercase transition-colors duration-300 ${scrolled ? 'text-muted' : 'text-white/80'}`}>
            Restaurant & Banquets
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-sans text-[11px] tracking-wider uppercase transition-colors relative group ${scrolled ? 'text-deep hover:text-spice' : 'text-white/90 hover:text-white'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${scrolled ? 'bg-spice' : 'bg-white'}`}></span>
            </a>
          ))}
          <a
            href="#reserve"
            className={`font-sans text-[11px] tracking-wider uppercase px-5 py-2.5 rounded-sm transition-colors ${scrolled ? 'bg-deep text-white hover:bg-spice' : 'bg-spice text-white hover:bg-white hover:text-deep'}`}
          >
            Reserve
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden transition-colors ${scrolled ? 'text-deep' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-surface border-t border-border overflow-hidden absolute top-full left-0 w-full shadow-xl"
          >
            <div className="flex flex-col px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-xs tracking-wider uppercase text-deep py-2 border-b border-border/30"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#reserve"
                className="font-sans text-xs tracking-wider uppercase bg-deep text-white text-center py-3 rounded-sm mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Reserve
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
