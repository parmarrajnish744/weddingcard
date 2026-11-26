import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { Users, Heart, Sparkles, Award } from 'lucide-react';

export const Page05Family: React.FC = () => {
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
          {t.blessings.shubhVivah}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#604B50] font-bold mt-1">
          {t.pages.family.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.family.subheadline}
        </p>
      </motion.div>

      {/* Families Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-6">
        {/* Bride Family Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="bg-[#FFFDF9] border border-[#D6B36A] rounded-2xl p-6 shadow-md text-center relative overflow-hidden"
        >
          <div className="w-10 h-10 mx-auto rounded-full bg-[#F8DCE5] border border-[#D6B36A] flex items-center justify-center text-[#A9823D] mb-3">
            <Users className="w-5 h-5" />
          </div>

          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#604B50] mb-2">
            {t.pages.family.brideFamilyHeading}
          </h2>

          <div className="w-16 h-0.5 bg-[#D6B36A]/40 mx-auto my-2" />

          <div className="space-y-3 text-xs sm:text-sm font-serif">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#A9823D] font-bold block mb-0.5">
                Revered Parents
              </span>
              <p className="font-bold text-[#604B50]">Smt. Bhavana &amp; Shri Hitesh Mehta</p>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#A9823D] font-bold block mb-0.5">
                Ancestral Roots &amp; Hometown
              </span>
              <p className="text-[#604B50]/80 font-body">Vadodara &amp; Udaipur, Rajasthan</p>
            </div>

            <div className="pt-2 border-t border-[#D6B36A]/20">
              <span className="text-[11px] uppercase tracking-wider text-[#A9823D] font-bold block mb-0.5">
                With Warm Blessings of
              </span>
              <p className="text-[#604B50] italic">Late Smt. Nirmala &amp; Late Shri Jayantilal Mehta</p>
              <p className="text-[#604B50] italic">Smt. Saroj &amp; Shri Pravinchandra Shah</p>
            </div>
          </div>
        </motion.div>

        {/* Groom Family Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="bg-[#FFFDF9] border border-[#D6B36A] rounded-2xl p-6 shadow-md text-center relative overflow-hidden"
        >
          <div className="w-10 h-10 mx-auto rounded-full bg-[#F8DCE5] border border-[#D6B36A] flex items-center justify-center text-[#A9823D] mb-3">
            <Users className="w-5 h-5" />
          </div>

          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#604B50] mb-2">
            {t.pages.family.groomFamilyHeading}
          </h2>

          <div className="w-16 h-0.5 bg-[#D6B36A]/40 mx-auto my-2" />

          <div className="space-y-3 text-xs sm:text-sm font-serif">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#A9823D] font-bold block mb-0.5">
                Revered Parents
              </span>
              <p className="font-bold text-[#604B50]">Smt. Sunita &amp; Shri Rajendra Sharma</p>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#A9823D] font-bold block mb-0.5">
                Ancestral Roots &amp; Hometown
              </span>
              <p className="text-[#604B50]/80 font-body">Ahmedabad &amp; Jaipur, Rajasthan</p>
            </div>

            <div className="pt-2 border-t border-[#D6B36A]/20">
              <span className="text-[11px] uppercase tracking-wider text-[#A9823D] font-bold block mb-0.5">
                With Warm Blessings of
              </span>
              <p className="text-[#604B50] italic">Late Smt. Shanti Devi &amp; Late Shri Omkar Sharma</p>
              <p className="text-[#604B50] italic">Smt. Kaushalya &amp; Shri Madanlal Joshi</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Blessings Note & Hospitality Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="w-full bg-[#FFF3F6] border border-[#D6B36A] rounded-2xl p-6 shadow-sm text-center relative"
      >
        <div className="flex items-center justify-center gap-2 text-[#A9823D] mb-2">
          <Sparkles className="w-4 h-4 text-[#D6B36A]" />
          <span className="text-xs uppercase tracking-widest font-serif font-bold">
            {t.pages.family.grandparentsHeading}
          </span>
          <Sparkles className="w-4 h-4 text-[#D6B36A]" />
        </div>

        <p className="text-xs sm:text-sm font-serif italic text-[#604B50] max-w-xl mx-auto leading-relaxed">
          {t.pages.family.blessingsNote}
        </p>

        <div className="mt-4 pt-3 border-t border-[#D6B36A]/30 flex items-center justify-center gap-2 text-xs font-serif font-bold text-[#A9823D]">
          <Award className="w-4 h-4 text-[#A9823D]" />
          <span>{t.pages.family.hospitalityNote}</span>
          <Heart className="w-3.5 h-3.5 fill-[#C85A6B] text-[#C85A6B]" />
        </div>
      </motion.div>
    </div>
  );
};
