import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './NavBar/Navbar';
import Footer from './Footer/Footer';

// ============================================================================
// MAIN ROOT LAYOUT (Wraps Navbar + Page Content + Global Footer)
// ============================================================================
const Layout = () => {
  const { pathname } = useLocation();
  // Home & Products pages use the full coral header; inner pages use the white top/main header
  const isCoralHeader = pathname === '/' || pathname === '/products';

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <Navbar variant={isCoralHeader ? 'coral' : 'white'} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
