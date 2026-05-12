import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
    title: 'Live Music Every Evening',
    text: 'Acclaimed local artists perform live every evening, turning your dinner into an unforgettable memory.',
    icon: '🎵',
    slot: 5
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800',
    title: 'Unlimited Rooftop Buffet',
    text: 'Dine under the open sky with unlimited spreads of North Indian, Chinese and Continental delights.',
    icon: '🌙',
    slot: 6
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
    title: 'Celebration Specialists',
    text: 'From intimate birthdays to grand anniversaries — our team creates magical moments tailored just for you.',
    icon: '🎉',
    slot: 7
  }
];

const Experience = () => {
  return (
    <section className="py-24 bg-surface" id="experience">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-[10px] tracking-widest text-spice uppercase mb-4 block">Our Offerings</span>
            <h2 className="font-serif text-4xl md:text-[42px] text-deep mb-4">The Mist Experience</h2>
            <p className="font-sans text-muted">More than a meal — an evening to remember</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-white border border-border rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(44,26,10,0.12)]"
            >
              {/* 📸 IMAGE: {exp.slot} — Experience card */}
              {/* 🔄 TO REPLACE: Change the src prop below to your real image path or URL */}
              <div className="w-full aspect-video overflow-hidden">
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <div className="text-2xl mb-4">{exp.icon}</div>
                <h3 className="font-serif text-2xl text-deep mb-3">{exp.title}</h3>
                <p className="font-sans text-sm text-muted leading-relaxed mb-6">
                  {exp.text}
                </p>
                <a href="#" className="font-sans text-xs tracking-widest uppercase text-spice font-medium hover:text-burnt transition-colors inline-flex items-center">
                  Learn More <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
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
