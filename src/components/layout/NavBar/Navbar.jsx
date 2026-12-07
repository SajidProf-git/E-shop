import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiMapPin,
  FiPhone,
  FiChevronDown,
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import Container from '../../common/Container';
import { useCart } from '../../../context/CartContext';

// ============================================================================
// GLOBAL NAVBAR COMPONENT (Supports Coral Home Variant & Clean White Inner Variant)
// ============================================================================
const Navbar = ({ variant = 'coral' }) => {
  const navigate = useNavigate();
  const { subtotal, cartCount } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('All Category');
  const [searchQuery, setSearchQuery] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [language, setLanguage] = useState('English');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    'All Category',
    'Computers & Tablets',
    'Mobile Phones',
    'TV & Home Theater',
    'Audio & Headphones',
    'Gaming Equipment',
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(searchQuery)}&cat=${encodeURIComponent(selectedCategory)}`);
    setMobileMenuOpen(false);
  };

  const isCoral = variant === 'coral';

  return (
    <header className="w-full select-none">
      {/* 1. Top Utility Bar */}
      <div
        className={`border-b text-[11px] sm:text-xs ${
          isCoral
            ? 'bg-[#FF6B57] border-white/15 text-white'
            : 'bg-white border-neutral-200 text-neutral-600'
        }`}
      >
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-2 py-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="w-3.5 h-3.5 shrink-0" />
                <span>123 Main Street, Anytown USA</span>
              </span>
              <span
                className={`hidden sm:inline-block h-3 w-[1px] ${
                  isCoral ? 'bg-white/30' : 'bg-neutral-300'
                }`}
              />
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              >
                <FiPhone className="w-3.5 h-3.5 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </a>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative inline-flex items-center">
                <select
                  aria-label="Select Currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="appearance-none bg-transparent pr-4 focus:outline-none cursor-pointer"
                >
                  <option value="USD" className="text-neutral-900">USD</option>
                  <option value="EUR" className="text-neutral-900">EUR</option>
                  <option value="BDT" className="text-neutral-900">BDT</option>
                </select>
                <FiChevronDown className="w-3 h-3 pointer-events-none -ml-3" />
              </div>

              <span className={`h-3 w-[1px] ${isCoral ? 'bg-white/30' : 'bg-neutral-300'}`} />

              <div className="relative inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-flex flex-col justify-between w-4 h-2.5 overflow-hidden rounded-[1px] border border-black/15 shrink-0"
                >
                  <span className="h-1/3 w-full bg-[#012169]" />
                  <span className="h-1/3 w-full bg-white" />
                  <span className="h-1/3 w-full bg-[#C8102E]" />
                </span>
                <select
                  aria-label="Select Language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="appearance-none bg-transparent pr-4 focus:outline-none cursor-pointer"
                >
                  <option value="English" className="text-neutral-900">English</option>
                  <option value="Bangla" className="text-neutral-900">Bangla</option>
                </select>
                <FiChevronDown className="w-3 h-3 pointer-events-none -ml-3" />
              </div>

              <span
                className={`hidden md:inline-block h-3 w-[1px] ${
                  isCoral ? 'bg-white/30' : 'bg-neutral-300'
                }`}
              />

              <div className="hidden md:flex items-center gap-3">
                <a href="#facebook" aria-label="Facebook" className="hover:opacity-80">
                  <FaFacebookF className="w-3 h-3" />
                </a>
                <a href="#twitter" aria-label="Twitter" className="hover:opacity-80">
                  <FaTwitter className="w-3 h-3" />
                </a>
                <a href="#instagram" aria-label="Instagram" className="hover:opacity-80">
                  <FaInstagram className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* 2. Main Header: Logo, Search Bar, Cart & Account */}
      <div className={`py-4 lg:py-5 ${isCoral ? 'bg-[#FF6B57] text-white' : 'bg-white text-neutral-900'}`}>
        <Container>
          <div className="flex items-center justify-between gap-3 lg:gap-6">
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className={`lg:hidden p-1.5 rounded-md cursor-pointer ${
                  isCoral ? 'text-white hover:bg-white/10' : 'text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
              </button>

              <Link
                to="/"
                className={`text-2xl sm:text-3xl 2xl:text-[34px] font-extrabold tracking-tight leading-none ${
                  isCoral ? 'text-white' : 'text-neutral-900'
                }`}
              >
                e-shop
                <span className={isCoral ? 'text-[#232323]' : 'text-[#FF6B57]'}>.</span>
              </Link>
            </div>

            {/* Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className={`hidden md:flex flex-1 max-w-xl xl:max-w-2xl items-center bg-white rounded-[4px] overflow-hidden ${
                isCoral ? 'shadow-xs' : 'border border-neutral-200'
              }`}
            >
              {isCoral && (
                <div className="relative flex items-center border-r border-neutral-200 shrink-0">
                  <select
                    aria-label="Product Category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="appearance-none bg-transparent pl-4 pr-8 py-2.5 lg:py-3 text-xs lg:text-sm font-semibold text-neutral-800 focus:outline-none cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="w-3.5 h-3.5 text-neutral-700 pointer-events-none -ml-6" />
                </div>
              )}

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Products .."
                className="w-full px-3.5 py-2.5 lg:py-3 text-xs lg:text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
              />

              <button
                type="submit"
                aria-label="Search Products"
                className={`px-4 lg:px-5 py-3 lg:py-3.5 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isCoral
                    ? 'bg-[#262626] hover:bg-[#171717] text-white'
                    : 'bg-transparent text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <FiSearch className="w-4 h-4" />
              </button>
            </form>

            {/* Cart & User Account Links */}
            <div className="flex items-center gap-3 sm:gap-5 shrink-0">
              <Link to="/cart" className="group flex items-center gap-2.5 text-left">
                <div className="relative flex items-center justify-center">
                  <FiShoppingCart className="w-6 h-6 lg:w-7 lg:h-7 group-hover:scale-105 transition-transform" />
                  {cartCount > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-1.5 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ${
                        isCoral ? 'bg-neutral-900 text-white' : 'bg-[#FF6B57] text-white'
                      }`}
                    >
                      {cartCount}
                    </span>
                  )}
                </div>
                <div className="leading-tight">
                  <div className={`text-[11px] sm:text-xs ${isCoral ? 'text-white/95' : 'text-neutral-500'}`}>
                    Cart
                  </div>
                  <div className="text-xs sm:text-sm font-bold">
                    $ {subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              </Link>

              <span className={`h-7 w-[1px] ${isCoral ? 'bg-white/30' : 'bg-neutral-200'}`} />

              <Link to="/account" className="group flex items-center gap-2.5 text-left">
                <FiUser className="w-6 h-6 lg:w-7 lg:h-7 group-hover:scale-105 transition-transform shrink-0" />
                <div className="hidden sm:block leading-tight">
                  <div className={`text-[11px] sm:text-xs ${isCoral ? 'text-white/95' : 'text-neutral-500'}`}>
                    User
                  </div>
                  <div className="text-xs sm:text-sm font-bold">Account</div>
                </div>
              </Link>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-3 flex md:hidden items-center bg-white border border-neutral-200 rounded-[4px] overflow-hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Products .."
              className="w-full px-3 py-2 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-[#262626] text-white px-3.5 py-2.5 flex items-center justify-center shrink-0"
            >
              <FiSearch className="w-4 h-4" />
            </button>
          </form>
        </Container>
      </div>

      {/* 3. Bottom Navigation Strip */}
      <div className="hidden lg:block bg-[#FF6B57] text-white border-t border-white/15">
        <Container>
          <nav
            aria-label="Primary Navigation"
            className="flex items-center justify-between py-3.5 text-sm 2xl:text-[15px] font-semibold"
          >
            <div className="flex items-center gap-8 xl:gap-10">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-white hover:text-white/85 transition-colors"
              >
                <FiMenu className="w-4 h-4" />
                <span>All Categories</span>
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-white hover:text-white/85 transition-colors"
              >
                <span>Products</span>
                <FiChevronDown className="w-3.5 h-3.5" />
              </Link>

              <Link to="/blog" className="text-white hover:text-white/85 transition-colors">
                Blog
              </Link>

              <Link to="/contact" className="text-white hover:text-white/85 transition-colors">
                Contact
              </Link>
            </div>

            <div className="flex items-center gap-7 xl:gap-9">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-white hover:text-white/85 transition-colors"
              >
                <span>LIMITED SALE</span>
                <span aria-hidden="true">👋</span>
              </Link>

              <Link to="/products" className="text-white hover:text-white/85 transition-colors">
                Best Seller
              </Link>

              <Link to="/products" className="text-white hover:text-white/85 transition-colors">
                New Arrival
              </Link>
            </div>
          </nav>
        </Container>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/15 bg-[#F45D49] text-white">
          <Container>
            <nav className="py-4 flex flex-col gap-3 text-sm font-medium">
              <Link to="/products" onClick={() => setMobileMenuOpen(false)}>All Categories</Link>
              <Link to="/products" onClick={() => setMobileMenuOpen(false)}>Products</Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)}>Register</Link>
              <div className="pt-2 border-t border-white/15 flex flex-wrap gap-4 font-semibold">
                <Link to="/products" onClick={() => setMobileMenuOpen(false)}>LIMITED SALE 👋</Link>
                <Link to="/products" onClick={() => setMobileMenuOpen(false)}>Best Seller</Link>
                <Link to="/products" onClick={() => setMobileMenuOpen(false)}>New Arrival</Link>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Navbar;
