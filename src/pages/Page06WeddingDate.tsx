import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { Calendar, Clock, Compass, Download, Check, Star } from 'lucide-react';

export const Page06WeddingDate: React.FC = () => {
  const { t } = useLanguage();
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadIcs = () => {
    // Generate valid iCalendar (.ics) string for Google/Apple/Outlook Calendar
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Rakta Infotech//Royal Vivah Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:vivah-ananya-rohan-20261212@royalvivah.com',
      'DTSTAMP:20261201T000000Z',
      'DTSTART:20261212T140000Z', // 07:30 PM IST (UTC+5:30 -> 14:00 UTC)
      'DTEND:20261212T183000Z',
      'SUMMARY:Royal Vivah: Ananya & Rohan Wedding Ceremony',
      'DESCRIPTION:Sacred Hastamelap & Vivah Ceremony of Ananya & Rohan at The Oberoi Udaivilas, Udaipur.',
      'LOCATION:The Oberoi Udaivilas, Lake Pichola, Udaipur, Rajasthan, India',
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'ananya-rohan-wedding.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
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
          {t.blessings.shubhVivah}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#604B50] font-bold mt-1">
          {t.pages.weddingDate.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.weddingDate.subheadline}
        </p>
      </motion.div>

      {/* Main Calendar Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="w-full bg-[#FFFDF9] border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
      >
        {/* Decorative Header Bar */}
        <div className="bg-gradient-to-r from-[#D6B36A] via-[#E4B64D] to-[#A9823D] text-white py-2.5 px-4 rounded-xl shadow-sm mb-6 flex items-center justify-between">
          <span className="font-serif font-bold tracking-widest text-xs uppercase">
            {t.pages.weddingDate.dayOfWeek}
          </span>
          <span className="font-serif font-bold tracking-wider text-base sm:text-lg">
            {t.pages.weddingDate.calendarMonth} {t.pages.weddingDate.calendarYear}
          </span>
          <Star className="w-4 h-4 fill-white" />
        </div>

        {/* Date Highlight Hero */}
        <div className="my-4">
          <div className="inline-block relative">
            <span className="text-7xl sm:text-9xl font-serif font-bold text-[#604B50] tracking-tighter leading-none">
              12
            </span>
            <span className="absolute -top-1 -right-6 text-sm font-serif font-bold text-[#A9823D]">
              TH
            </span>
          </div>
          <div className="text-sm sm:text-base font-serif font-semibold text-[#A9823D] tracking-wide mt-2">
            Saturday • 12 December 2026
          </div>
        </div>

        {/* Vedic Muhurat & Astrological Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 pt-6 border-t border-[#D6B36A]/30 text-left">
          <div className="bg-[#FFF3F6] p-3.5 rounded-xl border border-[#D6B36A]/40 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-[#A9823D] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#A9823D] font-bold block">
                {t.pages.weddingDate.muhuratLabel}
              </span>
              <span className="text-xs font-serif font-semibold text-[#604B50]">
                {t.pages.weddingDate.muhuratValue}
              </span>
            </div>
          </div>

          <div className="bg-[#FFF3F6] p-3.5 rounded-xl border border-[#D6B36A]/40 flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-[#A9823D] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#A9823D] font-bold block">
                {t.pages.weddingDate.tithiLabel}
              </span>
              <span className="text-xs font-serif font-semibold text-[#604B50]">
                {t.pages.weddingDate.tithiValue}
              </span>
            </div>
          </div>

          <div className="bg-[#FFF3F6] p-3.5 rounded-xl border border-[#D6B36A]/40 flex items-start gap-2.5">
            <Compass className="w-4 h-4 text-[#A9823D] shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#A9823D] font-bold block">
                {t.pages.weddingDate.nakshatraLabel}
              </span>
              <span className="text-xs font-serif font-semibold text-[#604B50]">
                {t.pages.weddingDate.nakshatraValue}
              </span>
            </div>
          </div>
        </div>

        {/* Add to Calendar Download CTA */}
        <div className="mt-2">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-serif font-semibold text-xs shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>{t.pages.weddingDate.icsSuccess}</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-white" />
                <span>{t.pages.weddingDate.downloadIcsCta}</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
