import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { QuoteService, QuoteEventType, quoteServices, quoteEventTypes } from '../data/quoteServices';

export interface CustomerDetails {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  eventDate: string;
  location: string;
  guestCount: string;
  additionalRequirements: string;
}

export interface QuoteContextType {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  selectedEvent: QuoteEventType | null;
  setSelectedEvent: (event: QuoteEventType | null) => void;
  selectedServices: QuoteService[];
  toggleService: (service: QuoteService) => void;
  isServiceSelected: (serviceId: string) => boolean;
  customerDetails: CustomerDetails;
  setCustomerDetails: (details: CustomerDetails) => void;
  totalAmount: number;
  additionalRequirements: string;
  setAdditionalRequirements: (req: string) => void;
  resetQuote: () => void;
}

const initialCustomerDetails: CustomerDetails = {
  fullName: '',
  phone: '',
  whatsapp: '',
  email: '',
  eventDate: '',
  location: '',
  guestCount: '',
  additionalRequirements: ''
};

const STORAGE_KEY = 'pixoriva_quote_draft';

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<number>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.currentStep || 1;
      }
    } catch (e) {
      console.error(e);
    }
    return 1;
  });

  const [selectedEvent, setSelectedEvent] = useState<QuoteEventType | null>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.selectedEventId) {
          return quoteEventTypes.find(e => e.id === parsed.selectedEventId) || null;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  const [selectedServices, setSelectedServices] = useState<QuoteService[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.selectedServiceIds)) {
          return quoteServices.filter(s => parsed.selectedServiceIds.includes(s.id));
        }
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  const [customerDetails, setCustomerDetails] = useState<CustomerDetails>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.customerDetails) {
          return { ...initialCustomerDetails, ...parsed.customerDetails };
        }
      }
    } catch (e) {
      console.error(e);
    }
    return initialCustomerDetails;
  });

  const [additionalRequirements, setAdditionalRequirements] = useState<string>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.additionalRequirements || '';
      }
    } catch (e) {
      console.error(e);
    }
    return '';
  });

  // Save to sessionStorage whenever quote state changes
  useEffect(() => {
    try {
      const draft = {
        currentStep,
        selectedEventId: selectedEvent?.id,
        selectedServiceIds: selectedServices.map(s => s.id),
        customerDetails,
        additionalRequirements,
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch (e) {
      console.error(e);
    }
  }, [currentStep, selectedEvent, selectedServices, customerDetails, additionalRequirements]);

  const toggleService = (service: QuoteService) => {
    setSelectedServices(prev => {
      const isSelected = prev.some(s => s.id === service.id);
      if (isSelected) {
        return prev.filter(s => s.id !== service.id);
      } else {
        return [...prev, service];
      }
    });
  };

  const isServiceSelected = (serviceId: string) => {
    return selectedServices.some(s => s.id === serviceId);
  };

  const resetQuote = () => {
    setCurrentStep(1);
    setSelectedEvent(null);
    setSelectedServices([]);
    setCustomerDetails(initialCustomerDetails);
    setAdditionalRequirements('');
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  const totalAmount = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const value = {
    currentStep,
    setCurrentStep,
    selectedEvent,
    setSelectedEvent,
    selectedServices,
    toggleService,
    isServiceSelected,
    customerDetails,
    setCustomerDetails,
    totalAmount,
    additionalRequirements,
    setAdditionalRequirements,
    resetQuote
  };

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote(): QuoteContextType {
  const context = useContext(QuoteContext);
  if (context === undefined) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
}
