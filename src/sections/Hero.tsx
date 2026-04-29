import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (blob1Ref.current && blob2Ref.current) {
      gsap.to(blob1Ref.current, {
        x: '30%',
        y: '20%',
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'none',
      });
      gsap.to(blob2Ref.current, {
        x: '-20%',
        y: '-30%',
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'none',
      });
    }
  }, []);

  const BlobStyles = {
    blob1: {
      background: 'linear-gradient(135deg, rgba(111, 78, 55, 0.2) 0%, rgba(166, 123, 91, 0.1) 100%)',
      filter: 'blur(80px)',
    },
    blob2: {
      background: 'linear-gradient(135deg, rgba(166, 123, 91, 0.2) 0%, rgba(111, 78, 55, 0.1) 100%)',
      filter: 'blur(100px)',
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#fdfaf7]">
      {/* Dynamic Background Elements */}
      <div 
        ref={blob1Ref} 
        className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full opacity-60 pointer-events-none" 
        style={BlobStyles.blob1} 
      />
      <div 
        ref={blob2Ref} 
        className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] rounded-full opacity-50 pointer-events-none" 
        style={BlobStyles.blob2} 
      />
      
      {/* Animated Accents */}
      <div className="absolute top-[20%] right-[10%] w-32 h-32 border-2 border-[#6F4E37]/10 rounded-full animate-spin-slow pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-48 h-48 border border-[#A67B5B]/10 rounded-full animate-reverse-spin pointer-events-none" />
      
      {/* Decorative Dots */}
      <div className="absolute top-[15%] left-[10%] opacity-20">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="2" cy="2" r="2" fill="#6F4E37" />
          <circle cx="22" cy="2" r="2" fill="#6F4E37" />
          <circle cx="42" cy="2" r="2" fill="#6F4E37" />
          <circle cx="2" cy="22" r="2" fill="#6F4E37" />
          <circle cx="22" cy="22" r="2" fill="#6F4E37" />
          <circle cx="42" cy="22" r="2" fill="#6F4E37" />
        </svg>
      </div>

      <div className="relative z-[2] w-full max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 min-h-[calc(100dvh-80px)]">
          {/* Left - Photo */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start order-2 md:order-1">
            <div className="relative">
              <img
                src="/images/hero-photo.png"
                alt="Vedhanth"
                className="max-h-[50vh] md:max-h-[70vh] w-auto object-contain z-10"
                style={{
                  mixBlendMode: 'multiply',
                }}
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="w-full md:w-1/2 text-center md:text-left order-1 md:order-2">
            <span className="inline-block text-[#6F4E37] font-semibold tracking-[4px] uppercase mb-4 text-sm sm:text-base">
              CSE Student & Developer
            </span>
            <h1
              className="text-[#313131] text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
              style={{
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              Hello, I'm Vedhanth
            </h1>

            <p
              className="text-[#666] text-lg sm:text-xl mb-10 max-w-[500px] leading-relaxed"
              style={{
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              Building the future through code. Transforming ideas into beautiful, functional digital experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#portfolio"
                className="btn-gradient px-8 py-4 rounded-full text-white font-bold transition-all duration-300 hover:scale-105 shadow-lg"
                style={{
                  boxShadow: '0 10px 25px -5px rgba(111, 78, 55, 0.4)',
                }}
              >
                View My Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
