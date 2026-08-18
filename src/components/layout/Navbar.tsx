import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu, Camera, Video, PenTool, Image as ImageIcon, Film, ChevronDown } from 'lucide-react';

const useScrollPosition = () => {
  const [scrollPos, setScrollPos] = useState(0);
  useEffect(() => {
    const updatePosition = () => setScrollPos(window.scrollY);
    window.addEventListener('scroll', updatePosition, { passive: true });
    updatePosition();
    return () => window.removeEventListener('scroll', updatePosition);
  }, []);
  return scrollPos;
};

const services = [
  {
    name: 'Photography',
    path: '/photography',
    icon: Camera,
    bullets: ['Wedding & Pre-Wedding: Emotional, cinematic photography.', 'Event Coverage: Every moment beautifully captured.'],
  },
  {
    name: 'Videography',
    path: '/videography',
    icon: Video,
    bullets: ['Wedding Films: Cinematic stories that move and breathe.', 'Drone Shots: Aerial perspectives, breathtaking angles.'],
  },
  {
    name: 'Designing Studio',
    path: '/designing-studio',
    icon: PenTool,
    bullets: ['Brand Identity: Logos, posters and visual systems.', 'Creative Design: Ads, banners and marketing materials.'],
  },
  {
    name: 'Photo Editing',
    path: '/photo-editing',
    icon: ImageIcon,
    bullets: ['Retouching & Restoration: Professional skin and color work.', 'Creative Edits: Compositing, backgrounds and effects.'],
  },
  {
    name: 'Video Editing',
    path: '/video-editing',
    icon: Film,
    bullets: ['Reels & Highlights: Engaging short-form content.', 'Cinematic Films: Full wedding and event film editing.'],
  },
];

const navLinks = [
  { name: 'HOME',      path: '/' },
  { name: 'ABOUT',     path: '/about' },
  { name: 'SERVICES',  path: '#', hasDropdown: true },
  { name: 'PORTFOLIO', path: '/portfolio' },
  { name: 'BLOG',      path: '/blog' },
  { name: 'CAREERS',   path: '/careers' },
  { name: 'CONTACT',   path: '/contact' },
];

export const Navbar = () => {
  const scrollPos = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isScrolled = scrollPos > 20;

  // Pages with white/light backgrounds need dark navbar text
  const lightBgPages = ['/portfolio', '/photography', '/photo-editing', '/video-editing', '/videography', '/build-your-quote'];
  const isLightPage = lightBgPages.includes(location.pathname) || !['/', '/about', '/photography', '/videography', '/designing-studio', '/photo-editing', '/video-editing', '/contact', '/build-your-quote', '/careers', '/blog'].includes(location.pathname);

  // Text color: dark on light pages, white on dark pages
  const navTextBase = isLightPage ? 'text-black/70 hover:text-black' : 'text-white/80 hover:text-white';
  const navTextActive = 'text-orange-500';
  const mobileMenuBtnColor = isLightPage ? 'text-black hover:text-orange-500' : 'text-white hover:text-orange-400';

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsMobileServicesOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? isLightPage
          ? 'bg-white/80 backdrop-blur-md border-b border-black/10 shadow-lg'
          : 'bg-black/40 backdrop-blur-md border-b border-white/10 shadow-lg'
        : 'bg-transparent backdrop-blur-sm border-b border-transparent'
    }`}>
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-16 flex items-center justify-between w-full">
        
        {/* Left: Brand — clicks to Home */}
        <NavLink to="/" className="flex items-center translate-x-3 md:ml-10">
          <img src="/pix-removebg-preview.png" alt="Icon" className="w-7 h-7 sm:w-8 sm:h-8 object-contain mr-2" />
          <span className="font-black text-xl sm:text-2xl tracking-tight font-outfit bg-gradient-to-b from-orange-400 to-orange-600 bg-clip-text text-transparent">PIX</span>
          <img src="/circle_PM-removebg-preview.png" alt="O" className="w-6 h-6 sm:w-8 sm:h-8 object-contain -mx-1" />
          <span className="font-black text-xl sm:text-2xl tracking-tight font-outfit bg-gradient-to-b from-cyan-400 to-blue-600 bg-clip-text text-transparent">RIVA</span>
        </NavLink>

        {/* Center: Navigation */}
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link, idx) =>
            link.hasDropdown ? (
              <div key={idx} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsServicesOpen(v => !v)}
                  className={`flex items-center gap-1 text-sm font-medium font-outfit transition-colors ${
                    isServicesOpen ? 'text-orange-500' : navTextBase
                  }`}
                >
                  {link.name.charAt(0) + link.name.slice(1).toLowerCase()}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180 text-orange-500' : ''}`} />
                </button>

                {/* COMPACT POPUP */}
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute left-1/2 -translate-x-1/2 mt-3 z-50"
                      style={{ width: '340px' }}
                    >
                      <div
                        style={{
                          background: 'rgba(12, 15, 26, 0.78)',
                          backdropFilter: 'blur(20px)',
                          WebkitBackdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '16px',
                          boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
                          overflow: 'hidden',
                        }}
                      >
                        {/* Accent line */}
                        <div style={{ height: '2px', background: 'linear-gradient(to right, #f97316, #f43f5e, #f59e0b)' }} />

                        <div style={{ padding: '12px 10px' }}>
                          {services.map((svc, sIdx) => {
                            const Icon = svc.icon;
                            return (
                              <NavLink
                                key={sIdx}
                                to={svc.path}
                                onClick={() => setIsServicesOpen(false)}
                                style={{ textDecoration: 'none', display: 'block' }}
                              >
                                {({ isActive }) => (
                                  <div
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: '12px',
                                      padding: '10px 12px',
                                      borderRadius: '10px',
                                      background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                                      transition: 'background 0.15s',
                                      cursor: 'pointer',
                                    }}
                                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; }}
                                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isActive ? 'rgba(255,255,255,0.08)' : 'transparent'; }}
                                  >
                                    {/* Square icon */}
                                    <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                      <Icon style={{ width: '16px', height: '16px', color: '#94a3b8' }} />
                                    </div>
                                    {/* Text */}
                                    <div>
                                      <p style={{ fontSize: '13px', fontWeight: 700, color: '#fff', margin: 0, fontFamily: 'Outfit, sans-serif' }}>
                                        {svc.name}
                                      </p>
                                      <p style={{ fontSize: '11px', color: '#64748b', margin: 0, marginTop: '1px' }}>
                                        {svc.bullets[0].split(': ')[0]}
                                      </p>
                                    </div>
                                  </div>
                                )}
                              </NavLink>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={idx}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors font-outfit ${
                    isActive ? navTextActive : navTextBase
                  }`
                }
              >
                {link.name.charAt(0) + link.name.slice(1).toLowerCase()}
              </NavLink>
            )
          )}
        </nav>


        {/* Mobile Menu Button */}
        <button 
          className={`lg:hidden ml-auto p-2 transition-colors ${mobileMenuBtnColor}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 -translate-x-3" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {createPortal((
        <AnimatePresence>
          {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-[60] flex h-[100dvh] w-[100vw] flex-col overflow-hidden bg-black pointer-events-auto lg:hidden"
          >
            {/* Drawer Header */}
            <div className="flex h-16 items-center justify-between px-6 border-b border-[#1a1a1a]">
              <NavLink to="/" className="flex items-center translate-x-3" onClick={() => setIsMobileMenuOpen(false)}>
                <img src="/pix-removebg-preview.png" alt="Icon" className="w-7 h-7 object-contain mr-2" />
                <span className="font-black text-xl tracking-tight font-outfit bg-gradient-to-b from-orange-400 to-orange-600 bg-clip-text text-transparent">PIX</span>
                <img src="/circle_PM-removebg-preview.png" alt="O" className="w-6 h-6 object-contain -mx-1" />
                <span className="font-black text-xl tracking-tight font-outfit bg-gradient-to-b from-cyan-400 to-blue-600 bg-clip-text text-transparent">RIVA</span>
              </NavLink>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-white hover:text-gray-300 transition-colors -mr-2"
              >
                <X className="w-7 h-7 font-light" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto menu-scroll" style={{ padding: '16px 48px 64px' }}>
              <nav className="flex flex-col">
                {/* About Link */}
                <NavLink
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-semibold text-lg text-white border-b border-[#1a1a1a]"
                  style={{ padding: '26px 0', fontSize: '18px' }}
                >
                  About
                </NavLink>

                {/* SERVICES CATEGORY DIVIDER */}
                <div className="flex items-center gap-4" style={{ padding: '36px 0 22px' }}>
                  <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Services</span>
                  <div className="h-px bg-[#1a1a1a] flex-1"></div>
                </div>

                {/* Services Links */}
                {services.map((svc, sIdx) => (
                  <NavLink
                    key={sIdx}
                    to={svc.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block font-semibold text-lg text-white border-b border-[#1a1a1a]"
                    style={{ padding: '26px 0', fontSize: '18px' }}
                  >
                    {svc.name}
                  </NavLink>
                ))}

                {/* EXPLORE CATEGORY DIVIDER */}
                <div className="flex items-center gap-4" style={{ padding: '36px 0 22px' }}>
                  <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Explore</span>
                  <div className="h-px bg-[#1a1a1a] flex-1"></div>
                </div>

                {/* Other Links */}
                {[
                  { name: 'Portfolio', path: '/portfolio' },
                  { name: 'Blog', path: '/blog' },
                  { name: 'Careers', path: '/careers' },
                  { name: 'Contact', path: '/contact' }
                ].map((link, idx) => (
                  <NavLink
                    key={idx}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block font-semibold text-lg text-white border-b border-[#1a1a1a]"
                    style={{ padding: '26px 0', fontSize: '18px' }}
                  >
                    {link.name}
                  </NavLink>
                ))}

              </nav>
            </div>
          </motion.div>
          )}
        </AnimatePresence>
        ), document.body)}

    </header>
  );
};

export default Navbar;
