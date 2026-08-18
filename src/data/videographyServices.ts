export interface VideographyService {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
}

export const videographyServices: VideographyService[] = [
  {
    id: 'wedding-films',
    name: 'Wedding Videography',
    description: 'Full cinematic wedding film coverage, ceremony highlight reels, and emotional teaser trailers.',
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1200&auto=format&fit=crop',
    icon: 'Video'
  },
  {
    id: 'pre-wedding-films',
    name: 'Pre-Wedding Films',
    description: 'Cinematic music video style pre-wedding films shot in breathtaking scenic destinations with gimbal smooth movement.',
    image: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=1200&auto=format&fit=crop',
    icon: 'Film'
  },
  {
    id: 'engagement-films',
    name: 'Engagement Films',
    description: 'Teaser films and complete videography coverage capturing your ring ceremony and family celebrations.',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1200&auto=format&fit=crop',
    icon: 'Gem'
  },
  {
    id: 'birthday-videos',
    name: 'Birthday Highlights',
    description: 'Energetic event highlight reels, party videos, and festive birthday memory clips.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
    icon: 'Cake'
  },
  {
    id: 'event-videography',
    name: 'Event Videography',
    description: 'Multi-camera coverage for corporate conferences, stage shows, cultural galas, and live performances.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200&auto=format&fit=crop',
    icon: 'Calendar'
  },
  {
    id: 'cinematic-films',
    name: 'Cinematic Short Films',
    description: 'Story-driven short films, documentary video coverage, and artistic narrative productions.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
    icon: 'Clapperboard'
  },
  {
    id: 'corporate-videos',
    name: 'Corporate Brand Videos',
    description: 'Company overview videos, brand launch reels, interview videos, and corporate documentaries.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    icon: 'Building2'
  },
  {
    id: 'commercial-videos',
    name: 'Commercial Ad Videos',
    description: 'High-impact promotional ad films designed for television, digital ad campaigns, and brand marketing.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    icon: 'Tv'
  },
  {
    id: 'social-media-videos',
    name: 'Social Media Video Content',
    description: 'Engaging short-form videos tailored for Instagram, YouTube, and digital platforms.',
    image: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=1200&auto=format&fit=crop',
    icon: 'Share2'
  },
  {
    id: 'reels-editing',
    name: 'Instagram Reels Video',
    description: 'Trending vertical reels with dynamic cuts, sync beat music, and motion subtitle animations.',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1200&auto=format&fit=crop',
    icon: 'Sparkles'
  },
  {
    id: 'youtube-shorts',
    name: 'YouTube Shorts Production',
    description: 'High retention 60-second video clips crafted specifically for YouTube Shorts growth.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop',
    icon: 'PlayCircle'
  },
  {
    id: 'product-videos',
    name: 'Product Showcase Videos',
    description: '360 degree product showcase reels, unboxing videos, and commercial product demonstrations.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
    icon: 'Package'
  },
  {
    id: 'drone-videography',
    name: '4K Drone Videography',
    description: 'Breath-taking 4K aerial drone shots for outdoor venues, landscapes, real estate, and grand weddings.',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop',
    icon: 'Plane'
  }
];
