import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const StatItem = ({ endValue, label, isDecimal = false, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp = null;
    const duration = 2000; // 2 seconds

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(easeProgress * endValue);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };

    window.requestAnimationFrame(step);
  }, [isInView, endValue]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-4">
      <div className="h-[2px] w-[60px] bg-spice mb-6"></div>
      <div className="font-serif text-4xl md:text-[48px] text-spice mb-2 leading-none">
        {isDecimal ? count.toFixed(1) : Math.floor(count)}
        {suffix}
      </div>
      <div className="font-sans text-[10px] tracking-widest text-white/60 uppercase">
        {label}
      </div>
    </div>
  );
};

const Stats = () => {
  return (
    <section className="bg-deep py-24 w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6 divide-x-0 md:divide-x divide-white/10">
          <StatItem endValue={4.4} label="Google Rating" isDecimal={true} suffix="★" />
          <StatItem endValue={2200} label="Happy Customers" suffix="+" />
          <StatItem endValue={50} label="Signature Dishes" suffix="+" />
          
          <div className="flex flex-col items-center text-center px-4">
            <div className="h-[2px] w-[60px] bg-spice mb-6"></div>
            <div className="font-serif text-4xl md:text-[48px] text-spice mb-2 leading-none whitespace-nowrap">
              Live Music
            </div>
            <div className="font-sans text-[10px] tracking-widest text-white/60 uppercase">
              Every Evening
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
