import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { SangeetCeremonyMotif } from '../components/ornaments/CeremonyMotifs';
import { Calendar, Clock, MapPin, Sparkles, Shirt, Music } from 'lucide-react';

export const Page10Sangeet: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full bg-gradient-to-b from-[#FDF2F8] via-[#FFF1F2] to-[#FCE7F3]/60 border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        {/* Sangeet Dandiya Motif */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-3"
        >
          <SangeetCeremonyMotif size={95} />
        </motion.div>

        {/* Theme Tag */}
        <span className="text-[11px] sm:text-xs uppercase font-serif tracking-[0.2em] text-[#DB2777] font-bold block mb-1">
          {t.pages.sangeet.themeTag}
        </span>

        {/* Ceremony Title */}
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#831843] tracking-tight">
          {t.pages.sangeet.headline}
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm font-serif italic text-[#9D174D] max-w-md mx-auto mt-2 leading-relaxed">
          {t.pages.sangeet.subheadline}
        </p>

        <div className="w-20 h-0.5 bg-[#DB2777]/40 mx-auto my-4" />

        {/* Ritual Description */}
        <p className="text-xs sm:text-sm font-body text-[#831843]/85 max-w-lg mx-auto leading-relaxed mb-6">
          {t.pages.sangeet.ritualSummary}
        </p>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="bg-[#FCE7F3]/80 p-3.5 rounded-xl border border-[#F472B6]/40 flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#DB2777] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#DB2777] font-bold block">
                {t.ceremonyLabels.date} &amp; {t.ceremonyLabels.time}
              </span>
              <span className="text-xs font-serif font-semibold text-[#831843]">
                Friday, 11 Dec 2026 • 07:00 PM
              </span>
            </div>
          </div>

          <div className="bg-[#FCE7F3]/80 p-3.5 rounded-xl border border-[#F472B6]/40 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#DB2777] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#DB2777] font-bold block">
                {t.ceremonyLabels.venue}
              </span>
              <span className="text-xs font-serif font-semibold text-[#831843]">
                The Grand Ballroom, Udaivilas
              </span>
            </div>
          </div>
        </div>

        {/* Dress Code Tip */}
        <div className="mt-4 p-3 rounded-xl bg-[#FBCFE8]/60 border border-[#F472B6]/50 flex items-center justify-center gap-2 text-xs font-serif text-[#831843] font-medium">
          <Shirt className="w-4 h-4 text-[#DB2777]" />
          <span>{t.pages.sangeet.dressCodeTip}</span>
        </div>
      </motion.div>
    </div>
  );
};
