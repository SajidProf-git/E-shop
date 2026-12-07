import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiShare2 } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { useCart } from '../../../context/CartContext';

// ============================================================================
// REUSABLE PRODUCT CARD COMPONENT
// Clicking card image or title opens Product Detail (/products/:slug)
// ============================================================================
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group relative bg-white rounded-md border border-transparent hover:border-neutral-200 hover:shadow-lg transition-all duration-200 p-3 sm:p-4 flex flex-col justify-between">
      {product.discount && (
        <span className="absolute top-3 right-3 z-10 bg-[#FF6B57] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-[3px]">
          {product.discount}
        </span>
      )}

      <Link
        to={`/products/${product.slug}`}
        className="block relative overflow-hidden rounded-sm bg-[#E5E5E5] aspect-square mb-3.5"
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Hover Quick Action Buttons */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={handleQuickAdd}
            title="Add to Cart"
            className="w-8 h-8 rounded-full bg-[#FF6B57] text-white flex items-center justify-center shadow-md hover:bg-[#e85a47] transition-colors cursor-pointer"
          >
            <FiShoppingCart className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            title="Wishlist"
            className="w-8 h-8 rounded-full bg-white text-[#FF6B57] border border-neutral-200 flex items-center justify-center shadow-sm hover:bg-[#FF6B57] hover:text-white transition-colors cursor-pointer"
          >
            <FiHeart className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            title="Share"
            className="w-8 h-8 rounded-full bg-white text-[#FF6B57] border border-neutral-200 flex items-center justify-center shadow-sm hover:bg-[#FF6B57] hover:text-white transition-colors cursor-pointer"
          >
            <FiShare2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </Link>

      <div>
        <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 font-medium mb-1">
          {product.category}
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="block text-xs sm:text-[13px] 2xl:text-sm font-semibold text-neutral-800 group-hover:text-[#FF6B57] transition-colors line-clamp-2 leading-snug mb-1.5"
        >
          {product.title}
        </Link>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center text-[#FBBF24] text-[11px]">
            {Array.from({ length: product.rating }).map((_, idx) => (
              <FaStar key={idx} />
            ))}
          </div>
          <span className="text-[11px] text-neutral-400">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-2">
          <span
            className={`text-sm sm:text-base font-bold ${
              product.oldPrice ? 'text-[#FF6B57]' : 'text-neutral-900'
            }`}
          >
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          {product.oldPrice && (
            <span className="text-[11px] text-neutral-400 line-through">
              ${product.oldPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
