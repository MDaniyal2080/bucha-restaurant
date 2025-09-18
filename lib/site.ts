export const SITE = {
  name: 'BUCHA Gallery & Restaurant',
  shortName: 'BUCHA',
  tagline: 'Authentic Southern Thai cuisine from Pak-Phanang in a refined gallery setting.',
  description:
    'Bucha Gallery & Restaurant features home-cooked Southern Thai food from Pak-Phanang, Nakhon Si Thammarat. A gallery where guests from around the world appreciate Thai antiques and authentic cuisine.',
  phone: '+66 61 176 5562',
  phoneHref: '+66611765562',
  email: 'bucharestaurant@gmail.com',
  addressLine1: '26/156 Chao Fah Tawan Ok Rd',
  addressLine2: 'Chalong, Mueang Phuket District, Phuket, Thailand',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=BUCHA+Gallery+%26+Restaurant+Phuket',
  instagram: 'https://instagram.com/bucha_restaurant',
  facebook: 'https://www.facebook.com/search/top?q=bucha%20gallery%20%26%20restaurant',
  bookingText: 'Reserve a Table',
  openingHours: [
    { day: 'Monday', hours: '11:30 – 21:30' },
    { day: 'Tuesday', hours: '11:30 – 21:30' },
    { day: 'Wednesday', hours: '11:30 – 21:30' },
    { day: 'Thursday', hours: '11:30 – 21:30' },
    { day: 'Friday', hours: '11:30 – 22:00' },
    { day: 'Saturday', hours: '11:30 – 22:00' },
    { day: 'Sunday', hours: 'Closed' }
  ],
};

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  spice?: 0 | 1 | 2 | 3;
};

export const SIGNATURE_MENU: Record<string, MenuItem[]> = {
  Curries: [
    {
      name: 'Gaeng Tai Pla',
      description: 'Southern fermented fish curry with bamboo and local vegetables',
      price: '340 THB',
      spice: 3,
    },
    {
      name: 'Yellow Crab Curry',
      description: 'Creamy turmeric curry with Phuket blue swimmer crab',
      price: '520 THB',
      spice: 2,
    },
  ],
  StirFries: [
    {
      name: 'Pad Sataw Goong',
      description: 'Stir-fried stink beans with prawn, Southern chili paste',
      price: '380 THB',
      spice: 2,
    },
    {
      name: 'Moo Kua Kapi',
      description: 'Caramelised pork belly with shrimp paste and palm sugar',
      price: '320 THB',
      spice: 1,
    },
  ],
};

export const GALLERY_IMAGES: { src: string; alt: string }[] = [
  { src: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1600&auto=format&fit=crop', alt: 'Thai curry and jasmine rice' },
  { src: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1600&auto=format&fit=crop', alt: 'Spicy stir fry with herbs' },
  { src: 'https://images.unsplash.com/photo-1559563362-c667ba5f5480?q=80&w=1600&auto=format&fit=crop', alt: 'Thai dessert and tea' },
  { src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1600&auto=format&fit=crop', alt: 'Elegant restaurant interior' },
  { src: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1600&auto=format&fit=crop', alt: 'Fresh Thai herbs and spices' }
];

export type Award = {
  title: string;
  organization: string;
  year: string;
  note?: string;
};

export const AWARDS: Award[] = [
  {
    title: 'Top 25 Restaurants Thailand',
    organization: 'Thailand’s Favourite Restaurants',
    year: '2025',
    note: 'Featured among Thailand’s top dining destinations.',
  },
  {
    title: 'Phuket Dining Feature',
    organization: 'Regional Tourism Magazine',
    year: '2024',
    note: 'Celebrated for authentic Southern Thai flavours.',
  },
];

export type Press = { outlet: string; headline: string; url: string };

export const PRESS: Press[] = [
  {
    outlet: 'Local Food Guide',
    headline: 'Bucha Gallery & Restaurant brings Pak-Phanang classics to Phuket',
    url: 'https://example.com/press/bucha-phuket',
  },
];
