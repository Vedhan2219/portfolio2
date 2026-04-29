import { type ReactNode } from 'react';

const CONTACT_CARDS = [
  { icon: 'phone', title: 'Call Me Here', info: '+1-2234-5678-9-0' },
  { icon: 'map', title: 'Visit Office', info: 'Miryalaguda, 508207' },
  { icon: 'email', title: 'Email Us At', info: 'vubbapallyvedhan@gmail.com' },
  { icon: 'globe', title: 'Website', info: 'http://yoursite.com' },
];

function ContactIcon({ icon }: { icon: string }) {
  const icons: Record<string, ReactNode> = {
    phone: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    map: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    email: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    globe: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  };
  return icons[icon] || null;
}

export default function Contact() {
  return (
    <section id="contact" className="py-[100px] bg-[#fdfaf7]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-[#6F4E37] font-semibold tracking-[3px] uppercase text-sm mb-4 block">Contact</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#313131] mb-6">Get In Touch</h2>
          <p className="text-[#666] max-w-[600px] mx-auto text-lg leading-relaxed">
            I'm always open to new opportunities, collaborations, or just a friendly chat. Feel free to reach out!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {CONTACT_CARDS.map((card, i) => (
            <div
              key={i}
              className="p-8 rounded-[30px] bg-white border border-[#6F4E37]/5 text-center transition-all duration-500 hover:border-[#6F4E37] hover:-translate-y-2 hover:shadow-2xl group cursor-pointer"
            >
              <div className="text-[#6F4E37] mb-6 flex justify-center group-hover:scale-110 transition-transform duration-500">
                <ContactIcon icon={card.icon} />
              </div>
              <h5 className="text-[#313131] font-bold text-lg mb-2">{card.title}</h5>
              <p className="text-[#777] text-sm font-medium">{card.info}</p>
            </div>
          ))}
        </div>

        {/* Contact Form & Map Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-[#6F4E37]/5">
            <h3 className="text-2xl font-bold mb-8 text-[#313131]">Send Me a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 rounded-2xl bg-[#fdfaf7] border border-transparent focus:border-[#6F4E37] focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-6 py-4 rounded-2xl bg-[#fdfaf7] border border-transparent focus:border-[#6F4E37] focus:outline-none transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-6 py-4 rounded-2xl bg-[#fdfaf7] border border-transparent focus:border-[#6F4E37] focus:outline-none transition-colors"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full px-6 py-4 rounded-2xl bg-[#fdfaf7] border border-transparent focus:border-[#6F4E37] focus:outline-none transition-colors resize-none"
              ></textarea>
              <button className="btn-gradient w-full py-5 rounded-2xl font-bold shadow-xl">
                Send Message
              </button>
            </form>
          </div>

          <div className="rounded-[40px] overflow-hidden shadow-2xl h-[500px] lg:h-auto min-h-[400px] border-8 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15250.47355184651!2d79.2559092!3d17.1423668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac4578b7b2b001%3A0x8c7c9c0b1b1b1b1b!2sMiryalaguda%2C%20Telangana%20508207!5e0!3m2!1sen!2sin!4v1714285200000!5m2!1sen!2sin"
              className="w-full h-full grayscale hover:grayscale-0 transition-all duration-1000"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Footer Area */}
        <div className="pt-20 border-t border-[#6F4E37]/10 text-center">
          <h3 className="text-3xl font-extrabold text-[#313131] tracking-tighter mb-8">
            VEDHANTH
          </h3>
          
          <div className="flex justify-center gap-6 mb-12">
            {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
              <a
                key={social}
                href="#"
                className="w-12 h-12 rounded-full bg-white border border-[#6F4E37]/10 flex items-center justify-center text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-md"
              >
                <i className={`fab fa-${social}`}></i>
              </a>
            ))}
          </div>

          <p className="text-[#999] text-sm">
            &copy; 2024 <span className="text-[#6F4E37] font-bold">Vedhanth.</span> All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
