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
  title?: string;
  titleMr: string;
  titleEn: string;
  imageUrl: string;
}

export interface GalleryPhoto {
  id: number;
  title: string;
  imageUrl: string;
  name?: string;
  category?: string;
  description?: string;
}
export enum GalleryCategories {
  All = 'all',
  Temple ='Temple',
  Festivals = 'Festivals',
  Events = 'Events',
  Pooja= 'Pooja',
};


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
    link: '/events'
  },
  {
    id: 'donations',
    icon: 'donation',
    titleEn: 'Seva & Donations',
    titleMr: 'सेवा आणि देणगी',
    subtitleEn: 'Support Our Trust',
    subtitleMr: 'ट्रस्टला सहकार्य करा',
    hasArrow: true,
    link: '/donations'
  },
  {
    id: 'gallery',
    icon: 'gallery',
    titleEn: 'Photo Gallery',
    titleMr: 'छायाचित्र संग्रह',
    subtitleEn: 'Explore More',
    subtitleMr: 'अधिक पहा',
    hasArrow: true,
    link: '/gallery'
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
    imageUrl: '../../assets/images/temple-front.jpeg',
    category: GalleryCategories.Temple
  },
  {
    id: 2,
    title: 'Shri Siddheshwar Shivalinga Darshan',
    imageUrl: '../../assets/images/shrine.jpeg',
    category: GalleryCategories.Pooja
  },
  {
    id: 3,
    title: 'Evening Maha Aarti & Devotees',
    imageUrl: '../../assets/images/shrine1.jpeg',
    category: GalleryCategories.Pooja
  },
  {
    id: 4,
    title: 'Carved Stone Mandapam Pillars',
    imageUrl: '../../assets/images/shrine2.jpeg',
    category: GalleryCategories.Pooja
  },
  {
    id: 5,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/shrine3.jpeg',
    category: GalleryCategories.Pooja
  },
  {
    id: 6,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/shrine4.jpeg',
    category: GalleryCategories.Pooja
  },
  {
    id: 7,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/shrine5.jpeg',
    category: GalleryCategories.Pooja
  },{
    id: 8,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/diwali.jpeg',
    category: GalleryCategories.Festivals
  },{
    id: 9,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/diwali.jpeg',
    category: GalleryCategories.Festivals
  },{
    id: 10,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/diwali.jpeg',
    category: GalleryCategories.Festivals
  },
  {
    id: 10,
    title: 'Annual Palkhi & Saffron Dindi Procession',
    imageUrl: '../../assets/images/diwali.jpeg',
    category: GalleryCategories.Festivals
  }
];

export const TRUSTEES: GalleryPhoto[] = [
  {
    id: 1,
    name: 'दत्तात्रय कड',
    title: 'अध्यक्ष',
    imageUrl: '../../assets/images/datta-kad.jpg'
  },
  {
    id: 2,
    name: 'अतुल खेसे',
    title: 'उपाध्यक्ष',
    imageUrl: '../../assets/images/atul-khese.jpg'
  },
  {
    id: 3,
    name:'बाळासाहेब शेंडगे',
    title: 'सचिव',
    imageUrl: '../../assets/images/shrine1.jpeg'
  },
  {
    id: 4,
    name: 'बाळासाहेब भागवत',
    title: 'खजिनदार',
    imageUrl: '../../assets/images/shrine2.jpeg'
  },
  {
    id: 5,
    title: 'विश्वस्त',
    name: 'प्रवीण चोपडा',
    imageUrl: '../../assets/images/shrine3.jpeg'
  },
  {
    id: 6,
    name: 'दशरथ ठवाळ ',
    title: 'विश्वस्त',
    imageUrl: '../../assets/images/shrine4.jpeg'
  },
  {
    id: 7,
    name: 'भाऊसाहेब कड',
    title: 'विश्वस्त',
    imageUrl: '../../assets/images/shrine5.jpeg'
  }
];
