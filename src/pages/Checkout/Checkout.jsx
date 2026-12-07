import React, { useState } from 'react';
import Container from '../../components/common/Container';
import BreadCrumb from '../../components/common/Breadcrumb/BreadCrumb';
import PromoBanner from '../../components/common/PromoBanner/PromoBanner';
import { useCart } from '../../context/CartContext';

// ============================================================================
// CHECKOUT PAGE (07_Checkout)
// Reached from Cart "Update Cart" button; wrapped by Layout (includes Footer)
// ============================================================================
const Checkout = () => {
  const { cartItems, subtotal } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    firstName: 'Amelia Robert',
    lastName: 'Watson',
    phone: '+123 456 7890',
    email: 'amelia.watson@eshop.com',
    address: 'Home Address, Auxiliary St. 12345, Anywhere State',
    country: 'Indonesia',
    state: 'Kalimantan Timur',
    city: 'Samarinda',
    zip: '555555',
    notes: '',
  });

  const shippingFee = 10.0;
  const grandTotal = subtotal + shippingFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrderNow = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  return (
    <div className="py-8 sm:py-10 bg-white">
      <Container>
        <BreadCrumb
          className="mb-6"
          items={[
            { label: 'Home', to: '/' },
            { label: 'Cart', to: '/cart' },
            { label: 'Checkout' },
          ]}
        />

        <h1 className="text-2xl sm:text-3xl font-bold text-center text-neutral-900 mb-6">
          Checkout
        </h1>

        {/* Stepper Indicator */}
        <div className="flex items-center justify-center gap-8 sm:gap-12 mb-10 text-xs sm:text-sm font-semibold">
          {[
            { num: '01', label: 'Information', id: 1 },
            { num: '02', label: 'Shipping', id: 2 },
            { num: '03', label: 'Payment', id: 3 },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`flex items-center gap-2 pb-2 border-b-2 transition-colors cursor-pointer ${
                step === s.id
                  ? 'border-[#FF6B57] text-neutral-900'
                  : 'border-transparent text-neutral-400'
              }`}
            >
              {step === s.id && (
                <span className="w-6 h-6 rounded-full bg-[#FF6B57] text-white text-[10px] font-bold flex items-center justify-center">
                  {s.num}
                </span>
              )}
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {orderPlaced && (
          <div className="mb-8 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium text-center">
            Order confirmed! Thank you, {formData.firstName}. Your confirmation has been sent to{' '}
            {formData.email}.
          </div>
        )}

        {/* Main 2-Column Checkout Grid */}
        <form
          onSubmit={handleOrderNow}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14"
        >
          {/* Left: Billing Details Form */}
          <div className="lg:col-span-7">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mb-5">
              Billing Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  First Name <span className="text-[#FF6B57]">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Last Name <span className="text-[#FF6B57]">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Phone Number <span className="text-[#FF6B57]">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Email Address <span className="text-[#FF6B57]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                Address <span className="text-[#FF6B57]">*</span>
              </label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Country <span className="text-[#FF6B57]">*</span>
                </label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 bg-white focus:outline-none focus:border-[#FF6B57]"
                >
                  <option value="Indonesia">Indonesia</option>
                  <option value="United States">United States</option>
                  <option value="Bangladesh">Bangladesh</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  State <span className="text-[#FF6B57]">*</span>
                </label>
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 bg-white focus:outline-none focus:border-[#FF6B57]"
                >
                  <option value="Kalimantan Timur">Kalimantan Timur</option>
                  <option value="California">California</option>
                  <option value="Dhaka">Dhaka</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  City <span className="text-[#FF6B57]">*</span>
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 bg-white focus:outline-none focus:border-[#FF6B57]"
                >
                  <option value="Samarinda">Samarinda</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Dhaka North">Dhaka North</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                Order Notes
              </label>
              <textarea
                name="notes"
                rows={4}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Enter your order notes .."
                className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none focus:border-[#FF6B57]"
              />
            </div>
          </div>

          {/* Right: Order Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#F4F4F4] rounded-xl p-6 sm:p-7">
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-5">
                Order Summary
              </h2>

              <div className="divide-y divide-neutral-200/80 text-xs sm:text-[13px] mb-5">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="py-3.5 flex items-start justify-between gap-3"
                  >
                    <span className="text-neutral-700 flex-1 leading-snug">{item.title}</span>
                    <span className="font-bold text-neutral-900 px-2">{item.quantity}</span>
                    <span className="font-bold text-neutral-900 shrink-0">
                      ${(item.price * item.quantity).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                ))}

                <div className="py-3.5 flex items-center justify-between">
                  <span className="text-neutral-700">Shipping Fee</span>
                  <span className="font-bold text-neutral-900">
                    ${shippingFee.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs sm:text-sm font-bold text-neutral-900">Total</span>
                  <span className="text-base sm:text-lg font-extrabold text-neutral-900">
                    ${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold py-3 rounded-[4px] transition-colors cursor-pointer"
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Bottom Get Our Updates Banner */}
        <PromoBanner
          title="Get Our Updates"
          subtitle="Browse our wide selection of electronics and find the perfect promo for you from newsletter."
          showNewsletter
        />
      </Container>
    </div>
  );
};

export default Checkout;
