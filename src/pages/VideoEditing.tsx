import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/ui/SectionTitle';
import { videoEditingServices } from '../data/editingServices';
import MinimalServiceCard from '../components/ui/MinimalServiceCard';

const VideoEditing = () => {
  return (
    <main style={{ paddingTop: "120px" }} className="pb-16 min-h-screen bg-gray-50">
      <div className="container-custom">
        <section className="mb-16 flex flex-col items-center text-center">
          <SectionTitle
            eyebrow="VIDEO EDITING"
            title="Every Frame Matters"
            subtitle="From reels to cinematic films, professional editing that transforms raw footage into compelling stories."
            gradient={true}
            align="center"
          />
        </section>        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videoEditingServices.map((service, index) => (
              <MinimalServiceCard
                key={service.id}
                title={service.name}
                description={service.description}
                icon={service.icon}
                image={service.image}
                href="/contact"
                index={index}
              />
            ))}
          </div>
        </section>

        {/* CTA Section (Premium Height with Glows & Blue button) */}
        <section className="relative border-t border-white/5 bg-[#0f0f0f] py-20 sm:py-24 min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center w-full text-white overflow-hidden rounded-3xl">
          {/* Large background glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start justify-between gap-10 md:gap-16 text-left"
          >
            {/* Left */}
            <div className="flex-1 max-w-lg">
              <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500 mb-4 sm:mb-5">
                VIDEO EDITING
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-outfit font-semibold text-white leading-tight">
                Have Raw Footage?
              </h2>
            </div>

            {/* Right */}
            <div className="flex-1 max-w-xl flex flex-col items-start justify-center gap-6 sm:gap-8">
              <p className="text-slate-400 text-sm font-inter leading-relaxed">
                Send us your clips, and we'll craft them into a masterpiece. Ideal for vloggers, businesses, and special events.
              </p>

              <Link
                to="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 700,
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'white',
                  padding: '14px 28px',
                  background: 'linear-gradient(to right, #0284c7, #2563eb)',
                  textDecoration: 'none',
                  borderRadius: '4px',
                  boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
                }}
                className="w-full sm:w-auto text-center hover:opacity-90 transition-all duration-300"
              >
                LET'S DISCUSS YOUR PROJECT
              </Link>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
};

export default VideoEditing;


