import React from 'react';
import { motion } from 'framer-motion';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };

  return (
    <div className={`relative ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} rounded-full border-gray-200`}
        style={{ borderTopColor: 'transparent' }}
      />
      <motion.div
        className={`absolute inset-0 ${sizeClasses[size]} rounded-full border-orange-500`}
        style={{ borderTopColor: 'transparent', borderRightColor: 'transparent', borderBottomColor: 'transparent' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export const PageLoader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-[#0a1628] flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        {/* Abstract animated logo/loader */}
        <div className="relative w-20 h-20">
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-orange-500/30"
          />
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-t-orange-500 border-r-pink-500 border-b-purple-500 border-l-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-heading font-bold text-white tracking-widest uppercase mb-2">
            PIXORIVA
          </h2>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-orange-400 text-sm tracking-widest uppercase"
          >
            Loading Studio...
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};
