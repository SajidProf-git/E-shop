import React from 'react';
import { Link } from 'react-router-dom';

// ============================================================================
// REUSABLE PROMOTIONAL BANNER CARD (Used on Home, ProductDetail, Checkout, Contact)
// ============================================================================
const PromoBanner = ({
  title = 'Get Up-to-Date Gadget Technology',
  subtitle = 'Browse our wide selection of electronics and find the perfect promo for you from newsletter.',
  buttonText = 'Shop Now',
  buttonLink = '/products',
  showNewsletter = false,
  image = 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80',
}) => {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-[#F3F3F3] via-[#EBEBEB] to-[#D6D6D6] p-6 sm:p-10 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="relative z-10 max-w-md">
        <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-neutral-900 leading-tight mb-2.5">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-600 mb-5 leading-relaxed">
          {subtitle}
        </p>

        {showNewsletter ? (
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-sm"
          >
            <input
              type="email"
              placeholder="Enter your email address .."
              className="flex-1 bg-white border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-[4px] transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        ) : (
          <Link
            to={buttonLink}
            className="inline-block bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-[4px] transition-colors"
          >
            {buttonText}
          </Link>
        )}
      </div>

      {/* Right Side Gadget Visual (Replace with src/assets/images/ asset if desired) */}
      <div className="w-full md:w-2/5 max-w-xs sm:max-w-sm">
        <img
          src={image}
          alt={title}
          className="w-full h-40 sm:h-48 object-cover rounded-lg mix-blend-multiply opacity-90"
        />
      </div>
    </div>
  );
};

export default PromoBanner;
