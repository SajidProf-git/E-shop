import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiShare2 } from 'react-icons/fi';
import Container from '../../components/common/Container';
import BreadCrumb from '../../components/common/Breadcrumb/BreadCrumb';
import FeaturesBar from '../../components/common/FeaturesBar/FeaturesBar';
import { useCart } from '../../context/CartContext';

// ============================================================================
// CART PAGE (06_Cart)
// Clicking "Update Cart" button navigates directly to /checkout as requested
// ============================================================================
const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'FIRST20') {
      setDiscountApplied(subtotal * 0.2);
    } else if (couponCode.trim()) {
      setDiscountApplied(50);
    }
  };

  const finalSubtotal = Math.max(0, subtotal - discountApplied);

  return (
    <div className="bg-white">
      <div className="py-8 sm:py-10">
        <Container>
          <BreadCrumb
            className="mb-6"
            items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]}
          />

          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-7">Your Cart</h1>

          {/* Table Header */}
          <div className="hidden md:grid md:grid-cols-12 bg-[#F4F4F4] rounded-md px-6 py-3.5 text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-4">
            <div className="col-span-6">PRODUCT</div>
            <div className="col-span-2">PRICE</div>
            <div className="col-span-2">QTY</div>
            <div className="col-span-2">TOTAL</div>
          </div>

          {/* Cart Items List */}
          {cartItems.length === 0 ? (
            <div className="text-center py-16 border border-neutral-100 rounded-xl">
              <p className="text-sm text-neutral-500 mb-4">Your shopping cart is empty.</p>
              <Link
                to="/products"
                className="inline-block bg-[#FF6B57] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-[4px]"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4 mb-8">
              {cartItems.map((item) => {
                const rowTotal = item.price * item.quantity;
                return (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="group relative grid grid-cols-1 md:grid-cols-12 items-center gap-4 p-4 sm:px-6 rounded-xl border border-transparent hover:border-neutral-200 hover:shadow-sm transition-all"
                  >
                    {/* Product Info */}
                    <div className="md:col-span-6 flex items-center gap-4">
                      <Link
                        to={`/products/${item.slug}`}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-[#E5E5E5] overflow-hidden shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium mb-1">
                          {item.category}
                        </div>
                        <Link
                          to={`/products/${item.slug}`}
                          className="block text-xs sm:text-sm font-bold text-neutral-800 group-hover:text-[#FF6B57] transition-colors mb-1.5"
                        >
                          {item.title}
                        </Link>
                        <div className="text-xs text-neutral-500">
                          <span className="font-semibold text-neutral-700">Variant:</span>{' '}
                          {item.variant}
                        </div>
                      </div>
                    </div>

                    {/* Unit Price */}
                    <div className="md:col-span-2 text-xs sm:text-sm font-bold text-neutral-900">
                      ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>

                    {/* Quantity Controls */}
                    <div className="md:col-span-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.variant, -1)}
                        className="w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-600 flex items-center justify-center cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-7 h-7 rounded-full bg-neutral-100 text-xs font-bold text-neutral-900 flex items-center justify-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.variant, 1)}
                        className="w-7 h-7 rounded-full hover:bg-neutral-100 text-neutral-600 flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Row Total + Delete/Share Actions */}
                    <div className="md:col-span-2 flex items-center justify-between">
                      <span className="text-xs sm:text-sm font-bold text-neutral-900">
                        ${rowTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>

                      <div className="flex md:flex-col items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id, item.variant)}
                          title="Remove item"
                          className="w-7 h-7 rounded-full bg-[#FF6B57] text-white flex items-center justify-center hover:bg-[#e85a47] cursor-pointer"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Share item"
                          className="w-7 h-7 rounded-full border border-neutral-200 text-[#FF6B57] flex items-center justify-center hover:bg-[#FFF5F4] cursor-pointer"
                        >
                          <FiShare2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Coupon + Sub Total + Update Cart (Navigates to Checkout) */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-start justify-between gap-6 pt-4">
            {/* Coupon Input */}
            <form
              onSubmit={handleApplyCoupon}
              className="flex items-center justify-between border border-neutral-200 rounded-md px-4 py-3 max-w-md w-full"
            >
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Enter coupon code (ex: FIRST20)"
                className="flex-1 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="submit"
                className="text-xs font-bold text-neutral-900 underline hover:text-[#FF6B57] ml-3 cursor-pointer"
              >
                Apply Code
              </button>
            </form>

            {/* Subtotal Box & Navigation Buttons */}
            <div className="w-full max-w-md ml-auto">
              <div className="bg-[#F4F4F4] rounded-md px-6 py-4 flex items-center justify-between mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                  SUB TOTAL
                </span>
                <div className="text-right">
                  <span className="text-lg sm:text-xl font-extrabold text-[#FF6B57]">
                    ${finalSubtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <span className="text-[11px] text-neutral-500 ml-2">(excl. shipping fee)</span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-4">
                <Link
                  to="/products"
                  className="text-xs sm:text-sm font-bold text-neutral-800 hover:text-[#FF6B57] px-4 py-2.5 transition-colors"
                >
                  Continue Shopping
                </Link>

                {/* Clicking Update Cart lands on Checkout Page as instructed */}
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-7 py-3 rounded-[4px] transition-colors cursor-pointer"
                >
                  Update Cart
                </button>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <FeaturesBar />
    </div>
  );
};

export default Cart;
