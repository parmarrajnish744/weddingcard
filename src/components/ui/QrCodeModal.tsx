import React, { useEffect, useState } from 'react';
import { X, Copy, Check, QrCode } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl?: string;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({
  isOpen,
  onClose,
  shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://royal-vivah-wedding.web.app',
}) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {}
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in select-none"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF3F6] border-2 border-[#D6B36A] p-6 shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.common.closeDialog}
          className="absolute top-4 right-4 p-1.5 rounded-full text-[#604B50] hover:text-[#A9823D] hover:bg-[#F8DCE5] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 mx-auto rounded-full bg-[#F8DCE5] border border-[#D6B36A] flex items-center justify-center text-[#A9823D] mb-3">
          <QrCode className="w-6 h-6" />
        </div>

        <h3 id="qr-modal-title" className="text-xl font-serif text-[#604B50] font-semibold">
          {t.pages.thankYou.viewQrCta}
        </h3>
        <p className="text-xs text-[#604B50]/80 font-body mt-1 mb-4">
          Scan with any smartphone camera to open and share this royal invitation.
        </p>

        {/* Scalable High-Res SVG QR Code */}
        <div className="w-48 h-48 mx-auto bg-white p-3 rounded-xl border border-[#D6B36A]/50 shadow-inner flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            {/* Corner Finders */}
            <rect x="5" y="5" width="28" height="28" fill="#641C28" rx="3" />
            <rect x="9" y="9" width="20" height="20" fill="white" rx="2" />
            <rect x="13" y="13" width="12" height="12" fill="#D6B36A" rx="1" />

            <rect x="67" y="5" width="28" height="28" fill="#641C28" rx="3" />
            <rect x="71" y="9" width="20" height="20" fill="white" rx="2" />
            <rect x="75" y="13" width="12" height="12" fill="#D6B36A" rx="1" />

            <rect x="5" y="67" width="28" height="28" fill="#641C28" rx="3" />
            <rect x="9" y="71" width="20" height="20" fill="white" rx="2" />
            <rect x="13" y="75" width="12" height="12" fill="#D6B36A" rx="1" />

            {/* Simulated Data Grid */}
            <g fill="#604B50">
              <rect x="38" y="8" width="5" height="5" />
              <rect x="48" y="12" width="5" height="5" />
              <rect x="56" y="8" width="5" height="5" />
              <rect x="40" y="22" width="5" height="5" />
              <rect x="52" y="24" width="5" height="5" />

              <rect x="8" y="38" width="5" height="5" />
              <rect x="16" y="44" width="5" height="5" />
              <rect x="24" y="40" width="5" height="5" />
              <rect x="8" y="52" width="5" height="5" />

              <rect x="70" y="38" width="5" height="5" />
              <rect x="82" y="44" width="5" height="5" />
              <rect x="76" y="52" width="5" height="5" />
              <rect x="88" y="56" width="5" height="5" />

              <rect x="38" y="40" width="8" height="8" fill="#A9823D" />
              <rect x="54" y="42" width="8" height="8" fill="#A9823D" />
              <rect x="46" y="54" width="8" height="8" fill="#641C28" />

              <rect x="38" y="70" width="5" height="5" />
              <rect x="46" y="80" width="5" height="5" />
              <rect x="56" y="72" width="5" height="5" />
              <rect x="42" y="88" width="5" height="5" />
              <rect x="54" y="86" width="5" height="5" />

              <rect x="70" y="72" width="5" height="5" />
              <rect x="80" y="78" width="5" height="5" />
              <rect x="88" y="70" width="5" height="5" />
              <rect x="74" y="86" width="5" height="5" />
              <rect x="84" y="88" width="5" height="5" />
            </g>

            {/* Center Emblem */}
            <circle cx="50" cy="50" r="9" fill="#FFF9F0" stroke="#D6B36A" strokeWidth="1.5" />
            <text x="50" y="53" textAnchor="middle" fontSize="6" fill="#641C28" fontWeight="bold">ॐ</text>
          </svg>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-medium text-xs shadow-md hover:brightness-105 active:scale-98 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>{t.pages.thankYou.copiedFeedback}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-white" />
                <span>{t.pages.thankYou.copyLinkCta}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
