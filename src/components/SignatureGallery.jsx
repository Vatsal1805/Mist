import React from 'react';
import { motion } from 'framer-motion';

const gallery = [
  { id: 1, name: "Smoked Paneer Tikka", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600", className: "col-span-2 md:col-span-1 md:row-span-2" },
  { id: 2, name: "Manchow Soup", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600", className: "col-span-1 row-span-1" },
  { id: 3, name: "Chulha Masala Dosa", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600", className: "col-span-1 row-span-1" },
  { id: 4, name: "Signature Mocktail", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600", className: "col-span-1 row-span-1" },
  { id: 5, name: "Mexican Sizzler", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600", className: "col-span-1 row-span-1" },
  { id: 6, name: "Rooftop Buffet Spread", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600", className: "col-span-1 row-span-1" },
  { id: 7, name: "Dal Makhani Special", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600", className: "col-span-1 row-span-1" },
  { id: 8, name: "Restaurant Ambience", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600", className: "col-span-2 md:col-span-1 row-span-1" },
];

const SignatureGallery = () => {
  return (
    <section className="py-24 bg-white" id="gallery">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-4xl md:text-[42px] text-deep mb-4">Signature Dishes & Ambience</h2>
            <div className="h-[2px] w-[60px] bg-spice mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {gallery.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group rounded-lg ${item.className}`}
            >
              {/* 📸 IMAGE: ${item.id + 13} — ${item.name} */}
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-deep/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="font-serif italic text-white text-xl md:text-2xl tracking-wide px-4 text-center">
                  {item.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureGallery;
