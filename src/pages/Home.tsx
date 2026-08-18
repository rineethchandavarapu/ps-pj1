import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Calendar,
  PenTool,
  FileText,
  Play,
  Camera,
  Video,
  Heart,
  Sparkles,
  Plane,
  Building2,
  Film,
  Image as ImageIcon
} from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import MinimalServiceCard from '../components/ui/MinimalServiceCard';
import DitheringShader from '../components/ui/dithering-shader';

const categories = [
  { name: 'Drone Services', icon: Plane, href: '/videography' },
  { name: 'Photography', icon: Camera, href: '/photography' },
  { name: 'Wedding', icon: Heart, href: '/photography' },
  { name: 'Pre-Wedding', icon: Sparkles, href: '/photography' },
  { name: 'Event Photography', icon: Calendar, href: '/photography' },
  { name: 'Videography', icon: Video, href: '/videography' },
  { name: 'Commercial Photography', icon: Building2, href: '/photography' },
  { name: 'Designing Studio', icon: PenTool, href: '/designing-studio' },
  { name: 'Photo Editing', icon: ImageIcon, href: '/photo-editing' },
  { name: 'Video Editing', icon: Film, href: '/video-editing' },
];

const services = [
  {
    title: 'Photography',
    description: 'Real moments. Honest emotions. Beautifully preserved.',
    href: '/photography',
    icon: Camera,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Videography',
    description: 'Stories that move, breathe and stay with you.',
    href: '/videography',
    icon: Video,
    image: 'https://images.unsplash.com/photo-1585647347384-2593bc35786b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Designing Studio',
    description: 'Visual identities and creative designs built to be remembered.',
    href: '/designing-studio',
    icon: PenTool,
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Photo Editing',
    description: 'Professional retouching, restoration and creative manipulation.',
    href: '/photo-editing',
    icon: ImageIcon,
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Video Editing',
    description: 'From reels to cinematic films, every frame matters.',
    href: '/video-editing',
    icon: Film,
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Drone Services',
    description: 'Breathtaking aerial perspectives that elevate your visual storytelling.',
    href: '/videography',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop',
  },
];

const stats = [
  { number: '500+', label: 'Events Captured' },
  { number: '10,000+', label: 'Photos Delivered' },
  { number: '200+', label: 'Happy Clients' },
  { number: '50+', label: 'Wedding Films' },
];

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  React.useEffect(() => {
    const handleFS = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFS);

    const video = videoRef.current;
    const handleVolumeChange = () => {
      if (video) {
        setIsMuted(video.muted);
      }
    };

    if (video) {
      video.addEventListener('volumechange', handleVolumeChange);
    }

    return () => {
      document.removeEventListener('fullscreenchange', handleFS);
      if (video) {
        video.removeEventListener('volumechange', handleVolumeChange);
      }
    };
  }, []);

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (!document.fullscreenElement) {
        if (videoRef.current.requestFullscreen) {
          videoRef.current.requestFullscreen().catch(() => { });
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => { });
        }
      }
    }
  };
  return (
    <main className="w-full overflow-hidden bg-slate-50/50">

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden z-0">

        {/* Cinematic Background Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/drone_shot1.webm" type="video/webm" />
        </video>

        {/* Dark Cinematic Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/50 pointer-events-none" />

        {/* Media Controls (Sound & Full Screen) */}
        <div className="absolute bottom-3 right-8 z-30 flex items-center gap-6">
          {/* Full Screen Button */}
          <motion.button
            onClick={toggleFullscreen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 py-2 bg-transparent text-white hover:text-white/80 text-xs font-outfit font-bold transition-all drop-shadow-md"
            title={isFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}
          >
            {isFullscreen ? (
              <><Minimize2 className="w-4 h-4 text-cyan-400" /> <span className="text-cyan-400">Exit Full Screen</span></>
            ) : (
              <><Maximize2 className="w-4 h-4 text-white" /> <span>Full Screen</span></>
            )}
          </motion.button>

          {/* Sound Toggle Button */}
          <motion.button
            onClick={toggleSound}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 py-2 bg-transparent text-white hover:text-white/80 text-xs font-outfit font-bold transition-all drop-shadow-md"
            title={isMuted ? 'Unmute video' : 'Mute video'}
          >
            {isMuted ? (
              <><VolumeX className="w-4 h-4 text-white" /> <span>Sound Off</span></>
            ) : (
              <><Volume2 className="w-4 h-4 text-orange-400" /> <span className="text-orange-400">Sound On</span></>
            )}
          </motion.button>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 w-full flex flex-col justify-center relative z-20 pt-40 h-full">

          {/* Left Hero Content */}
          <motion.div
            className="w-full max-w-2xl flex flex-col items-start text-left gap-6 z-30 py-16 pt-[120px] sm:pt-[140px] lg:pt-[160px]"
            style={{ marginLeft: '35px' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Heading */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-outfit leading-[1.2] text-white drop-shadow-xl max-w-md tracking-tight">
              We don't just<br />
              capture moments.<br />
              We capture the<br />
              <span className="bg-gradient-to-r from-orange-400 via-rose-400 to-pink-400 bg-clip-text text-transparent font-black">
                feelings
              </span><br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                you never want<br />
                to forget.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="sm:hidden text-xs text-slate-200/85 max-w-md font-inter leading-relaxed drop-shadow-md">
              We capture more than faces. We preserve the feelings,<br /> the laughter, the tears, and the moments that time can never return.
            </p>
            <p className="hidden sm:block text-xs sm:text-sm text-slate-200/85 max-w-md font-inter leading-relaxed drop-shadow-md">
              We capture more than faces. We preserve the feelings, the laughter, the tears, and the moments that time can never return.
            </p>

            {/* Action Buttons */}
            <div className="relative left-1/2 flex w-max -translate-x-[calc(50%+35px)] translate-y-4 flex-row items-center gap-4 mt-5 sm:left-auto sm:translate-x-0 sm:translate-y-0">

              {/* Book Your Session */}
              <Link
                to="/photography"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-10 min-w-[190px] py-3 bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-outfit font-semibold text-base whitespace-nowrap shadow-md shadow-orange-500/25 transition-all group"
                style={{ borderRadius: '8px' }}
              >
                <Calendar className="w-5 h-5 text-white shrink-0" />
                <span>Book Now</span>
              </Link>

              {/* Explore Our Work */}
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2.5 h-12 px-10 min-w-[180px] py-3 bg-white hover:bg-slate-50 text-[#0f172a] border border-[#e2e8f0] font-outfit font-semibold text-base whitespace-nowrap shadow-sm transition-all group"
                style={{ borderRadius: '8px' }}
              >
                <Play className="w-5 h-5 text-[#334155] shrink-0" />
                <span>Our Work</span>
              </Link>

            </div>

          </motion.div>

        </div>

        {/* INFINITE AUTO-SCROLLING TRAIN-LIKE CATEGORY MARQUEE */}
        <div
          className="hero-category-marquee w-full bg-transparent py-5 relative z-30 overflow-hidden mt-20 lg:mt-[60px]"
          style={{
            marginBottom: '20px',
            maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
          }}
        >
          {/* Smooth Continuous Train Animation */}
          <motion.div
            className="flex items-center gap-6 w-max"
            animate={{ x: ['0%', '-25%'] }}
            transition={{
              duration: 35,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'linear'
            }}
          >
            {/* Duplicate array 4 times for mathematically seamless infinite loop */}
            {[...categories, ...categories, ...categories, ...categories].map((cat, idx) => {
              const IconComponent = cat.icon;
              return (
                <Link
                  key={idx}
                  to={cat.href}
                  className="flex items-center gap-2.5 px-6 text-white/50 hover:text-white font-outfit font-semibold text-sm sm:text-base whitespace-nowrap transition-all shrink-0 grayscale hover:grayscale-0 opacity-70 hover:opacity-100"
                >
                  <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="tracking-wide uppercase">{cat.name}</span>
                </Link>
              );
            })}
          </motion.div>
        </div>

      </section>

      {/* WHITE SECTION WITH TITLE, CARDS + STATS */}
      <section
        className="bg-white w-full relative flex flex-col items-center pb-0"
        style={{ paddingTop: '80px' }}
      >
        <div className="max-w-4xl px-6 w-full mb-16">
          <SectionTitle
            eyebrow="WHAT WE DO"
            title="Our Premium Creative Services"
            subtitle="From grand wedding celebrations to bespoke brand designs, discover our range of specialized studio services."
            align="center"
            gradient={false}
          />
        </div>

        <div className="w-full mx-auto pb-20 max-w-[270px] sm:max-w-6xl sm:px-16 lg:px-24" style={{ marginTop: '48px' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
            {services.map((service, index) => (
              <MinimalServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                image={service.image}
                href={service.href}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STATS — Standalone dark rectangle section with wave background */}
      <section className="w-full relative overflow-hidden flex flex-col items-center justify-center" style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0f1b2e 50%, #0a0f1e 100%)', padding: '60px 0', marginTop: '60px' }}>

        {/* Animated Dithering Wave Background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0, opacity: 0.55 }}>
          <DitheringShader 
            shape="wave"
            type="8x8"
            colorBack="#0a0f1e"
            colorFront="#f43f5e"
            pxSize={4}
            speed={0.5}
          />
        </div>

        {/* Glow accents */}
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" style={{ zIndex: 0 }} />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" style={{ zIndex: 0 }} />

        <div className="w-full max-w-5xl px-6 sm:px-10 relative" style={{ zIndex: 10, margin: '0 auto' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 w-full">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center justify-center px-6 py-6 text-center border-r border-white/5 last:border-r-0"
              >
                <div className="text-4xl sm:text-5xl font-black font-outfit text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-[11px] font-bold text-white tracking-[0.18em] uppercase font-outfit">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </main>
  );
}
