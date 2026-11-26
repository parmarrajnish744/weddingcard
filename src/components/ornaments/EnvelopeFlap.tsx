import React from 'react';
import { motion } from 'framer-motion';

interface EnvelopeFlapProps {
  isOpen: boolean;
  onOpenClick: () => void;
  coupleInitials?: string;
}

export const EnvelopeFlap: React.FC<EnvelopeFlapProps> = ({
  isOpen,
  onOpenClick,
  coupleInitials = 'A & R',
}) => {
  return (
    <div className="relative w-full max-w-[420px] aspect-[4/3] mx-auto select-none">
      {/* Outer Golden Border & Shadow Base */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FFF5F7] via-[#FCE7ED] to-[#F8DCE5] border-2 border-[#D6B36A] shadow-2xl overflow-hidden">
        {/* Intricate Corner Damask Filigrees */}
        <div className="absolute top-2 left-2 text-[#D6B36A] opacity-70 pointer-events-none">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M0 0 L40 0 C25 5 15 15 12 30 L0 40 Z" fill="currentColor" opacity="0.3" />
            <path d="M4 4 C15 4 28 14 30 30 M8 8 C15 8 22 15 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="8" r="2.5" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute top-2 right-2 text-[#D6B36A] opacity-70 pointer-events-none -scale-x-100">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M0 0 L40 0 C25 5 15 15 12 30 L0 40 Z" fill="currentColor" opacity="0.3" />
            <path d="M4 4 C15 4 28 14 30 30 M8 8 C15 8 22 15 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="8" r="2.5" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-2 left-2 text-[#D6B36A] opacity-70 pointer-events-none -scale-y-100">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M0 0 L40 0 C25 5 15 15 12 30 L0 40 Z" fill="currentColor" opacity="0.3" />
            <path d="M4 4 C15 4 28 14 30 30 M8 8 C15 8 22 15 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="8" r="2.5" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-2 right-2 text-[#D6B36A] opacity-70 pointer-events-none scale-[-1]">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M0 0 L40 0 C25 5 15 15 12 30 L0 40 Z" fill="currentColor" opacity="0.3" />
            <path d="M4 4 C15 4 28 14 30 30 M8 8 C15 8 22 15 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="8" r="2.5" fill="currentColor" />
          </svg>
        </div>

        {/* Envelope Fold Diagonal Seams */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 400 300" preserveAspectRatio="none">
          <line x1="0" y1="300" x2="200" y2="175" stroke="#D6B36A" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="400" y1="300" x2="200" y2="175" stroke="#D6B36A" strokeWidth="1.5" strokeDasharray="3 3" />
          <polygon points="0,300 200,175 400,300" fill="#F8DCE5" fillOpacity="0.4" />
        </svg>

        {/* Inside Peek Letter Card */}
        <motion.div
          animate={isOpen ? { y: -80, opacity: 1 } : { y: 0, opacity: 0.95 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-6 top-8 bottom-6 bg-[#FFFDF9] rounded-xl border border-[#D6B36A] p-4 flex flex-col items-center justify-center text-center shadow-md z-0"
        >
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#A9823D] font-medium font-body mb-1">
            ॥ શ્રી ગણેશાય નમઃ ॥
          </div>
          <div className="text-xl md:text-2xl font-serif text-[#604B50] font-semibold tracking-wide">
            Ananya <span className="text-[#A9823D]">&</span> Rohan
          </div>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#D6B36A] to-transparent my-1.5" />
          <div className="text-xs font-serif italic text-[#A9823D]">
            Royal Wedding Proclamation
          </div>
          <div className="text-[11px] text-[#604B50] opacity-80 mt-1 font-body">
            December 12, 2026 • Udaipur
          </div>
        </motion.div>
      </div>

      {/* Top Triangular Flap with 3D Flip */}
      <motion.div
        animate={isOpen ? { rotateX: 180, zIndex: 1 } : { rotateX: 0, zIndex: 20 }}
        transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ transformOrigin: 'top center', perspective: 1000 }}
        className="absolute top-0 inset-x-0 h-[58%] pointer-events-auto"
      >
        <svg
          viewBox="0 0 400 175"
          className="w-full h-full drop-shadow-lg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="flapGradient" x1="0%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FFF5F7" />
              <stop offset="50%" stopColor="#F8DCE5" />
              <stop offset="100%" stopColor="#F2CBD6" />
            </linearGradient>
            <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D6B36A" />
              <stop offset="50%" stopColor="#F9E2AF" />
              <stop offset="100%" stopColor="#A9823D" />
            </linearGradient>
          </defs>
          <polygon
            points="0,0 400,0 200,175"
            fill="url(#flapGradient)"
            stroke="url(#goldStroke)"
            strokeWidth="2"
          />
        </svg>

        {/* Ornate Wax Seal Button placed at the apex of the flap */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-30">
          <motion.button
            type="button"
            onClick={onOpenClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#E29B90] via-[#C85A6B] to-[#8C1D38] border-2 border-[#F9E2AF] shadow-xl flex flex-col items-center justify-center text-[#FFF9F0] cursor-pointer group transition-all"
            aria-label="Break Seal and Open Wedding Invitation"
          >
            {/* Concentric Gold Filigree Ring inside Seal */}
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-dashed border-[#F9E2AF]/70 flex flex-col items-center justify-center">
              <span className="text-[11px] md:text-xs font-serif tracking-widest text-[#FFF9F0] font-bold group-hover:scale-110 transition-transform">
                {coupleInitials}
              </span>
              <span className="text-[7px] md:text-[8px] tracking-widest uppercase opacity-80 mt-0.5 font-body">
                VIVAH
              </span>
            </div>
            {/* Gentle Glowing Pulse */}
            <span className="absolute -inset-1 rounded-full border border-[#D6B36A] animate-ping opacity-30 pointer-events-none" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
