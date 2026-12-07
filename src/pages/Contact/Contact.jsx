import React, { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiPlus, FiMinus } from 'react-icons/fi';
import Container from '../../components/common/Container';
import BreadCrumb from '../../components/common/Breadcrumb/BreadCrumb';
import PromoBanner from '../../components/common/PromoBanner/PromoBanner';

// ============================================================================
// CONTACT PAGE (12_Contact)
// ============================================================================
const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="py-8 sm:py-10 bg-white">
      <Container>
        {/* Interactive Map Card */}
        <div className="relative bg-[#E2E2E2] rounded-xl h-64 sm:h-80 overflow-hidden mb-7 flex items-center justify-center">
          <div className="absolute top-4 left-4 bg-white rounded-lg p-3.5 shadow-md flex items-center gap-3 max-w-xs">
            <div>
              <h3 className="text-xs font-bold text-neutral-900">e-Shop Headquarter</h3>
              <p className="text-[11px] text-neutral-500">
                123 Main Street, Suite 105, Anytown USA
              </p>
              <span className="text-[10px] font-semibold text-[#FF6B57]">View on Google Maps</span>
            </div>
          </div>

          <span className="w-4 h-4 rounded-full bg-[#FF6B57] ring-8 ring-[#FF6B57]/25" />

          <div className="absolute bottom-4 right-4 flex flex-col bg-white rounded-md shadow-sm overflow-hidden">
            <button type="button" className="p-2 text-neutral-700 hover:bg-neutral-100 border-b border-neutral-100">
              <FiPlus className="w-3.5 h-3.5" />
            </button>
            <button type="button" className="p-2 text-neutral-700 hover:bg-neutral-100">
              <FiMinus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <BreadCrumb
          className="mb-6"
          items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1.5">
              Contact Us
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mb-6">
              Have any questions for us? Don't hesitate to contact us.
            </p>

            {submitted && (
              <div className="mb-4 p-3 rounded-md bg-emerald-50 text-emerald-700 text-xs font-medium">
                Message sent! Our support team will reply shortly.
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Name <span className="text-[#FF6B57]">*</span>
                </label>
                <input
                  type="text"
                  required
                  defaultValue="Amelia Robert Watson"
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    defaultValue="+123 456 7890"
                    className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                    Email Address <span className="text-[#FF6B57]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    defaultValue="amelia.watson@eshop.com"
                    className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-800 mb-1.5">
                  Message <span className="text-[#FF6B57]">*</span>
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="Enter your message .."
                  className="w-full border border-neutral-200 rounded-[4px] px-3.5 py-2.5 text-xs sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="bg-[#FF6B57] hover:bg-[#e85a47] text-white text-xs sm:text-sm font-semibold px-7 py-2.5 rounded-[4px] transition-colors cursor-pointer"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right: Let's Keep in Touch Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#F4F4F4] rounded-xl p-6 sm:p-8">
              <h2 className="text-base sm:text-lg font-bold text-neutral-900 mb-2">
                Let's Keep in Touch!
              </h2>
              <p className="text-xs text-neutral-500 mb-6 leading-relaxed">
                We would love to hear from you. Contact us for any inquiries you might have for us.
              </p>

              <ul className="space-y-3 text-xs text-neutral-700 font-medium mb-6">
                <li className="flex items-center gap-2.5">
                  <FiPhone className="w-4 h-4 text-neutral-500" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <FiMail className="w-4 h-4 text-neutral-500" />
                  <span>information@eshop.com</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <FiMapPin className="w-4 h-4 text-neutral-500" />
                  <span>123 Main Street, Suite 105, Anytown USA</span>
                </li>
              </ul>

              <h3 className="text-xs font-bold text-neutral-900 pb-1.5 border-b border-[#FF6B57] inline-block mb-3">
                Opening Hours
              </h3>
              <div className="space-y-1 text-xs text-neutral-600">
                <div>
                  <span className="font-bold text-neutral-800">MON to FRI:</span> 08:00 AM - 04:00 PM
                </div>
                <div>
                  <span className="font-bold text-neutral-800">SAT to SUN:</span> 09:00 AM - 03:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        <PromoBanner />
      </Container>
    </div>
  );
};

export default Contact;
