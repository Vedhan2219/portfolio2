import { useEffect, useRef, useState } from 'react';

const ABOUT_INFO = [
  { label: 'Name', value: 'Vedhanth' },
  { label: 'Date of birth', value: 'March 11, 2004' },
  { label: 'Address', value: 'Miryalaguda' },
  { label: 'Zip code', value: '508207' },
  { label: 'Email', value: 'vubbapallyvedhan@gmail.com' },
  { label: 'Phone', value: '+1-2234-5678-9-0' },
];

const EDUCATION = [
  { 
    date: '2021-2025', 
    title: 'B.Tech in Computer Science Engineering', 
    desc: 'Currently pursuing my Bachelor of Technology at Pallavi Engineering College. Focused on core computer science principles, software engineering, and modern web technologies.' 
  },
  { 
    date: '2019-2021', 
    title: 'Intermediate (MPC)', 
    desc: 'Completed my Junior College education at Narayana Junior College with a strong focus on Mathematics, Physics, and Chemistry.' 
  },
];

const EXPERIENCE = [
  { 
    date: '2023 - Present', 
    title: 'Freelance Web Developer', 
    desc: 'Actively working on various web projects, specializing in creating modern, responsive user interfaces and learning new full-stack technologies.' 
  },
];

const SKILLS = [
  { name: 'WordPress', level: 90 },
  { name: 'jQuery', level: 85 },
  { name: 'Photoshop', level: 95 },
  { name: 'HTML5', level: 90 },
  { name: 'SEO', level: 70 },
  { name: 'CSS3', level: 80 },
];

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-[100px] bg-[#fdfaf7] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#6F4E37]/5 rounded-full blur-[100px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#A67B5B]/5 rounded-full blur-[80px] -ml-48 -mb-48" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Row: Photo + About Info */}
        <div className="flex flex-col lg:flex-row gap-16 mb-24 items-center">
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#6F4E37] to-[#A67B5B] rounded-[40px] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative rounded-[30px] overflow-hidden shadow-2xl border-4 border-white/80 backdrop-blur-sm">
                <img
                  src="/images/about.jpg"
                  alt="About Me"
                  className="max-h-[500px] w-auto object-contain"
                  style={{ mixBlendMode: 'multiply' }}
                />
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="mb-8">
              <span className="text-[#6F4E37] font-semibold tracking-[3px] uppercase text-sm mb-4 block">About Me</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#313131]">Vedhanth</h2>
              <p className="text-[#666] text-lg leading-relaxed mb-8">
                A passionate Computer Science student and web developer dedicated to building elegant solutions. I combine technical expertise with a keen eye for design to create impactful digital experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {ABOUT_INFO.map((item, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-[#313131] font-bold text-sm uppercase tracking-wider mb-1">{item.label} :</span>
                  <span className="text-[#666]">{item.value}</span>
                </div>
              ))}
            </div>

            <a href="/cv.pdf" className="btn-gradient shadow-xl">
              Download My CV
            </a>
          </div>
        </div>

        {/* Education & Experience Row (Moved Up) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h3 className="text-2xl font-bold mb-10 flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl bg-[#6F4E37] flex items-center justify-center text-white shadow-lg shadow-[#6F4E37]/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </span>
              My Education
            </h3>
            <div className="space-y-12 border-l-2 border-[#6F4E37]/10 pl-10 ml-6">
              {EDUCATION.map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[49px] top-0 w-4 h-4 rounded-full bg-[#6F4E37] border-4 border-[#fdfaf7] shadow-md" />
                  <span className="text-[#6F4E37] font-bold text-sm mb-2 block">{item.date}</span>
                  <h4 className="text-xl font-bold mb-3 text-[#313131]">{item.title}</h4>
                  <p className="text-[#666] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-10 flex items-center gap-4">
              <span className="w-12 h-12 rounded-2xl bg-[#6F4E37] flex items-center justify-center text-white shadow-lg shadow-[#6F4E37]/30">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              My Experience
            </h3>
            <div className="space-y-12 border-l-2 border-[#6F4E37]/10 pl-10 ml-6">
              {EXPERIENCE.map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[49px] top-0 w-4 h-4 rounded-full bg-[#6F4E37] border-4 border-[#fdfaf7] shadow-md" />
                  <span className="text-[#6F4E37] font-bold text-sm mb-2 block">{item.date}</span>
                  <h4 className="text-xl font-bold mb-3 text-[#313131]">{item.title}</h4>
                  <p className="text-[#666] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills & Stats Row (Moved Down) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-8 text-[#313131]">Professional Skills</h3>
            <div className="space-y-6">
              {SKILLS.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-[#313131]">{skill.name}</span>
                    <span className="text-[#6F4E37] font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#6F4E37]/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: isVisible ? `${skill.level}%` : '0%',
                        background: 'linear-gradient(90deg, #6F4E37, #A67B5B)'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-[30px] shadow-xl border border-[#6F4E37]/5 flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <span className="text-4xl font-bold text-[#6F4E37] mb-2">4+</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#999]">Years Experience</span>
            </div>
            <div className="bg-white p-8 rounded-[30px] shadow-xl border border-[#6F4E37]/5 flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <span className="text-4xl font-bold text-[#6F4E37] mb-2">150+</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#999]">Projects Done</span>
            </div>
            <div className="bg-white p-8 rounded-[30px] shadow-xl border border-[#6F4E37]/5 flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <span className="text-4xl font-bold text-[#6F4E37] mb-2">50+</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#999]">Happy Clients</span>
            </div>
            <div className="bg-white p-8 rounded-[30px] shadow-xl border border-[#6F4E37]/5 flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-300">
              <span className="text-4xl font-bold text-[#6F4E37] mb-2">12+</span>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#999]">Awards Won</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
