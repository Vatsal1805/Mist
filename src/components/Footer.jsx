import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-deep text-white pt-20 pb-6 border-t-[8px] border-spice">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col items-start">
            <h2 className="font-serif text-4xl text-spice mb-1">The Mist</h2>
            <p className="font-sans text-[11px] tracking-widest text-white/60 uppercase mb-4">Restaurant & Banquets</p>
            <p className="font-sans text-white/80 italic text-sm mb-6 max-w-xs">
              "Where Every Meal Becomes a Memory"
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-spice hover:text-white transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/80 hover:bg-spice hover:text-white transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-2xl text-white mb-6">Explore</h3>
            <ul className="space-y-3">
              {['Menu', 'Experience', 'Banquets', 'Location', 'Reserve a Table'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().split(' ')[0]}`} 
                    className="font-sans text-white/70 hover:text-spice transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-2xl text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-spice mt-1 mr-3 shrink-0" size={16} />
                <span className="font-sans text-sm text-white/80">Ved Arcade Mall, Vastral, Ahmedabad</span>
              </li>
              <li className="flex items-start">
                <Phone className="text-spice mt-1 mr-3 shrink-0" size={16} />
                <span className="font-sans text-sm text-white/80">+91 70699 19918</span>
              </li>
              <li className="flex items-start">
                <Mail className="text-spice mt-1 mr-3 shrink-0" size={16} />
                <span className="font-sans text-sm text-white/80">themist440@gmail.com</span>
              </li>
              <li className="flex items-start pt-2">
                <Clock className="text-spice mt-1 mr-3 shrink-0" size={16} />
                <span className="font-sans text-sm text-white/80">11:00 AM – 3:00 PM <br/> 7:00 PM – 11:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-spice/20 pt-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="font-sans text-xs text-white/50 mb-2 md:mb-0">
            &copy; 2025 The Mist Restaurant & Banquets. All Rights Reserved.
          </p>
          <p className="font-sans text-[10px] tracking-widest text-white/30 uppercase">
            A Premium Casual Dining Experience
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
