import React from 'react';
import { motion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter';
import { Star } from 'lucide-react';

const reviews = [
  { text: "Absolutely amazing experience! The ambiance is cozy and stylish, perfect for family dinners.", author: "Rahul M." },
  { text: "The live singing made our anniversary so special. Truly an unforgettable evening at The Mist.", author: "Priya S." },
  { text: "Food was delicious and beautifully presented. The mocktails are an absolute must-try!", author: "Shivam P." },
  { text: "Had a great time! Great food, great ambience, and the live music made it so much more special.", author: "Nilesh N." }
];

const OurStory = () => {
  const [reviewIndex, setReviewIndex] = React.useState(0);
  const { displayedText, isDeleting } = useTypewriter(reviews[reviewIndex].text);

  React.useEffect(() => {
    if (isDeleting && displayedText === '') {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }
  }, [isDeleting, displayedText]);

  return (
    <section className="py-24 bg-bg relative" id="story">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-sans text-[10px] tracking-widest text-spice uppercase mb-4 block">Our Story</span>
            <h2 className="font-serif text-4xl md:text-[42px] text-deep leading-tight mb-10">
              A Dining Experience<br />Like No Other
            </h2>

            <div className="space-y-10 mb-12">
              <div className="flex items-start">
                <div className="font-serif text-lg text-[#B4783C] mr-6 pt-1 flex items-center space-x-2 shrink-0">
                   <span className="w-4 h-[1px] bg-[#B4783C]/30"></span>
                   <span>01</span>
                   <span className="w-4 h-[1px] bg-[#B4783C]/30"></span>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-deep font-medium mb-2">Live Music Every Evening</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">Let the melodies elevate your dining experience into something truly unforgettable.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="font-serif text-lg text-[#B4783C] mr-6 pt-1 flex items-center space-x-2 shrink-0">
                   <span className="w-4 h-[1px] bg-[#B4783C]/30"></span>
                   <span>02</span>
                   <span className="w-4 h-[1px] bg-[#B4783C]/30"></span>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-deep font-medium mb-2">Rooftop Buffet</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">Dine under the open sky with unlimited spreads and a view of Vastral Lake.</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="font-serif text-lg text-[#B4783C] mr-6 pt-1 flex items-center space-x-2 shrink-0">
                   <span className="w-4 h-[1px] bg-[#B4783C]/30"></span>
                   <span>03</span>
                   <span className="w-4 h-[1px] bg-[#B4783C]/30"></span>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-deep font-medium mb-2">Crafted for Celebrations</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">Birthdays, anniversaries, corporate events — we make every occasion special.</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-6">
              <a href="#about" className="px-6 py-3 bg-deep text-white font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-spice transition-all">
                Discover Our Story
              </a>
              <a href="#menu" className="px-6 py-3 border border-spice text-spice font-sans text-xs tracking-widest uppercase rounded-sm hover:bg-spice hover:text-white transition-all">
                View Menu
              </a>
            </div>
          </motion.div>

          {/* Right Image & Testimonial */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* 📸 IMAGE: 4 — Restaurant ambience */}
            {/* 🔄 TO REPLACE: Change the src prop below to your real image path or URL */}
            <div className="rounded-xl overflow-hidden shadow-2xl relative aspect-[4/5] max-h-[600px] w-full lg:w-[90%] ml-auto">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800" 
                alt="The Mist Ambience" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Testimonial Card */}
            <div className="absolute -bottom-10 left-0 lg:-left-12 bg-white p-8 rounded-lg shadow-[0_20px_40px_rgba(44,26,10,0.08)] w-[90%] md:w-[400px]">
              <span className="font-serif text-6xl text-spice/20 absolute top-4 left-6 leading-none">"</span>
              <div className="relative z-10">
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-serif text-xl italic text-deep leading-snug mb-4 min-h-[90px]">
                  {displayedText}<span className="animate-pulse">|</span>
                </p>
                <p className="font-sans text-xs tracking-widest uppercase text-spice font-medium">
                  — {reviews[reviewIndex].author}
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;
