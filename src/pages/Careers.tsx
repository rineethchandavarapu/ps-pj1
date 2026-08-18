import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, Star, ArrowLeft } from 'lucide-react';

// Generate random stars
const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 0.5,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 2,
}));

// Shooting stars
const SHOOTING_STARS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  startX: Math.random() * 60 + 10,
  startY: Math.random() * 40,
  delay: i * 2.5 + Math.random() * 2,
}));

export default function Careers() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center px-4">

      {/* Star field */}
      {STARS.map(star => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Shooting stars */}
      {SHOOTING_STARS.map(s => (
        <motion.div
          key={s.id}
          className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
          style={{
            left: `${s.startX}%`,
            top: `${s.startY}%`,
            width: '120px',
            rotate: 20,
          }}
          animate={{
            x: [0, 300],
            y: [0, 120],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.2,
            delay: s.delay,
            repeat: Infinity,
            repeatDelay: 6,
            ease: 'easeIn',
          }}
        />
      ))}

      {/* Glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl"
      >
        {/* Rocket */}
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-8"
        >
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <Rocket className="w-9 h-9 text-blue-400" />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[11px] font-outfit font-bold uppercase tracking-[0.2em] mb-6"
        >
          <Star className="w-3 h-3" />
          We're Hiring Soon
        </motion.span>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-4xl sm:text-6xl font-outfit font-black text-white leading-tight mb-4"
        >
          This Page is{' '}
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Launching Soon
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-slate-400 text-base sm:text-lg font-inter leading-relaxed max-w-xl mb-10"
        >
          We're preparing something exciting. Career opportunities at Pixoriva Studio will be available here very soon. Stay tuned!
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="w-16 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mb-16"
        />

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
          style={{ marginTop: '3rem' }}
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44"
            style={{ background: '#000000', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44"
            style={{ background: '#3f3f3f', borderRadius: '4px' }}
          >
            Get in Touch
          </Link>
        </motion.div>
      </motion.div>

    </div>
  );
}
