import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { GalleryItem } from '../types';
import { Camera, Heart, Clock, TrendingUp, Upload, X } from 'lucide-react';

const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('popular');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  // Upload State
  const [newImage, setNewImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');

  const sortedItems = [...items].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return b.likes - a.likes;
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImage) return;

    const newItem: GalleryItem = {
      id: Date.now(),
      url: newImage,
      caption: caption || "Customer Upload",
      date: new Date().toISOString(),
      likes: 0,
      category: "Customer"
    };

    setItems([newItem, ...items]);
    setNewImage(null);
    setCaption('');
    setIsUploadModalOpen(false);
  };

  return (
    <section id="gallery" className="py-24 bg-slate-900 border-t border-white/5 relative overflow-hidden">
       {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-aurora-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-left">
            <h2 className="text-aurora-green font-bold tracking-widest uppercase text-sm mb-3">Community</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Food Gallery</h3>
            <p className="text-gray-400 mt-2">See what others are eating.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
             <div className="bg-slate-800 p-1 rounded-lg flex items-center border border-white/10">
                <button 
                  onClick={() => setSortBy('newest')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${sortBy === 'newest' ? 'bg-aurora-dark text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                >
                  <Clock size={16} /> Newest
                </button>
                <button 
                  onClick={() => setSortBy('popular')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${sortBy === 'popular' ? 'bg-aurora-dark text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                >
                  <TrendingUp size={16} /> Popular
                </button>
             </div>
             
             <button 
                onClick={() => setIsUploadModalOpen(true)}
                className="px-6 py-3 bg-aurora-purple hover:bg-purple-600 text-white font-bold rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-purple-900/20"
             >
                <Camera size={20} /> Upload Photo
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sortedItems.map((item) => (
            <div key={item.id} className="group relative break-inside-avoid">
              <div className="aspect-square w-full overflow-hidden rounded-xl bg-slate-800 border border-white/5">
                <img 
                  src={item.url} 
                  alt={item.caption} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-white font-medium text-sm line-clamp-2 mb-2">{item.caption}</p>
                  <div className="flex justify-between items-center text-xs text-gray-300">
                    <span className="bg-white/20 px-2 py-1 rounded backdrop-blur-sm">{item.category}</span>
                    <div className="flex items-center gap-1">
                      <Heart size={12} className="fill-white text-white" /> {item.likes}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 rounded-2xl w-full max-w-md border border-white/10 p-6 relative animate-fade-in-up">
            <button 
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
            
            <h3 className="text-2xl font-bold text-white mb-6">Share your meal</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-aurora-green transition-colors cursor-pointer relative group">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  required
                />
                {newImage ? (
                  <img src={newImage} alt="Preview" className="w-full h-48 object-contain mx-auto" />
                ) : (
                  <div className="text-gray-400 group-hover:text-aurora-green">
                    <Upload size={48} className="mx-auto mb-2" />
                    <p className="text-sm font-medium">Click to upload photo</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Caption</label>
                <input 
                  type="text" 
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="What did you order?"
                  className="w-full bg-slate-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-aurora-green"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-aurora-green text-aurora-dark font-bold py-3 rounded-lg hover:bg-emerald-400 transition-colors"
              >
                Post Photo
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;