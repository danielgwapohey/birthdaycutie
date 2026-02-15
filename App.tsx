
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import AILetterGenerator from './components/AILetterGenerator';
import MemoryGallery from './components/MemoryGallery';
import Timeline from './components/Timeline';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOCKED);
  const [confetti, setConfetti] = useState<boolean>(false);

  const handleUnlock = () => {
    setAppState(AppState.UNLOCKED);
    setConfetti(true);
  };

  // Simple background music effect simulation
  useEffect(() => {
    if (appState === AppState.UNLOCKED) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [appState]);

  if (appState === AppState.LOCKED) {
    return (
      <div className="min-h-screen bg-[#fff9f9] flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full space-y-8 bg-white/50 backdrop-blur-md p-10 rounded-3xl shadow-xl border border-pink-100">
          <div className="relative w-24 h-24 mx-auto mb-6">
             <div className="absolute inset-0 bg-pink-200 rounded-full animate-ping opacity-25"></div>
             <div className="relative z-10 w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center text-4xl">
               💖
             </div>
          </div>
          <h1 className="text-4xl font-serif-elegant font-bold text-pink-600">Private Surprise</h1>
          <p className="text-gray-600 italic">"Some secrets are only meant for the heart to hold."</p>
          <button
            onClick={handleUnlock}
            className="w-full py-4 px-8 bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-full font-bold shadow-lg transform transition hover:scale-105 active:scale-95 focus:outline-none"
          >
            Open Your Present
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#fff9f9] selection:bg-pink-100 overflow-x-hidden">
      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-20 left-10 text-pink-200/50 text-6xl floating" style={{ animationDelay: '0s' }}>🌸</div>
        <div className="absolute top-1/4 right-20 text-rose-200/50 text-7xl floating" style={{ animationDelay: '2s' }}>✨</div>
        <div className="absolute bottom-40 left-1/3 text-pink-100/50 text-5xl floating" style={{ animationDelay: '4s' }}>🤍</div>
        <div className="absolute top-1/2 left-20 text-rose-100/40 text-8xl floating" style={{ animationDelay: '1s' }}>💖</div>
      </div>

      <main className="relative z-10">
        <Hero />
        
        <div className="max-w-6xl mx-auto px-6 space-y-32 py-20">
          <section id="ai-letter">
            <AILetterGenerator />
          </section>

          <section id="gallery">
            <MemoryGallery />
          </section>

          <section id="timeline">
            <Timeline />
          </section>

          <footer className="text-center py-20">
            <p className="font-serif-elegant text-2xl text-pink-700 italic">
              "To many more years of magic, together."
            </p>
            <p className="mt-4 text-gray-400 text-sm">Forever Yours • 2025</p>
          </footer>
        </div>
      </main>

      {/* Confetti (Simple SVG version) */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
           {/* Custom confetti would be complex in one file, so we rely on CSS/visual flair */}
        </div>
      )}
    </div>
  );
};

export default App;
