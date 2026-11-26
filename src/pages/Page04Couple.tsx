import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { Heart, Sparkles } from 'lucide-react';

export const Page04Couple: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-4xl mx-auto">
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
          {t.pages.couple.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.couple.subheadline}
        </p>
      </motion.div>

      {/* Two Column Couple Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-6">
        {/* Bride Card */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-[#FFFDF9] border border-[#D6B36A] rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col items-center text-center"
        >
          {/* Subtle Corner Motif */}
          <div className="absolute top-2 right-2 text-[#D6B36A]/40 text-xs">❖</div>

          {/* Bride Avatar / Fine Art Illustration */}
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#D6B36A] p-1 shadow-md mb-4 bg-gradient-to-tr from-[#FFF3F6] to-[#F8DCE5] flex items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#604B50]" fill="none">
              <circle cx="50" cy="50" r="46" fill="#FCE7ED" />
              {/* Bride Portrait Silhouette with Maang Tikka and Dupatta */}
              <circle cx="50" cy="38" r="16" fill="#D6B36A" />
              <path d="M26 80 C26 62 38 56 50 56 C62 56 74 62 74 80 Z" fill="#C85A6B" />
              {/* Golden Maang Tikka */}
              <circle cx="50" cy="24" r="2" fill="#F9E2AF" />
              <line x1="50" y1="24" x2="50" y2="30" stroke="#F9E2AF" strokeWidth="1" />
              <circle cx="50" cy="31" r="2.5" fill="#F9E2AF" />
              {/* Traditional Nose Ring (Nath) */}
              <circle cx="55" cy="40" r="3" stroke="#D6B36A" strokeWidth="0.8" />
            </svg>
            <div className="absolute bottom-1 right-2 w-6 h-6 rounded-full bg-[#FFF9F0] border border-[#D6B36A] flex items-center justify-center text-[10px] text-[#A9823D]">
              ✿
            </div>
          </div>

          <span className="text-[11px] font-serif uppercase tracking-widest text-[#A9823D] font-bold mb-1">
            {t.pages.couple.brideTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#604B50]">
            Ananya Mehta
          </h2>

          <div className="w-12 h-0.5 bg-[#D6B36A]/50 my-2.5" />

          <p className="text-xs font-serif font-medium text-[#A9823D] mb-1">
            {t.pages.couple.brideParentsLabel}
          </p>
          <p className="text-xs sm:text-sm font-serif font-bold text-[#604B50]">
            Smt. Bhavana &amp; Shri Hitesh Mehta
          </p>

          <p className="text-xs font-body text-[#604B50]/80 mt-3 leading-relaxed">
            {t.pages.couple.brideBio}
          </p>
        </motion.div>

        {/* Groom Card */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="bg-[#FFFDF9] border border-[#D6B36A] rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col items-center text-center"
        >
          {/* Subtle Corner Motif */}
          <div className="absolute top-2 left-2 text-[#D6B36A]/40 text-xs">❖</div>

          {/* Groom Avatar / Fine Art Illustration */}
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-[#D6B36A] p-1 shadow-md mb-4 bg-gradient-to-tr from-[#FFF3F6] to-[#F8DCE5] flex items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#604B50]" fill="none">
              <circle cx="50" cy="50" r="46" fill="#FCE7ED" />
              {/* Royal Safa / Turban with Kalgi */}
              <circle cx="50" cy="40" r="16" fill="#D6B36A" />
              <path d="M26 80 C26 62 38 56 50 56 C62 56 74 62 74 80 Z" fill="#8C1D38" />
              <path d="M30 32 C30 20 70 20 70 32 C65 24 35 24 30 32 Z" fill="#D6B36A" />
              {/* Kalgi / Feather Plume */}
              <path d="M48 18 Q 50 10, 52 18 Z" fill="#F9E2AF" />
              <circle cx="50" cy="22" r="2.5" fill="#641C28" />
            </svg>
            <div className="absolute bottom-1 right-2 w-6 h-6 rounded-full bg-[#FFF9F0] border border-[#D6B36A] flex items-center justify-center text-[10px] text-[#A9823D]">
              ✦
            </div>
          </div>

          <span className="text-[11px] font-serif uppercase tracking-widest text-[#A9823D] font-bold mb-1">
            {t.pages.couple.groomTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#604B50]">
            Rohan Sharma
          </h2>

          <div className="w-12 h-0.5 bg-[#D6B36A]/50 my-2.5" />

          <p className="text-xs font-serif font-medium text-[#A9823D] mb-1">
            {t.pages.couple.groomParentsLabel}
          </p>
          <p className="text-xs sm:text-sm font-serif font-bold text-[#604B50]">
            Smt. Sunita &amp; Shri Rajendra Sharma
          </p>

          <p className="text-xs font-body text-[#604B50]/80 mt-3 leading-relaxed">
            {t.pages.couple.groomBio}
          </p>
        </motion.div>
      </div>

      {/* Heartfelt Together with Families Banner */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="w-full bg-[#FFF3F6] border border-[#D6B36A]/50 rounded-xl p-4 flex items-center justify-center gap-2 text-xs sm:text-sm font-serif text-[#604B50] font-medium"
      >
        <Sparkles className="w-4 h-4 text-[#D6B36A]" />
        <span>{t.pages.couple.togetherWithFamilies}</span>
        <Heart className="w-4 h-4 fill-[#C85A6B] text-[#C85A6B]" />
      </motion.div>
    </div>
  );
};
