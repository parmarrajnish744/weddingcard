import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { EnvelopeFlap } from '../components/ornaments/EnvelopeFlap';
import { Sparkles, ArrowRight, FastForward } from 'lucide-react';

interface Page01EnvelopeProps {
  onOpenInvitation: () => void;
  onSkipToIntro?: () => void;
}

export const Page01Envelope: React.FC<Page01EnvelopeProps> = ({
  onOpenInvitation,
  onSkipToIntro,
}) => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleEnvelopeClick = () => {
    if (isOpen) return;
    setIsOpen(true);
    // After smooth opening animation, advance to next chapter
    setTimeout(() => {
      onOpenInvitation();
    }, 1100);
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center overflow-hidden">
      {/* Decorative Golden Ambient Halo */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-[#F8DCE5]/60 via-[#D6B36A]/20 to-transparent blur-3xl pointer-events-none" />

      {/* Chapter Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9F0] border border-[#D6B36A]/60 shadow-sm text-xs font-serif text-[#A9823D] mb-4"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
        <span>{t.blessings.shriGaneshayNamah}</span>
      </motion.div>

      {/* Main Proclamation Title */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-2xl sm:text-4xl md:text-5xl font-serif text-[#604B50] font-bold tracking-tight mb-2 max-w-xl"
      >
        {t.pages.envelope.headline}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-xs sm:text-sm font-body text-[#604B50]/80 max-w-md mb-6 leading-relaxed"
      >
        {t.pages.envelope.hint}
      </motion.p>

      {/* 3D Envelope Component */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="w-full max-w-md my-2"
      >
        <EnvelopeFlap
          isOpen={isOpen}
          onOpenClick={handleEnvelopeClick}
          coupleInitials="A & R"
        />
      </motion.div>

      {/* Interaction CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 flex flex-col sm:flex-row items-center gap-3"
      >
        <button
          type="button"
          onClick={handleEnvelopeClick}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D6B36A] via-[#E4B64D] to-[#A9823D] text-white font-serif font-semibold text-sm shadow-lg hover:brightness-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>{t.pages.envelope.openInvitationCta}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {onSkipToIntro && (
          <button
            type="button"
            onClick={onSkipToIntro}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-body text-[#A9823D] hover:text-[#604B50] hover:bg-[#F8DCE5]/40 transition-colors cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>{t.pages.envelope.skipAnimationCta}</span>
          </button>
        )}
      </motion.div>
    </div>
  );
};
