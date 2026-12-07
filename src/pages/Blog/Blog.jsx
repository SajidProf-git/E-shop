import React, { useState } from 'react';
import { FiSearch, FiUser, FiClock, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Container from '../../components/common/Container';
import BreadCrumb from '../../components/common/Breadcrumb/BreadCrumb';
import { blogPosts } from '../../data/posts';

// ============================================================================
// BLOG PAGE (10_Blog)
// ============================================================================
const Blog = () => {
  const [search, setSearch] = useState('');

  const filteredPosts = blogPosts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-8 sm:py-10 bg-white">
      <Container>
        {/* Hero Header Card */}
        <div className="bg-[#F4F4F4] rounded-xl px-6 sm:px-12 py-10 sm:py-14 mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">
            Tech Talk Blog
          </h1>
          <BreadCrumb items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Coral Blog Search Box */}
            <div className="bg-[#FF6B57] rounded-xl p-5 text-white">
              <h3 className="text-sm font-bold mb-3">Blog Search</h3>
              <div className="flex items-center bg-white rounded-[4px] px-3 py-2">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search Article .."
                  className="w-full text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
                />
                <FiSearch className="w-4 h-4 text-neutral-500 shrink-0" />
              </div>
            </div>

            {/* Dark Categories Box */}
            <div className="bg-[#2B2B2B] rounded-xl p-6 text-white">
              <h3 className="text-sm font-bold mb-4">Categories</h3>
              <ul className="divide-y divide-white/10 text-xs text-neutral-300">
                {[
                  'Tech News',
                  'Product Reviews',
                  'How-To Guides',
                  'Lifestyle',
                  'Emerging Technologies',
                ].map((cat) => (
                  <li key={cat} className="py-2.5 hover:text-white cursor-pointer">
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags Box */}
            <div className="bg-[#F4F4F4] rounded-xl p-6">
              <h3 className="text-sm font-bold text-neutral-900 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Tech',
                  'Trends',
                  'Innovation',
                  'Tips',
                  'Gadget',
                  'Guide',
                  'Smart Home',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="bg-white border border-neutral-200 px-3 py-1 rounded-[4px] text-[11px] font-medium text-neutral-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div>
              <h3 className="text-sm font-bold text-neutral-900 pb-2 mb-4 border-b-2 border-[#FF6B57] inline-block">
                Recent Posts
              </h3>
              <div className="space-y-4">
                {blogPosts.slice(0, 2).map((post) => (
                  <div key={post.id} className="group cursor-pointer">
                    <div className="rounded-lg overflow-hidden bg-neutral-200 aspect-[16/9] mb-2">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-[#FF6B57]">
                      {post.title}
                    </h4>
                    <span className="text-[11px] text-neutral-400">{post.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right 2-Column Article Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-neutral-100 hover:shadow-md rounded-xl p-3.5 transition-all"
                >
                  <div className="relative rounded-lg overflow-hidden bg-neutral-200 aspect-[16/10] mb-3.5">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute top-3 left-3 bg-[#FF6B57] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-[3px]">
                      {post.tag}
                    </span>
                  </div>

                  <h2 className="text-sm font-bold text-neutral-900 group-hover:text-[#FF6B57] transition-colors mb-2 line-clamp-2">
                    {post.title}
                  </h2>

                  <div className="flex items-center gap-4 text-[11px] text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <FiUser className="w-3 h-3" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FiClock className="w-3 h-3" />
                      {post.date}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex items-center justify-center gap-2 text-xs font-semibold">
              <button type="button" className="w-8 h-8 flex items-center justify-center text-neutral-500">
                <FiChevronLeft />
              </button>
              {[1, 2, 3, '...', 10].map((p, i) => (
                <span
                  key={i}
                  className={`w-8 h-8 rounded-[4px] flex items-center justify-center ${
                    p === 3 ? 'bg-[#FF6B57] text-white' : 'text-neutral-700'
                  }`}
                >
                  {p}
                </span>
              ))}
              <button type="button" className="w-8 h-8 flex items-center justify-center text-neutral-500">
                <FiChevronRight />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Blog;
