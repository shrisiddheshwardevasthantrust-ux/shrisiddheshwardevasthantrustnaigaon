export interface QuickActionItem {
  id: string;
  icon: 'temple' | 'calendar' | 'donation' | 'gallery';
  titleEn: string;
  titleMr: string;
  subtitleEn: string;
  subtitleMr: string;
  hasArrow: boolean;
  link: string;
}

export interface EventItem {
  day: string;
  month: string;
  year: string;
  titleMr: string;
  titleEn: string;
  imageUrl: string;
}

export interface GalleryPhoto {
  id: number;
  title: string;
  imageUrl: string;
}

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'timings',
    icon: 'temple',
    titleEn: 'Temple Timings',
    titleMr: 'मंदिर वेळा',
    subtitleEn: '6:00 AM – 9:00 PM',
    subtitleMr: 'सकाळी ६:०० – रात्री ९:००',
    hasArrow: false,
    link: '#timings'
  },
  {
    id: 'events',
    icon: 'calendar',
    titleEn: 'Upcoming Events',
    titleMr: 'आगामी उत्सव',
    subtitleEn: 'View Details',
    subtitleMr: 'तपशील पहा',
    hasArrow: true,
    link: '#festivals'
  },
  {
    id: 'donations',
    icon: 'donation',
    titleEn: 'Seva & Donations',
    titleMr: 'सेवा आणि देणगी',
    subtitleEn: 'Support Our Trust',
    subtitleMr: 'ट्रस्टला सहकार्य करा',
    hasArrow: true,
    link: '#donations'
  },
  {
    id: 'gallery',
    icon: 'gallery',
    titleEn: 'Photo Gallery',
    titleMr: 'छायाचित्र संग्रह',
    subtitleEn: 'Explore More',
    subtitleMr: 'अधिक पहा',
    hasArrow: true,
    link: '#gallery'
  }
];

export const FESTIVALS_DATA: EventItem[] = [
  {
    day: '14',
    month: 'Dec',
    year: '2026',
    titleMr: 'महाशिवरात्री उत्सव',
    titleEn: 'Mahashivratri Festival',
    imageUrl: 'https://images.unsplash.com/photo-1609619385002-f40f1df9b7eb?auto=format&fit=crop&w=600&q=80'
  },
  {
    day: '26',
    month: 'Jan',
    year: '2027',
    titleMr: 'प्रजासत्ताक दिन',
    titleEn: 'Republic Day',
    imageUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80'
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    title: 'Temple Exterior Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    title: 'Shri Siddheshwar Shivalinga Darshan',
    imageUrl: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    title: 'Evening Maha Aarti & Devotees',
    imageUrl: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    title: 'Carved Stone Mandapam Pillars',
    imageUrl: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80'
  }
];
