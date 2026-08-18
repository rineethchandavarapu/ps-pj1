import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
  onClick: () => void;
  index: number;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  image,
  title,
  category,
  onClick,
  index
}) => {
  const [revealed, setRevealed] = useState(false);
  const isTouchDevice = useRef(false);

  const handleTouchStart = () => {
    isTouchDevice.current = true;
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (!isTouchDevice.current) return;
    e.preventDefault();
    setRevealed(prev => !prev);
  };

  const handleViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1 }}
      className="group w-3/4 sm:w-full break-inside-avoid mb-6 mx-auto"
      onTouchStart={handleTouchStart}
    >
      <div
        onClick={handleCardClick}
        className="block relative w-full rounded-xl bg-slate-900 shadow-lg hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 aspect-[4/5] cursor-pointer overflow-hidden"
      >
        {/* Background Image */}
        <img
          src={image}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
            revealed ? 'scale-110' : 'group-hover:scale-110'
          }`}
          style={{ zIndex: 0 }}
          loading="lazy"
        />

        {/* Dark overlay */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 backdrop-blur-sm ${
            revealed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
          style={{ background: 'rgba(6,12,20,0.94)', zIndex: 10 }}
        />

        {/* Content */}
        <div
          className={`absolute inset-0 flex flex-col justify-end transition-all duration-500 ${
            revealed
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'
          }`}
          style={{ zIndex: 20, padding: '16px' }}
        >
          <span className="text-orange-400 text-[10px] font-outfit font-bold uppercase tracking-widest mb-2">
            {category}
          </span>
          <h3 className="text-sm sm:text-base font-outfit font-extrabold text-white leading-tight mb-3">
            {title}
          </h3>

          {/* View button */}
          <div
            onClick={handleViewClick}
            className="inline-flex items-center gap-1.5 text-white font-outfit font-bold uppercase tracking-wider bg-white/10 border border-white/20 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 w-max cursor-pointer"
            style={{ fontSize: '10px', padding: '6px 14px' }}
          >
            <span>View Photo</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Mobile hint */}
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
      </div>
    </motion.div>
  );
};

export default PortfolioCard;
