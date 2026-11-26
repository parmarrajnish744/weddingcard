import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { MehendiCeremonyMotif } from '../components/ornaments/CeremonyMotifs';
import { Calendar, Clock, MapPin, Sparkles, Shirt } from 'lucide-react';

export const Page09Mehendi: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full bg-gradient-to-b from-[#F0FDF4] via-[#F7FEE7] to-[#DCFCE7]/50 border-2 border-[#10B981] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        {/* Mehendi Mandala Motif */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-3"
        >
          <MehendiCeremonyMotif size={95} />
        </motion.div>

        {/* Theme Tag */}
        <span className="text-[11px] sm:text-xs uppercase font-serif tracking-[0.2em] text-[#059669] font-bold block mb-1">
          {t.pages.mehendi.themeTag}
        </span>

        {/* Ceremony Title */}
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#064E3B] tracking-tight">
          {t.pages.mehendi.headline}
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm font-serif italic text-[#047857] max-w-md mx-auto mt-2 leading-relaxed">
          {t.pages.mehendi.subheadline}
        </p>

        <div className="w-20 h-0.5 bg-[#059669]/40 mx-auto my-4" />

        {/* Ritual Description */}
        <p className="text-xs sm:text-sm font-body text-[#064E3B]/85 max-w-lg mx-auto leading-relaxed mb-6">
          {t.pages.mehendi.ritualSummary}
        </p>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="bg-[#DCFCE7]/80 p-3.5 rounded-xl border border-[#34D399]/50 flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#059669] font-bold block">
                {t.ceremonyLabels.date} &amp; {t.ceremonyLabels.time}
              </span>
              <span className="text-xs font-serif font-semibold text-[#064E3B]">
                Thursday, 10 Dec 2026 • 04:00 PM
              </span>
            </div>
          </div>

          <div className="bg-[#DCFCE7]/80 p-3.5 rounded-xl border border-[#34D399]/50 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#059669] font-bold block">
                {t.ceremonyLabels.venue}
              </span>
              <span className="text-xs font-serif font-semibold text-[#064E3B]">
                Gulmohar Lawns, Lake Pichola
              </span>
            </div>
          </div>
        </div>

        {/* Dress Code Tip */}
        <div className="mt-4 p-3 rounded-xl bg-[#BBF7D0]/60 border border-[#34D399]/50 flex items-center justify-center gap-2 text-xs font-serif text-[#064E3B] font-medium">
          <Shirt className="w-4 h-4 text-[#059669]" />
          <span>{t.pages.mehendi.dressCodeTip}</span>
        </div>
      </motion.div>
    </div>
  );
};
