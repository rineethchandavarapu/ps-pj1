import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FounderCardProps {
  name: string;
  role: string;
  description: string;
  image: string;
  reversed?: boolean;
  expertise: string[];
  email: string;
  serviceHref: string;
  index?: number;
  objectPosition?: string;
}

export const FounderCard: React.FC<FounderCardProps> = ({
  name,
  role,
  description,
  image,
  reversed = false,
  expertise,
  email,
  serviceHref,
  index = 0,
  objectPosition = 'center top',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center px-5 sm:px-0`}
    >
      {/* Image Column */}
      <div className={`w-3/4 sm:w-full lg:w-4/12 relative group mx-auto`}>
        <div className="relative rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-[2/3] shadow-2xl border border-white/10">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        </div>
      </div>

      {/* Content Column */}
      <div className="w-full lg:w-7/12 flex flex-col gap-4 sm:gap-6 items-center text-center lg:items-start lg:text-left">

        {/* Small uppercase label */}
        <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500">
          {role}
        </p>

        {/* Name */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-outfit font-semibold text-white leading-tight">
          {name}
        </h2>

        {/* Description */}
        <p className="text-slate-400 text-xs sm:text-base font-inter leading-relaxed">
          {description}
        </p>

        {/* Expertise tags */}
        <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
          {expertise.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 text-[10px] sm:text-[11px] font-outfit font-semibold uppercase tracking-wider rounded-full border border-white/10 bg-white/5 text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full lg:w-auto items-center lg:items-start">
          <Link
            to={serviceHref}
            className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44 sm:w-44"
            style={{ background: '#000000', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            View Work
          </Link>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44 sm:w-44"
            style={{ background: '#3f3f3f', borderRadius: '4px' }}
          >
            <Mail className="w-4 h-4" />
            Contact
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default FounderCard;
