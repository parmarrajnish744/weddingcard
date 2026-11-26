import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { GaneshMotif } from '../components/ornaments/GaneshMotif';
import { Sparkles, Calendar, MapPin, Heart } from 'lucide-react';

interface Page03WelcomeProps {
  onExploreCta?: () => void;
}

export const Page03Welcome: React.FC<Page03WelcomeProps> = ({ onExploreCta }) => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-2xl mx-auto">
      {/* Decorative Outer Border Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full bg-[#FFFDF9]/95 border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-10 shadow-xl relative overflow-hidden"
      >
        {/* Corner Filigrees */}
        <div className="absolute top-2 left-2 text-[#D6B36A] opacity-60">❖</div>
        <div className="absolute top-2 right-2 text-[#D6B36A] opacity-60">❖</div>
        <div className="absolute bottom-2 left-2 text-[#D6B36A] opacity-60">❖</div>
        <div className="absolute bottom-2 right-2 text-[#D6B36A] opacity-60">❖</div>

        {/* Sacred Ganesh Ji Motif */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-4"
        >
          <GaneshMotif size={90} />
        </motion.div>

        {/* Auspicious Shlok */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-3"
        >
          <p className="text-sm sm:text-base font-serif font-bold text-[#A9823D] tracking-widest uppercase">
            {t.blessings.shriGaneshayNamah}
          </p>
          <p className="text-[11px] sm:text-xs font-serif italic text-[#604B50]/75 mt-1 max-w-md mx-auto">
            {t.blessings.sacredMantra}
          </p>
        </motion.div>

        {/* Decorative Divider */}
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D6B36A] to-transparent mx-auto my-3" />

        {/* Proclamation Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-xs sm:text-sm font-body text-[#604B50]/80 leading-relaxed max-w-md mx-auto mb-4"
        >
          {t.pages.welcome.subtitle}
        </motion.p>

        {/* Couple Names Lockup */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="my-4 py-2"
        >
          <div className="text-3xl sm:text-5xl font-serif text-[#604B50] font-bold tracking-tight">
            {t.pages.welcome.brideName}
          </div>
          <div className="inline-flex items-center gap-2 my-1 text-[#A9823D]">
            <span className="w-8 h-px bg-[#D6B36A]" />
            <Heart className="w-4 h-4 fill-[#D6B36A] text-[#D6B36A]" />
            <span className="text-sm font-serif italic">weds</span>
            <Heart className="w-4 h-4 fill-[#D6B36A] text-[#D6B36A]" />
            <span className="w-8 h-px bg-[#D6B36A]" />
          </div>
          <div className="text-3xl sm:text-5xl font-serif text-[#604B50] font-bold tracking-tight">
            {t.pages.welcome.groomName}
          </div>
        </motion.div>

        {/* Callout Badge */}
        <div className="inline-block px-3 py-1 rounded-full bg-[#F8DCE5]/70 border border-[#D6B36A]/50 text-[11px] sm:text-xs font-serif text-[#604B50] font-medium my-3">
          {t.pages.welcome.blessingCallout}
        </div>

        {/* Wedding Date & Venue Badges */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 pt-4 border-t border-[#D6B36A]/30 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-[#604B50]"
        >
          <div className="flex items-center gap-1.5 font-serif font-semibold text-[#A9823D]">
            <Calendar className="w-4 h-4 text-[#D6B36A]" />
            <span>{t.pages.welcome.weddingDate}</span>
          </div>
          <div className="flex items-center gap-1.5 font-body text-[#604B50]/80">
            <MapPin className="w-4 h-4 text-[#D6B36A]" />
            <span>{t.pages.welcome.locationBadge}</span>
          </div>
        </motion.div>

        {onExploreCta && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onExploreCta}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-serif text-xs font-semibold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.pages.welcome.exploreCta}</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
