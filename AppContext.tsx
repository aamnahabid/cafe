import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ReviewsSection: React.FC = () => {
  const { reviews, addReview, products } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addReview(selectedProductId, rating, comment);
    setComment('');
    setModalOpen(false);
  };

  return (
    <section className="py-16 bg-stone-900 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block">
              Customer Love
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-100">Testimonials & Reviews</h2>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg transition-colors"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((rev) => {
            const product = products.find((p) => p.id === rev.productId);
            return (
              <div
                key={rev.id}
                className="p-6 rounded-3xl bg-stone-800/80 border border-stone-700/80 space-y-3 shadow-md"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={rev.customerAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                    alt={rev.customerName}
                    className="w-10 h-10 rounded-full object-cover border border-amber-500/50"
                  />
                  <div>
                    <h4 className="font-bold text-xs text-stone-100">{rev.customerName}</h4>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-stone-300 text-xs italic leading-relaxed">"{rev.comment}"</p>

                {product && (
                  <div className="pt-2 border-t border-stone-700/60 flex items-center justify-between text-[11px] text-stone-400">
                    <span className="truncate max-w-[180px]">{product.name}</span>
                    <span className="text-amber-400 font-medium">Verified Buyer</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Modal Write Review */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
            <div className="bg-stone-900 border border-amber-800/60 rounded-3xl p-6 max-w-md w-full space-y-4 text-stone-100 relative shadow-2xl">
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-100"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-xl font-bold text-amber-200">Share Your Experience</h3>

              <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
                <div>
                  <label className="text-stone-300 block mb-1">Select Product</label>
                  <select
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-stone-300 block mb-1">Star Rating</label>
                  <div className="flex gap-2 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 hover:scale-125 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= rating ? 'fill-amber-400' : 'text-stone-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-stone-300 block mb-1">Your Review</label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    placeholder="Tell us what you liked about the flavor, freshness, or delivery..."
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-3 text-stone-100 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold"
                >
                  Post Review
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
