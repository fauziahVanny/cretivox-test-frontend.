'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const photosRef = useRef(null);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState('');

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power4.out' }
    );

    const photos = photosRef.current.children;
    gsap.fromTo(
      photos,
      { opacity: 0, scale: 0.8, y: 100 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        stagger: 0.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: photosRef.current,
          start: 'top 80%', 
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginStatus('Connecting...');

    try {
      const response = await fetch('https://dummyjson.com/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setLoginStatus('Login Success! Welcome to my space.');
      } else {
        setLoginStatus(`Failed: ${data.message || 'Check your credentials'}`);
      }
    } catch (error) {
      setLoginStatus('Error connecting to the API.');
      console.error(error);
    }
  };

  return (
    <main ref={containerRef} className="min-h-screen bg-slate-950 text-white font-sans selection:bg-fuchsia-500 selection:text-white relative">
      
      <section className="h-screen flex flex-col justify-center items-center px-6 text-center bg-gradient-to-b from-slate-900 via-neutral-950 to-slate-950 relative overflow-hidden">
     
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-fuchsia-600/15 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-800/15 rounded-full blur-[120px] pointer-events-none"></div>

        <div ref={textRef} className="max-w-3xl space-y-6 relative z-10">
          <p className="text-fuchsia-400 font-mono tracking-widest uppercase text-sm">Cretivox Internship Experience</p>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-fuchsia-300">
            Fauziah Vanny Habibah
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 leading-relaxed max-w-2xl mx-auto">
           Mahasiswi IT yang melihat front-end sebagai kanvas digital. Menggabungkan ketelitian layaknya seni visual dengan logika pemrograman yang solid, untuk meracik website yang nggak cuma rapi, tapi juga interaktif, smooth, dan punya taste.
          </p>
          <div className="pt-4">
            <span className="text-fuchsia-500/70 text-sm animate-bounce block">Scroll Down to Explore ↓</span>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-gradient-to-b from-slate-950 via-neutral-950 to-slate-950 relative overflow-hidden border-t border-neutral-900/40">
        <div className="absolute top-1/4 left-[-10%] w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[600px] h-[600px] bg-fuchsia-900/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 text-left w-full">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Crafting <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-indigo-300 to-slate-200">
                Experiences,
              </span> <br />
              Not Just Code.
            </h2>
            <div className="h-[2px] w-16 bg-gradient-to-r from-fuchsia-500 via-emerald-600 to-transparent mt-6"></div>
          </div>

          <div className="lg:col-span-7 space-y-10 text-left">
            <p className="text-neutral-300 text-base md:text-lg leading-relaxed font-normal border-l-2 border-fuchsia-500/30 pl-4">
            Jujur aja, sebagai anak IT yang praktis, ngoding dari nol tanpa bantuan itu fiksi. Daripada buang waktu pusing sendirian, gue lebih milih kolaborasi bareng AI tools sebagai pusat bantuan, biar bisa fokus nyelarasin logika baris kode dan estetika visualnya secara maksimal.
            </p>
            <div className="space-y-8 pt-4">
              
              <div className="group border-b border-neutral-900 pb-6 transition-colors duration-300 hover:border-fuchsia-500/30">
                <p className="text-sm text-neutral-400 leading-relaxed">
                 Fokus ngeksplorasi pembuatan aplikasi Android via Kotlin. Di sini gue biasa nge-tren diri buat nyusun tata letak antarmuka yang nggak cuma rapi secara visual, tapi juga berfungsi dengan bener di tangan pengguna.
                </p>
              </div>

              <div className="group border-b border-neutral-900 pb-6 transition-colors duration-300 hover:border-emerald-500/30">
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Nyoba hal baru dengan mengabungkan komponen elektronik dan sistem digital. Fokus gue di sini adalah nyiptain visualisasi data yang presisi, biar info yang ditampilin bener-bener akurat dan nggak ngebingungin.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      <section className="min-h-screen flex flex-col justify-center items-center py-20 px-6 bg-gradient-to-b from-slate-950 via-emerald-950/20 to-neutral-950 relative">
        <div className="max-w-5xl w-full space-y-16 relative z-10">
          
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-emerald-400 tracking-tight">
              The Three Sides of Me
            </h2>
            <div className="h-[2px] w-12 bg-emerald-500 mx-auto mt-4"></div>
          </div>

          <div ref={photosRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="aspect-[9/16] w-full bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800/60 shadow-2xl relative group">
              <img 
                src="/images/fierce-kiri.jpg" 
                alt="Fierce Sisi Kiri" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="aspect-[9/16] w-full bg-neutral-900 rounded-2xl overflow-hidden border border-fuchsia-500/30 shadow-[0_0_40px_rgba(192,38,211,0.15)] relative group">
              <img 
                src="/images/fierce-depan.jpg" 
                alt="Fierce Sisi Depan" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="aspect-[9/16] w-full bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800/60 shadow-2xl relative group">
              <img 
                src="/images/fierce-kanan.jpg" 
                alt="Fierce Sisi Kanan" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
              <h3 className="block text-xs font-mono uppercase text-fuchsia-300/60 mb-1">*not too fierce yaaw</h3>
          </div>
        </div>
      </section>

      <section className="h-screen flex flex-col justify-center items-center py-20 px-6 bg-gradient-to-b from-neutral-950 via-slate-950 to-fuchsia-950/30 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-md w-full bg-neutral-900/50 backdrop-blur-xl p-8 rounded-2xl border border-fuchsia-500/10 space-y-6 shadow-2xl relative z-10 mb-16">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-white">ACCESS HERE</h3>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-fuchsia-300/60 mb-1">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-all text-white placeholder-neutral-700"
                placeholder="Masukkan username"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-fuchsia-300/60 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-500 transition-all text-white placeholder-neutral-700"
                placeholder="••••••••"
                required
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-fuchsia-600/20 text-sm active:scale-[0.98]"
            >
              Test Authentication
            </button>
          </form>

          {loginStatus && (
            <div className="p-3 bg-neutral-950 rounded-xl border border-fuchsia-500/20 text-center text-xs font-mono text-fuchsia-300 backdrop-blur-sm">
              {loginStatus}
            </div>
          )}
        </div>

        <div className="absolute bottom-8 left-0 w-full text-center z-20 px-4">
          <p className="text-xs font-mono tracking-widest text-neutral-500 uppercase">
            fzvnyh | cretivox internship experience | 2026
          </p>
        </div>
      </section>

    </main>
  );
}