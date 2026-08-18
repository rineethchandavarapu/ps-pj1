import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';

interface MinimalServiceCardProps {
  title: string;
  description: string;
  icon: any; // Can be LucideIcon component or string name
  image?: string;
  href: string;
  index: number;
}

export const MinimalServiceCard: React.FC<MinimalServiceCardProps> = ({
  title,
  description,
  icon: Icon,
  image,
  href,
  index
}) => {
  const [revealed, setRevealed] = useState(false);
  const navigate = useNavigate();
  const isTouchDevice = useRef(false);

  const handleTouchStart = () => {
    isTouchDevice.current = true;
  };

  // Card tap: toggle reveal open/close. Never navigate from card body.
  const handleCardClick = (e: React.MouseEvent) => {
    if (!isTouchDevice.current) return; // desktop: let hover handle it
    e.preventDefault();
    setRevealed(prev => !prev); // toggle
  };

  const isExternal = href.startsWith('http') || href.startsWith('https') || href.startsWith('mailto:') || href.startsWith('tel:');

  // Explore button: always navigate, stop card toggle
  const handleExploreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isExternal) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const IconComponent = typeof Icon === 'string' ? (Icons as any)[Icon] : Icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group w-full"
      onTouchStart={handleTouchStart}
    >
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleCardClick}
          className="block relative w-full rounded-xl bg-slate-900 shadow-lg hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 aspect-[4/5]"
          style={{ overflow: 'hidden' }}
        >
          {/* Background Image */}
          {image && (
            <img
              src={image}
              alt={title}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                revealed ? 'scale-110' : 'group-hover:scale-110'
              }`}
              style={{ zIndex: 0 }}
            />
          )}

          {/* Dark overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 backdrop-blur-sm ${
              revealed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
            style={{ background: 'rgba(6,12,20,0.94)', zIndex: 10 }}
          />

          {/* Info content */}
          <div
            className={`absolute inset-0 flex flex-col justify-end transition-all duration-500 ${
              revealed
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'
            }`}
            style={{ zIndex: 20, padding: '16px' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shrink-0 shadow">
                {IconComponent && <IconComponent className="w-4 h-4" />}
              </div>
              <h3 className="text-sm sm:text-base font-outfit font-extrabold text-white leading-tight">
                {title}
              </h3>
            </div>

            <p
              className="text-slate-300 font-inter leading-relaxed mb-4"
              style={{
                fontSize: '11px',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {description}
            </p>

            <div
              onClick={handleExploreClick}
              className="inline-flex items-center gap-1.5 text-white font-outfit font-bold uppercase tracking-wider bg-white/10 border border-white/20 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 w-max cursor-pointer"
              style={{ fontSize: '10px', padding: '6px 14px' }}
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {!revealed && (
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 sm:hidden flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1"
              style={{ zIndex: 15 }}
            >
              <span className="text-white/70 text-[9px] font-outfit font-semibold uppercase tracking-widest">
                Tap to see
              </span>
            </div>
          )}
        </a>
      ) : (
        <Link
          to={href}
          onClick={handleCardClick}
          className="block relative w-full rounded-xl bg-slate-900 shadow-lg hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 aspect-[4/5]"
          style={{ overflow: 'hidden' }}
        >
          {/* Background Image */}
          {image && (
            <img
              src={image}
              alt={title}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                revealed ? 'scale-110' : 'group-hover:scale-110'
              }`}
              style={{ zIndex: 0 }}
            />
          )}

          {/* Dark overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 backdrop-blur-sm ${
              revealed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
            style={{ background: 'rgba(6,12,20,0.94)', zIndex: 10 }}
          />

          {/* Info content */}
          <div
            className={`absolute inset-0 flex flex-col justify-end transition-all duration-500 ${
              revealed
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'
            }`}
            style={{ zIndex: 20, padding: '16px' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shrink-0 shadow">
                {IconComponent && <IconComponent className="w-4 h-4" />}
              </div>
              <h3 className="text-sm sm:text-base font-outfit font-extrabold text-white leading-tight">
                {title}
              </h3>
            </div>

            <p
              className="text-slate-300 font-inter leading-relaxed mb-4"
              style={{
                fontSize: '11px',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {description}
            </p>

            <div
              onClick={handleExploreClick}
              className="inline-flex items-center gap-1.5 text-white font-outfit font-bold uppercase tracking-wider bg-white/10 border border-white/20 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 w-max cursor-pointer"
              style={{ fontSize: '10px', padding: '6px 14px' }}
            >
              <span>Explore Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {!revealed && (
            <div
              className="absolute bottom-3 left-1/2 -translate-x-1/2 sm:hidden flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1"
              style={{ zIndex: 15 }}
            >
              <span className="text-white/70 text-[9px] font-outfit font-semibold uppercase tracking-widest">
                Tap to see
              </span>
            </div>
          )}
        </Link>
      )}
    </motion.div>
  );
};

export default MinimalServiceCard;
