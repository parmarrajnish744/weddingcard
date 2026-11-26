import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { X, ChevronLeft, ChevronRight, Eye, Sparkles, Heart } from 'lucide-react';

interface GalleryMoment {
  id: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  primaryColor: string;
  secondaryColor: string;
}

export const Page14Gallery: React.FC = () => {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const moments: GalleryMoment[] = [
    {
      id: 'gallery-1',
      title: 'The Royal Proposal at Lake Pichola',
      date: 'February 2025',
      location: 'Udaipur, Rajasthan',
      caption: 'Beneath the twilight sky as golden lamps floated on Pichola, an eternal promise of companionship was made.',
      primaryColor: '#F8DCE5',
      secondaryColor: '#D6B36A',
    },
    {
      id: 'gallery-2',
      title: 'First Glimpse at Chand Baori',
      date: 'April 2025',
      location: 'Abhaneri, Rajasthan',
      caption: 'Surrounded by ancient geometric stone steps, their souls recognized each other across lifetimes.',
      primaryColor: '#FFF3F6',
      secondaryColor: '#A9823D',
    },
    {
      id: 'gallery-3',
      title: 'Sunset at Monsoon Palace',
      date: 'July 2025',
      location: 'Sajjangarh, Udaipur',
      caption: 'Gazing at the panoramic Aravalli hills shrouded in monsoon mist, sharing dreams of a shared future.',
      primaryColor: '#FEF3C7',
      secondaryColor: '#D97706',
    },
    {
      id: 'gallery-4',
      title: 'The Sagai (Engagement) Ceremony',
      date: 'November 2025',
      location: 'Vadodara, Gujarat',
      caption: 'Exchanging the sacred rings with the blessings of elders, surrounded by auspicious chants and jasmine blossoms.',
      primaryColor: '#FCE7ED',
      secondaryColor: '#C85A6B',
    },
    {
      id: 'gallery-5',
      title: 'Courtyard Stroll under Jasmine Arches',
      date: 'January 2026',
      location: 'The Oberoi Udaivilas',
      caption: 'Walking hand in hand through heritage corridors bathed in morning sunlight, anticipating the sacred vows.',
      primaryColor: '#DCFCE7',
      secondaryColor: '#059669',
    },
    {
      id: 'gallery-6',
      title: 'Evening Starlight by the Island Palace',
      date: 'March 2026',
      location: 'Jagmandir Island Palace',
      caption: 'As chandeliers cast ripples upon tranquil waters, their laughter reflected the joyous journey ahead.',
      primaryColor: '#FDF2F8',
      secondaryColor: '#DB2777',
    },
  ];

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null ? (prev + 1) % moments.length : null));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + moments.length) % moments.length : null,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, moments.length]);

  const activeMoment = selectedIndex !== null ? moments[selectedIndex] : null;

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
          {t.pages.gallery.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.gallery.subheadline}
        </p>
      </motion.div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full">
        {moments.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="group relative bg-[#FFFDF9] rounded-2xl border border-[#D6B36A] overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer select-none"
            onClick={() => setSelectedIndex(index)}
          >
            {/* Visual Thumbnail Frame */}
            <div
              className="w-full aspect-[4/3] flex flex-col items-center justify-center p-4 relative"
              style={{
                background: `linear-gradient(135deg, ${item.primaryColor} 0%, #FFFDF9 100%)`,
              }}
            >
              <div className="w-14 h-14 rounded-full border border-[#D6B36A] flex items-center justify-center text-[#A9823D] bg-white/80 shadow-sm group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 fill-[#D6B36A] text-[#D6B36A]" />
              </div>

              <div className="absolute inset-0 bg-[#3D262C]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-1.5 text-xs font-serif font-semibold">
                <Eye className="w-4 h-4" />
                <span>View Portrait</span>
              </div>
            </div>

            {/* Thumbnail Caption */}
            <div className="p-3 text-left">
              <span className="text-[10px] uppercase font-serif tracking-wider text-[#A9823D] font-bold block">
                {item.date} • {item.location}
              </span>
              <h3 className="text-xs sm:text-sm font-serif font-bold text-[#604B50] truncate mt-0.5">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 text-xs text-[#604B50]/70 font-body">
        {t.pages.gallery.tapToEnlarge}
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeMoment !== null && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative w-full max-w-2xl bg-[#FFFDF9] rounded-2xl border-2 border-[#D6B36A] overflow-hidden shadow-2xl p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-[#604B50] hover:text-[#A9823D] hover:bg-[#F8DCE5] transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev & Next Controls */}
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) =>
                    prev !== null ? (prev - 1 + moments.length) % moments.length : null,
                  )
                }
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#FFF9F0]/80 border border-[#D6B36A] text-[#604B50] hover:bg-white shadow-md cursor-pointer transition-transform active:scale-95"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((prev) => (prev !== null ? (prev + 1) % moments.length : null))
                }
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#FFF9F0]/80 border border-[#D6B36A] text-[#604B50] hover:bg-white shadow-md cursor-pointer transition-transform active:scale-95"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Main Photo Visual Representation */}
              <div
                className="w-full aspect-[16/10] rounded-xl border border-[#D6B36A]/60 flex flex-col items-center justify-center p-6 text-center shadow-inner relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${activeMoment.primaryColor} 0%, #FFFFFF 100%)`,
                }}
              >
                <div className="w-20 h-20 rounded-full border-2 border-[#D6B36A] flex items-center justify-center text-[#A9823D] bg-white/90 shadow-md mb-2">
                  <Sparkles className="w-10 h-10 text-[#D6B36A]" />
                </div>
                <div className="text-xs font-serif uppercase tracking-widest text-[#A9823D] font-bold">
                  Fine Art Memory {selectedIndex + 1} of {moments.length}
                </div>
              </div>

              {/* Moment Info */}
              <div className="mt-4 text-left">
                <div className="flex items-center justify-between text-xs text-[#A9823D] font-serif font-semibold">
                  <span>{activeMoment.location}</span>
                  <span>{activeMoment.date}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#604B50] mt-1">
                  {activeMoment.title}
                </h2>
                <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-2 leading-relaxed">
                  {activeMoment.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
