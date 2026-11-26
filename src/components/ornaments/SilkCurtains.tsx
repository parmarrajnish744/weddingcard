import React from 'react';
import { motion } from 'framer-motion';

interface SilkCurtainsProps {
  isOpen: boolean;
  onOpenClick?: () => void;
  children?: React.ReactNode;
}

export const SilkCurtains: React.FC<SilkCurtainsProps> = ({
  isOpen,
  onOpenClick,
  children,
}) => {
  return (
    <div className="relative w-full h-full min-h-[500px] overflow-hidden select-none">
      {/* Background Content revealed when curtains open */}
      <div className="absolute inset-0 z-0 flex items-center justify-center p-4">
        {children}
      </div>

      {/* Top Gold Valance / Royal Pelmet Arch */}
      <div className="absolute top-0 inset-x-0 z-20 pointer-events-none">
        <svg
          viewBox="0 0 1200 80"
          className="w-full h-12 md:h-16 text-[#A9823D] drop-shadow-md"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="valanceGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F9E2AF" />
              <stop offset="60%" stopColor="#D6B36A" />
              <stop offset="100%" stopColor="#A9823D" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1200,0 L1200,30 Q1050,70 900,30 Q750,70 600,30 Q450,70 300,30 Q150,70 0,30 Z"
            fill="url(#valanceGold)"
          />
          <path
            d="M0,30 Q150,70 300,30 Q450,70 600,30 Q750,70 900,30 Q1050,70 1200,30"
            fill="none"
            stroke="#641C28"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>
      </div>

      {/* Left Silk Curtain Panel */}
      <motion.div
        initial={false}
        animate={isOpen ? { x: '-92%' } : { x: '0%' }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 bottom-0 left-0 w-1/2 z-10 flex flex-col justify-between shadow-2xl cursor-pointer"
        style={{
          background: 'linear-gradient(105deg, #FADEE6 0%, #F3CAD6 30%, #E8A8BA 70%, #C9728B 100%)',
          boxShadow: '10px 0 25px rgba(96, 75, 80, 0.35)',
        }}
        onClick={onOpenClick}
      >
        {/* Realistic Vertical Drape Folds Texture */}
        <div className="absolute inset-0 opacity-25 pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(255,255,255,0.6)_25px,rgba(0,0,0,0.12)_36px)]" />

        {/* Golden Tassel Tieback Left */}
        <div className="absolute top-1/2 -right-4 -translate-y-1/2 flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F9E2AF] to-[#A9823D] border border-white shadow-md flex items-center justify-center">
            <span className="text-[#641C28] text-xs">❖</span>
          </div>
        </div>

        {/* Bottom Gold Fringe Border */}
        <div className="w-full h-6 bg-gradient-to-r from-[#D6B36A] via-[#F9E2AF] to-[#A9823D] opacity-90" />
      </motion.div>

      {/* Right Silk Curtain Panel */}
      <motion.div
        initial={false}
        animate={isOpen ? { x: '92%' } : { x: '0%' }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 bottom-0 right-0 w-1/2 z-10 flex flex-col justify-between shadow-2xl cursor-pointer"
        style={{
          background: 'linear-gradient(255deg, #FADEE6 0%, #F3CAD6 30%, #E8A8BA 70%, #C9728B 100%)',
          boxShadow: '-10px 0 25px rgba(96, 75, 80, 0.35)',
        }}
        onClick={onOpenClick}
      >
        {/* Realistic Vertical Drape Folds Texture */}
        <div className="absolute inset-0 opacity-25 pointer-events-none bg-[repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(255,255,255,0.6)_25px,rgba(0,0,0,0.12)_36px)]" />

        {/* Golden Tassel Tieback Right */}
        <div className="absolute top-1/2 -left-4 -translate-y-1/2 flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F9E2AF] to-[#A9823D] border border-white shadow-md flex items-center justify-center">
            <span className="text-[#641C28] text-xs">❖</span>
          </div>
        </div>

        {/* Bottom Gold Fringe Border */}
        <div className="w-full h-6 bg-gradient-to-r from-[#A9823D] via-[#F9E2AF] to-[#D6B36A] opacity-90" />
      </motion.div>
    </div>
  );
};
