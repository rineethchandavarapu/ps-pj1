export interface EditingService {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'photo' | 'video';
  tags: string[];
  icon: string;
}

export const photoEditingServices: EditingService[] = [
  {
    id: 'photo-retouching',
    name: 'Photo & Portrait Retouching',
    description: 'High-end frequency separation skin retouching, dodge & burn, stray hair cleanup, and eye enhancement.',
    image: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?q=80&w=1200&auto=format&fit=crop',
    category: 'photo',
    tags: ['Skin Smoothing', 'Dodge & Burn', 'High-End'],
    icon: 'Sparkles'
  },
  {
    id: 'color-grading-photo',
    name: 'Cinematic Color Grading',
    description: 'Custom Lightroom LUT creation, cinematic color tone matching, and skin tone correction for photos.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    category: 'photo',
    tags: ['Color Tones', 'Cinematic LUTs', 'Mood'],
    icon: 'Palette'
  },
  {
    id: 'wedding-photo-editing',
    name: 'Wedding Photo Processing',
    description: 'Full batch color grading, skin retouching, and album-ready post-processing for wedding albums.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    category: 'photo',
    tags: ['Wedding Album', 'Batch Processing', 'Vibrant'],
    icon: 'Heart'
  },
  {
    id: 'background-removal',
    name: 'Background Removal & Composite',
    description: 'Precise hair masking, subject isolation, transparent PNG exports, and creative background swaps.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
    category: 'photo',
    tags: ['Clipping Path', 'Transparent BG', 'Isolation'],
    icon: 'Layers'
  },
  {
    id: 'photo-restoration',
    name: 'Old Photo Restoration',
    description: 'Repair damaged vintage family photos, scratch removal, colorization of B&W photos, and clarity enhancement.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
    category: 'photo',
    tags: ['Restoration', 'Colorization', 'Vintage Repair'],
    icon: 'RefreshCw'
  },
  {
    id: 'product-photo-editing',
    name: 'E-Commerce Product Retouching',
    description: 'White background normalization, ghost mannequin compositing, shadow creation, and color matching for products.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
    category: 'photo',
    tags: ['Amazon / Flipkart', 'Shadow FX', 'Clean'],
    icon: 'Package'
  }
];

export const videoEditingServices: EditingService[] = [
  {
    id: 'reels-video-editing',
    name: 'Reels & Shorts Editing',
    description: 'Fast-paced vertical reel cuts, animated auto-captions, sound effects, zoom cuts, and viral hook transitions.',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=1200&auto=format&fit=crop',
    category: 'video',
    tags: ['Viral Reels', 'Subtitles', 'Sound FX'],
    icon: 'Sparkles'
  },
  {
    id: 'video-color-grading',
    name: 'Cinematic Video Color Grading',
    description: 'DaVinci Resolve color grading, LOG footage correction, cinematic skin tones, and film emulation looks.',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1200&auto=format&fit=crop',
    category: 'video',
    tags: ['DaVinci Resolve', 'LOG Color', 'Film Grain'],
    icon: 'Film'
  },
  {
    id: 'wedding-video-editing',
    name: 'Wedding Teaser & Film Editing',
    description: 'Story-driven wedding film assembly, audio syncing, song mix, teaser edits, and cinematic highlight cuts.',
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1200&auto=format&fit=crop',
    category: 'video',
    tags: ['Wedding Film', 'Teaser', 'Audio Sync'],
    icon: 'Heart'
  },
  {
    id: 'motion-graphics-editing',
    name: 'Motion Graphics & Title Animation',
    description: 'After Effects lower thirds, lower-third graphics, 2D motion animations, logo intros, and dynamic kinetic typography.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
    category: 'video',
    tags: ['After Effects', 'Logo Intro', 'Kinetic Text'],
    icon: 'Zap'
  },
  {
    id: 'youtube-video-editing',
    name: 'YouTube Long-Form Editing',
    description: 'Complete vlog editing, jump cuts, B-roll overlay placement, background music mixing, and end-screen cards.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop',
    category: 'video',
    tags: ['YouTube Vlog', 'B-Roll Sync', 'Music Mix'],
    icon: 'Youtube'
  },
  {
    id: 'corporate-video-editing',
    name: 'Corporate & Commercial Video Post-Production',
    description: 'Corporate interview multi-cam cuts, clean audio noise reduction, logo watermarking, and broadcast exports.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
    category: 'video',
    tags: ['Multi-Cam', 'Audio Clean', 'Commercial'],
    icon: 'Building2'
  }
];
