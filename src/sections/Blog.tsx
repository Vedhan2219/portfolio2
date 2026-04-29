import { useState } from 'react';

const BLOG_ITEMS = [
  { img: '/images/blog-1.jpg', title: 'Build Your Website Into Design Automatically', cat1: 'Branding', cat2: 'Fusion' },
  { img: '/images/blog-3.jpg', title: 'Build Your Website Into Design Automatically', cat1: 'Branding', cat2: 'Fusion' },
  { img: '/images/blog-6.jpg', title: 'Build Your Website Into Design Automatically', cat1: 'Branding', cat2: 'Fusion' },
  { img: '/images/blog-4.jpg', title: 'Build Your Website Into Design Automatically', cat1: 'Branding', cat2: 'Fusion' },
  { img: '/images/blog-5.jpg', title: 'Build Your Website Into Design Automatically', cat1: 'Branding', cat2: 'Fusion' },
  { img: '/images/blog-2.jpg', title: 'Build Your Website Into Design Automatically', cat1: 'Branding', cat2: 'Fusion' },
];

function BlogCard({ item }: { item: typeof BLOG_ITEMS[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-[10px] cursor-pointer mb-8"
      style={{ minHeight: '280px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        />
      </div>

      {/* Overlay */}
      <div
        className="absolute inset-0 transition-all duration-400 backdrop-blur-sm"
        style={{
          background: isHovered
            ? 'linear-gradient(135deg, rgba(111, 78, 55, 0.85), rgba(61, 43, 31, 0.85))'
            : 'rgba(0, 0, 0, 0.4)',
        }}
      />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-[2] text-center">
        {/* Category tags */}
        <div className="flex items-center justify-center gap-4 mb-3 text-white/80 text-sm">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
            </svg>
            <a href="#" className="text-white/80 hover:text-white">{item.cat1}</a>
            <span>,</span>
            <a href="#" className="text-white/80 hover:text-white">{item.cat2}</a>
          </span>
        </div>

        <h2 className="text-white text-lg font-semibold capitalize leading-snug mb-3">
          <a href="#" className="text-white hover:text-white">{item.title}</a>
        </h2>

        <p className="text-white/80 text-sm mb-4">
          Rearrange the entire color palette, making your site unique and beautiful.
        </p>

        <span className="flex items-center justify-center gap-1 text-white/80 text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <a href="#" className="text-white/80 hover:text-white">by admin</a>
        </span>
      </div>
    </div>
  );
}

export default function Blog() {
  return (
    <section id="blog" className="py-[100px] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <span className="text-gradient text-sm font-medium capitalize block mb-3">Blogs</span>
          <h2 className="text-[36px] font-semibold text-[#313131] mb-4">Latest Posts</h2>
          <p className="text-[#777] max-w-[600px] mx-auto">
            Rearrange the entire color palette, making your site unique and beautiful. Theme using a wide selection
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_ITEMS.map((item, i) => (
            <BlogCard key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
