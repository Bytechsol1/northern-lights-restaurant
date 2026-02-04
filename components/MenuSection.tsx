import React from 'react';
import { MenuItem } from '../types';
import { Star } from 'lucide-react';

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  imageUrl: string;
  isGrid?: boolean;
}

const MenuSection: React.FC<MenuSectionProps> = ({ title, items, imageUrl, isGrid = false }) => {
  return (
    <div className="mb-20">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Section Cover Image */}
        <div className="w-full md:w-1/4">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 sticky top-24">
                <img src={imageUrl} alt={title} className="w-full h-48 md:h-64 object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end p-6">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-white leading-none">{title}</h3>
                </div>
            </div>
        </div>

        {/* Menu Items */}
        <div className={`w-full md:w-3/4 grid ${isGrid ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'} gap-4`}>
          {items.map((item) => (
            <div key={item.id} className="group bg-slate-800/50 p-4 rounded-xl border border-white/5 hover:border-aurora-purple/30 transition-all hover:bg-slate-800 flex flex-col sm:flex-row gap-4">
              {/* Optional Item Image */}
              {item.imageUrl && (
                  <div className="w-full sm:w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                  </div>
              )}
              
              <div className="flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-lg font-bold text-gray-100 group-hover:text-aurora-green transition-colors">
                      {item.name}
                    </h4>
                    {item.popular && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap ml-2">
                        <Star size={8} fill="currentColor" /> Popular
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuSection;