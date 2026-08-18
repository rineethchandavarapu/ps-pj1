export interface DesignService {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
  categoryGroup: string;
}

export const designServices: DesignService[] = [
  {
    id: 'social-media-design',
    name: 'Social Media Post Design',
    description: 'Eye-catching carousel posts, promotional banners, and brand identity grids for Instagram, Facebook & LinkedIn.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop',
    icon: 'Share2',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'poster-design',
    name: 'Poster Design',
    description: 'High-impact promotional poster designs for concerts, events, movies, and brand campaigns.',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=1200&auto=format&fit=crop',
    icon: 'FileText',
    categoryGroup: 'Print & Display'
  },
  {
    id: 'flyer-design',
    name: 'Flyer & Pamphlet Design',
    description: 'Professional marketing flyers, business pamphlets, and promotional handouts.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop',
    icon: 'Layers',
    categoryGroup: 'Print & Display'
  },
  {
    id: 'brochure-design',
    name: 'Corporate Brochure Design',
    description: 'Bi-fold and tri-fold corporate brochure designs that communicate your services with corporate elegance.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=1200&auto=format&fit=crop',
    icon: 'BookOpen',
    categoryGroup: 'Print & Display'
  },
  {
    id: 'menu-card-design',
    name: 'Restaurant Menu Card Design',
    description: 'Aesthetic food menu layouts for cafes, restaurants, bars, and catering services.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop',
    icon: 'Utensils',
    categoryGroup: 'Print & Display'
  },
  {
    id: 'ad-design',
    name: 'Advertisement Creative Design',
    description: 'High-converting ad designs optimized for Meta ads, Google Display network, and print media.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    icon: 'Megaphone',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'youtube-thumbnail-design',
    name: 'YouTube Thumbnail Design',
    description: 'Click-through optimized YouTube thumbnails with bold typography and high-contrast color grading.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop',
    icon: 'Youtube',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'reels-cover-design',
    name: 'Reels & Shorts Cover Design',
    description: 'Custom aesthetic cover graphics for Instagram Reels and YouTube Shorts.',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1200&auto=format&fit=crop',
    icon: 'Sparkles',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'banner-hoarding-design',
    name: 'Banner & Hoarding Design',
    description: 'Large-format vinyl banners, outdoor hoarding billboards, and event backdrop designs.',
    image: 'https://images.unsplash.com/photo-1542744094-3a31b272c490?q=80&w=1200&auto=format&fit=crop',
    icon: 'Layout',
    categoryGroup: 'Print & Display'
  },
  {
    id: 'packaging-label-design',
    name: 'Packaging & Product Label Design',
    description: 'Creative product packaging boxes, pouch designs, and luxury label graphics.',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1200&auto=format&fit=crop',
    icon: 'Box',
    categoryGroup: 'Branding & Product'
  },
  {
    id: 'print-design',
    name: 'Custom Print Artwork',
    description: 'High-resolution CMYK print artwork ready for press, offset, and digital printing.',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=1200&auto=format&fit=crop',
    icon: 'Printer',
    categoryGroup: 'Print & Display'
  },
  {
    id: 'invitation-design',
    name: 'Wedding & Event Invitations',
    description: 'Digital and print invitation cards, e-invites, and royal wedding stationery suites.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
    icon: 'Mail',
    categoryGroup: 'Special Events'
  },
  {
    id: 'event-festival-creative',
    name: 'Festival & Event Creatives',
    description: 'Custom social media creatives for Indian festivals, national holidays, and special event wishes.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop',
    icon: 'PartyPopper',
    categoryGroup: 'Special Events'
  },
  {
    id: 'sale-offer-creative',
    name: 'Sale & Discount Offer Banners',
    description: 'High-energy discount banners, Black Friday sale graphics, and promotional campaign artwork.',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop',
    icon: 'Tag',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'presentation-design',
    name: 'Pitch Deck & Presentation Design',
    description: 'Professional Keynote and PowerPoint presentation decks for startup funding and corporate pitches.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop',
    icon: 'Monitor',
    categoryGroup: 'Branding & Product'
  },
  {
    id: 'landing-page-ui',
    name: 'Landing Page & UI Design',
    description: 'Modern website landing page mockups, mobile app UI designs, and digital prototype layouts.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop',
    icon: 'Globe',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'ad-creative-design',
    name: 'Performance Ad Creatives',
    description: 'Data-driven ad creatives designed for high CTR across Instagram, Facebook, and TikTok ads.',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200&auto=format&fit=crop',
    icon: 'Target',
    categoryGroup: 'Digital & Marketing'
  },
  {
    id: 'custom-illustration',
    name: 'Custom Vector Illustrations',
    description: 'Original vector art, character illustrations, and custom digital drawings.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    icon: 'PenTool',
    categoryGroup: 'Creative Art'
  },
  {
    id: 'creative-campaign-design',
    name: 'Full Brand Campaign Design',
    description: 'Comprehensive 360-degree brand campaign visual strategies and multi-channel creative assets.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
    icon: 'Palette',
    categoryGroup: 'Branding & Product'
  }
];
