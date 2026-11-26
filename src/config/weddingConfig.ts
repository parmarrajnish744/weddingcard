export interface LocalizedText {
  en: string;
  gu: string;
}

export interface CeremonyEventConfig {
  id: 'haldi' | 'mehendi' | 'sangeet' | 'wedding' | 'reception';
  title: LocalizedText;
  subtitle: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  muhurat?: LocalizedText;
  venue: LocalizedText;
  address: LocalizedText;
  dressCode: LocalizedText;
  description: LocalizedText;
}

export interface TimelineEntry {
  id: string;
  dateLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  photoId: PhotoSlotId;
}

export type PhotoSlotId =
  | 'coupleHero'
  | 'storyEngagement'
  | 'storyFirstMeet'
  | 'storyProposal'
  | 'receptionCouple'
  | 'thankYouCouple';

export interface WeddingConfig {
  brand: {
    studioName: string;
    themeName: LocalizedText;
    tagline: LocalizedText;
  };
  couple: {
    brideName: LocalizedText;
    groomName: LocalizedText;
    hashtagPlaceholder: string;
  };
  families: {
    brideParents: LocalizedText;
    brideFamilyName: LocalizedText;
    groomParents: LocalizedText;
    groomFamilyName: LocalizedText;
    blessingNote: LocalizedText;
  };
  wedding: {
    dateDisplay: LocalizedText;
    muhuratDisplay: LocalizedText;
    countdownTargetISO: string;
  };
  events: Record<CeremonyEventConfig['id'], CeremonyEventConfig>;
  story: {
    headline: LocalizedText;
    narrative: LocalizedText;
    timeline: TimelineEntry[];
  };
  venue: {
    name: LocalizedText;
    addressLines: LocalizedText[];
    cityPin: LocalizedText;
    landmarkNote: LocalizedText;
    mapsQuery: string;
    mapsUrl: string;
    contacts: Array<{
      id: string;
      name: LocalizedText;
      role: LocalizedText;
      phone: string;
    }>;
  };
  rsvp: {
    whatsappNumber: string;
    deadlineDisplay: LocalizedText;
    maxGuests: number;
  };
  photos: Record<
    PhotoSlotId,
    {
      id: PhotoSlotId;
      title: LocalizedText;
      caption: LocalizedText;
      aspect: 'portrait' | 'landscape' | 'square';
    }
  >;
}

export const weddingConfig: WeddingConfig = {
  brand: {
    studioName: 'Rakta Infotech',
    themeName: {
      en: 'Royal Vivah',
      gu: 'રોયલ વિવાહ',
    },
    tagline: {
      en: 'Shubh Vivah Digital Invitation',
      gu: 'શુભ વિવાહ ડિજિટલ આમંત્રણ',
    },
  },
  couple: {
    brideName: {
      en: '[Bride Name]',
      gu: '[કન્યાનું નામ]',
    },
    groomName: {
      en: '[Groom Name]',
      gu: '[વરરાજાનું નામ]',
    },
    hashtagPlaceholder: '#[BrideAndGroomHashtag]',
  },
  families: {
    brideParents: {
      en: '[Bride Mother Name] & [Bride Father Name]',
      gu: '[કન્યાના માતાનું નામ] અને [કન્યાના પિતાનું નામ]',
    },
    brideFamilyName: {
      en: '[Bride Family Name]',
      gu: '[કન્યા પરિવારનું નામ]',
    },
    groomParents: {
      en: '[Groom Mother Name] & [Groom Father Name]',
      gu: '[વરરાજાના માતાનું નામ] અને [વરરાજાના પિતાનું નામ]',
    },
    groomFamilyName: {
      en: '[Groom Family Name]',
      gu: '[વરરાજા પરિવારનું નામ]',
    },
    blessingNote: {
      en: '[Family Blessing Message Placeholder — With the sacred blessings of our elders and loved ones]',
      gu: '[કૌટુંબિક આશીર્વાદ સંદેશ — વડીલો અને સ્નેહીજનોના પાવન આશીર્વાદ સહ]',
    },
  },
  wedding: {
    dateDisplay: {
      en: '[Wedding Date Placeholder]',
      gu: '[લગ્નની તારીખ]',
    },
    muhuratDisplay: {
      en: '[Auspicious Muhurat Time]',
      gu: '[શુભ મુહૂર્તનો સમય]',
    },
    countdownTargetISO: '2027-02-14T10:30:00+05:30',
  },
  events: {
    haldi: {
      id: 'haldi',
      title: {
        en: 'Haldi Ceremony',
        gu: 'હલ્દી સમારોહ',
      },
      subtitle: {
        en: 'Pithi & Sacred Turmeric Blessings',
        gu: 'પીઠી અને શુભ હલ્દી વિધિ',
      },
      date: {
        en: '[Haldi Date Placeholder]',
        gu: '[હલ્દીની તારીખ]',
      },
      time: {
        en: '[Haldi Time Placeholder]',
        gu: '[હલ્દીનો સમય]',
      },
      venue: {
        en: '[Haldi Venue Placeholder]',
        gu: '[હલ્દીનું સ્થળ]',
      },
      address: {
        en: '[Haldi Venue Address Placeholder]',
        gu: '[હલ્દી સ્થળનું સરનામું]',
      },
      dressCode: {
        en: '[Haldi Dress Code Placeholder — Shades of Yellow]',
        gu: '[હલ્દી ડ્રેસ કોડ — પીળા રંગના પરંપરાગત વસ્ત્રો]',
      },
      description: {
        en: 'A joyful morning of sacred turmeric, marigold petals, and folk songs welcoming auspicious beginnings.',
        gu: 'હલ્દી, ગલગોટાના ફૂલો અને મંગળ લોકગીતો સાથે શુભ આરંભની આનંદમય સવાર.',
      },
    },
    mehendi: {
      id: 'mehendi',
      title: {
        en: 'Mehendi Ceremony',
        gu: 'મહેંદી સમારોહ',
      },
      subtitle: {
        en: 'Henna Artistry & Floral Afternoon',
        gu: 'મહેંદી રસમ અને ફૂલોની સજાવટ',
      },
      date: {
        en: '[Mehendi Date Placeholder]',
        gu: '[મહેંદીની તારીખ]',
      },
      time: {
        en: '[Mehendi Time Placeholder]',
        gu: '[મહેંદીનો સમય]',
      },
      venue: {
        en: '[Mehendi Venue Placeholder]',
        gu: '[મહેંદીનું સ્થળ]',
      },
      address: {
        en: '[Mehendi Venue Address Placeholder]',
        gu: '[મહેંદી સ્થળનું સરનામું]',
      },
      dressCode: {
        en: '[Mehendi Dress Code Placeholder — Traditional Green Attire]',
        gu: '[મહેંદી ડ્રેસ કોડ — લીલા રંગના પરંપરાગત વસ્ત્રો]',
      },
      description: {
        en: 'Graceful henna patterns, melodious folk songs, and celebration in refreshing Temple Green ambience.',
        gu: 'મહેંદીની સુંદર ભાત, મધુર લોકગીતો અને મંદિરી લીલા રંગના ખુશનુમા વાતાવરણમાં ઉત્સવ.',
      },
    },
    sangeet: {
      id: 'sangeet',
      title: {
        en: 'Sangeet / Garba Night',
        gu: 'સંગીત અને રાસ-ગરબા સંધ્યા',
      },
      subtitle: {
        en: 'Dandiya Raas & Gujarati Cultural Celebration',
        gu: 'રાસ-ગરબા અને ભવ્ય સાંસ્કૃતિક ઉત્સવ',
      },
      date: {
        en: '[Sangeet Date Placeholder]',
        gu: '[સંગીત સંધ્યાની તારીખ]',
      },
      time: {
        en: '[Sangeet Time Placeholder]',
        gu: '[સંગીત સંધ્યાનો સમય]',
      },
      venue: {
        en: '[Sangeet Venue Placeholder]',
        gu: '[સંગીત સંધ્યાનું સ્થળ]',
      },
      address: {
        en: '[Sangeet Venue Address Placeholder]',
        gu: '[સંગીત સંધ્યાનું સરનામું]',
      },
      dressCode: {
        en: '[Sangeet Dress Code Placeholder — Festive Indo-Western or Chaniya Choli]',
        gu: '[સંગીત ડ્રેસ કોડ — ટ્રેડિશનલ ચણિયાચોળી અથવા ઇન્ડો-વેસ્ટર્ન]',
      },
      description: {
        en: 'An energetic evening of rhythm, Garba beats, traditional dandiya, and delightful dance performances.',
        gu: 'ઢોલના તાલે, રાસ-ગરબાની રમઝટ અને ઉત્સાહભર્યા નૃત્ય સાથે આનંદમય સાંસ્કૃતિક સંધ્યા.',
      },
    },
    wedding: {
      id: 'wedding',
      title: {
        en: 'Wedding Ceremony',
        gu: 'શુભ લગ્ન વિધિ',
      },
      subtitle: {
        en: 'Vedic Mandap & Sacred Hast Melap',
        gu: 'વૈદિક મંડપ અને પાવન હસ્તમેળાપ',
      },
      date: {
        en: '[Wedding Date Placeholder]',
        gu: '[લગ્નની તારીખ]',
      },
      time: {
        en: '[Wedding Ceremony Time Placeholder]',
        gu: '[લગ્ન વિધિનો સમય]',
      },
      muhurat: {
        en: '[Auspicious Muhurat Time]',
        gu: '[શુભ મુહૂર્તનો સમય]',
      },
      venue: {
        en: '[Wedding Venue Placeholder]',
        gu: '[લગ્ન સ્થળ]',
      },
      address: {
        en: '[Wedding Venue Address Placeholder]',
        gu: '[લગ્ન સ્થળનું સરનામું]',
      },
      dressCode: {
        en: '[Wedding Dress Code Placeholder — Royal Traditional / Ethnic]',
        gu: '[લગ્ન ડ્રેસ કોડ — શાહી પરંપરાગત પોશાક]',
      },
      description: {
        en: 'Solemn Vedic wedding rituals, seven sacred pheras around the holy Agni, and eternal wedding vows.',
        gu: 'પવિત્ર અગ્નિની સાક્ષીએ સપ્તપદી, શાસ્ત્રોક્ત મંત્રોચ્ચાર અને બે આત્માઓનું પાવન મિલન.',
      },
    },
    reception: {
      id: 'reception',
      title: {
        en: 'Royal Reception',
        gu: 'શાહી રિસેપ્શન',
      },
      subtitle: {
        en: 'Grand Evening Dinner & Celebrations',
        gu: 'ભવ્ય પ્રીતિભોજન અને સ્નેહમિલન',
      },
      date: {
        en: '[Reception Date Placeholder]',
        gu: '[રિસેપ્શનની તારીખ]',
      },
      time: {
        en: '[Reception Time Placeholder]',
        gu: '[રિસેપ્શનનો સમય]',
      },
      venue: {
        en: '[Reception Venue Placeholder]',
        gu: '[રિસેપ્શન સ્થળ]',
      },
      address: {
        en: '[Reception Venue Address Placeholder]',
        gu: '[રિસેપ્શન સરનામું]',
      },
      dressCode: {
        en: '[Reception Dress Code Placeholder — Royal Formal / Evening Elegance]',
        gu: '[રિસેપ્શન ડ્રેસ કોડ — રોયલ ફોર્મલ / શાહી પોશાક]',
      },
      description: {
        en: 'A magnificent royal celebration to welcome the newlywed couple with gourmet dining, warm wishes, and blessings.',
        gu: 'નવદંપતીના સત્કાર અને આશીર્વાદ અર્થે આયોજિત ભવ્ય પ્રીતિભોજન અને સ્નેહસભર સાંજ.',
      },
    },
  },
  story: {
    headline: {
      en: 'Our Story',
      gu: 'અમારી સ્નેહ યાત્રા',
    },
    narrative: {
      en: 'Every great love story begins with a spark of destiny. From our first quiet conversation to unforgettable shared moments, our journey has been blessed with friendship, deep trust, and boundless joy.',
      gu: 'દરેક સુંદર સંબંધની શરૂઆત નિયતિના એક સુંદર વળાંકથી થાય છે. પ્રથમ મુલાકાતથી લઈને આજીવન સાથના વચન સુધીની અમારી આ સફર સ્નેહ અને વિશ્વાસથી ભરેલી છે.',
    },
    timeline: [
      {
        id: 'timeline-meet',
        dateLabel: {
          en: '[Milestone Date 1]',
          gu: '[પ્રથમ મુલાકાત તારીખ]',
        },
        title: {
          en: 'First Meet',
          gu: 'પ્રથમ મુલાકાત',
        },
        description: {
          en: 'A chance meeting that blossomed into heartfelt conversations, shared smiles, and an effortless bond.',
          gu: 'એક સુંદર મુલાકાત જેમાંથી અનંત વાતો, સ્નેહભરી ક્ષણો અને અતૂટ મિત્રતાનો જન્મ થયો.',
        },
        photoId: 'storyFirstMeet',
      },
      {
        id: 'timeline-proposal',
        dateLabel: {
          en: '[Milestone Date 2]',
          gu: '[પ્રસ્તાવ તારીખ]',
        },
        title: {
          en: 'The Proposal',
          gu: 'પ્રેમ પ્રસ્તાવ',
        },
        description: {
          en: 'Under sunset golden skies, a promise was made to walk hand-in-hand through every season of life.',
          gu: 'સંધ્યાના સોનેરી કિરણો વચ્ચે, જીવનભર એકબીજાનો સાથ નિભાવવાનું સુંદર વચન આપ્યું.',
        },
        photoId: 'storyProposal',
      },
      {
        id: 'timeline-engagement',
        dateLabel: {
          en: '[Milestone Date 3]',
          gu: '[સગાઈ તારીખ]',
        },
        title: {
          en: 'Ring Ceremony & Engagement',
          gu: 'શુભ સગાઈ સમારોહ',
        },
        description: {
          en: 'Surrounded by family blessings, our rings were exchanged, uniting two loving families as one.',
          gu: 'પરિવારજનોના આશીર્વાદ વચ્ચે વીંટીની આપ-લે સાથે બે પરિવારો સ્નેહના તાંતણે બંધાયા.',
        },
        photoId: 'storyEngagement',
      },
    ],
  },
  venue: {
    name: {
      en: '[Wedding Venue Placeholder]',
      gu: '[લગ્ન સ્થળનું નામ]',
    },
    addressLines: [
      {
        en: '[Royal Palace Heritage Grounds, Grand Ballroom]',
        gu: '[રોયલ પેલેસ હેરિટેજ ગ્રાઉન્ડ, ભવ્ય બેન્ક્વેટ હોલ]',
      },
      {
        en: '[Palace Road, Near Heritage Lake View]',
        gu: '[પેલેસ રોડ, સરોવર કિનારે]',
      },
    ],
    cityPin: {
      en: '[City, Gujarat — 380001]',
      gu: '[શહેર, ગુજરાત — ૩૮૦૦૦૧]',
    },
    landmarkNote: {
      en: '[Landmark: Opposite Heritage Gateway, Valet Parking Available]',
      gu: '[લેન્ડમાર્ક: હેરિટેજ ગેટવે સામે, વેલે પાર્કિંગ સુવિધા ઉપલબ્ધ]',
    },
    mapsQuery: 'The Leela Palace Udaipur Rajasthan',
    mapsUrl: 'https://maps.google.com/?q=The+Leela+Palace+Udaipur',
    contacts: [
      {
        id: 'contact-host-1',
        name: {
          en: '[Family Host Name 1]',
          gu: '[યજમાન પરિવાર સભ્ય ૧]',
        },
        role: {
          en: '[Event Coordinator / Host]',
          gu: '[ઇવેન્ટ સંયોજક]',
        },
        phone: '+91 XXXXX XXXXX',
      },
      {
        id: 'contact-host-2',
        name: {
          en: '[Family Host Name 2]',
          gu: '[યજમાન પરિવાર સભ્ય ૨]',
        },
        role: {
          en: '[Hospitality Coordinator]',
          gu: '[આતિથ્ય સંયોજક]',
        },
        phone: '+91 XXXXX XXXXX',
      },
    ],
  },
  rsvp: {
    whatsappNumber: '91XXXXXXXXXX',
    deadlineDisplay: {
      en: '[RSVP Deadline Date Placeholder]',
      gu: '[RSVP અંતિમ તારીખ]',
    },
    maxGuests: 10,
  },
  photos: {
    coupleHero: {
      id: 'coupleHero',
      title: {
        en: '[Couple Hero Portrait Placeholder]',
        gu: '[કપલ મુખ્ય છબી સ્થાન]',
      },
      caption: {
        en: '[Bride Name] & [Groom Name] — Wedding Announcement Portrait',
        gu: '[કન્યાનું નામ] અને [વરરાજાનું નામ] — શુભ વિવાહ છબી',
      },
      aspect: 'portrait',
    },
    storyFirstMeet: {
      id: 'storyFirstMeet',
      title: {
        en: '[Story Photo 1 Placeholder]',
        gu: '[સફર છબી ૧ સ્થાન]',
      },
      caption: {
        en: '[Milestone 1 Photograph Caption Placeholder]',
        gu: '[માઇલસ્ટોન ૧ છબી વર્ણન]',
      },
      aspect: 'square',
    },
    storyProposal: {
      id: 'storyProposal',
      title: {
        en: '[Story Photo 2 Placeholder]',
        gu: '[સફર છબી ૨ સ્થાન]',
      },
      caption: {
        en: '[Milestone 2 Photograph Caption Placeholder]',
        gu: '[માઇલસ્ટોન ૨ છબી વર્ણન]',
      },
      aspect: 'square',
    },
    storyEngagement: {
      id: 'storyEngagement',
      title: {
        en: '[Story Photo 3 Placeholder]',
        gu: '[સફર છબી ૩ સ્થાન]',
      },
      caption: {
        en: '[Milestone 3 Photograph Caption Placeholder]',
        gu: '[માઇલસ્ટોન ૩ છબી વર્ણન]',
      },
      aspect: 'square',
    },
    receptionCouple: {
      id: 'receptionCouple',
      title: {
        en: '[Reception Couple Photograph Placeholder]',
        gu: '[રિસેપ્શન કપલ છબી સ્થાન]',
      },
      caption: {
        en: '[Bride Name] & [Groom Name] — Royal Reception Celebration',
        gu: '[કન્યાનું નામ] અને [વરરાજાનું નામ] — શાહી રિસેપ્શન',
      },
      aspect: 'landscape',
    },
    thankYouCouple: {
      id: 'thankYouCouple',
      title: {
        en: '[Thank You Couple Photograph Placeholder]',
        gu: '[આભાર કપલ છબી સ્થાન]',
      },
      caption: {
        en: 'With gratitude and blessings — [Bride Family Name] & [Groom Family Name]',
        gu: 'હૃદયપૂર્વક આભાર સહ — [કન્યા પરિવારનું નામ] અને [વરરાજા પરિવારનું નામ]',
      },
      aspect: 'landscape',
    },
  },
};
