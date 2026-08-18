import React from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { QuoteService } from '../../data/quoteServices';

interface QuoteServiceCardProps {
  service: QuoteService;
  isSelected: boolean;
  onToggle: () => void;
  index: number;
}

const QuoteServiceCard: React.FC<QuoteServiceCardProps> = ({ service, isSelected, onToggle, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className={`relative cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
        isSelected
          ? 'border-brand-orange bg-brand-orange/5 shadow-md shadow-brand-orange/10'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
      }`}
    >
      <div className="absolute top-4 right-4 z-10">
        <motion.div
          layout
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shadow-sm ${
            isSelected ? 'bg-brand-orange text-white' : 'bg-white/90 text-gray-400 backdrop-blur-sm'
          }`}
        >
          {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </motion.div>
      </div>
      
      <div className="h-40 w-full overflow-hidden relative">
        <div className={`absolute inset-0 bg-brand-orange/20 mix-blend-overlay transition-opacity duration-300 z-0 ${isSelected ? 'opacity-100' : 'opacity-0'}`} />
        <img
          src={service.image}
          alt={service.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isSelected ? 'scale-105' : 'scale-100'
          }`}
        />
      </div>
      
      <div className="p-5 flex flex-col gap-2">
        <h3 className="font-heading font-bold text-lg text-brand-navy">{service.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{service.description}</p>
        <div className="mt-2 inline-flex items-center text-brand-orange font-bold text-sm bg-brand-orange/10 px-3 py-1 rounded-full w-fit">
          + {formatCurrency(service.price)}
        </div>
      </div>
    </motion.div>
  );
};

export default QuoteServiceCard;
