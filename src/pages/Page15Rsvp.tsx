import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { Send, CheckCircle2, MessageSquare, Heart, Sparkles, UserCheck, AlertCircle } from 'lucide-react';

interface RsvpFormData {
  fullName: string;
  mobile: string;
  guestsCount: number;
  attending: 'yes' | 'no';
  events: string[];
  message: string;
}

export const Page15Rsvp: React.FC = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState<RsvpFormData>({
    fullName: '',
    mobile: '',
    guestsCount: 2,
    attending: 'yes',
    events: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableEvents = [
    { id: 'Haldi', label: 'Haldi Rasam (10 Dec)' },
    { id: 'Mehendi', label: 'Mehendi Utsav (10 Dec)' },
    { id: 'Sangeet', label: 'Sangeet & Garba Night (11 Dec)' },
    { id: 'Wedding', label: 'Sacred Vivah Ceremony (12 Dec)' },
    { id: 'Reception', label: 'Royal Banquet & Reception (12 Dec)' },
  ];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = t.rsvpForm.errors.guestNameRequired;
    } else if (formData.fullName.trim().length < 3) {
      errs.fullName = t.rsvpForm.errors.guestNameMinLength;
    }

    const cleanMobile = formData.mobile.replace(/[\s\-+]/g, '');
    if (!cleanMobile) {
      errs.mobile = t.rsvpForm.errors.mobileRequired;
    } else if (cleanMobile.length < 10) {
      errs.mobile = t.rsvpForm.errors.mobileInvalid;
    }

    if (formData.guestsCount < 1 || formData.guestsCount > 10) {
      errs.guestsCount = t.rsvpForm.errors.guestCountInvalidRange;
    }

    return errs;
  };

  const handleEventToggle = (eventId: string) => {
    setFormData((prev) => {
      const exists = prev.events.includes(eventId);
      return {
        ...prev,
        events: exists ? prev.events.filter((e) => e !== eventId) : [...prev.events, eventId],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    // Save record to localStorage
    try {
      const existingRsvps = JSON.parse(localStorage.getItem('royal_vivah_rsvps') || '[]');
      existingRsvps.push({
        ...formData,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('royal_vivah_rsvps', JSON.stringify(existingRsvps));
    } catch (err) {}

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleSendViaWhatsApp = () => {
    const statusText = formData.attending === 'yes' ? 'Joyfully Attending with Family' : 'Sending Blessings from Afar';
    const eventsText = formData.attending === 'yes' ? formData.events.join(', ') : 'None';
    const rawMessage = `*Royal Vivah RSVP Confirmation*\n\n*Guest Name:* ${formData.fullName}\n*Mobile:* ${formData.mobile}\n*Status:* ${statusText}\n*Total Guests:* ${formData.guestsCount}\n*Ceremonies:* ${eventsText}\n*Special Message:* ${formData.message || 'Har Har Mahadev'}`;
    const encoded = encodeURIComponent(rawMessage);
    window.open(`https://api.whatsapp.com/send?phone=919876543210&text=${encoded}`, '_blank');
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
          {t.blessings.mangalParinay}
        </span>
        <h1 className="text-2xl sm:text-4xl font-serif text-[#604B50] font-bold mt-1">
          {t.pages.rsvpPage.headline}
        </h1>
        <p className="text-xs sm:text-sm font-body text-[#604B50]/80 mt-1 max-w-md mx-auto">
          {t.pages.rsvpPage.subheadline}
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="w-full bg-[#FFFDF9] border-2 border-[#D6B36A] rounded-2xl p-6 sm:p-8 shadow-xl relative text-left"
      >
        {isSubmitted ? (
          /* Success Screen */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#DCFCE7] border border-[#10B981] flex items-center justify-center text-[#059669] shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-serif font-bold text-[#604B50]">
              {t.rsvpForm.successHeading}
            </h2>

            <p className="text-xs sm:text-sm font-body text-[#604B50]/80 max-w-md mx-auto leading-relaxed">
              {t.rsvpForm.successMessage}
            </p>

            {/* Guest Summary Card */}
            <div className="p-4 rounded-xl bg-[#FFF3F6] border border-[#D6B36A]/40 text-left text-xs space-y-1.5 max-w-sm mx-auto font-serif">
              <div className="flex justify-between">
                <span className="text-[#A9823D] font-semibold">Guest:</span>
                <span className="text-[#604B50] font-bold">{formData.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A9823D] font-semibold">Status:</span>
                <span className="text-[#604B50] font-bold">
                  {formData.attending === 'yes' ? 'Attending' : 'Declined with Blessings'}
                </span>
              </div>
              {formData.attending === 'yes' && (
                <div className="flex justify-between">
                  <span className="text-[#A9823D] font-semibold">Total Guests:</span>
                  <span className="text-[#604B50] font-bold">{formData.guestsCount}</span>
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleSendViaWhatsApp}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white font-serif text-xs font-semibold shadow-md hover:brightness-105 transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.pages.rsvpPage.instantWhatsApp}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#D6B36A] bg-[#FFF9F0] text-xs font-serif font-semibold text-[#604B50] hover:bg-[#F8DCE5] transition-all cursor-pointer"
              >
                <span>{t.rsvpForm.submitAnother}</span>
              </button>
            </div>
          </div>
        ) : (
          /* RSVP Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-xs text-[#A9823D] font-serif font-semibold italic border-b border-[#D6B36A]/30 pb-2">
              {t.pages.rsvpPage.deadlineNotice}
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-serif font-bold text-[#604B50] mb-1">
                {t.rsvpForm.guestNameLabel} <span className="text-[#C85A6B]">*</span>
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder={t.rsvpForm.guestNamePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6B36A]/60 bg-white text-xs font-body text-[#604B50] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]"
              />
              {errors.fullName && (
                <div className="flex items-center gap-1 text-[11px] text-[#C85A6B] mt-1 font-body">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.fullName}</span>
                </div>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-serif font-bold text-[#604B50] mb-1">
                {t.rsvpForm.mobileLabel} <span className="text-[#C85A6B]">*</span>
              </label>
              <input
                type="tel"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                placeholder={t.rsvpForm.mobilePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6B36A]/60 bg-white text-xs font-body text-[#604B50] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]"
              />
              {errors.mobile && (
                <div className="flex items-center gap-1 text-[11px] text-[#C85A6B] mt-1 font-body">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.mobile}</span>
                </div>
              )}
            </div>

            {/* Attendance Radio Buttons */}
            <div>
              <label className="block text-xs font-serif font-bold text-[#604B50] mb-1.5">
                {t.rsvpForm.attendanceLabel} <span className="text-[#C85A6B]">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, attending: 'yes' })}
                  className={`p-2.5 rounded-xl border text-xs font-serif font-semibold text-left transition-all cursor-pointer ${
                    formData.attending === 'yes'
                      ? 'bg-[#F8DCE5] border-[#D6B36A] text-[#604B50] ring-1 ring-[#D6B36A]'
                      : 'bg-white border-[#D6B36A]/40 text-[#604B50]/70'
                  }`}
                >
                  ✓ {t.rsvpForm.attendingYes}
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, attending: 'no' })}
                  className={`p-2.5 rounded-xl border text-xs font-serif font-semibold text-left transition-all cursor-pointer ${
                    formData.attending === 'no'
                      ? 'bg-[#F8DCE5] border-[#D6B36A] text-[#604B50] ring-1 ring-[#D6B36A]'
                      : 'bg-white border-[#D6B36A]/40 text-[#604B50]/70'
                  }`}
                >
                  ✕ {t.rsvpForm.attendingNo}
                </button>
              </div>
            </div>

            {formData.attending === 'yes' && (
              <>
                {/* Guest Count */}
                <div>
                  <label className="block text-xs font-serif font-bold text-[#604B50] mb-1">
                    {t.rsvpForm.guestCountLabel}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={formData.guestsCount}
                      onChange={(e) =>
                        setFormData({ ...formData, guestsCount: parseInt(e.target.value, 10) })
                      }
                      className="w-full accent-[#D6B36A]"
                    />
                    <span className="w-10 h-10 rounded-xl bg-[#F8DCE5] border border-[#D6B36A] flex items-center justify-center font-serif font-bold text-sm text-[#604B50] shrink-0">
                      {formData.guestsCount}
                    </span>
                  </div>
                </div>

                {/* Event Selection */}
                <div>
                  <label className="block text-xs font-serif font-bold text-[#604B50] mb-1.5">
                    {t.rsvpForm.eventsLabel}
                  </label>
                  <div className="space-y-1.5">
                    {availableEvents.map((evt) => (
                      <label
                        key={evt.id}
                        className="flex items-center gap-2 p-2 rounded-lg bg-[#FFF9F0] border border-[#D6B36A]/30 text-xs font-serif text-[#604B50] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.events.includes(evt.id)}
                          onChange={() => handleEventToggle(evt.id)}
                          className="accent-[#D6B36A] rounded"
                        />
                        <span>{evt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Message / Blessings */}
            <div>
              <label className="block text-xs font-serif font-bold text-[#604B50] mb-1">
                {t.rsvpForm.messageLabel}
              </label>
              <textarea
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t.rsvpForm.messagePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6B36A]/60 bg-white text-xs font-body text-[#604B50] focus:outline-none focus:ring-2 focus:ring-[#D6B36A]"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D6B36A] to-[#A9823D] text-white font-serif font-semibold text-xs shadow-md hover:brightness-105 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? t.rsvpForm.submitting : t.rsvpForm.submitCta}</span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
