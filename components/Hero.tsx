
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/111/1920/1080" 
          alt="Vintage Japanese GT" 
          className="w-full h-full object-cover filter brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl space-y-6">
          <div className="inline-block px-3 py-1 bg-red-600/20 border border-red-600 text-red-500 text-xs font-brand uppercase tracking-[0.3em]">
            1978 – 1981 Heritage
          </div>
          <h1 className="text-5xl md:text-8xl font-brand font-bold text-white uppercase leading-none tracking-tighter">
            The Origin of a <br />
            <span className="text-red-600">Legend</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-xl leading-relaxed">
            Long before the turbochargers and tuner culture, the Toyota Supra Mark I (A40/A50) 
            was born as a grand tourer—a sophisticated blend of straight-six power and luxury.
          </p>
          <div className="pt-8 flex space-x-4">
            <a 
              href="#studio" 
              className="bg-white text-black px-8 py-4 font-brand text-sm uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1"
            >
              Start Generating
            </a>
            <a 
              href="#specs" 
              className="border border-white/20 hover:border-red-600/50 bg-white/5 backdrop-blur-sm text-white px-8 py-4 font-brand text-sm uppercase tracking-widest transition-all"
            >
              Discover Specs
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="border-l border-red-600 pl-4 py-2">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Model Name</p>
            <p className="text-lg font-brand text-white">CELICA SUPRA A40</p>
        </div>
      </div>
    </section>
  );
};
