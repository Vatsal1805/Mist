import React from 'react';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const locations = [
  {
    id: 1,
    name: "Vastral Branch",
    address: "200, Sardar Patel Ring Rd, Vastral, Ahmedabad, Gujarat 382418",
    building: "Located in: Ved Arcade Mall",
    hours: "Mon–Sun: 11:00 AM – 3:00 PM, 7:00 PM – 11:00 PM",
    phone: "+91 70699 19918",
    email: "themist440@gmail.com",
    mapUrl: "https://maps.google.com/maps?q=The+Mist+Restaurant+Vastral+Ahmedabad&output=embed"
  },
  {
    id: 2,
    placeholder: true,
    name: "More locations coming soon",
    message: "We are expanding to serve you better."
  }
];

const Location = () => {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'start' });

  return (
    <section className="py-24 bg-bg" id="location">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-[42px] text-deep mb-4">Find Us</h2>
            <div className="h-[2px] w-[60px] bg-spice mx-auto"></div>
          </motion.div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6">
            {locations.map((loc, index) => (
              <div key={loc.id} className="flex-[0_0_100%] min-w-0 pl-6">
                {loc.placeholder ? (
                  <div className="bg-white border border-border rounded-xl p-12 text-center h-[500px] flex flex-col items-center justify-center">
                    <MapPin className="text-spice/40 mb-4" size={48} />
                    <h3 className="font-serif text-3xl text-deep mb-2">{loc.name}</h3>
                    <p className="font-sans text-muted">{loc.message}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white border border-border rounded-xl overflow-hidden shadow-sm">
                    
                    {/* Left: Map */}
                    <div className="h-[400px] lg:h-[500px] w-full p-4 md:p-6">
                      <iframe 
                        src={loc.mapUrl} 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, borderRadius: '0.75rem' }} 
                        allowFullScreen="" 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </div>

                    {/* Right: Details */}
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <h3 className="font-serif text-3xl text-deep mb-8">{loc.name}</h3>
                      
                      <div className="space-y-6 mb-10">
                        <div className="flex items-start">
                          <MapPin className="text-spice mt-1 mr-4 shrink-0" size={20} />
                          <div>
                            <p className="font-sans text-deep">{loc.address}</p>
                            <p className="font-sans text-muted text-sm mt-1">🏢 {loc.building}</p>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <Clock className="text-spice mt-1 mr-4 shrink-0" size={20} />
                          <p className="font-sans text-deep">{loc.hours}</p>
                        </div>

                        <div className="flex items-start">
                          <Phone className="text-spice mt-1 mr-4 shrink-0" size={20} />
                          <p className="font-sans text-deep">{loc.phone}</p>
                        </div>

                        <div className="flex items-start">
                          <Mail className="text-spice mt-1 mr-4 shrink-0" size={20} />
                          <p className="font-sans text-deep">{loc.email}</p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <a 
                          href="https://goo.gl/maps/..." 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-6 py-3 bg-deep text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-spice transition-all text-center"
                        >
                          Get Directions
                        </a>
                        <a 
                          href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`} 
                          className="px-6 py-3 border border-deep text-deep font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-deep hover:text-white transition-all text-center"
                        >
                          Call Now
                        </a>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
