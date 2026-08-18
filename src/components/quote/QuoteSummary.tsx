import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useQuote } from '../../hooks/useQuote';
import { formatCurrency } from '../../utils/formatCurrency';
import { QuoteService } from '../../data/quoteServices';

const QuoteSummary: React.FC = () => {
  const { 
    selectedEvent, 
    selectedServices, 
    currentStep,
    totalAmount
  } = useQuote();
  
  const [isExpandedMobile, setIsExpandedMobile] = useState(false);

  const getButtonText = () => {
    switch (currentStep) {
      case 2: return 'Continue to Details →';
      case 3: return 'Get Your Quote';
      default: return '';
    }
  };

  const Content = () => (
    <div className="flex flex-col gap-4 h-full">
      <div>
        <h3 className="font-heading font-bold text-lg text-[#0a1628] mb-1 tracking-wide">YOUR QUOTE</h3>
        <p className="text-sm font-semibold text-orange-500">
          {selectedEvent ? selectedEvent.name : 'No event selected'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto min-h-[150px] pr-2 custom-scrollbar">
        {selectedServices.length > 0 ? (
          <ul className="space-y-3">
            <AnimatePresence>
              {selectedServices.map((service: QuoteService) => (
                <motion.li 
                  key={service.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex justify-between items-start text-sm"
                >
                  <span className="text-slate-700 font-medium pr-4">{service.name}</span>
                  <span className="text-[#0a1628] font-bold whitespace-nowrap">{formatCurrency(service.price)}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <p className="text-sm text-slate-400 italic bg-slate-50 p-4 rounded-xl border border-slate-100">Select services to build your quote</p>
        )}
      </div>

      <div className="border-t-2 border-slate-100 pt-4 mt-auto">
        <div className="flex justify-between items-center mb-4">
          <span className="font-bold text-slate-700 uppercase tracking-wider text-sm">Total</span>
          <AnimatePresence mode="popLayout">
            <motion.span
              key={totalAmount}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="font-heading font-bold text-2xl text-orange-500"
            >
              {formatCurrency(totalAmount)}
            </motion.span>
          </AnimatePresence>
        </div>
        
        {currentStep > 1 && (
          <div className="w-full py-3 rounded-xl bg-slate-100 text-slate-500 font-bold text-sm text-center">
            {getButtonText()}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Panel */}
      <div className="hidden lg:block sticky top-24 w-80 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 h-[calc(100vh-8rem)]">
        <Content />
      </div>

      {/* Mobile Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-all">
        <div 
          className="p-5 flex justify-between items-center cursor-pointer"
          onClick={() => setIsExpandedMobile(!isExpandedMobile)}
        >
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Estimated Total</span>
            <span className="font-heading font-bold text-xl text-orange-500">
              {formatCurrency(totalAmount)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#0a1628] font-bold bg-slate-50 px-4 py-2 rounded-full">
            <span>{isExpandedMobile ? 'Hide Details' : 'View Details'}</span>
            {isExpandedMobile ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </div>
        </div>

        <AnimatePresence>
          {isExpandedMobile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-white border-t border-slate-100"
            >
              <div className="p-5 pt-4 max-h-[50vh] overflow-y-auto">
                <Content />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default QuoteSummary;
