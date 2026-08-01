import React from 'react';
import { Star, Heart, Plus, Sparkles, Leaf, Flame } from 'lucide-react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart, setCustomizingProduct } = useApp();

  const isFavorite = wishlist.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.customization) {
      setCustomizingProduct(product);
    } else {
      addToCart(product, 1);
    }
  };

  return (
    <div
      onClick={() => setCustomizingProduct(product)}
      className="group bg-zinc-900 rounded-3xl border border-zinc-800 hover:border-[#D4A373]/60 transition-all duration-300 overflow-hidden shadow-lg p-4 sm:p-5 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-2xl bg-zinc-950 mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Overlay Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-full bg-[#D4A373] text-[#121212] text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md">
              <Sparkles className="w-3 h-3 fill-[#121212]" /> Best Seller
            </span>
          )}
          {product.isNewItem && (
            <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-zinc-950 text-[10px] font-extrabold uppercase tracking-wider shadow-md">
              New
            </span>
          )}
          {product.isVegan && (
            <span className="px-2 py-0.5 rounded-full bg-zinc-900/90 text-emerald-400 text-[10px] font-medium border border-emerald-500/40 flex items-center gap-1">
              <Leaf className="w-2.5 h-2.5" /> Vegan
            </span>
          )}
        </div>

        {/* Price Tag Badge top right */}
        <div className="absolute top-3 right-3 bg-zinc-900/90 backdrop-blur-md text-[#D4A373] border border-zinc-700/60 px-3 py-1 rounded-xl text-xs font-bold font-mono shadow-md">
          ${product.price.toFixed(2)}
        </div>

        {/* Wishlist Heart Button bottom right image */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute bottom-3 right-3 p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110 ${
            isFavorite
              ? 'bg-[#D4A373] text-[#121212]'
              : 'bg-zinc-900/80 text-zinc-300 hover:text-[#D4A373]'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#121212]' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs text-zinc-400 font-medium mb-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4A373]">
              {product.categoryName}
            </span>
            <div className="flex items-center gap-1 text-zinc-300">
              <Star className="w-3.5 h-3.5 text-[#D4A373] fill-[#D4A373]" />
              <span className="font-bold text-xs">{product.rating.toFixed(1)}</span>
              <span className="text-zinc-500 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="font-serif text-lg font-bold text-zinc-100 group-hover:text-[#D4A373] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-zinc-400 text-xs line-clamp-2 mt-1 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Action Button */}
        <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] text-zinc-500 font-mono">
            {product.prepTimeMinutes ? `~${product.prepTimeMinutes} mins` : 'Fresh'}
          </span>

          <button
            onClick={handleQuickAdd}
            className="px-4 py-2 rounded-xl border border-zinc-700 hover:bg-[#D4A373] hover:text-[#121212] text-zinc-200 font-bold text-xs flex items-center gap-1.5 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>{product.customization ? 'Customize' : 'Add to Order'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
