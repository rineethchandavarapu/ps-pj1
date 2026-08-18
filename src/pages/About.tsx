import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import FounderCard from '../components/about/FounderCard';
import KineticGrid from '../components/ui/kinetic-grid';
import { siteConfig } from '../config/siteConfig';

const values = [
  {
    title: 'Authenticity',
    description: 'We capture real moments, not staged ones. Every frame tells the truth.',
    icon: HeartHandshake,
  },
  {
    title: 'Creativity',
    description: 'Every project gets a fresh, original approach tailored to your story.',
    icon: Sparkles,
  },
  {
    title: 'Excellence',
    description: 'We deliver nothing less than our absolute best work, every single time.',
    icon: Target,
  },
  {
    title: 'Connection',
    description: 'Your story matters to us as much as it does to you. Always.',
    icon: Users,
  },
];

export default function About() {
  return (
    <main className="w-full overflow-hidden bg-black text-white">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative w-full flex items-start justify-center overflow-hidden pb-16 sm:pb-24 md:pb-32 px-4" style={{ paddingTop: '100px' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[300px] sm:h-[400px] bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[11px] font-outfit font-bold uppercase tracking-[0.2em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              Our Story
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-outfit font-black text-white leading-tight mb-6">
              The People Behind
              <br />
              <span className="text-blue-400">the Lens</span>
            </h1>

            <p className="text-slate-500 text-sm sm:text-lg font-inter leading-relaxed max-w-2xl mx-auto">
              Pixoriva Studio was born from a shared passion for creativity — two friends who combined their strengths to build something meaningful together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FOUNDERS ─────────────────────────────────── */}
      <div className="h-10 sm:h-16 md:h-24 w-full" />
      <section className="pt-8 pb-12 sm:pb-20 border-t border-white/5 w-full">

        {/* Section label */}
        <div className="flex items-center justify-center gap-4 mb-16 pt-16 sm:pt-20 w-full text-center">
          <div className="w-8 h-px bg-blue-500" />
          <span className="text-[11px] font-outfit font-black uppercase tracking-[0.2em] text-blue-400">Meet The Team</span>
          <div className="w-8 h-px bg-blue-500" />
        </div>

        <div className="h-10 w-full" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:pl-32 lg:pr-16">
          <FounderCard
            name="Harsha Naveen Sai Manchi"
            role="Founder & Lead Photographer"
            description="With an eye for emotion and a passion for storytelling, Harsha brings every frame to life. From grand weddings to intimate portraits, his photography captures the raw beauty of real moments — the laughter, the tears, the quiet glances that make your story uniquely yours."
            image="/images/founders/harsha.jpg"
            reversed={false}
            expertise={['Wedding Photography', 'Pre-Wedding Shoots', 'Event Coverage', 'Portrait Sessions']}
            email={siteConfig.contact.photographyEmail}
            serviceHref="/photography"
            index={0}
          />
        </div>
      </section>

      {/* ── FOUNDER 2 ─────────────────────────────────── */}
      <div className="h-24 sm:h-0 w-full" />
      <section className="pt-20 border-t border-white/5 w-full" style={{ paddingBottom: '4rem' }}>
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:pl-16 lg:pr-32">
          <FounderCard
            name="Purvish Penumaka"
            role="Founder & Lead Designer"
            description="Purvish transforms ideas into visual experiences that demand attention. From brand identities to social media campaigns, motion graphics to video editing, his creative vision bridges the gap between imagination and impact."
            image="/images/founders/purvish.jpg"
            reversed={true}
            expertise={['Brand Identity', 'Graphic Design', 'Video Editing', 'Social Media Creatives']}
            email={siteConfig.contact.designEmail}
            serviceHref="/designing-studio"
            index={1}
            objectPosition="center 90%"
          />
        </div>
      </section>

      {/* ── WHY WE STARTED ───────────────────────────── */}
      <section className="pt-32 sm:pt-44 pb-20 sm:pb-32 border-t border-white/5 w-full">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:pl-32 lg:pr-16">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row gap-16 lg:gap-24"
          >
            {/* Left — label + heading */}
            <div className="lg:w-5/12 flex flex-col gap-6 lg:pt-24">
              <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500">
                Why We Started
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-semibold text-white leading-tight">
                Pixoriva Studio was born from two friends who shared the same dream.
              </h2>
              <div className="w-12 h-0.5 bg-blue-500 rounded-full" />
            </div>

            {/* Right — body text */}
            <div className="lg:w-7/12 flex flex-col gap-6 text-slate-400 text-sm sm:text-base font-inter leading-relaxed lg:pt-24">
              <p>
                Both of us experienced the struggles of starting from nothing. We knew what it felt like to work with limited resources, face rejection, and keep moving forward despite challenges. Those experiences shaped our mindset and inspired us to build something of our own.
              </p>
              <p>
                Instead of giving up, we decided to combine our strengths. Purvish brings creativity through graphic design, branding, and digital visuals, while Harsha captures stories through photography and visual storytelling.
              </p>

              <div className="border-t border-white/10 pt-6 mt-2">
                <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500 mb-3">Our Goal</p>
                <p className="text-white font-outfit font-semibold text-lg sm:text-xl leading-snug">
                  To make high-quality design and creative services accessible to businesses of every size — while building long-term relationships based on trust, creativity, and consistency.
                </p>
              </div>

              <p className="italic text-slate-500 text-sm">
                Every client who works with us becomes a part of our journey, and every project is an opportunity to create something meaningful.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── GAP AFTER PAPER ─────────────────────────────────── */}
      <div className="h-10 sm:h-16 md:h-24 w-full" />

      {/* ── VALUES ───────────────────────────────────── */}
      <div className="min-h-[150vh] sm:min-h-[80vh]">
      <KineticGrid contained className="border-t border-white/5 !min-h-0 !h-auto">
        <div className="flex flex-col items-center justify-center py-24 w-full gap-10 sm:gap-16 min-h-[150vh] sm:min-h-[80vh]">

          <div className="flex items-center justify-center gap-6">
            <div className="w-8 sm:w-12 h-px bg-blue-500" />
            <motion.span
              className="inline-block text-[11px] sm:text-[13px] font-outfit font-black uppercase tracking-[0.3em] text-blue-400"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              What Drives Us
            </motion.span>
            <div className="w-8 sm:w-12 h-px bg-blue-500" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-16 lg:gap-10 px-5 sm:px-10 w-full max-w-6xl mx-auto place-items-center">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="flex flex-col items-center text-center group hover:-translate-y-3 transition-transform duration-500"
                >
                  <div className="flex items-center justify-center mb-5 sm:mb-8">
                    <Icon className="w-12 h-12 sm:w-16 sm:h-16 text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-all duration-500" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-outfit font-black text-white mb-3 sm:mb-4">{value.title}</h3>
                  <p className="text-white text-base sm:text-lg font-inter leading-relaxed max-w-xs mx-auto">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </KineticGrid>
      </div>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="border-t border-white/5 bg-[#0f0f0f] min-h-[60vh] sm:min-h-[45vh] flex items-center justify-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-6xl mx-auto px-5 sm:px-16 md:px-32 py-16 sm:py-20 flex flex-col sm:flex-row items-center justify-between gap-10 sm:gap-16 text-center sm:text-left"
        >
          {/* Left */}
          <div className="flex-1 max-w-lg">
            <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500 mb-4 sm:mb-5">
              Work With Us
            </p>
            <h2 className="text-2xl sm:text-3xl font-outfit font-semibold text-white leading-tight">
              Be Part of Our Journey
            </h2>
          </div>

          {/* Right */}
          <div className="flex-1 max-w-md flex flex-col items-center sm:items-start justify-center gap-6 sm:gap-8">
            <p className="text-slate-400 text-sm font-inter leading-relaxed">
              Let's create something meaningful together. Reach out today to start your photography or design project.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto items-center sm:items-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44 sm:w-44"
                style={{ background: '#000000', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                Talk to us
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44 sm:w-44"
                style={{ background: '#3f3f3f', borderRadius: '4px' }}
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </main>
  );
}
