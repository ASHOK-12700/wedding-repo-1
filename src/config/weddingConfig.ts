/**
 * Original wedding manifest for Sharvani Chodisetty & Shiva Vikas Gurlinka.
 * Unconfirmed personal details (parents' names, exact GPS pin) remain intentionally unset
 * without inventing personal information or displaying development placeholder text.
 */

export interface EventScheduleItem {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  venueNote: string;
}

export interface MemoryMediaItem {
  id: string;
  category: 'pre-wedding' | 'engagement' | 'memories';
  type: 'photo' | 'video';
  title: string;
  caption: string;
  src: string | null;
  posterSrc?: string | null;
}

export interface WeddingConfig {
  couple: {
    ganeshaInvocationTitle: string;
    ganeshaInvocationSubtitle: string;
    familyHostHeading: string;
    invitationEyebrow: string;
    heroHeadline: string;
    heroSubline: string;
    groomName: string | null;
    groomTitle: string;
    groomFamilyLineage: string;
    brideName: string | null;
    brideTitle: string;
    brideFamilyLineage: string;
    weddingMessage: string;
    thankYouMessage: string;
    journeyQuote: string;
    mandapBlessing: string;
    detailsBlessing: string;
    closingBlessing: string;
  };
  ceremony: {
    dateDisplay: string | null;
    timeDisplay: string | null;
    timezoneLabel: string;
    targetDateTimeISO: string | null;
    targetTimezone: string;
    postCeremonyLabel: string;
    schedule: EventScheduleItem[];
  };
  venue: {
    name: string | null;
    cityRegion: string | null;
    address: string | null;
    hospitalityNote: string;
    lat: number | null;
    lng: number | null;
    googleMapsUrl: string | null;
  };
  portraits: {
    groomUrl: string | null;
    brideUrl: string | null;
    coupleUrl: string | null;
  };
  sceneVisuals: {
    ganeshaIntro: string;
    heroArch: string;
    venueCourtyard: string;
    detailsSanctum: string;
    journeyColonnade: string;
    mandapStage: string;
  };
  renderedAssets: {
    carvedElephant: string;
    brassVase: string;
    brassVaseUrli: string;
    brassGoblets: string;
    carvedPlate: string;
    corridorLantern: string;
    palaceChandelier: string;
  };
  memories: MemoryMediaItem[];
  audio: {
    trackTitle: string;
    trackUrl: string | null;
    youtubeVideoId: string | null;
    youtubeUrl: string | null;
  };
}

export const WEDDING_CONFIG: WeddingConfig = {
  couple: {
    ganeshaInvocationTitle: 'Sri Ganeshaya Namah',
    ganeshaInvocationSubtitle: 'With the Divine Blessings of Lord Ganesha',
    familyHostHeading: 'Subha Kalyanam',
    invitationEyebrow: 'With All Our Hearts · Telugu Traditional Wedding',
    heroHeadline: 'You Are Invited',
    heroSubline: 'To celebrate an auspicious union with our families',
    groomName: 'Shiva Vikas Gurlinka',
    groomTitle: 'The Groom',
    groomFamilyLineage:
      'Stepping forward with heartfelt warmth, devotion, and gratitude for the love and blessings of family and friends.',
    brideName: 'Sharvani Chodisetty',
    brideTitle: 'The Bride',
    brideFamilyLineage:
      'Adorned in heritage silk and jasmine, embracing a sacred new chapter of grace, joy, and lifelong companionship.',
    weddingMessage:
      'With warm hearts, we joyfully invite you to join the wedding celebrations of Sharvani Chodisetty and Shiva Vikas Gurlinka.',
    thankYouMessage:
      'Thank you for gracing this celebration with your warmth, prayers, and timeless blessings.',
    journeyQuote:
      'Stepping together into a sacred new beginning, surrounded by tradition and blessings.',
    detailsBlessing:
      'Subham Bhavatu — May two families unite in harmony, grace, and enduring joy.',
    mandapBlessing:
      'Two souls, seven sacred steps, and a lifetime illuminated by love and dharma.',
    closingBlessing:
      'Every shared smile and blessing from you turns a fleeting moment into a lifelong keepsake.',
  },
  ceremony: {
    dateDisplay: 'Thursday, 25 February 2027',
    timeDisplay: '3:15 AM (Early Morning)',
    timezoneLabel: 'IST',
    targetDateTimeISO: '2027-02-25T03:15:00+05:30',
    targetTimezone: 'Asia/Kolkata',
    postCeremonyLabel: 'Celebrations Joyfully Underway',
    schedule: [
      {
        id: 'reception',
        title: 'Wedding Reception',
        dateLabel: 'Thursday, 25 February 2027',
        timeLabel: 'Starting at 8:00 PM IST',
        venueNote: 'Kapu Kalyana Mandapam, Yanam, Andhra Pradesh, India',
      },
      {
        id: 'muhurtham',
        title: 'Wedding Muhurtham',
        dateLabel: 'Thursday, 25 February 2027',
        timeLabel: '3:15 AM (Early Morning) IST',
        venueNote: 'Kapu Kalyana Mandapam, Yanam, Andhra Pradesh, India',
      },
    ],
  },
  venue: {
    name: 'Kapu Kalyana Mandapam',
    cityRegion: 'Yanam, Andhra Pradesh, India',
    address: 'Kapu Kalyana Mandapam, Yanam, Andhra Pradesh, India',
    hospitalityNote:
      'Both the Wedding Muhurtham at 3:15 AM (early morning) and the Wedding Reception starting at 8:00 PM on Thursday, 25 February 2027 will take place at Kapu Kalyana Mandapam, Yanam.',
    lat: null,
    lng: null,
    googleMapsUrl: null,
  },
  portraits: {
    groomUrl: '/assets/images/couple/groom-shiva-vikas.jpeg',
    brideUrl: '/assets/images/couple/bride-sharvani.jpeg',
    coupleUrl: null,
  },
  sceneVisuals: {
    ganeshaIntro: '/assets/images/scenes/ganesha-sculptural-hero.jpg',
    heroArch: '/assets/images/scenes/hero-emerald-arch.jpg',
    venueCourtyard: '/assets/images/scenes/venue-palace-courtyard.jpg',
    detailsSanctum: '/assets/images/scenes/details-floral-sanctum.jpg',
    journeyColonnade: '/assets/images/scenes/journey-colonnade.jpg',
    mandapStage: '/assets/images/scenes/mandap-kalyana-stage.jpg',
  },
  renderedAssets: {
    carvedElephant: '/assets/renders/carved-wooden-elephant.png',
    brassVase: '/assets/renders/brass-ceremonial-vase.png',
    brassVaseUrli: '/assets/renders/brass-vase-urli.png',
    brassGoblets: '/assets/renders/brass-goblets.png',
    carvedPlate: '/assets/renders/carved-wooden-plate.png',
    corridorLantern: '/assets/renders/corridor-lantern.png',
    palaceChandelier: '/assets/renders/palace-chandelier.png',
  },
  memories: [
    {
      id: 'mem-1',
      category: 'memories',
      type: 'photo',
      title: 'Hand in Hand',
      caption: 'A quiet promise adorned in henna, heirloom silk, and gold.',
      src: '/assets/images/memories/moments/gallery-1.jpeg',
    },
    {
      id: 'mem-2',
      category: 'memories',
      type: 'photo',
      title: 'Together in Grace',
      caption: 'Sharvani and Shiva Vikas, celebrating a joyful milestone together.',
      src: '/assets/images/memories/moments/gallery-2.jpeg',
    },
    {
      id: 'mem-3',
      category: 'memories',
      type: 'photo',
      title: 'Joyful Togetherness',
      caption: 'Warm smiles shared beneath floral garlands during the celebrations.',
      src: '/assets/images/memories/moments/gallery-3.jpeg',
    },
  ],
  audio: {
    trackTitle: 'Wedding Background Music',
    trackUrl: null,
    youtubeVideoId: 'ys5v3CKq4a4',
    youtubeUrl: 'https://youtu.be/ys5v3CKq4a4?si=EGgF9wWYMlupD5YZ',
  },
};
