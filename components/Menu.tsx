import React from 'react';
import { MENU_ITEMS } from '../constants';
import MenuSection from './MenuSection';

const Menu: React.FC = () => {
  const appetizers = MENU_ITEMS.filter(item => item.category === 'Appetizers');
  const chineseItems = MENU_ITEMS.filter(item => item.category === 'Chinese');
  const koreanItems = MENU_ITEMS.filter(item => item.category === 'Korean');
  const americanItems = MENU_ITEMS.filter(item => item.category === 'American');
  const pizzaItems = MENU_ITEMS.filter(item => item.category === 'Pizza');
  const sides = MENU_ITEMS.filter(item => item.category === 'Sides');

  return (
    <section id="menu" className="py-24 bg-aurora-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-aurora-green font-bold tracking-widest uppercase text-sm mb-3">Delicious Options</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Our Digital Menu</h3>
            <p className="text-gray-400 max-w-2xl mx-auto">
                Explore our diverse selection featuring the best of Asian cuisine, American comfort food, and fresh pizzas.
            </p>
        </div>

        <MenuSection 
            title="Appetizers" 
            items={appetizers} 
            imageUrl="https://picsum.photos/id/103/800/600" 
        />

        <MenuSection 
            title="Chinese Cuisine" 
            items={chineseItems} 
            imageUrl="https://picsum.photos/id/1084/800/600"
            isGrid 
        />

        <MenuSection 
            title="Korean Specialties" 
            items={koreanItems} 
            imageUrl="https://picsum.photos/id/292/800/600" 
        />
        
        <MenuSection 
            title="American Classics" 
            items={americanItems} 
            imageUrl="https://picsum.photos/id/225/800/600"
            isGrid 
        />

        <MenuSection 
            title="Pizza" 
            items={pizzaItems} 
            imageUrl="https://picsum.photos/id/312/800/600" 
        />

        <MenuSection 
            title="Sides" 
            items={sides} 
            imageUrl="https://picsum.photos/id/835/800/600" 
        />
      </div>
    </section>
  );
};

export default Menu;