import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { Calendar, Clock, MapPin, Sparkles, Filter } from 'lucide-react';

interface EventItem {
  id: string;
  day: number;
  dateStr: string;
  timeRange: string;
  title: string;
  venue: string;
  description: string;
  accentColor: string;
  tag: string;
}

export const Page12Schedule: React.FC = () => {
  const { t } = useLanguage();
  const [filterDay, setFilterDay] = useState<number>(0); // 0 = all, 1 = day 1, 2 = day 2, 3 = day 3

  const events: EventItem[] = [
    {
      id: 'event-haldi',
      day: 1,
      dateStr: 'Thursday, 10 Dec 2026',
      timeRange: '10:00 AM – 01:00 PM',
      title: t.pages.haldi.headline,
      venue: 'The Sunlit Courtyard, Udaivilas',
      description: t.pages.haldi.ritualSummary,
      accentColor: '#D97706',
      tag: 'Haldi & Pithi',
    },
    {
      id: 'event-mehendi',
      day: 1,
      dateStr: 'Thursday, 10 Dec 2026',
      timeRange: '04:00 PM – 07:30 PM',
      title: t.pages.mehendi.headline,
      venue: 'Gulmohar Lawns, Lake Pichola',
      description: t.pages.mehendi.ritualSummary,
      accentColor: '#059669',
      tag: 'Mehendi & Music',
    },
    {
      id: 'event-hightea',
      day: 2,
      dateStr: 'Friday, 11 Dec 2026',
      timeRange: '03:30 PM – 05:30 PM',
      title: 'Royal Heritage High Tea',
      venue: 'Chandni Terrace Overlooking Lake Pichola',
      description: 'Delightful artisanal Gujarati teas, Mewari snacks, and classical instrumental melodies.',
      accentColor: '#A9823D',
      tag: 'Hospitality',
    },
    {
      id: 'event-sangeet',
      day: 2,
      dateStr: 'Friday, 11 Dec 2026',
      timeRange: '07:00 PM – 11:30 PM',
      title: t.pages.sangeet.headline,
      venue: 'The Grand Ballroom, The Oberoi Udaivilas',
      description: t.pages.sangeet.ritualSummary,
      accentColor: '#DB2777',
      tag: 'Sangeet & Garba',
    },
    {
      id: 'event-baraat',
      day: 3,
      dateStr: 'Saturday, 12 Dec 2026',
      timeRange: '05:00 PM – 06:45 PM',
      title: 'Royal Swagat & Baraat Procession',
      venue: 'Palace Promenade to Main Portico',
      description: 'Grand royal procession with decorated regal horses, royal shehnai troupe, and warm family welcome.',
      accentColor: '#C85A6B',
      tag: 'Baraat',
    },
    {
      id: 'event-wedding',
      day: 3,
      dateStr: 'Saturday, 12 Dec 2026',
      timeRange: '07:30 PM – 10:30 PM',
      title: t.pages.wedding.headline,
      venue: 'Jagmandir Island Palace, Lake Pichola',
      description: t.pages.wedding.ritualSummary,
      accentColor: '#641C28',
      tag: 'Sacred Vivah',
    },
    {
      id: 'event-reception',
      day: 3,
      dateStr: 'Saturday, 12 Dec 2026',
      timeRange: '08:30 PM – Midnight',
      title: 'Grand Royal Banquet & Reception',
      venue: 'The Royal Courtyard, Jagmandir Island',
      description: 'A lavish royal banquet featuring multi-course royal Mewari & Gujarati delicacies.',
      accentColor: '#A9823D',
      tag: 'Reception',
    },
  ];

  const filteredEvents = filterDay === 0 ? events : events.filter((e) => e.day === filterDay);

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4 text-center max-w-3xl mx-auto">
      {/* Chapter Heading */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-[#A9823D] font-serif font-bold">
          {t.blessings.mangalParinay}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#604B50] font-bold mt-1">
          {t.pages.schedule.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.schedule.subheadline}
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setFilterDay(0)}
          className={`px-3 py-1.5 rounded-full text-xs font-serif font-semibold border transition-all cursor-pointer ${
            filterDay === 0
              ? 'bg-[#D6B36A] text-white border-[#D6B36A] shadow-sm'
              : 'bg-[#FFF9F0] text-[#604B50] border-[#D6B36A]/50 hover:bg-[#F8DCE5]'
          }`}
        >
          {t.pages.schedule.filterAll}
        </button>

        <button
          type="button"
          onClick={() => setFilterDay(1)}
          className={`px-3 py-1.5 rounded-full text-xs font-serif font-semibold border transition-all cursor-pointer ${
            filterDay === 1
              ? 'bg-[#D6B36A] text-white border-[#D6B36A] shadow-sm'
              : 'bg-[#FFF9F0] text-[#604B50] border-[#D6B36A]/50 hover:bg-[#F8DCE5]'
          }`}
        >
          {t.pages.schedule.filterDay1}
        </button>

        <button
          type="button"
          onClick={() => setFilterDay(2)}
          className={`px-3 py-1.5 rounded-full text-xs font-serif font-semibold border transition-all cursor-pointer ${
            filterDay === 2
              ? 'bg-[#D6B36A] text-white border-[#D6B36A] shadow-sm'
              : 'bg-[#FFF9F0] text-[#604B50] border-[#D6B36A]/50 hover:bg-[#F8DCE5]'
          }`}
        >
          {t.pages.schedule.filterDay2}
        </button>

        <button
          type="button"
          onClick={() => setFilterDay(3)}
          className={`px-3 py-1.5 rounded-full text-xs font-serif font-semibold border transition-all cursor-pointer ${
            filterDay === 3
              ? 'bg-[#D6B36A] text-white border-[#D6B36A] shadow-sm'
              : 'bg-[#FFF9F0] text-[#604B50] border-[#D6B36A]/50 hover:bg-[#F8DCE5]'
          }`}
        >
          {t.pages.schedule.filterDay3}
        </button>
      </div>

      {/* Events Timeline Cards List */}
      <div className="w-full space-y-4 text-left">
        {filteredEvents.map((evt, idx) => (
          <motion.div
            key={evt.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="bg-[#FFFDF9] border border-[#D6B36A] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
          >
            {/* Top Indicator Strip */}
            <div
              className="absolute top-0 inset-x-0 h-1"
              style={{ backgroundColor: evt.accentColor }}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full font-body text-white"
                  style={{ backgroundColor: evt.accentColor }}
                >
                  {evt.tag}
                </span>
                <span className="text-xs font-serif font-semibold text-[#A9823D]">
                  {evt.dateStr}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-[#604B50]">
                <Clock className="w-3.5 h-3.5 text-[#A9823D]" />
                <span>{evt.timeRange}</span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#604B50] mb-1">
              {evt.title}
            </h3>

            <div className="flex items-center gap-1.5 text-xs text-[#A9823D] font-serif mb-2">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{evt.venue}</span>
            </div>

            <p className="text-xs font-body text-[#604B50]/80 leading-relaxed">
              {evt.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
