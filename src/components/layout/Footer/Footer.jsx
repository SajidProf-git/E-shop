import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import Container from '../../common/Container';

// ============================================================================
// GLOBAL FOOTER COMPONENT (Newsletter + 5-Column Links + Payment Badges)
// ============================================================================
const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#2B2B2B] text-white mt-16">
      <div className="border-b border-white/10 py-10 sm:py-12">
        <Container>
          <div className="max-w-xl mx-auto text-center">
            <h3 className="text-lg sm:text-xl 2xl:text-2xl font-bold mb-5">
              Subscribe to get our updates
            </h3>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address ..."
                className="flex-1 bg-white text-neutral-800 placeholder:text-neutral-400 text-xs sm:text-sm px-4 py-3 rounded-[4px] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-7 py-3 rounded-[4px] transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </Container>
      </div>

      <div className="py-12">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 text-xs sm:text-[13px]">
            <div className="flex flex-col justify-between space-y-6">
              <div>
                <h4 className="font-bold text-white text-sm mb-4">Contact Us</h4>
                <ul className="space-y-2.5 text-neutral-300">
                  <li className="flex items-center gap-2">
                    <FiPhone className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                    <span>+1 (555) 123-4567</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <FiMail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                    <span>information@eshop.com</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FiMapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                    <span>123 Main Street, Suite 105, Anytown USA</span>
                  </li>
                </ul>
              </div>

              <Link to="/" className="text-2xl font-extrabold tracking-tight text-white inline-block">
                e-shop<span className="text-[#FF6B57]">.</span>
              </Link>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4">Categories</h4>
              <ul className="space-y-2 text-neutral-300">
                <li><Link to="/products" className="hover:text-white transition-colors">Computers & Tablets</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Mobile Phones & Accessories</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">TV & Home Theater</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Audio & Headphones</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Cameras & Camcorders</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Gaming Equipment</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Home Appliances</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4">Supports</h4>
              <ul className="space-y-2 text-neutral-300">
                <li><Link to="/contact" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Return Policy</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Help Centre</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Store Locations</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white text-sm mb-4">Links</h4>
              <ul className="space-y-2 text-neutral-300">
                <li><Link to="/products" className="hover:text-white transition-colors">Products List</Link></li>
                <li><Link to="/account" className="hover:text-white transition-colors">Order Tracking</Link></li>
                <li><Link to="/products" className="hover:text-white transition-colors">Products Guide</Link></li>
                <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Tech Blog</Link></li>
              </ul>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-white text-sm mb-4">Payments</h4>
                <div className="flex flex-wrap items-center gap-2">
                  {['VISA', 'Mastercard', 'Apple Pay', 'PayPal'].map((method) => (
                    <span
                      key={method}
                      className="bg-white text-neutral-900 text-[10px] font-bold px-2.5 py-1 rounded-[3px]"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-white text-sm mb-3">Follow Us</h4>
                <ul className="space-y-2 text-neutral-300">
                  <li><a href="#twitter" className="hover:text-white transition-colors">Twitter</a></li>
                  <li><a href="#instagram" className="hover:text-white transition-colors">Instagram</a></li>
                  <li><a href="#facebook" className="hover:text-white transition-colors">Facebook</a></li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className="border-t border-white/10 py-4 text-[11px] text-neutral-400">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>Copyright © 2023 E-Shop. All Rights Reserved.</p>
            <div className="flex items-center gap-3">
              <Link to="/contact" className="hover:text-white">Privacy Policy</Link>
              <span>|</span>
              <Link to="/contact" className="hover:text-white">Terms & Condition</Link>
              <span>|</span>
              <Link to="/contact" className="hover:text-white">Sitemap</Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;
