import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  FiMaximize2,
  FiTruck,
  FiShield,
  FiRotateCcw,
  FiShoppingCart,
  FiArrowRight,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import Container from '../../components/common/Container';
import BreadCrumb from '../../components/common/Breadcrumb/BreadCrumb';
import ProductCard from '../../components/product/ProductCard/ProductCard';
import PromoBanner from '../../components/common/PromoBanner/PromoBanner';
import { productsData } from '../../data/products';
import { useCart } from '../../context/CartContext';

// ============================================================================
// PRODUCT DETAIL SLUG PAGE (05_Product Detail)
// Reached by clicking any product card; wrapped by RootLayout (includes Footer)
// ============================================================================
const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product =
    productsData.find((item) => item.slug === slug) || productsData[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[1] || product.variants?.[0] || 'Space Gray'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Specification');

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const relatedProducts = productsData
    .filter((p) => p.id !== product.id)
    .slice(0, 5);

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant);
    navigate('/cart');
  };

  return (
    <div className="py-8 sm:py-10 bg-white">
      <Container>
        {/* Breadcrumb */}
        <BreadCrumb
          className="mb-7"
          items={[
            { label: 'Home', to: '/' },
            { label: 'Computers & Tablets', to: '/products' },
            { label: product.category, to: '/products' },
            { label: product.title },
          ]}
        />

        {/* Top Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
          {/* Left: Main Gallery & Thumbnails */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#E6E6E6] rounded-xl overflow-hidden aspect-[4/3] mb-4">
              <img
                src={gallery[activeImage] || product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Expand Image"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-neutral-700 flex items-center justify-center cursor-pointer"
              >
                <FiMaximize2 className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#FF6B57]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.title} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Title, Price, Specs Meta, Variant Selector & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex items-center text-[#FBBF24] text-xs">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <span className="text-xs text-neutral-500">({product.reviews})</span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-neutral-900 leading-snug mb-3">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-3 pb-5 mb-5 border-b border-neutral-100">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#FF6B57]">
                  ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    ${product.oldPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                )}
              </div>

              {/* Meta Table */}
              <div className="space-y-3 text-xs sm:text-[13px] mb-6">
                <div className="grid grid-cols-3">
                  <span className="font-bold text-neutral-800">Brand</span>
                  <span className="col-span-2 text-neutral-600">{product.brand}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-bold text-neutral-800">Size</span>
                  <span className="col-span-2 text-neutral-600">{product.size}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-bold text-neutral-800">Weight</span>
                  <span className="col-span-2 text-neutral-600">{product.weight}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-bold text-neutral-800">Delivery</span>
                  <span className="col-span-2 text-neutral-600">{product.delivery}</span>
                </div>
                <div className="grid grid-cols-3 items-start pt-1">
                  <span className="font-bold text-neutral-800 pt-1.5">Variant</span>
                  <div className="col-span-2 flex flex-wrap gap-2">
                    {(product.variants || ['Space Gray']).map((variant) => {
                      const active = selectedVariant === variant;
                      return (
                        <button
                          key={variant}
                          type="button"
                          onClick={() => setSelectedVariant(variant)}
                          className={`px-3.5 py-1.5 rounded-[4px] text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#FF6B57] text-[#FF6B57] bg-[#FFF5F4]'
                              : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'
                          }`}
                        >
                          {variant}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-neutral-200 rounded-[4px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-neutral-600 hover:text-neutral-900 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-3 py-2 text-xs sm:text-sm font-bold text-neutral-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-neutral-600 hover:text-neutral-900 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-7 py-2.5 rounded-[4px] transition-colors cursor-pointer"
                >
                  Buy Now
                </button>

                <button
                  type="button"
                  onClick={() => addToCart(product, quantity, selectedVariant)}
                  aria-label="Add to Cart"
                  className="w-10 h-10 rounded-[4px] border border-[#FF6B57] text-[#FF6B57] hover:bg-[#FF6B57] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiShoppingCart className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Service Guarantees Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 px-6 rounded-xl bg-[#FAFAFA] border border-neutral-100 mb-10">
          <div className="flex items-center gap-3">
            <FiTruck className="w-5 h-5 text-neutral-700 shrink-0" />
            <div>
              <div className="text-xs font-bold text-neutral-900">Free Shipping</div>
              <div className="text-[11px] text-neutral-500">Worldwide available</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiShield className="w-5 h-5 text-neutral-700 shrink-0" />
            <div>
              <div className="text-xs font-bold text-neutral-900">100% Guaranteed</div>
              <div className="text-[11px] text-neutral-500">Receive product first</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FiRotateCcw className="w-5 h-5 text-neutral-700 shrink-0" />
            <div>
              <div className="text-xs font-bold text-neutral-900">Return Available</div>
              <div className="text-[11px] text-neutral-500">See return policy</div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs (Description, Specification, Return, Reviews) */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center gap-6 border-b border-neutral-200 mb-6">
            {['Description', 'Specification', 'Return', 'Reviews'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-xs sm:text-sm font-bold transition-colors border-b-2 -mb-[1px] cursor-pointer ${
                  activeTab === tab
                    ? 'border-[#FF6B57] text-neutral-900'
                    : 'border-transparent text-neutral-400 hover:text-neutral-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'Specification' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-xs sm:text-[13px]">
              {Object.entries(product.specs || {}).map(([key, val]) => (
                <div key={key} className="grid grid-cols-3 py-2 border-b border-neutral-100">
                  <span className="font-bold text-neutral-800">{key}</span>
                  <span className="col-span-2 text-neutral-600 leading-relaxed">{val}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Description' && (
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-3xl">
              Engineered for creators, gamers, and professionals, the {product.title} combines
              precision hardware, ultra-fast memory bandwidth, and reliable thermal performance in
              a sleek modern chassis.
            </p>
          )}

          {activeTab === 'Return' && (
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-3xl">
              Eligible for a 30-day hassle-free return or replacement in original packaging with all
              accessories included.
            </p>
          )}

          {activeTab === 'Reviews' && (
            <p className="text-xs sm:text-sm text-neutral-600">
              Rated 5.0 out of 5 based on {product.reviews} verified customer reviews.
            </p>
          )}
        </div>

        {/* Related Products */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">Related Products</h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#FF6B57] hover:underline"
            >
              <span>View All</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>

        {/* Bottom Gadget Promo Banner */}
        <PromoBanner />
      </Container>
    </div>
  );
};

export default ProductDetail;
