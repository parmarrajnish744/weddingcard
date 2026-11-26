import type { PageId } from '../navigation/routes';

export type Language = 'en' | 'gu' | 'hi';

export interface PageNavCopy {
  shortTitle: string;
  fullTitle: string;
  navSubtitle: string;
}

export interface TranslationDictionary {
  common: {
    brandTitle: string;
    studioCredit: string;
    skipToContent: string;
    languageLabel: string;
    toggleLanguage: string;
    langCodeEn: string;
    langCodeGu: string;
    langCodeHi: string;
    openMenu: string;
    closeMenu: string;
    closeDialog: string;
    previous: string;
    next: string;
    pageWord: string;
    ofWord: string;
    photoPlaceholderLabel: string;
    viewPhoto: string;
    musicPlay: string;
    musicPause: string;
    musicAria: string;
    skipAnimation: string;
  };
  nav: {
    drawerTitle: string;
    drawerSubtitle: string;
    currentPageBadge: string;
    pages: Record<PageId, PageNavCopy>;
  };
  blessings: {
    shriGaneshayNamah: string;
    shubhVivah: string;
    mangalParinay: string;
    swagatam: string;
    saubhagyakankshini: string;
    aabhar: string;
    sacredMantra: string;
    shlokMeaning: string;
  };
  ceremonyLabels: {
    date: string;
    time: string;
    muhurat: string;
    venue: string;
    address: string;
    dressCode: string;
    detailsHeading: string;
    auspiciousTiming: string;
    addToCalendar: string;
    getDirections: string;
    copyAddress: string;
    copied: string;
  };
  pages: {
    envelope: {
      headline: string;
      sealTitle: string;
      ribbonText: string;
      openInvitationCta: string;
      skipAnimationCta: string;
      hint: string;
    };
    curtains: {
      headline: string;
      subheadline: string;
      enterCta: string;
      skipCta: string;
      hint: string;
    };
    welcome: {
      title: string;
      subtitle: string;
      blessingCallout: string;
      groomName: string;
      brideName: string;
      weddingDate: string;
      locationBadge: string;
      exploreCta: string;
    };
    couple: {
      headline: string;
      subheadline: string;
      togetherWithFamilies: string;
      brideTitle: string;
      brideBio: string;
      brideParentsLabel: string;
      groomTitle: string;
      groomBio: string;
      groomParentsLabel: string;
    };
    family: {
      headline: string;
      subheadline: string;
      brideFamilyHeading: string;
      groomFamilyHeading: string;
      grandparentsHeading: string;
      blessingsNote: string;
      hospitalityNote: string;
    };
    weddingDate: {
      headline: string;
      subheadline: string;
      calendarMonth: string;
      calendarYear: string;
      dayOfWeek: string;
      tithiLabel: string;
      tithiValue: string;
      muhuratLabel: string;
      muhuratValue: string;
      nakshatraLabel: string;
      nakshatraValue: string;
      downloadIcsCta: string;
      icsSuccess: string;
    };
    countdown: {
      headline: string;
      subheadline: string;
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
      celebrateCta: string;
      auspiciousArrival: string;
      liveStatus: string;
    };
    haldi: {
      themeTag: string;
      headline: string;
      subheadline: string;
      ritualSummary: string;
      dressCodeTip: string;
    };
    mehendi: {
      themeTag: string;
      headline: string;
      subheadline: string;
      ritualSummary: string;
      dressCodeTip: string;
    };
    sangeet: {
      themeTag: string;
      headline: string;
      subheadline: string;
      ritualSummary: string;
      dressCodeTip: string;
    };
    wedding: {
      themeTag: string;
      headline: string;
      subheadline: string;
      ritualSummary: string;
      muhuratHighlight: string;
      phereNote: string;
    };
    schedule: {
      headline: string;
      subheadline: string;
      filterAll: string;
      filterDay1: string;
      filterDay2: string;
      filterDay3: string;
      day1Title: string;
      day2Title: string;
      day3Title: string;
    };
    venue: {
      headline: string;
      subheadline: string;
      mapCardTitle: string;
      mapCardSubtitle: string;
      getDirectionsCta: string;
      copyAddressCta: string;
      copiedFeedback: string;
      mapIframeTitle: string;
      contactsHeading: string;
      distanceHeading: string;
      airportDistance: string;
      stationDistance: string;
    };
    gallery: {
      headline: string;
      subheadline: string;
      tapToEnlarge: string;
      filterAll: string;
      momentsCount: string;
    };
    rsvpPage: {
      headline: string;
      subheadline: string;
      formTitle: string;
      rsvpFormHeading: string;
      deadlineLabel: string;
      deadlineNotice: string;
      instantWhatsApp: string;
    };
    thankYou: {
      headline: string;
      subheadline: string;
      closingMessage: string;
      blessingsFooter: string;
      shareInvitationCta: string;
      shareWhatsAppCta: string;
      copyLinkCta: string;
      viewQrCta: string;
      copiedFeedback: string;
      fallbackFeedback: string;
      backToBeginningCta: string;
    };
  };
  countdown: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    completedText: string;
    regionLabel: string;
  };
  rsvpForm: {
    guestNameLabel: string;
    guestNamePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    guestCountLabel: string;
    attendanceLabel: string;
    attendingYes: string;
    attendingNo: string;
    eventsLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitCta: string;
    submitting: string;
    successHeading: string;
    successMessage: string;
    submitAnother: string;
    errors: {
      guestNameRequired: string;
      guestNameMinLength: string;
      mobileRequired: string;
      mobileInvalid: string;
      guestCountRequired: string;
      guestCountInvalidRange: string;
      attendanceRequired: string;
    };
  };
  lightbox: {
    dialogAriaLabel: string;
    closeAriaLabel: string;
    prevAriaLabel: string;
    nextAriaLabel: string;
    counterSeparator: string;
  };
}
