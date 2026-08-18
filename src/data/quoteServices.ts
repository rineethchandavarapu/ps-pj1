export interface QuoteEventType {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  subCategories?: string[];
}

export interface QuoteService {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'photography' | 'videography' | 'drone' | 'extras';
  icon: string;
  image: string;
  eventTypes: string[];
}

export const quoteEventTypes: QuoteEventType[] = [
  { 
    id: 'wedding', 
    name: 'Wedding Photography', 
    description: 'Every ritual. Every emotion. Every unrepeatable moment.', 
    icon: 'Heart', 
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop' 
  },
  { 
    id: 'pre-wedding', 
    name: 'Pre-Wedding', 
    description: 'A cinematic love story before your big day.', 
    icon: 'Camera', 
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop' 
  },
  { 
    id: 'engagement', 
    name: 'Engagement', 
    description: 'The magic moment you said yes.', 
    icon: 'Gem', 
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop' 
  },
  { 
    id: 'birthday', 
    name: 'Birthday', 
    description: 'Celebrate the moments and laughter that matter.', 
    icon: 'Cake', 
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop' 
  },
  { 
    id: 'other', 
    name: 'Other Events', 
    description: 'Commercial, Automotive, Event Photography, Albums & Printing.', 
    icon: 'PartyPopper', 
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
    subCategories: [
      'Commercial & Business Photography',
      'Albums & Printing',
      'Videography',
      'Automotive Photography',
      'Event Photography'
    ]
  }
];

export const quoteServices: QuoteService[] = [
  { 
    id: 'candid-photo', 
    name: 'Candid Photography', 
    description: 'Natural, unposed candid moments capturing real emotions & laughter.', 
    price: 9000, 
    category: 'photography', 
    icon: 'Aperture', 
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'pre-wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'candid-video', 
    name: 'Candid Videography', 
    description: 'Cinematic candid film capturing real laughter, tears & stories.', 
    price: 10000, 
    category: 'videography', 
    icon: 'Film', 
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'pre-wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'traditional-photo', 
    name: 'Traditional Photography', 
    description: 'Classic posed traditional photography capturing every key ritual.', 
    price: 9000, 
    category: 'photography', 
    icon: 'Camera', 
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'pre-wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'traditional-video', 
    name: 'Traditional Videography', 
    description: 'Complete full-length traditional video recording of your event.', 
    price: 10000, 
    category: 'videography', 
    icon: 'Video', 
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'drone', 
    name: 'Drone Shoot', 
    description: 'Stunning 4K aerial drone photography and videography shots.', 
    price: 9000, 
    category: 'drone', 
    icon: 'Plane', 
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'pre-wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'audience-reactions', 
    name: 'Audience Reactions & Coverage', 
    description: 'Dedicated camera focusing on guest joy, audience applause & raw crowd reactions.', 
    price: 8000, 
    category: 'extras', 
    icon: 'Users', 
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'pre-wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'commercial-business-photo', 
    name: 'Commercial & Business Photography', 
    description: 'Professional commercial shoots, brand products & business team portraits.', 
    price: 9000, 
    category: 'photography', 
    icon: 'Building2', 
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['other'] 
  },
  { 
    id: 'albums-printing', 
    name: 'Premium Albums & Printing', 
    description: 'Photobook printing, flush mount photobooks & luxury foil-stamped wedding albums.', 
    price: 8000, 
    category: 'extras', 
    icon: 'BookOpen', 
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['wedding', 'pre-wedding', 'engagement', 'birthday', 'other'] 
  },
  { 
    id: 'automotive-photo', 
    name: 'Automotive Photography', 
    description: 'High end car & bike photography, automotive rolling shots & showcase media.', 
    price: 9000, 
    category: 'photography', 
    icon: 'Car', 
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop', 
    eventTypes: ['other'] 
  }
];
