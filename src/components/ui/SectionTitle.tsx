import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  gradient?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  gradient = false
}) => {
  const alignClasses = {
    left: 'flex flex-col items-start text-left',
    center: 'flex flex-col items-center text-center w-full mx-auto'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-0 ${alignClasses[align]} w-full max-w-4xl mx-auto`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-600 mb-5 ${align === 'center' ? 'mx-auto' : ''}`}>
          <span className="text-orange-500 text-[10px]">✦</span>
          <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase font-outfit">
            {eyebrow}
          </span>
          <span className="text-orange-500 text-[10px]">✦</span>
        </div>
      )}
      
      <h2 className={`text-3xl sm:text-4xl md:text-5xl font-outfit font-extrabold mb-4 leading-tight tracking-tight ${gradient ? 'bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 bg-clip-text text-transparent' : 'text-slate-900'}`}>
        {title}
      </h2>
      
      {subtitle && (
        <p className={`text-slate-600 text-base sm:text-lg max-w-2xl mt-3 leading-relaxed font-inter ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
