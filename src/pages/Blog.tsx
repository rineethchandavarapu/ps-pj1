import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, PenLine } from 'lucide-react';

const STARS = Array.from({ length: 100 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 2,
}));

const planets = [
  {
    size: 80,
    gradient: 'radial-gradient(circle at 35% 30%, #fb923c, #ea580c 50%, #7c2d12)',
    glow: 'rgba(249,115,22,0.5)',
    orbit: 160,
    duration: 12,
  },
  {
    size: 50,
    gradient: 'radial-gradient(circle at 35% 30%, #7dd3fc, #0284c7 50%, #0c4a6e)',
    glow: 'rgba(56,189,248,0.5)',
    orbit: 240,
    duration: 20,
  },
  {
    size: 38,
    gradient: 'radial-gradient(circle at 35% 30%, #c4b5fd, #7c3aed 50%, #3b0764)',
    glow: 'rgba(167,139,250,0.5)',
    orbit: 310,
    duration: 30,
  },
  {
    size: 28,
    gradient: 'radial-gradient(circle at 35% 30%, #6ee7b7, #059669 50%, #064e3b)',
    glow: 'rgba(52,211,153,0.5)',
    orbit: 370,
    duration: 40,
  },
  {
    size: 22,
    gradient: 'radial-gradient(circle at 35% 30%, #fde68a, #d97706 50%, #78350f)',
    glow: 'rgba(251,191,36,0.4)',
    orbit: 420,
    duration: 55,
  },
];

export default function Blog() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center px-4">

      {/* Stars */}
      {STARS.map(star => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Solar System */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

        {/* Orbit rings */}
        {planets.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/5"
            style={{ width: p.orbit * 2, height: p.orbit * 2 }}
          />
        ))}

        {/* Sun */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 64,
            height: 64,
            background: 'radial-gradient(circle at 35% 30%, #fef08a, #f97316 50%, #7c2d12)',
            boxShadow: '0 0 60px 20px rgba(251,191,36,0.5), 0 0 120px 40px rgba(249,115,22,0.25), inset -8px -8px 20px rgba(0,0,0,0.3)',
          }}
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Planets */}
        {planets.map((p, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ width: p.orbit * 2, height: p.orbit * 2 }}
            animate={{ rotate: 360 }}
            transition={{ duration: p.duration, repeat: Infinity, ease: 'linear' }}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: p.gradient,
                boxShadow: `0 0 25px 6px ${p.glow}, inset -8px -8px 20px rgba(0,0,0,0.6)`,
                top: '50%',
                left: 0,
                transform: 'translateY(-50%)',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-8"
        >
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <PenLine className="w-9 h-9 text-orange-400" />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/5 text-orange-400 text-[11px] font-outfit font-bold uppercase tracking-[0.2em] mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
          Coming Soon
        </motion.span>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl sm:text-6xl font-outfit font-black text-white leading-tight mb-6"
        >
          We Are Writing
          <br />
          <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
            Our Story
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-slate-400 text-base sm:text-lg font-inter leading-relaxed max-w-xl mb-10"
        >
          Soon we will be here to share our journey, behind-the-scenes moments, creative ideas, and stories straight from the lens.
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="w-16 h-0.5 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full mb-10"
        />

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
          style={{ marginTop: '1rem' }}
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest transition-all w-44"
            style={{ background: '#000000', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; (e.currentTarget as HTMLElement).style.color = '#000000'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#000000'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest transition-all w-44"
            style={{ background: '#3f3f3f', borderRadius: '4px' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; (e.currentTarget as HTMLElement).style.color = '#000000'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#3f3f3f'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
          >
            Get in Touch
          </Link>
        </motion.div>
      </motion.div>

    </div>
  );
}
