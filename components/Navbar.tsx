import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-aurora-dark/95 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-aurora-green to-aurora-blue">
              Northern Lights
            </h1>
            <p className="text-xs text-gray-400 tracking-widest uppercase">Utqiagvik (Barrow), AK</p>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-aurora-green text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
              <a href="#menu" className="hover:text-aurora-green text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Menu</a>
              <a href="#gallery" className="hover:text-aurora-green text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Gallery</a>
              <a href="#reviews" className="hover:text-aurora-green text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-aurora-green text-gray-300 px-3 py-2 rounded-md text-sm font-medium transition-colors">Contact</a>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
             <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-2 bg-aurora-purple/20 hover:bg-aurora-purple/30 text-aurora-purple px-4 py-2 rounded-full transition-all border border-aurora-purple/50">
                <Phone size={16} />
                <span className="text-sm font-semibold">{BUSINESS_INFO.phone}</span>
             </a>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="#menu" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Menu</a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Gallery</a>
            <a href="#reviews" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Reviews</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Contact</a>
            <div className="pt-4 pb-2 border-t border-gray-700">
                <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center justify-center gap-2 text-aurora-green w-full py-2">
                    <Phone size={18} />
                    Call Now
                </a>
                <a href="#contact" className="flex items-center justify-center gap-2 text-aurora-blue w-full py-2">
                    <MapPin size={18} />
                    Get Directions
                </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;