import { useState } from 'react';

const PORTFOLIO_ITEMS = [
  { img: '/images/portfolio-1.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-2.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-3.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-4.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-5.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-6.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-7.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-8.jpg', title: 'Fusion Design' },
  { img: '/images/portfolio-9.jpg', title: 'Fusion Design' },
];

function PortfolioItem({ item }: { item: typeof PORTFOLIO_ITEMS[0] }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden rounded-[10px] cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-auto object-cover transition-transform duration-500"
          style={{
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />

        {/* Overlay */}
        <div
          className="absolute inset-0 transition-all duration-500 backdrop-blur-sm"
          style={{
            background: 'rgba(111, 78, 55, 0.85)',
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? 'scale(1)' : 'scale(0.8)',
          }}
        />
      </div>

      {/* Caption */}
      <div
        className="absolute bottom-0 left-0 right-0 text-center z-[33] transition-all duration-400"
        style={{
          opacity: isHovered ? 1 : 0,
          visibility: isHovered ? 'visible' : 'hidden',
          transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
        }}
      >
        <svg
          className="w-6 h-6 mx-auto mb-2 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
        <h2 className="text-white font-semibold text-lg capitalize">
          <a href="#" className="text-white hover:text-white">{item.title}</a>
        </h2>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-[100px] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <span className="text-gradient text-sm font-medium capitalize block mb-3">Portfolio</span>
          <h2 className="text-[36px] font-semibold text-[#313131] mb-4">My Portfolio</h2>
          <p className="text-[#777] max-w-[600px] mx-auto">
            Rearrange the entire color palette, making your site unique and beautiful. Theme using a wide selection
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <PortfolioItem key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
