import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Service', target: 'service' },
  { label: 'Portfolio', target: 'portfolio' },
  { label: 'Blog', target: 'blog' },
  { label: 'Contact', target: 'contact' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = NAV_ITEMS.map(item => {
        const el = document.getElementById(item.target);
        if (!el) return { id: item.target, top: 0 };
        const rect = el.getBoundingClientRect();
        return { id: item.target, top: Math.abs(rect.top) };
      });

      const closest = sections.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      setActiveSection(closest.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (target: string) => {
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isScrolled ? 'py-2 shadow-2xl' : 'py-4 shadow-lg'
      } backdrop-blur-md`}
      style={{
        background: 'linear-gradient(135deg, rgba(111, 78, 55, 0.95), rgba(61, 43, 31, 0.98))',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
            className="flex items-center gap-1 no-underline group"
          >
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="text-[#6F4E37] font-bold text-2xl">V</span>
            </div>
            <span className="text-white font-bold text-2xl tracking-wide font-poppins">
              edhanth
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-6 list-none m-0 p-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.target}>
                <a
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.target);
                  }}
                  className="relative py-1 text-white text-[16px] font-medium transition-all duration-300 hover:opacity-100"
                  style={{
                    opacity: activeSection === item.target ? 1 : 0.85,
                    textDecoration: 'none',
                    fontFamily: 'Poppins, sans-serif',
                  }}
                >
                  {item.label}
                  {activeSection === item.target && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => {
              const mobileMenu = document.getElementById('mobile-menu');
              if (mobileMenu) {
                mobileMenu.classList.toggle('hidden');
              }
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" className="hidden md:hidden" style={{ background: '#3D2B1F' }}>
        <ul className="px-4 pb-4 list-none m-0 p-0">
          {NAV_ITEMS.map((item) => (
            <li key={item.target}>
              <a
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.target);
                  document.getElementById('mobile-menu')?.classList.add('hidden');
                }}
                className="block py-2 text-white text-[15px] font-normal"
                style={{ textDecoration: 'none', fontFamily: 'Poppins, sans-serif' }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
