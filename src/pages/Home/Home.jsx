import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import {
  FiChevronLeft,
  FiChevronRight,
  FiMonitor,
  FiSmartphone,
  FiTv,
  FiHeadphones,
  FiCamera,
  FiCpu,
  FiHome,
  FiArrowRight,
  FiShoppingCart,
  FiHeart,
  FiShare2,
} from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import Container from '../../components/common/Container';
import ProductCard from '../../components/product/ProductCard/ProductCard';
import PromoBanner from '../../components/common/PromoBanner/PromoBanner';
import FeaturesBar from '../../components/common/FeaturesBar/FeaturesBar';
import { productsData } from '../../data/products';
import { blogPosts } from '../../data/posts';
import { faqData } from '../../data/faq';
import { useCart } from '../../context/CartContext';

// ============================================================================
// HOME PAGE (02_Homepage v2)
// Sections: Hero Slider, Brand Strip, Promo Cards, New Products, Trending Items,
// Categories, Mid Promo Banner, Recommended Products Swiper, FAQ, Tech Talk
// ============================================================================
const Home = () => {
  const { addToCart } = useCart();
  const [openFaqId, setOpenFaqId] = useState(4);
  const [selectedCategoryTab, setSelectedCategoryTab] = useState('All Categories');

  const categoriesList = [
    { name: 'Computers & Tablets', icon: FiMonitor },
    { name: 'Mobile & Accessories', icon: FiSmartphone },
    { name: 'TV & Home Theater', icon: FiTv },
    { name: 'Audio & Headphones', icon: FiHeadphones },
    { name: 'Cameras & Camcorders', icon: FiCamera },
    { name: 'Gaming Equipment', icon: FiCpu },
    { name: 'Home Appliances', icon: FiHome },
  ];

  const trendingProducts = productsData.filter((p) => p.isTrending).slice(0, 3);
  const recommendedProducts = productsData.filter((p) => p.isRecommended);
  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];
  const sidePosts = blogPosts.filter((p) => !p.featured).slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. HERO BANNER SLIDER (Swiper) */}
      <section className="relative bg-[#EFEFEF]">
        <Container>
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: '.hero-prev',
              nextEl: '.hero-next',
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            className="py-12 sm:py-16 lg:py-20"
          >
            {[
              {
                title: 'Elevate Your Tech Gadget Game',
                subtitle: 'Find the latest technology innovations on e-shop. Take a look and choose your favorite.',
                img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
              },
              {
                title: 'Next-Gen Gaming & Audio Gear',
                subtitle: 'Upgrade your setup with ultra-fast laptops, OLED displays, and studio wireless audio.',
                img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80',
              },
            ].map((slide, idx) => (
              <SwiperSlide key={idx}>
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 px-4 sm:px-10">
                  <div>
                    <h1 className="text-3xl sm:text-4xl lg:text-[44px] 2xl:text-5xl font-extrabold text-neutral-900 leading-[1.15] mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-xs sm:text-sm lg:text-base text-neutral-600 max-w-md mb-7 leading-relaxed">
                      {slide.subtitle}
                    </p>
                    <Link
                      to="/products"
                      className="inline-block bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-7 py-3 rounded-[4px] transition-colors"
                    >
                      Shop Now
                    </Link>
                  </div>

                  {/* Hero Product Image (Replace with src/assets/images/ asset) */}
                  <div className="flex justify-center">
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className="w-full max-w-md h-56 sm:h-72 lg:h-80 object-cover rounded-xl shadow-sm"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}

            <button
              type="button"
              aria-label="Previous Slide"
              className="hero-prev hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white text-neutral-700 shadow-md items-center justify-center hover:bg-[#FF6B57] hover:text-white transition-colors cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next Slide"
              className="hero-next hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white text-neutral-700 shadow-md items-center justify-center hover:bg-[#FF6B57] hover:text-white transition-colors cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </Swiper>
        </Container>
      </section>

      {/* 2. BRANDS STRIP */}
      <section className="py-8 sm:py-10 border-b border-neutral-100">
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center justify-items-center gap-6 text-neutral-600 font-bold text-base sm:text-lg tracking-wide">
            <span>SAMSUNG</span>
            <span>OpenAI</span>
            <span>amazon</span>
            <span>Tencent 腾讯</span>
            <span className="col-span-2 sm:col-span-1">Spotify</span>
          </div>
        </Container>
      </section>

      {/* 3. ASYMMETRIC PROMO CARDS */}
      <section className="py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Tall Card */}
            <div className="lg:col-span-7 bg-[#F3F3F3] rounded-xl p-7 sm:p-10 flex flex-col justify-between min-h-[260px] sm:min-h-[320px]">
              <div className="max-w-xs">
                <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">
                  Free Shipping
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mb-6">
                  Special for orders over $299+ worldwide, no shipping charge on all products.
                </p>
                <Link
                  to="/products"
                  className="inline-block bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-[4px] transition-colors"
                >
                  Shop Now
                </Link>
              </div>
            </div>

            {/* Right Stacked Cards */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bg-[#F3F3F3] rounded-xl p-6 sm:p-8 flex-1 flex flex-col justify-center">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-1.5">
                  Black Friday Clearance
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-4">
                  Up to 80% off on selected electronics!
                </p>
                <div>
                  <Link
                    to="/products"
                    className="inline-block bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs font-semibold px-5 py-2 rounded-[4px] transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>

              <div className="bg-[#F3F3F3] rounded-xl p-6 sm:p-8 flex-1 flex flex-col justify-center">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-1.5">
                  First Purchase 20% Discount!
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-4">
                  Use FIRST20 code at checkout
                </p>
                <div>
                  <Link
                    to="/products"
                    className="inline-block bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs font-semibold px-5 py-2 rounded-[4px] transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. NEW PRODUCTS GRID */}
      <section className="py-10 sm:py-12">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">New Products</h2>
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span>Sort by:</span>
              <select
                value={selectedCategoryTab}
                onChange={(e) => setSelectedCategoryTab(e.target.value)}
                className="font-semibold text-[#FF6B57] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="All Categories">All Categories</option>
                <option value="LAPTOP">Laptops</option>
                <option value="AUDIO">Audio</option>
                <option value="TABLET">Tablets</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {productsData
              .filter((item) =>
                selectedCategoryTab === 'All Categories'
                  ? true
                  : item.category === selectedCategoryTab
              )
              .slice(0, 5)
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </Container>
      </section>

      {/* 5. TRENDING ITEMS SECTION */}
      <section className="py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Vertical Promo Card */}
            <div className="lg:col-span-4 bg-[#E6E6E6] rounded-xl p-8 flex flex-col items-center justify-center text-center min-h-[340px]">
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2">
                Special Limited Edition
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mb-6 max-w-xs">
                Get limited-time tech deals before stock runs out.
              </p>
              <Link
                to="/products"
                className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-[4px] transition-colors"
              >
                Shop Now
              </Link>
            </div>

            {/* Right Ranked Product Cards */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">Trending Items</h2>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#FF6B57] hover:underline"
                >
                  <span>View All</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {trendingProducts.map((item, idx) => (
                  <div
                    key={item.id}
                    className="group bg-white border border-neutral-200/80 hover:shadow-md rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-center gap-4 w-full">
                      <span
                        className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                          idx === 0
                            ? 'bg-[#FF6B57] text-white'
                            : 'bg-neutral-100 text-neutral-700'
                        }`}
                      >
                        #{idx + 1}
                      </span>

                      <Link
                        to={`/products/${item.slug}`}
                        className="w-20 h-20 rounded-md bg-neutral-100 overflow-hidden shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] uppercase text-neutral-400 font-medium">
                          {item.category}
                        </div>
                        <Link
                          to={`/products/${item.slug}`}
                          className="block text-xs sm:text-sm font-bold text-neutral-800 group-hover:text-[#FF6B57] transition-colors truncate"
                        >
                          {item.title}
                        </Link>
                        <div className="flex items-center gap-1 text-[#FBBF24] text-[11px] my-1">
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <FaStar key={i} />
                          ))}
                          <span className="text-neutral-400 ml-1">({item.reviews})</span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-bold text-neutral-900">
                            ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </span>
                          {item.oldPrice && (
                            <span className="text-[11px] text-neutral-400 line-through">
                              ${item.oldPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => addToCart(item, 1)}
                        className="w-8 h-8 rounded-full bg-[#FF6B57] text-white flex items-center justify-center hover:bg-[#e85a47] cursor-pointer"
                      >
                        <FiShoppingCart className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        className="w-8 h-8 rounded-full border border-neutral-200 text-neutral-500 hover:text-[#FF6B57] flex items-center justify-center cursor-pointer"
                      >
                        <FiHeart className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        className="w-8 h-8 rounded-full border border-neutral-200 text-neutral-500 hover:text-[#FF6B57] flex items-center justify-center cursor-pointer"
                      >
                        <FiShare2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. CATEGORIES ICON GRID + MID PROMO BANNER */}
      <section className="py-10 sm:py-12">
        <Container>
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6">Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 mb-10">
            {categoriesList.map((cat, idx) => {
              const Icon = cat.icon;
              const isHighlighted = idx === 4;
              return (
                <Link
                  key={cat.name}
                  to="/products"
                  className="group flex flex-col items-center text-center p-4 rounded-xl border border-neutral-100 hover:border-[#FF6B57]/40 hover:shadow-sm transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center mb-3 transition-colors ${
                      isHighlighted
                        ? 'bg-[#FF6B57] text-white'
                        : 'bg-[#FFF0EE] text-[#FF6B57] group-hover:bg-[#FF6B57] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-800 leading-snug">
                    {cat.name}
                  </span>
                </Link>
              );
            })}
          </div>

          <PromoBanner
            title="Save Big on Selected Items"
            subtitle="Grab limited-stock laptops, smartwatches, and audio gear at discounted prices."
            buttonText="Shop Now"
            buttonLink="/products"
          />
        </Container>
      </section>

      {/* 7. RECOMMENDED PRODUCTS CAROUSEL (Swiper) */}
      <section className="py-10 sm:py-12">
        <Container>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">Recommended Products</h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#FF6B57] hover:underline"
            >
              <span>View All</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: '.rec-prev',
                nextEl: '.rec-next',
              }}
              spaceBetween={16}
              breakpoints={{
                0: { slidesPerView: 1.2 },
                640: { slidesPerView: 2.3 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
            >
              {recommendedProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              type="button"
              aria-label="Previous Recommended"
              className="rec-prev hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-neutral-200 text-neutral-700 shadow-sm items-center justify-center hover:bg-[#FF6B57] hover:text-white cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next Recommended"
              className="rec-next hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#FF6B57] text-white shadow-sm items-center justify-center hover:bg-[#e85a47] cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Container>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 bg-[#FAFAFA]">
        <Container>
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-center text-neutral-900 mb-8">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {faqData.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-lg border transition-colors ${
                      isOpen
                        ? 'bg-[#FFF3F1] border-[#FF6B57]/30'
                        : 'bg-white border-neutral-200/80'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 py-4 flex items-center gap-3.5 text-left cursor-pointer"
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isOpen
                            ? 'bg-white text-[#FF6B57] border border-[#FF6B57]/30'
                            : 'bg-[#FF6B57] text-white'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-neutral-900">
                        {faq.question}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pl-14 text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 9. TECH TALK BLOG PREVIEW */}
      <section className="py-12">
        <Container>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">Tech Talk</h2>
              <p className="text-xs text-neutral-500 mt-0.5">
                Stay up to date with the latest trends, reviews, and insights in tech gadgets.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#FF6B57] hover:underline"
            >
              <span>View All</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Large Featured Article */}
            <Link to="/blog" className="lg:col-span-6 group">
              <div className="rounded-xl overflow-hidden bg-neutral-200 aspect-[16/10] mb-4">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 group-hover:text-[#FF6B57] transition-colors mb-2">
                {featuredPost.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mb-3 leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-neutral-500">
                <span className="bg-[#FF6B57] text-white font-semibold px-2.5 py-0.5 rounded-[3px]">
                  {featuredPost.tag}
                </span>
                <span>{featuredPost.author}</span>
                <span>•</span>
                <span>{featuredPost.date}</span>
              </div>
            </Link>

            {/* Right 3 Stacked Articles */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {sidePosts.map((post) => (
                <Link
                  key={post.id}
                  to="/blog"
                  className="group flex items-center gap-4 p-3 rounded-xl border border-neutral-100 hover:shadow-sm transition-all"
                >
                  <div className="w-24 sm:w-28 h-20 rounded-lg bg-neutral-200 overflow-hidden shrink-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="inline-block bg-[#FF6B57] text-white text-[10px] font-semibold px-2 py-0.5 rounded-[3px] mb-1.5">
                      {post.tag}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-[#FF6B57] transition-colors line-clamp-2 mb-1">
                      {post.title}
                    </h4>
                    <span className="text-[11px] text-neutral-400">{post.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 10. FEATURES BAR */}
      <FeaturesBar />
    </div>
  );
};

export default Home;
