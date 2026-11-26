import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import confetti from 'canvas-confetti';
import { Sparkles, Flower2, Heart } from 'lucide-react';

export const Page07Countdown: React.FC = () => {
  const { t } = useLanguage();

  // Target: 12 December 2026, 07:30 PM IST (UTC+5:30)
  const targetDate = new Date('2026-12-12T19:30:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isCompleted: true,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isCompleted: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const triggerPetals = () => {
    // Shower rose petals and gold confetti using canvas-confetti
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D6B36A', '#F8DCE5', '#E29B90', '#C85A6B', '#F9E2AF'],
      shapes: ['circle'],
    });
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-2xl mx-auto">
      {/* Chapter Heading */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-[#A9823D] font-serif font-bold">
          {t.blessings.mangalParinay}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#604B50] font-bold mt-1">
          {t.pages.countdown.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.countdown.subheadline}
        </p>
      </motion.div>

      {/* Countdown Digits Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="w-full bg-[#FFFDF9] border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {/* Days */}
          <div className="bg-[#FFF3F6] border border-[#D6B36A]/50 rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
            <span className="text-3xl sm:text-5xl font-serif font-bold text-[#604B50]">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs uppercase font-serif tracking-widest text-[#A9823D] font-bold mt-1">
              {t.pages.countdown.days}
            </span>
          </div>

          {/* Hours */}
          <div className="bg-[#FFF3F6] border border-[#D6B36A]/50 rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
            <span className="text-3xl sm:text-5xl font-serif font-bold text-[#604B50]">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs uppercase font-serif tracking-widest text-[#A9823D] font-bold mt-1">
              {t.pages.countdown.hours}
            </span>
          </div>

          {/* Minutes */}
          <div className="bg-[#FFF3F6] border border-[#D6B36A]/50 rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
            <span className="text-3xl sm:text-5xl font-serif font-bold text-[#604B50]">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs uppercase font-serif tracking-widest text-[#A9823D] font-bold mt-1">
              {t.pages.countdown.minutes}
            </span>
          </div>

          {/* Seconds */}
          <div className="bg-[#FFF3F6] border border-[#D6B36A]/50 rounded-xl p-4 flex flex-col items-center justify-center shadow-sm">
            <span className="text-3xl sm:text-5xl font-serif font-bold text-[#C85A6B] animate-pulse">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs uppercase font-serif tracking-widest text-[#A9823D] font-bold mt-1">
              {t.pages.countdown.seconds}
            </span>
          </div>
        </div>

        {/* Live Synchronized Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8DCE5]/60 border border-[#D6B36A]/40 text-xs font-serif text-[#604B50]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>{t.pages.countdown.liveStatus}</span>
        </div>

        {/* Celebratory Petal Shower CTA */}
        <div className="mt-6 pt-6 border-t border-[#D6B36A]/30">
          <button
            type="button"
            onClick={triggerPetals}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-serif text-xs font-semibold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
          >
            <Flower2 className="w-4 h-4 text-[#FFF9F0]" />
            <span>{t.pages.countdown.celebrateCta}</span>
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
