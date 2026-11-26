import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { MapPin, Navigation, Copy, Check, Phone, Plane, Train, Sparkles } from 'lucide-react';

export const Page13Venue: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [showMap, setShowMap] = useState(true);

  const fullAddress = 'The Oberoi Udaivilas, Haridas Ji Ki Magri, Mulla Talai, Udaipur, Rajasthan 313001, India';
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=The+Oberoi+Udaivilas+Udaipur';

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {}
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-3xl mx-auto">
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
          {t.pages.venue.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.venue.subheadline}
        </p>
      </motion.div>

      {/* Main Venue Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="w-full bg-[#FFFDF9] border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative text-left"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F8DCE5] border border-[#D6B36A]/50 text-[11px] font-serif font-bold text-[#A9823D] mb-1.5">
              <Sparkles className="w-3 h-3 text-[#D6B36A]" />
              <span>Royal Heritage Destination</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#604B50]">
              {t.pages.venue.mapCardTitle}
            </h2>
            <p className="text-xs font-body text-[#604B50]/80 mt-1">
              {t.pages.venue.mapCardSubtitle}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D6B36A] bg-[#FFF9F0] text-xs font-serif font-semibold text-[#604B50] hover:bg-[#F8DCE5] transition-all cursor-pointer shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">{t.pages.venue.copiedFeedback}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#A9823D]" />
                  <span>{t.pages.venue.copyAddressCta}</span>
                </>
              )}
            </button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white text-xs font-serif font-semibold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{t.pages.venue.getDirectionsCta}</span>
            </a>
          </div>
        </div>

        {/* Google Maps Embed iframe with Fallback */}
        <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl overflow-hidden border border-[#D6B36A]/40 bg-[#FFF3F6] relative shadow-inner my-4">
          <iframe
            title={t.pages.venue.mapIframeTitle}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=The+Oberoi+Udaivilas+Udaipur&t=&z=15&ie=UTF8&iwloc=&output=embed"
          />
        </div>

        {/* Travel Distances & Connectivity Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#D6B36A]/30 text-xs">
          <div className="bg-[#FFF3F6] p-3 rounded-xl border border-[#D6B36A]/40 flex items-center gap-2.5">
            <Plane className="w-4 h-4 text-[#A9823D] shrink-0" />
            <span className="text-[#604B50] font-body">
              {t.pages.venue.airportDistance}
            </span>
          </div>

          <div className="bg-[#FFF3F6] p-3 rounded-xl border border-[#D6B36A]/40 flex items-center gap-2.5">
            <Train className="w-4 h-4 text-[#A9823D] shrink-0" />
            <span className="text-[#604B50] font-body">
              {t.pages.venue.stationDistance}
            </span>
          </div>
        </div>

        {/* Concierge Helpdesk Contacts */}
        <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-serif text-[#604B50]">
          <span className="font-bold text-[#A9823D]">
            {t.pages.venue.contactsHeading}:
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-1 hover:text-[#A9823D] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#A9823D]" />
              <span>Wedding Concierge: +91 98765 43210</span>
            </a>
            <a
              href="tel:+912942433300"
              className="inline-flex items-center gap-1 hover:text-[#A9823D] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#A9823D]" />
              <span>The Oberoi Front Desk: +91 294 243 3300</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
