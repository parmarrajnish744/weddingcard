import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { SilkCurtains } from '../components/ornaments/SilkCurtains';
import { Sparkles, ArrowRight, FastForward } from 'lucide-react';

interface Page02CurtainsProps {
  onContinue: () => void;
  onSkip?: () => void;
}

export const Page02Curtains: React.FC<Page02CurtainsProps> = ({
  onContinue,
  onSkip,
}) => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenCurtains = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onContinue();
    }, 1300);
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-2 sm:p-4 text-center overflow-hidden">
      {/* Outer Curtains Frame */}
      <div className="w-full max-w-xl aspect-[4/5] sm:aspect-[16/11] rounded-2xl border-2 border-[#D6B36A] shadow-2xl overflow-hidden relative bg-[#FFFDF9]">
        <SilkCurtains isOpen={isOpen} onOpenClick={handleOpenCurtains}>
          {/* Content revealed behind the drapes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto"
          >
            <div className="w-14 h-14 rounded-full bg-[#FFF3F6] border border-[#D6B36A] flex items-center justify-center text-[#A9823D] mb-3 shadow-sm">
              <Sparkles className="w-7 h-7 text-[#D6B36A]" />
            </div>

            <div className="text-xs uppercase tracking-[0.25em] text-[#A9823D] font-serif font-bold mb-1">
              {t.blessings.mangalParinay}
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#604B50] font-bold">
              {t.pages.curtains.headline}
            </h2>

            <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-2 mb-5 leading-relaxed">
              {t.pages.curtains.subheadline}
            </p>

            <button
              type="button"
              onClick={onContinue}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-serif text-xs font-semibold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>{t.pages.curtains.enterCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </SilkCurtains>
      </div>

      {/* Helper Controls underneath */}
      <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
        {!isOpen && (
          <button
            type="button"
            onClick={handleOpenCurtains}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-serif text-xs font-semibold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>{t.pages.curtains.enterCta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}

        {onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-body text-[#A9823D] hover:text-[#604B50] transition-colors cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>{t.pages.curtains.skipCta}</span>
          </button>
        )}
      </div>
    </div>
  );
};
