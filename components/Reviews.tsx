import React, { useState } from 'react';
import { REVIEWS } from '../constants';
import { Quote, Star, Upload, User, Image as ImageIcon } from 'lucide-react';
import { Review } from '../types';

const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [showForm, setShowForm] = useState(false);

  // Form State
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewImage, setReviewImage] = useState<string | null>(null);

  // Stats
  const averageRating = (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: Date.now(),
      author: name || "Anonymous Guest",
      location: "Visitor",
      date: new Date().toLocaleDateString(),
      title: "Recent Visit",
      content: reviewText,
      rating: rating,
      source: "Website",
      imageUrl: reviewImage || undefined
    };

    setReviews([newReview, ...reviews]);
    setShowForm(false);
    // Reset Form
    setName('');
    setReviewText('');
    setRating(5);
    setReviewImage(null);
  };

  return (
    <section id="reviews" className="py-24 bg-aurora-dark border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Stats */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="text-left">
                <h2 className="text-aurora-purple font-bold tracking-widest uppercase text-sm mb-3">Testimonials</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">What Locals & Visitors Say</h3>
            </div>
            
            <div className="flex items-center gap-6 bg-slate-900/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                <div className="text-center">
                    <span className="block text-5xl font-bold text-white">{averageRating}</span>
                    <div className="flex gap-1 mt-1 justify-center">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} className={`${i < Math.round(Number(averageRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                        ))}
                    </div>
                    <span className="text-xs text-gray-400 mt-2 block">{reviews.length} Reviews</span>
                </div>
                <div className="h-12 w-px bg-white/10"></div>
                <button 
                    onClick={() => setShowForm(!showForm)}
                    className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-bold transition-all border border-white/20"
                >
                    {showForm ? 'Cancel Review' : 'Write a Review'}
                </button>
            </div>
        </div>

        {/* Review Form */}
        {showForm && (
            <div className="mb-16 bg-slate-900 p-8 rounded-2xl border border-aurora-green/30 animate-fade-in-up">
                <h4 className="text-xl font-bold text-white mb-6">Share your experience</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Rating</label>
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        className="focus:outline-none transition-transform hover:scale-110"
                                    >
                                        <Star 
                                            size={32} 
                                            className={`${star <= (hoverRating || rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'}`} 
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                            <input 
                                required
                                type="text" 
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-aurora-green"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Review</label>
                        <textarea 
                            required
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            rows={4}
                            className="w-full bg-slate-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-aurora-green"
                            placeholder="Tell us about your meal..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Upload Photo (Optional)</label>
                        <div className="flex items-center gap-4">
                            <label className="cursor-pointer bg-slate-800 border border-gray-600 hover:border-white text-gray-300 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
                                <Upload size={18} />
                                <span>Choose File</span>
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                            </label>
                            {reviewImage && <span className="text-aurora-green text-sm flex items-center gap-1"><ImageIcon size={14}/> Image selected</span>}
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-aurora-green text-aurora-dark font-bold py-3 rounded-lg hover:bg-emerald-400 transition-colors shadow-lg shadow-aurora-green/20">
                        Submit Review
                    </button>
                </form>
            </div>
        )}

        {/* Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-slate-800 rounded-2xl relative border border-white/5 hover:border-aurora-purple/40 transition-all shadow-xl overflow-hidden flex flex-col">
              {/* Optional User Image */}
              {review.imageUrl && (
                  <div className="h-48 w-full overflow-hidden">
                      <img src={review.imageUrl} alt="Review attachment" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"/>
                  </div>
              )}
              
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                        <Star 
                            key={i} 
                            size={16} 
                            className={`${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} 
                        />
                        ))}
                    </div>
                    <Quote className="text-aurora-purple/20" size={32} />
                </div>

                <h4 className="text-xl font-bold text-white mb-2 line-clamp-1">{review.title}</h4>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed line-clamp-4 italic flex-grow">"{review.content}"</p>

                <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-4">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-gray-400 font-bold text-lg overflow-hidden">
                        <User size={20} />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-gray-200">{review.author}</p>
                        <p className="text-xs text-gray-500">{review.location || review.source}</p>
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <a 
                href="https://www.tripadvisor.com" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center text-gray-400 hover:text-white transition-colors text-sm"
            >
                Read more reviews on TripAdvisor →
            </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;