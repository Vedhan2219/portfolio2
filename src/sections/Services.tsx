import { useEffect, useRef, useState, type ReactNode } from 'react';

const SERVICES = [
  { icon: 'doc', title: 'Web Designer', desc: 'Here are many variations of passages of check Lorem Ipsum has been industry\'s standard dummy text' },
  { icon: 'chart', title: 'Flexible Layouts', desc: 'Here are many variations of passages of check Lorem Ipsum has been industry\'s standard dummy text' },
  { icon: 'hot', title: 'Content Writer', desc: 'Here are many variations of passages of check Lorem Ipsum has been industry\'s standard dummy text' },
  { icon: 'briefcase', title: 'SEO Marketing', desc: 'Here are many variations of passages of check Lorem Ipsum has been industry\'s standard dummy text' },
  { icon: 'rocket', title: 'IT Solutions', desc: 'Here are many variations of passages of check Lorem Ipsum has been industry\'s standard dummy text' },
  { icon: 'cast', title: 'Graphic Artist', desc: 'Here are many variations of passages of check Lorem Ipsum has been industry\'s standard dummy text' },
];

function ServiceIcon({ icon }: { icon: string }) {
  const icons: Record<string, ReactNode> = {
    doc: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    chart: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    hot: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    briefcase: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    rocket: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16 8l2-2" />
      </svg>
    ),
    cast: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  };
  return icons[icon] || null;
}

function MagneticCard({ service }: { service: typeof SERVICES[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [contentTransform, setContentTransform] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.sqrt((e.clientX - centerX) ** 2 + (e.clientY - centerY) ** 2);
      const radius = Math.max(rect.width, rect.height) * 0.8;

      if (dist < radius) {
        const force = (radius - dist) / radius;
        const offsetX = (e.clientX - centerX) * force * 0.3;
        const offsetY = (e.clientY - centerY) * force * 0.3;
        setTransform({ x: offsetX, y: offsetY });
        setContentTransform({ x: -offsetX * 0.5, y: -offsetY * 0.5 });
      }
    };

    const handleMouseLeave = () => {
      setTransform({ x: 0, y: 0 });
      setContentTransform({ x: 0, y: 0 });
      setIsHovered(false);
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    card.addEventListener('mouseenter', handleMouseEnter);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
      card.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative p-10 rounded-[30px] text-center cursor-pointer transition-all duration-500 overflow-hidden"
      style={{
        background: isHovered ? 'linear-gradient(135deg, #6F4E37, #3D2B1F)' : '#fff',
        boxShadow: isHovered ? '0 20px 40px rgba(61, 43, 31, 0.2)' : '0 0 25px rgba(0,0,0,0.05)',
        transform: `translate(${transform.x}px, ${transform.y}px)`,
        border: isHovered ? '1px solid rgba(255,255,255,0.1)' : '1px solid #f0f0f0',
      }}
    >
      <div
        style={{
          transform: `translate(${contentTransform.x}px, ${contentTransform.y}px)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        <div 
          className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 ${
            isHovered ? 'bg-white text-[#6F4E37]' : 'bg-[#6F4E37]/5 text-[#6F4E37]'
          }`}
        >
          <ServiceIcon icon={service.icon} />
        </div>
        <h3
          className={`text-[22px] font-bold mb-4 transition-colors duration-400 ${
            isHovered ? 'text-white' : 'text-[#313131]'
          }`}
        >
          {service.title}
        </h3>
        <p
          className={`text-sm leading-relaxed transition-colors duration-400 ${
            isHovered ? 'text-white/80' : 'text-[#777]'
          }`}
        >
          {service.desc}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="service" className="py-[100px] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-[#6F4E37] font-semibold tracking-[3px] uppercase text-sm mb-4 block">Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#313131] mb-6">What I Provide</h2>
          <p className="text-[#777] max-w-[600px] mx-auto text-lg">
            Delivering high-quality digital solutions tailored to your specific needs and business goals.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES.map((service, i) => (
            <MagneticCard key={i} service={service} />
          ))}
        </div>

        {/* Video Section */}
        <div className="relative rounded-[40px] overflow-hidden group shadow-2xl">
          <div
            className="relative min-h-[400px] flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url('/images/video-bg.jpg')` }}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500" />
            
            <button
              className="relative z-10 w-24 h-24 rounded-full bg-white text-[#6F4E37] flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-500"
              onClick={() => window.open('https://www.youtube.com/embed/7e90gBu4pas?autoplay=1', '_blank')}
            >
              <svg className="w-10 h-10 ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              
              <div className="absolute -inset-4 rounded-full bg-white/20 animate-ping" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
