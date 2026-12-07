import React from 'react';
import { FiHeadphones, FiShield, FiTruck, FiRotateCcw } from 'react-icons/fi';
import Container from '../Container';

// ============================================================================
// 4-COLUMN SERVICE FEATURES BAR (Responsive, Secure, Shipping, Transparent)
// ============================================================================
const FeaturesBar = () => {
  const features = [
    {
      icon: FiHeadphones,
      title: 'Responsive',
      desc: 'Customer service available 24/7',
    },
    {
      icon: FiShield,
      title: 'Secure',
      desc: 'Certified marketplace since 2017',
    },
    {
      icon: FiTruck,
      title: 'Shipping',
      desc: 'Free, fast, and reliable worldwide',
    },
    {
      icon: FiRotateCcw,
      title: 'Transparent',
      desc: 'Hassle-free return policy',
    },
  ];

  return (
    <section className="border-t border-neutral-200 py-8 sm:py-10 bg-white">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-700 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-neutral-900">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-neutral-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FeaturesBar;
