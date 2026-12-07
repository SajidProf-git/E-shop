import React, { useState, useMemo } from 'react';
import { FiGrid, FiList, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Container from '../../components/common/Container';
import ProductCard from '../../components/product/ProductCard/ProductCard';
import { productsData } from '../../data/products';

// ============================================================================
// PRODUCT GRID PAGE (04_Product Grid)
// Clicking any product card navigates to /products/:slug (ProductDetail)
// ============================================================================
const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('Popularity');
  const [priceRange, setPriceRange] = useState('All Prices');
  const [brandFilter, setBrandFilter] = useState('All Brands');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  // Repeat catalog items to display a full 20-item 5x4 grid matching 04_Product Grid
  const expandedProducts = useMemo(() => {
    const list = [];
    for (let i = 0; i < 20; i++) {
      const base = productsData[i % productsData.length];
      list.push({ ...base, uniqueKey: `${base.id}-${i}` });
    }
    return list;
  }, []);

  const filteredProducts = useMemo(() => {
    return expandedProducts
      .filter((p) =>
        selectedCategory === 'All Categories'
          ? true
          : p.category.toLowerCase() === selectedCategory.toLowerCase()
      )
      .filter((p) => {
        if (priceRange === '$100 - $1,000') return p.price >= 100 && p.price <= 1000;
        if (priceRange === '$1,000 - $3,000') return p.price > 1000 && p.price <= 3000;
        if (priceRange === '$3,000+') return p.price > 3000;
        return true;
      })
      .filter((p) => (brandFilter === 'All Brands' ? true : p.brand === brandFilter))
      .sort((a, b) => {
        if (sortBy === 'Price: Low to High') return a.price - b.price;
        if (sortBy === 'Price: High to Low') return b.price - a.price;
        return b.reviews - a.reviews;
      });
  }, [expandedProducts, selectedCategory, priceRange, brandFilter, sortBy]);

  return (
    <div className="py-10 sm:py-12 bg-white">
      <Container>
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-6">Products</h1>

        {/* Filter & View Toggle Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-neutral-100">
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Category Filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-neutral-200 rounded-[4px] px-3.5 py-2 text-xs font-medium text-neutral-700 bg-white focus:outline-none cursor-pointer"
            >
              <option value="All Categories">All Categories</option>
              <option value="LAPTOP">Laptop</option>
              <option value="AUDIO">Audio</option>
              <option value="PHONE">Phone & Watch</option>
              <option value="TABLET">Tablet</option>
              <option value="CAMERA">Camera</option>
              <option value="TELEVISION">Television</option>
              <option value="GAMING">Gaming</option>
            </select>

            <select
              aria-label="Sort By"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-neutral-200 rounded-[4px] px-3.5 py-2 text-xs font-medium text-neutral-700 bg-white focus:outline-none cursor-pointer"
            >
              <option value="Popularity">Popularity</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
            </select>

            <select
              aria-label="Price Filter"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="border border-neutral-200 rounded-[4px] px-3.5 py-2 text-xs font-semibold text-[#FF6B57] bg-white focus:outline-none cursor-pointer"
            >
              <option value="All Prices">All Prices</option>
              <option value="$100 - $1,000">$100 - $1,000</option>
              <option value="$1,000 - $3,000">$1,000 - $3,000</option>
              <option value="$3,000+">$3,000+</option>
            </select>

            <select
              aria-label="Brand Filter"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="border border-neutral-200 rounded-[4px] px-3.5 py-2 text-xs font-medium text-neutral-700 bg-white focus:outline-none cursor-pointer"
            >
              <option value="All Brands">All Brands</option>
              <option value="NexSUS Tech Company">NexSUS Tech</option>
              <option value="BoseAudio">BoseAudio</option>
              <option value="OrangeTech">OrangeTech</option>
              <option value="SmartBook">SmartBook</option>
              <option value="MicroTech">MicroTech</option>
            </select>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-neutral-500">
              Showing 1 - {filteredProducts.length} of 200 results.
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Grid View"
                onClick={() => setViewMode('grid')}
                className={`w-8 h-8 rounded-[4px] flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#FF6B57] text-white'
                    : 'border border-neutral-200 text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <FiGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="List View"
                onClick={() => setViewMode('list')}
                className={`w-8 h-8 rounded-[4px] flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#FF6B57] text-white'
                    : 'border border-neutral-200 text-neutral-500 hover:text-neutral-900'
                }`}
              >
                <FiList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 5-Column Responsive Product Grid (Laptop/Monitor) */}
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5'
              : 'grid grid-cols-1 md:grid-cols-2 gap-4'
          }
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.uniqueKey} product={product} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex items-center justify-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="w-8 h-8 rounded-[4px] flex items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>

          {[1, 2, 3, '...', 10].map((page, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => typeof page === 'number' && setCurrentPage(page)}
              className={`w-8 h-8 rounded-[4px] flex items-center justify-center transition-colors cursor-pointer ${
                currentPage === page
                  ? 'bg-[#FF6B57] text-white'
                  : 'text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(10, p + 1))}
            className="w-8 h-8 rounded-[4px] flex items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      </Container>
    </div>
  );
};

export default Products;
