import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { Share2, MessageSquare, Copy, Check, QrCode, RotateCcw, Heart, Sparkles } from 'lucide-react';
import { QrCodeModal } from '../components/ui/QrCodeModal';

interface Page16ThankYouProps {
  onRestart: () => void;
}

export const Page16ThankYou: React.FC<Page16ThankYouProps> = ({ onRestart }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : 'https://royal-vivah-wedding.web.app';
  const shareTitle = 'Royal Vivah: Ananya & Rohan Wedding Invitation';
  const shareText = 'You are cordially invited to celebrate the royal wedding of Ananya & Rohan in Udaipur, Rajasthan. Explore the royal invitation:';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {}
  };

  const handleShareNative = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {}
    } else {
      handleCopyLink();
    }
  };

  const handleShareWhatsApp = () => {
    const rawText = `${shareText} ${shareUrl}`;
    const encoded = encodeURIComponent(rawText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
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
          {t.blessings.aabhar}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#604B50] font-bold mt-1">
          {t.pages.thankYou.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.thankYou.subheadline}
        </p>
      </motion.div>

      {/* Main Closing Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="w-full bg-[#FFFDF9] border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF3F6] border border-[#D6B36A] flex items-center justify-center text-[#A9823D] mb-4 shadow-sm">
          <Heart className="w-8 h-8 fill-[#C85A6B] text-[#C85A6B]" />
        </div>

        <p className="text-xs sm:text-sm font-body text-[#604B50] leading-relaxed max-w-lg mx-auto mb-4">
          {t.pages.thankYou.closingMessage}
        </p>

        {/* Auspicious Couple Signature */}
        <div className="py-2">
          <div className="text-xl sm:text-2xl font-serif font-bold text-[#604B50]">
            Ananya <span className="text-[#A9823D]">&amp;</span> Rohan
          </div>
          <p className="text-xs font-serif italic text-[#A9823D] mt-0.5">
            and the Mehta &amp; Sharma Families
          </p>
        </div>

        {/* Sanskrit Blessing Callout */}
        <div className="mt-4 p-3 rounded-xl bg-[#FFF3F6] border border-[#D6B36A]/40 text-xs font-serif text-[#A9823D] italic">
          {t.pages.thankYou.blessingsFooter}
        </div>

        {/* Action Sharing Buttons Grid */}
        <div className="mt-6 pt-6 border-t border-[#D6B36A]/30 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-serif font-semibold shadow-sm hover:brightness-105 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.pages.thankYou.shareWhatsAppCta}</span>
          </button>

          <button
            type="button"
            onClick={handleShareNative}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white text-xs font-serif font-semibold shadow-sm hover:brightness-105 transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>{t.pages.thankYou.shareInvitationCta}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D6B36A] bg-[#FFF9F0] text-xs font-serif font-semibold text-[#604B50] hover:bg-[#F8DCE5] transition-all cursor-pointer shadow-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">{t.pages.thankYou.copiedFeedback}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#A9823D]" />
                <span>{t.pages.thankYou.copyLinkCta}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsQrOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#D6B36A] bg-[#FFF9F0] text-xs font-serif font-semibold text-[#604B50] hover:bg-[#F8DCE5] transition-all cursor-pointer shadow-sm"
          >
            <QrCode className="w-4 h-4 text-[#A9823D]" />
            <span>{t.pages.thankYou.viewQrCta}</span>
          </button>
        </div>

        {/* Back to Beginning Restart CTA */}
        <div className="mt-4 pt-4 border-t border-[#D6B36A]/20">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D6B36A]/60 bg-[#FFF3F6] text-xs font-serif font-semibold text-[#A9823D] hover:bg-[#F8DCE5] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.pages.thankYou.backToBeginningCta}</span>
          </button>
        </div>
      </motion.div>

      {/* QR Code Modal */}
      <QrCodeModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} shareUrl={shareUrl} />
    </div>
  );
};
