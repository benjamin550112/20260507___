/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer as TimerIcon, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface TimerProps {
  id: string;
  title: string;
  moduleLabel: string;
  accentColor: string;
  hoverBorder: string;
}

const TimerCard: React.FC<TimerProps> = ({ title, moduleLabel, accentColor, hoverBorder }) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="flex-1 flex flex-col items-center justify-center relative overflow-hidden group">
      {/* Module Info */}
      <div className="absolute top-12 left-12">
        <span className="text-[10px] font-mono tracking-[0.3em] text-[#5a5a62] block mb-1">
          {moduleLabel}
        </span>
        <h2 className={`text-2xl font-light tracking-tight ${accentColor}`}>
          {title}
        </h2>
      </div>
      
      {/* Timer Display */}
      <div className="text-[140px] md:text-[180px] lg:text-[220px] font-mono font-medium tracking-tighter tabular-nums leading-none mb-12 text-[#ffffff] select-none transition-all duration-500">
        {formatTime(seconds)}
      </div>

      {/* Controls */}
      <div className="flex gap-4 z-10">
        <button
          id={`${title}-toggle`}
          onClick={toggleTimer}
          className={`w-24 h-12 bg-[#1a1a1e] border border-[#2a2a2f] ${hoverBorder} text-[10px] font-bold tracking-[0.2em] transition-all uppercase flex items-center justify-center hover:scale-105 active:scale-95`}
        >
          {isActive ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
        </button>
        
        <button
          id={`${title}-reset`}
          onClick={resetTimer}
          className={`w-24 h-12 bg-[#1a1a1e] border border-[#2a2a2f] ${hoverBorder} text-[10px] font-bold tracking-[0.2em] transition-all uppercase flex items-center justify-center hover:scale-105 active:scale-95 text-[#5a5a62] hover:text-white`}
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Status indicator */}
      <div className="absolute bottom-12 left-12 text-[10px] text-[#5a5a62] font-mono flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-[#1f1f23]'}`} />
        STATUS: <span className={isActive ? 'text-white' : 'text-[#5a5a62]'}>{isActive ? 'RUNNING' : 'IDLE'}</span>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="h-screen bg-[#0a0a0b] text-[#e0e0e0] font-sans flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-[#1f1f23] bg-[#0d0d0f]">
        <div className="flex items-center gap-4">
          <div className="w-2.5 h-2.5 rounded-full bg-[#f27d26] shadow-[0_0_10px_rgba(242,125,38,0.6)] animate-pulse"></div>
          <h1 className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8e9299] flex items-center gap-2">
            Dual Arena Competition <span className="opacity-30">|</span> Chronos Pro
          </h1>
        </div>
        <div className="hidden sm:flex text-[10px] tracking-[0.2em] text-[#5a5a62] font-mono items-center gap-3">
          <Activity size={14} className="text-emerald-500" />
          SYSTEM READY / SYNC: ACTIVE
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#1f1f23]">
        <div className="flex-1 flex bg-[#0d0d0f]">
          <TimerCard 
            title="TEAM ALPHA" 
            moduleLabel="MODULE_01"
            accentColor="text-[#f27d26]" 
            hoverBorder="hover:border-[#f27d26]"
          />
        </div>
        <div className="flex-1 flex bg-[#0a0a0b]">
           <TimerCard 
            title="TEAM OMEGA" 
            moduleLabel="MODULE_02"
            accentColor="text-[#00e5ff]" 
            hoverBorder="hover:border-[#00e5ff]"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="h-12 flex items-center justify-between px-8 bg-[#0a0a0b] border-t border-[#1f1f23] text-[9px] tracking-[0.4em] text-[#5a5a62] uppercase font-medium">
        <div>Manual Sync Enabled • 1000Hz Refresh</div>
        <div className="flex gap-8 italic opacity-60">
          <span>Op: Dual Competition Controller</span>
          <span>Build: 05.07-A</span>
        </div>
      </footer>
    </div>
  );
}
