import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import Stats from './components/Stats';
import Experience from './components/Experience';
import MenuFlipbook from './components/MenuFlipbook';
import SignatureGallery from './components/SignatureGallery';
import BanquetsShowcase from './components/BanquetsShowcase';
import Banquets from './components/Banquets';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashOpacity, setSplashOpacity] = useState(1);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setSplashOpacity(0);
    }, 1200);

    const hideTimer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      {showSplash && (
        <div 
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg"
          style={{ 
            opacity: splashOpacity, 
            transition: 'opacity 0.8s ease-in-out' 
          }}
        >
          <h1 className="font-serif text-5xl md:text-7xl text-deep mb-4">The Mist</h1>
          <p className="font-sans text-sm tracking-[0.2em] md:tracking-widest text-muted uppercase">Restaurant & Banquets</p>
        </div>
      )}
      <Navbar />
      <Hero />
      <OurStory />
      <Stats />
      <Experience />
      <MenuFlipbook />
      <SignatureGallery />
      <BanquetsShowcase />
      <Banquets />
      <Location />
      <Footer />
    </div>
  );
}

export default App;
