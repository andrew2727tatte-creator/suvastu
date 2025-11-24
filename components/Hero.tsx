import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center text-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Wedding Hall Background" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-brand-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-white">
        <h2 className="text-xl md:text-2xl tracking-widest uppercase mb-4 text-brand-200">
          The Perfect Venue
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
          Suvastu Marriage<br />Hall & Lawn
        </h1>
        <p className="text-lg md:text-2xl font-light italic max-w-3xl mx-auto mb-10 text-brand-50">
          “Welcome to Suvastu Marriage Hall and Lawn — where your celebrations become unforgettable.”
        </p>
        <a 
          href="#pricing"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white text-lg font-semibold px-10 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg"
        >
          Book Your Date
        </a>
      </div>
    </section>
  );
};

export default Hero;