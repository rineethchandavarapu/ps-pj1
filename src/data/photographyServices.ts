export interface PhotographyService {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export const photographyServices: PhotographyService[] = [
  {
    id: 'wedding',
    name: 'Wedding Photography',
    description: 'Every ritual. Every emotion. Every unrepeatable moment. Complete traditional and candid wedding coverage captured with artistic elegance.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    icon: 'Heart'
  },
  {
    id: 'pre-wedding',
    name: 'Pre-Wedding Shoots',
    description: 'A cinematic love story before your big day. Scenic outdoor locations, romantic concepts, and timeless portraits.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
    icon: 'Camera'
  },
  {
    id: 'engagement',
    name: 'Engagement Shoots',
    description: 'Capture the magic of saying yes. Beautiful ring ceremony moments, couple portraits, and family portraits.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop',
    icon: 'Gem'
  },
  {
    id: 'birthday',
    name: 'Birthday Celebrations',
    description: 'Vibrant party coverage capturing cake cutting, laughter, guests, and joyous moments for all age groups.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop',
    icon: 'Cake'
  },
  {
    id: 'maternity',
    name: 'Maternity Photography',
    description: 'Celebrating new beginnings with tender, elegant maternity portraits that cherish the beauty of motherhood.',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1200&auto=format&fit=crop',
    icon: 'Smile'
  },
  {
    id: 'baby-kids',
    name: 'Baby & Kids Shoots',
    description: 'Adorable milestone photos, newborn portraits, and playful kid shoots full of authentic expressions.',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1200&auto=format&fit=crop',
    icon: 'Sparkles'
  },
  {
    id: 'event',
    name: 'Event Photography',
    description: 'Professional coverage for anniversaries, housewarmings, cultural galas, and corporate gatherings.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
    icon: 'Calendar'
  },
  {
    id: 'portrait',
    name: 'Portrait Sessions',
    description: 'Creative studio and environmental portraits that showcase your unique personality with dramatic studio lighting.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    icon: 'User'
  },
  {
    id: 'fashion',
    name: 'Fashion Photography',
    description: 'High-fashion editorial shoots, model portfolios, and lookbook photography for designers and influencers.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop',
    icon: 'Shirt'
  },
  {
    id: 'product',
    name: 'Product Photography',
    description: 'Clean e-commerce product photos and creative lifestyle compositions that drive sales and elevate your brand.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    icon: 'Package'
  },
  {
    id: 'commercial',
    name: 'Commercial Photography',
    description: 'Brand campaigns, architectural photography, restaurant menus, and corporate headshots.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1200&auto=format&fit=crop',
    icon: 'Building2'
  },
  {
    id: 'other',
    name: 'Other Special Events',
    description: 'Custom photography packages tailored specifically to your unique milestone or celebration.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
    icon: 'PartyPopper'
  }
];
