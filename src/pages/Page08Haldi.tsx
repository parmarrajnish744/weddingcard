import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { HaldiCeremonyMotif } from '../components/ornaments/CeremonyMotifs';
import { Calendar, Clock, MapPin, Sparkles, Shirt } from 'lucide-react';

export const Page08Haldi: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full bg-gradient-to-b from-[#FFFBEB] via-[#FFFDF5] to-[#FEF3C7]/40 border-2 border-[#E4B64D] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        {/* Haldi Marigold Motif */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-3"
        >
          <HaldiCeremonyMotif size={95} />
        </motion.div>

        {/* Theme Tag */}
        <span className="text-[11px] sm:text-xs uppercase font-serif tracking-[0.2em] text-[#D97706] font-bold block mb-1">
          {t.pages.haldi.themeTag}
        </span>

        {/* Ceremony Title */}
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#78350F] tracking-tight">
          {t.pages.haldi.headline}
        </h1>

        {/* Subtitle / Poetic note */}
        <p className="text-xs sm:text-sm font-serif italic text-[#92400E] max-w-md mx-auto mt-2 leading-relaxed">
          {t.pages.haldi.subheadline}
        </p>

        <div className="w-20 h-0.5 bg-[#D97706]/40 mx-auto my-4" />

        {/* Ritual Description */}
        <p className="text-xs sm:text-sm font-body text-[#78350F]/85 max-w-lg mx-auto leading-relaxed mb-6">
          {t.pages.haldi.ritualSummary}
        </p>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="bg-[#FEF3C7]/80 p-3.5 rounded-xl border border-[#F59E0B]/40 flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#D97706] font-bold block">
                {t.ceremonyLabels.date} &amp; {t.ceremonyLabels.time}
              </span>
              <span className="text-xs font-serif font-semibold text-[#78350F]">
                Thursday, 10 Dec 2026 • 10:00 AM
              </span>
            </div>
          </div>

          <div className="bg-[#FEF3C7]/80 p-3.5 rounded-xl border border-[#F59E0B]/40 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#D97706] font-bold block">
                {t.ceremonyLabels.venue}
              </span>
              <span className="text-xs font-serif font-semibold text-[#78350F]">
                The Sunlit Courtyard, Udaivilas
              </span>
            </div>
          </div>
        </div>

        {/* Dress Code Tip */}
        <div className="mt-4 p-3 rounded-xl bg-[#FDE68A]/60 border border-[#F59E0B]/50 flex items-center justify-center gap-2 text-xs font-serif text-[#78350F] font-medium">
          <Shirt className="w-4 h-4 text-[#D97706]" />
          <span>{t.pages.haldi.dressCodeTip}</span>
        </div>
      </motion.div>
    </div>
  );
};
