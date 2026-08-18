import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface QuoteStepProps {
  currentStep: number;
  totalSteps?: number;
}

const steps = [
  'Select Event',
  'Select Services',
  'Your Details'
];

const QuoteStep: React.FC<QuoteStepProps> = ({ currentStep, totalSteps = 3 }) => {
  return (
    <div className="w-full py-6">
      <div className="flex justify-between items-center relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-gray-200 z-0">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-orange to-brand-pink"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <div key={step} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-orange to-brand-pink text-white shadow-lg shadow-brand-orange/30 border-0'
                    : isCompleted
                    ? 'bg-green-500 text-white border-0'
                    : 'bg-white border-2 border-gray-200 text-gray-400'
                }`}
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
              >
                {isCompleted ? <Check className="w-5 h-5 md:w-6 md:h-6" /> : stepNumber}
              </motion.div>
              <span
                className={`text-[10px] md:text-sm whitespace-nowrap transition-colors ${
                  isActive ? 'font-bold text-brand-navy' : 'text-gray-500'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuoteStep;
