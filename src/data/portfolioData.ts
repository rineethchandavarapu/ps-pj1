export interface PortfolioItem {
  id: string;
  title: string;
  category: 'wedding' | 'pre-wedding' | 'portrait' | 'event' | 'commercial' | 'design' | 'video';
  image: string;
  description: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Royal Indian Wedding',
    category: 'wedding',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    description: 'Grand royal wedding ceremony captured with cinematic lighting and traditional ritual focus.'
  },
  {
    id: 'p2',
    title: 'Golden Sunset Pre-Wedding',
    category: 'pre-wedding',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
    description: 'Romantic sunset couple shoot on the scenic coastline with warm golden hour tones.'
  },
  {
    id: 'p3',
    title: 'Studio Dramatic Portrait',
    category: 'portrait',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    description: 'High contrast studio portrait with rim lighting and expressive storytelling.'
  },
  {
    id: 'p4',
    title: 'Concert & Gala Evening',
    category: 'event',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    description: 'Vibrant stage lighting and crowd energy captured live during an evening music festival.'
  },
  {
    id: 'p5',
    title: 'Luxury Brand Campaign',
    category: 'commercial',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    description: 'Clean commercial product photography setup for a luxury watch and lifestyle brand.'
  },
  {
    id: 'p6',
    title: 'Social Media Visual Identity',
    category: 'design',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop',
    description: 'Complete Instagram brand aesthetic grid design with custom typography and color palettes.'
  },
  {
    id: 'p7',
    title: 'Cinematic Drone Reel',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop',
    description: '4K aerial drone film highlighting scenic mountain landscapes and outdoor wedding venue.'
  },
  {
    id: 'p8',
    title: 'Engagement Ring Ceremony',
    category: 'wedding',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop',
    description: 'Intimate candid moments captured during a joyful family ring exchange ceremony.'
  },
  {
    id: 'p9',
    title: 'High Fashion Editorial',
    category: 'portrait',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop',
    description: 'Vogue-style fashion portrait shoot featuring bold styling and dramatic backdrop.'
  },
  {
    id: 'p10',
    title: 'Creative Event Poster',
    category: 'design',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=1200&auto=format&fit=crop',
    description: 'Modern artistic poster design crafted for an international creative convention.'
  },
  {
    id: 'p11',
    title: 'Corporate Brand Documentary',
    category: 'video',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    description: 'Cinematic corporate story video highlighting company vision and client testimonials.'
  },
  {
    id: 'p12',
    title: 'Maternity Sunset Session',
    category: 'portrait',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1200&auto=format&fit=crop',
    description: 'Heartfelt outdoor maternity photoshoot in soft natural sunset illumination.'
  }
];
