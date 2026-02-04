import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Northern Lights Restaurant. All rights reserved.
        </p>
        
        <p className="text-gray-600 text-sm flex items-center gap-1">
          Serving with <Heart size={14} className="text-red-500 fill-red-500" /> in Barrow, Alaska
        </p>
      </div>
    </footer>
  );
};

export default Footer;