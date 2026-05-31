"use client";

import React, { useState, useEffect } from 'react';

export default function Portfolio() {
  // สร้าง State เก็บค่าว่าปัจจุบันผู้ใช้กำลังดู Section ไหนอยู่ (ค่าเริ่มต้นคือ home)
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // ใช้ IntersectionObserver ตรวจจับว่า Section ไหนกำลังแสดงอยู่บนจอ
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 } // ทำงานเมื่อเห็น Section นั้นๆ เกิน 50% ของจอ
    );

    // เลือกแท็ก section ทั้งหมดในหน้ามาเฝ้าดู
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#050816] text-white font-sans relative overflow-hidden min-h-screen selection:bg-purple-500/30">
      
      {/* --- Background Effects --- */}
      <div className="absolute top-[-10%] left-[5%] w-[400px] h-[400px] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-blue-500/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[300px] h-[300px] bg-indigo-600/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>

      {/* --- Floating Left Sidebar (มี Active State แล้ว) --- */}
      <aside className="fixed left-0 top-0 h-full w-16 bg-white/5 backdrop-blur-md border-r border-white/10 flex flex-col items-center justify-center space-y-8 z-50 rounded-r-3xl hidden md:flex">
        
        {/* Item 1: Home (สี่เหลี่ยม) */}
        <a href="#home" className={`w-5 h-5 rounded-sm cursor-pointer transition-all duration-300 ${activeSection === 'home' ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-110' : 'bg-white/30 hover:bg-white/60'}`}></a>
        
        {/* Item 2: About (วงกลม) */}
        <a href="#about" className={`w-5 h-5 rounded-full cursor-pointer transition-all duration-300 ${activeSection === 'about' ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-110' : 'bg-white/30 hover:bg-white/60'}`}></a>
        
        {/* Item 3: Work (สี่เหลี่ยมซ้อน) */}
        <a href="#work" className={`w-6 h-6 p-1 rounded-md flex items-center justify-center cursor-pointer transition-all duration-300 ${activeSection === 'work' ? 'bg-white/30 scale-110' : 'bg-white/10 hover:bg-white/20'}`}>
           <div className={`w-4 h-4 rounded-sm transition-all duration-300 ${activeSection === 'work' ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]' : 'bg-white/40'}`}></div>
        </a>
        
        {/* Item 4: Contact (สี่เหลี่ยม) */}
        <a href="#contact" className={`w-5 h-5 rounded-sm cursor-pointer transition-all duration-300 ${activeSection === 'contact' ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-110' : 'bg-white/30 hover:bg-white/60'}`}></a>
        
        {/* Item 5: Extra (วงกลม) สำหรับ Footer หรือหน้าอื่นๆ ถ้ามี */}
        <a href="#footer" className={`w-5 h-5 rounded-full cursor-pointer transition-all duration-300 ${activeSection === 'footer' ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-110' : 'bg-white/30 hover:bg-white/60'}`}></a>

      </aside>

      {/* --- Top Navbar --- */}
      <nav className="fixed top-0 w-full flex justify-center items-center space-x-12 p-6 text-sm font-medium z-40 bg-[#050816]/80 backdrop-blur-md border-b border-white/5">
        <a href="#home" className={`transition-colors duration-300 ${activeSection === 'home' ? 'text-purple-400 font-bold' : 'text-white hover:text-purple-300'}`}>Home</a>
        <a href="#about" className={`transition-colors duration-300 ${activeSection === 'about' ? 'text-purple-400 font-bold' : 'text-white hover:text-purple-300'}`}>About me</a>
        <div className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500 w-10 h-10 flex items-center justify-center border-2 border-purple-500/30 rounded-full">
          S
        </div>
        <a href="#work" className={`transition-colors duration-300 ${activeSection === 'work' ? 'text-purple-400 font-bold' : 'text-white hover:text-purple-300'}`}>Work</a>
        <a href="#contact" className={`transition-colors duration-300 ${activeSection === 'contact' ? 'text-purple-400 font-bold' : 'text-white hover:text-purple-300'}`}>Contact</a>
      </nav>

      {/* ==================== MAIN CONTENT ==================== */}
      <main className="pl-0 md:pl-16">

        {/* 1. Hero Section */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center relative pt-20 px-4">
          <div className="text-center z-10 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 text-white">
              Creative UI Designer <br/>
              Sourasith Phomhome <br/>
              Based in Montreal
            </h1>
            <div className="flex justify-center space-x-6 mt-10">
              <button className="px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition backdrop-blur-sm text-white">
                Hire me
              </button>
              <button className="px-8 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition shadow-[0_0_20px_rgba(168,85,247,0.4)] text-white">
                Download CV
              </button>
            </div>
          </div>
        </section>

        {/* 2. About Me Section */}
        <section id="about" className="min-h-screen flex items-center justify-center relative py-20 px-4">
          <div className="relative w-full max-w-5xl flex flex-col md:flex-row items-center justify-center">
            <div className="absolute w-[400px] h-[400px] bg-gradient-to-br from-purple-600 to-blue-600 rounded-full opacity-80 blur-md -z-10"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-10 z-10 bg-[#0a0f25]/40 p-10 rounded-3xl backdrop-blur-sm border border-white/5">
              <div className="w-48 h-64 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">Character Image</span>
              </div>
              
              <div className="max-w-lg text-white">
                <h2 className="text-3xl font-bold mb-4">About me</h2>
                <p className="leading-relaxed mb-4 text-sm md:text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                </p>
                <p className="leading-relaxed text-sm md:text-base">
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. <span className="font-bold cursor-pointer hover:text-purple-400">...read more</span>
                </p>
              </div>

              <div className="w-24 h-32 bg-gradient-to-t from-blue-500 to-green-400 rounded-lg opacity-80 animate-bounce flex-shrink-0 hidden md:block"></div>
            </div>
          </div>
        </section>

        {/* 3. My Recent Work Section */}
        <section id="work" className="min-h-screen flex flex-col items-center justify-center py-20 px-4 relative">
          <h2 className="text-3xl font-bold mb-16 z-10 text-white">My recent work</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 z-10 w-full max-w-6xl">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 w-full md:w-1/3 h-64 flex flex-col justify-end relative overflow-hidden group hover:bg-white/10 transition">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-0"></div>
              <div className="z-10 text-center font-bold text-lg pb-2 text-white">Designs</div>
            </div>

            <div className="bg-white/10 border border-white/20 rounded-2xl p-4 w-full md:w-5/12 h-80 flex flex-col justify-end relative overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.3)] transform scale-105 z-20">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1e293b]/90 z-0"></div>
              <div className="z-10 text-center font-bold text-xl pb-4 text-white">UI Designs</div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 w-full md:w-1/3 h-64 flex flex-col justify-end relative overflow-hidden group hover:bg-white/10 transition">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-0"></div>
              <div className="z-10 text-center font-bold text-lg pb-2 text-white">Mockups</div>
            </div>
          </div>
        </section>

        {/* 4. Contact Section */}
        <section id="contact" className="min-h-screen flex items-center justify-center py-20 px-4 relative">
          <div className="absolute top-10 left-[20%] w-32 h-48 bg-white/10 rounded-lg hidden lg:block z-20">
             <div className="w-full h-full flex items-center justify-center text-xs text-center text-white px-2">Character <br/> (Absolute pos)</div>
          </div>

          <div className="w-full max-w-5xl bg-[#131b3e]/60 backdrop-blur-xl border border-white/10 rounded-[40px] p-12 flex flex-col md:flex-row gap-16 shadow-2xl z-10 text-white">
            <div className="flex-1 pt-8">
              <h2 className="text-3xl font-bold mb-6">Get in touch</h2>
              <p className="text-sm leading-relaxed mb-10">
                I'm very approachable and would love to speak to you. Feel free to call, send me an email. Follow me in social media or simply complete the enquiry form.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">📞</div>
                  <span className="text-sm">1-514-456-2753</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">✉️</div>
                  <span className="text-sm">Soul2@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-5">
              <h3 className="text-xl font-bold mb-4">Send me a message</h3>
              <input type="text" placeholder="Name" className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white focus:outline-none focus:border-purple-500 transition" />
              <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white focus:outline-none focus:border-purple-500 transition" />
              <input type="text" placeholder="Subject" className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white focus:outline-none focus:border-purple-500 transition" />
              <textarea placeholder="Your message" rows={4} className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white focus:outline-none focus:border-purple-500 transition resize-none"></textarea>
              <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition font-medium text-sm text-white shadow-lg">
                Send message
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* ==================== FOOTER ==================== */}
      <footer id="footer" className="w-full relative z-10 pt-20 pb-10 px-6 md:pl-16 border-t border-white/5 bg-[#050816]">
        <div className="absolute left-10 bottom-20 w-32 h-32 bg-purple-400/20 rounded-full blur-xl hidden md:block"></div>
        <div className="absolute left-16 bottom-24 w-24 h-24 border-2 border-purple-300/30 rounded-full transform -rotate-12 hidden md:block"></div>

        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm font-medium mb-10">
            <a href="#home" className="flex items-center gap-2 text-white hover:text-purple-400 transition">
              <span className="text-white">🏠</span> Home
            </a>
            <a href="#about" className="flex items-center gap-2 text-white hover:text-purple-400 transition">
              <span className="text-white">👤</span> About me
            </a>
            <a href="#work" className="flex items-center gap-2 text-white hover:text-purple-400 transition">
              <span className="text-white">💼</span> Work
            </a>
            <a href="#contact" className="flex items-center gap-2 text-white hover:text-purple-400 transition">
              <span className="text-white">📞</span> Contact
            </a>
          </div>

          <div className="flex justify-center gap-4 mb-12">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-purple-500 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition">IG</div>
            <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition">TW</div>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition">IN</div>
            <div className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition">FB</div>
            <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition">YT</div>
          </div>

          <div className="w-full border-t border-white/10 pt-6 flex justify-end">
            <p className="text-xs text-white">Terms of Service - Privacy Policy</p>
          </div>
        </div>
      </footer>

    </div>
  );
}