import React from 'react';

// ============================================================================
// REUSABLE 4-DEVICE RESPONSIVE CONTAINER (Mobile, Tablet, Laptop 16:10, Monitor)
// ============================================================================
const Container = ({ children, className = '' }) => {
  return (
    <div
      className={`w-full mx-auto px-4 sm:px-6 md:max-w-[720px] lg:max-w-[1024px] xl:max-w-[1280px] 2xl:max-w-[1440px] ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
