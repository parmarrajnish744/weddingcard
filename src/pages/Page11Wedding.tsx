import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { MandapCeremonyMotif } from '../components/ornaments/CeremonyMotifs';
import { Calendar, Clock, MapPin, Sparkles, Shirt, Heart } from 'lucide-react';

export const Page11Wedding: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full bg-gradient-to-b from-[#FFFDF9] via-[#FFF3F6] to-[#FCE7ED]/50 border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        {/* Mandap & Sacred Fire Motif */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-3"
        >
          <MandapCeremonyMotif size={105} />
        </motion.div>

        {/* Theme Tag */}
        <span className="text-[11px] sm:text-xs uppercase font-serif tracking-[0.2em] text-[#A9823D] font-bold block mb-1">
          {t.pages.wedding.themeTag}
        </span>

        {/* Ceremony Title */}
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#641C28] tracking-tight">
          {t.pages.wedding.headline}
        </h1>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm font-serif italic text-[#8C1D38] max-w-md mx-auto mt-2 leading-relaxed">
          {t.pages.wedding.subheadline}
        </p>

        <div className="w-20 h-0.5 bg-[#D6B36A]/50 mx-auto my-4" />

        {/* Ritual Description */}
        <p className="text-xs sm:text-sm font-body text-[#641C28]/85 max-w-lg mx-auto leading-relaxed mb-4">
          {t.pages.wedding.ritualSummary}
        </p>

        {/* Muhurat Callout Pill */}
        <div className="inline-block px-4 py-1.5 rounded-full bg-[#D6B36A]/20 border border-[#D6B36A] text-xs font-serif font-bold text-[#A9823D] mb-6">
          ✨ {t.pages.wedding.muhuratHighlight}
        </div>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="bg-[#FFFDF9] p-3.5 rounded-xl border border-[#D6B36A]/40 flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#A9823D] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#A9823D] font-bold block">
                {t.ceremonyLabels.date} &amp; {t.ceremonyLabels.time}
              </span>
              <span className="text-xs font-serif font-semibold text-[#641C28]">
                Saturday, 12 Dec 2026 • 07:30 PM
              </span>
            </div>
          </div>

          <div className="bg-[#FFFDF9] p-3.5 rounded-xl border border-[#D6B36A]/40 flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#A9823D] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#A9823D] font-bold block">
                {t.ceremonyLabels.venue}
              </span>
              <span className="text-xs font-serif font-semibold text-[#641C28]">
                Jagmandir Island Palace, Lake Pichola
              </span>
            </div>
          </div>
        </div>

        {/* Phere Note */}
        <div className="mt-4 p-3 rounded-xl bg-[#FFF9F0] border border-[#D6B36A]/40 text-xs font-serif text-[#641C28]/90 italic">
          {t.pages.wedding.phereNote}
        </div>
      </motion.div>
    </div>
  );
};
