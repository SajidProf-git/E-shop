import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiPackage,
  FiCreditCard,
  FiShoppingCart,
  FiMapPin,
  FiUser,
  FiLogOut,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi';
import Container from '../../components/common/Container';

// ============================================================================
// MY ACCOUNT PAGE (09_My Account)
// ============================================================================
const MyAccount = () => {
  const [showPass, setShowPass] = useState(false);

  const sidebarItems = [
    { label: 'Orders', icon: FiPackage, to: '/account' },
    { label: 'Wallet', icon: FiCreditCard, to: '/account' },
    { label: 'Cart', icon: FiShoppingCart, to: '/cart' },
    { label: 'Address', icon: FiMapPin, to: '/account' },
    { label: 'Account Details', icon: FiUser, to: '/account', active: true },
    { label: 'Log Out', icon: FiLogOut, to: '/register' },
  ];

  return (
    <div className="py-10 sm:py-12 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Profile Card */}
          <aside className="lg:col-span-3">
            <div className="border border-neutral-200 rounded-xl p-6 text-center">
              <div className="w-24 h-24 rounded-full bg-[#E5E5E5] mx-auto mb-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
                  alt="Amelia Robert"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900">Amelia Robert</h2>
              <p className="text-xs text-neutral-400 pb-5 mb-5 border-b border-neutral-100">
                amelia.watson@eshop.com
              </p>

              <nav className="space-y-2.5 text-left text-xs sm:text-[13px]">
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                        item.active
                          ? 'text-[#FF6B57] font-bold bg-[#FFF5F4]'
                          : 'text-neutral-600 hover:text-neutral-900'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Dashboard & Account Details Form */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              <div className="bg-[#F4F4F4] rounded-xl p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-1">Order Tracking</h3>
                <p className="text-xs text-neutral-500">See your order history.</p>
              </div>
              <div className="bg-[#F4F4F4] rounded-xl p-6">
                <h3 className="text-lg font-bold text-neutral-900 mb-1">Billing Address</h3>
                <p className="text-xs text-neutral-500">Set your billing address.</p>
              </div>
            </div>

            <div className="mb-6 border-b border-neutral-200">
              <span className="inline-block pb-2.5 border-b-2 border-[#FF6B57] text-base sm:text-lg font-bold text-neutral-900 -mb-[1px]">
                Account Details
              </span>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5 max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Amelia Robert"
                    className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Watson"
                    className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    defaultValue="amelia.watson@eshop.com"
                    className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                    Password
                  </label>
                  <div className="relative flex items-center border border-neutral-200 rounded-[4px]">
                    <input
                      type={showPass ? 'text' : 'password'}
                      defaultValue="************"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((s) => !s)}
                      className="px-3 text-neutral-500 cursor-pointer"
                    >
                      {showPass ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-[4px] transition-colors cursor-pointer"
              >
                Edit Profile
              </button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default MyAccount;
