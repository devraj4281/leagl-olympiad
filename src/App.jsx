import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Ticker from './components/Ticker';
import Leaderboard from './components/Leaderboard';
import MediaGrid from './components/MediaGrid';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-[var(--gold)] selection:text-black">
      <Navbar />
      <main>
        <HeroSection />
        <Ticker />
        <Leaderboard />
        <MediaGrid />
      </main>
      
      <footer className="bg-black text-gray-500 py-16 px-6 lg:px-24 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="font-bold text-3xl tracking-tight text-white group cursor-pointer hover:text-[var(--gold)] transition-colors">
            Legal<span className="font-light">Olympiad</span>
          </div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-[var(--gold)] transition-colors">About Us</a>
            <a href="#" className="hover:text-[var(--gold)] transition-colors">Rankings</a>
            <a href="#" className="hover:text-[var(--gold)] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[var(--gold)] transition-colors">Terms</a>
          </div>
          <div className="text-sm font-light tracking-wide">
            &copy; {new Date().getFullYear()} Olympiad. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
