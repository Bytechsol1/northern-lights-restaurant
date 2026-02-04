import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1036/1920/1080" 
          alt="Northern Alaska Landscape" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aurora-dark via-aurora-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-aurora-dark/90 via-transparent to-aurora-dark/90" />
      </div>

      {/* Aurora Effect CSS */}
      <div className="absolute top-0 left-0 w-full h-full z-0 opacity-30 pointer-events-none mix-blend-screen overflow-hidden">
         <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-transparent via-aurora-green/20 to-aurora-purple/20 blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-aurora-green animate-pulse"></span>
            <span className="text-sm font-medium text-gray-200 uppercase tracking-wider">Open Today: {BUSINESS_INFO.hours.weekdays}</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
          Taste the Best of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-aurora-green via-blue-400 to-aurora-purple">
            Two Worlds
          </span>
        </h1>

        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          From authentic Asian favorites to American comfort classics. The northernmost dining experience in the US featuring hearty portions for the Arctic appetite.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#menu" className="w-full sm:w-auto px-8 py-4 bg-aurora-green hover:bg-emerald-400 text-aurora-dark font-bold rounded-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
            View Menu
            <ArrowRight size={20} />
          </a>
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm border border-white/20 transition-all flex items-center justify-center gap-2">
            <Clock size={20} />
            Hours & Location
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;