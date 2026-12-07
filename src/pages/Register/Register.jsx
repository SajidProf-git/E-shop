import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import { FaGoogle, FaTwitter, FaFacebookF } from 'react-icons/fa';
import Container from '../../components/common/Container';

// ============================================================================
// REGISTER PAGE (08_Register)
// ============================================================================
const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);

  return (
    <div className="py-10 sm:py-14 bg-white">
      <Container>
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-neutral-900 mb-8">
          Register
        </h1>

        <div className="max-w-md mx-auto bg-[#F4F4F4] rounded-xl p-6 sm:p-9">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                defaultValue="amelia.watson@eshop.com"
                className="w-full bg-white rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                Password
              </label>
              <div className="relative flex items-center bg-white rounded-[4px]">
                <input
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="supersecretpassword"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="px-3 text-neutral-500 hover:text-neutral-800 cursor-pointer"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <p className="text-[11px] text-neutral-600 mt-1">
                <span className="font-bold">Password Strength:</span> Perfect!
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                Username
              </label>
              <div className="relative flex items-center bg-white rounded-[4px]">
                <input
                  type="text"
                  defaultValue="ameliawatson"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-neutral-700 focus:outline-none"
                />
                <FiCheck className="mr-3 text-[#FF6B57] shrink-0" />
              </div>
            </div>

            {/* Captcha Box */}
            <div className="bg-white border border-neutral-200 rounded-[4px] p-3 flex items-center justify-between">
              <label className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={captchaChecked}
                  onChange={(e) => setCaptchaChecked(e.target.checked)}
                  className="w-4 h-4 accent-[#FF6B57]"
                />
                <span>I'm not a robot</span>
              </label>
              <span className="text-[10px] text-neutral-400">reCAPTCHA</span>
            </div>

            {/* Toggles */}
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setNewsletter((n) => !n)}
                  className={`w-9 h-5 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                    newsletter ? 'bg-[#FF6B57]' : 'bg-neutral-300'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                      newsletter ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
                <div>
                  <div className="text-xs font-bold text-neutral-900">Subscribe to Newsletter</div>
                  <div className="text-[11px] text-neutral-500">
                    Get monthly new updates via email.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => setNotifications((n) => !n)}
                  className={`w-9 h-5 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                    notifications ? 'bg-[#FF6B57]' : 'bg-neutral-300'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                      notifications ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
                <div>
                  <div className="text-xs font-bold text-neutral-900">Receive Notification</div>
                  <div className="text-[11px] text-neutral-500">
                    Get daily notification for promo & new products.
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold py-3 rounded-[4px] transition-colors cursor-pointer"
            >
              Create Account
            </button>

            <p className="text-center text-xs text-neutral-600">
              Already have an account?{' '}
              <Link to="/account" className="font-bold text-neutral-900 hover:text-[#FF6B57]">
                Sign In
              </Link>
            </p>

            <div className="relative flex items-center justify-center py-2">
              <span className="border-t border-neutral-300 w-full" />
              <span className="bg-[#F4F4F4] px-3 text-xs text-neutral-400">or</span>
              <span className="border-t border-neutral-300 w-full" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[FaGoogle, FaTwitter, FaFacebookF].map((Icon, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="bg-white hover:bg-neutral-50 py-2.5 rounded-[4px] flex items-center justify-center text-neutral-800 shadow-2xs cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
};

export default Register;
