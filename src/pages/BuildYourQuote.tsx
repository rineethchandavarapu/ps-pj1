import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileEdit, MessageCircle, RefreshCw, Check, Camera, Layers, ArrowRight } from 'lucide-react';
import { useQuote } from '../hooks/useQuote';
import { quoteEventTypes, quoteServices, QuoteService } from '../data/quoteServices';
import { formatCurrency } from '../utils/formatCurrency';
import { openWhatsApp } from '../utils/whatsapp';
import { generateQuotePDF } from '../utils/pdfGenerator';
import { addQuoteRequest } from '../utils/firebaseUtils';
import { useToast } from '../components/ui/Toast';

import QuoteStep from '../components/quote/QuoteStep';
import QuoteServiceCard from '../components/quote/QuoteServiceCard';
import QuoteSummary from '../components/quote/QuoteSummary';
import * as Icons from 'lucide-react';

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Invalid 10-digit number"),
  whatsapp: z.string().min(10, "Invalid 10-digit number"),
  email: z.string().email("Invalid email"),
  eventDate: z.string().min(1, "Date is required"),
  location: z.string().min(1, "Location is required"),
  guestCount: z.string().optional(),
  additionalNotes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function BuildYourQuote() {
  const { 
    currentStep,
    setCurrentStep,
    selectedEvent,
    setSelectedEvent,
    selectedServices,
    toggleService,
    customerDetails,
    setCustomerDetails,
    totalAmount,
    resetQuote
  } = useQuote();
  
  const { showToast } = useToast();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFinalSummary, setShowFinalSummary] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: customerDetails ? {
      fullName: customerDetails.fullName || '',
      phone: customerDetails.phone || '',
      whatsapp: customerDetails.whatsapp || '',
      email: customerDetails.email || '',
      eventDate: customerDetails.eventDate || '',
      location: customerDetails.location || '',
      guestCount: customerDetails.guestCount || '',
      additionalNotes: customerDetails.additionalRequirements || ''
    } : {}
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  const filteredServices = selectedEvent 
    ? quoteServices.filter(s => s.eventTypes.includes(selectedEvent.id) || s.eventTypes.includes('all'))
    : quoteServices;

  const handleNextStep1 = () => {
    if (selectedEvent) setCurrentStep(2);
  };

  const handleNextStep2 = () => {
    if (selectedServices.length > 0) setCurrentStep(3);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setCustomerDetails({
      fullName: data.fullName,
      phone: data.phone,
      whatsapp: data.whatsapp,
      email: data.email,
      eventDate: data.eventDate,
      location: data.location,
      guestCount: data.guestCount || '',
      additionalRequirements: data.additionalNotes || ''
    });
    
    try {
      await addQuoteRequest({
        customerName: data.fullName,
        phone: data.phone,
        whatsapp: data.whatsapp,
        email: data.email,
        eventType: selectedEvent?.name || 'Event',
        eventDate: data.eventDate,
        location: data.location,
        guestCount: data.guestCount || '',
        selectedServices: selectedServices.map(s => ({ id: s.id, name: s.name, price: s.price })),
        totalAmount: totalAmount,
        additionalRequirements: data.additionalNotes || ''
      });
      showToast('Quote saved successfully!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Could not save to database, but your quote is ready.', 'info');
    } finally {
      setIsSubmitting(false);
      setShowFinalSummary(true);
      window.scrollTo(0, 0);
    }
  };

  const handleWhatsApp = () => {
    openWhatsApp({
      customerName: customerDetails?.fullName || '',
      phone: customerDetails?.phone || '',
      whatsapp: customerDetails?.whatsapp || '',
      email: customerDetails?.email || '',
      eventType: selectedEvent?.name || 'Event',
      eventDate: customerDetails?.eventDate || '',
      location: customerDetails?.location || '',
      guestCount: customerDetails?.guestCount || '',
      selectedServices: selectedServices.map(s => ({ name: s.name, price: s.price })),
      totalAmount: totalAmount,
      additionalRequirements: customerDetails?.additionalRequirements || ''
    });
  };

  if (showFinalSummary) {
    return (
      <div className="min-h-screen pt-28 pb-16 bg-slate-50 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
        >
          <div className="bg-[#0a1628] p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500" />
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-white tracking-wider">YOUR QUOTE</h1>
            <p className="text-slate-300 mt-2 font-medium tracking-widest text-sm">PIXORIVA STUDIO</p>
          </div>
          
          <div className="p-8 md:p-12">
            <div className="mb-8">
              <span className="inline-block px-5 py-2 bg-orange-500/10 text-orange-500 font-bold rounded-full text-sm tracking-wide">
                {selectedEvent?.name}
              </span>
            </div>
            
            <div className="mb-10">
              <h3 className="font-heading font-bold text-2xl mb-6 text-[#0a1628] border-b border-slate-100 pb-3">Selected Services</h3>
              <div className="space-y-4">
                {selectedServices.map(service => (
                  <div key={service.id} className="flex justify-between items-center py-2">
                    <span className="font-medium text-slate-700 text-lg">{service.name}</span>
                    <span className="text-[#0a1628] font-bold text-lg">{formatCurrency(service.price)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t-2 border-slate-100 flex justify-between items-end">
                <span className="font-bold text-xl text-slate-500 uppercase tracking-wider">Total Estimate</span>
                <span className="font-heading font-bold text-4xl text-orange-500">{formatCurrency(totalAmount)}</span>
              </div>
            </div>
            
            <div className="mb-10 bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <h3 className="font-heading font-bold text-xl mb-6 text-[#0a1628]">Event Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8 text-sm">
                <div><span className="text-slate-400 block mb-1 uppercase font-bold text-xs">Name</span> <span className="font-bold text-slate-800 text-base">{customerDetails?.fullName}</span></div>
                <div><span className="text-slate-400 block mb-1 uppercase font-bold text-xs">Date</span> <span className="font-bold text-slate-800 text-base">{customerDetails?.eventDate}</span></div>
                <div><span className="text-slate-400 block mb-1 uppercase font-bold text-xs">Location</span> <span className="font-bold text-slate-800 text-base">{customerDetails?.location}</span></div>
                <div><span className="text-slate-400 block mb-1 uppercase font-bold text-xs">Phone</span> <span className="font-bold text-slate-800 text-base">{customerDetails?.phone}</span></div>
                {customerDetails?.guestCount && <div><span className="text-slate-400 block mb-1 uppercase font-bold text-xs">Guests</span> <span className="font-bold text-slate-800 text-base">{customerDetails.guestCount}</span></div>}
                {customerDetails?.additionalRequirements && <div className="md:col-span-2"><span className="text-slate-400 block mb-1 uppercase font-bold text-xs">Notes</span> <span className="font-bold text-slate-800 text-base">{customerDetails.additionalRequirements}</span></div>}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-12 justify-center">
              <button 
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20b858] text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-[#25D366]/30 hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6" /> Send on WhatsApp
              </button>
              
              <button 
                onClick={() => generateQuotePDF({
                  customerName: customerDetails?.fullName || '',
                  phone: customerDetails?.phone || '',
                  whatsapp: customerDetails?.whatsapp || '',
                  email: customerDetails?.email || '',
                  eventType: selectedEvent?.name || 'Event',
                  eventDate: customerDetails?.eventDate || '',
                  location: customerDetails?.location || '',
                  guestCount: customerDetails?.guestCount || '',
                  selectedServices: selectedServices.map(s => ({ name: s.name, price: s.price })),
                  totalAmount: totalAmount,
                  additionalRequirements: customerDetails?.additionalRequirements || ''
                })}
                className="flex items-center justify-center gap-3 bg-[#0a1628] hover:bg-[#132040] text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:-translate-y-1"
              >
                <Download className="w-6 h-6" /> Download PDF
              </button>
            </div>
            
            <div className="flex justify-center gap-8 mt-10 border-t border-slate-100 pt-8">
              <button onClick={() => setShowFinalSummary(false)} className="flex items-center gap-2 text-slate-500 hover:text-[#0a1628] font-bold transition-colors">
                <FileEdit className="w-4 h-4" /> Edit Quote
              </button>
              <button onClick={() => { resetQuote(); setShowFinalSummary(false); }} className="flex items-center gap-2 text-slate-500 hover:text-orange-500 font-bold transition-colors">
                <RefreshCw className="w-4 h-4" /> Start Again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 lg:pb-16 bg-slate-50/50" style={{ paddingTop: '120px' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto mb-12">
          <QuoteStep currentStep={currentStep} totalSteps={3} />
        </div>

        {/* STEP 1: EVENT SELECTION — CLEAN FULL WIDTH LAYOUT (NO QUOTE BOX) */}
        {currentStep === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-5xl mx-auto space-y-10"
          >
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-orange-500 font-extrabold text-xs tracking-widest uppercase font-outfit">Step 1 of 3</span>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#0a1628]">What Are We Capturing?</h2>
              <p className="text-slate-600 text-base sm:text-lg font-inter">Select an event category to begin building your custom quote estimate.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {quoteEventTypes.map(event => {
                const Icon = (Icons as any)[event.icon] || Camera;
                const isSelected = selectedEvent?.id === event.id;
                
                return (
                  <div
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`relative overflow-hidden rounded-[2rem] cursor-pointer border-4 transition-all duration-300 min-h-[300px] flex flex-col justify-end group shadow-lg ${
                      isSelected ? 'border-orange-500 shadow-2xl shadow-orange-500/20 scale-[1.03] z-10' : 'border-white hover:border-orange-400/50 hover:shadow-xl'
                    }`}
                  >
                    <img src={event.image} alt={event.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className={`absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/60 to-transparent transition-opacity duration-300 ${isSelected ? 'opacity-95' : 'opacity-85'}`} />
                    
                    <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end text-white">
                      <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4 border border-white/30">
                        <Icon className={`w-6 h-6 transition-colors ${isSelected ? 'text-orange-400' : 'text-white'}`} />
                      </div>
                      <h3 className="font-heading font-bold text-2xl mb-2">{event.name}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 mb-3">{event.description}</p>

                      {/* Display Other Subcategories if Other Events is selected */}
                      {event.subCategories && (
                        <div className="mt-2 pt-3 border-t border-white/20 flex flex-wrap gap-1.5">
                          {event.subCategories.map((sub, sIdx) => (
                            <span key={sIdx} className="px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-extrabold uppercase text-orange-300 border border-white/20">
                              {sub}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {isSelected && (
                      <div className="absolute top-5 right-5 bg-orange-500 text-white w-9 h-9 rounded-full flex items-center justify-center shadow-lg">
                        <Check className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            
            <div className="flex justify-center pt-8">
              <button
                onClick={handleNextStep1}
                disabled={!selectedEvent}
                className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white px-12 py-5 rounded-full font-outfit font-extrabold text-base tracking-wider hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-105 transition-all disabled:opacity-50 flex items-center gap-3 shadow-xl"
              >
                <span>CONTINUE TO SERVICES</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ) : (
          /* STEP 2 & STEP 3: RENDER WITH RIGHT SIDE QUOTE SUMMARY PANEL */
          <div className="flex flex-col lg:flex-row gap-8 relative items-start">
            
            <div className="flex-1 w-full">
              <AnimatePresence mode="wait">
                
                {/* STEP 2: SERVICE SELECTION */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div>
                      <span className="text-orange-500 font-bold text-xs tracking-wider uppercase">Step 2 of 3</span>
                      <h2 className="font-heading font-black text-3xl md:text-5xl text-[#0a1628] mt-1">What Do You Need?</h2>
                      <p className="text-slate-600 mt-2 text-base">Select the services you'd like to include in your quote. Prices update in real time.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredServices.map((service: QuoteService, idx: number) => (
                        <QuoteServiceCard
                          key={service.id}
                          index={idx}
                          service={service}
                          isSelected={selectedServices.some(s => s.id === service.id)}
                          onToggle={() => toggleService(service)}
                        />
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-8 border-t border-slate-200">
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="text-slate-600 font-bold text-sm hover:text-[#0a1628] px-6 py-3 rounded-full hover:bg-slate-200/50 transition-colors"
                      >
                        ← BACK TO EVENTS
                      </button>

                      <button
                        onClick={handleNextStep2}
                        disabled={selectedServices.length === 0}
                        className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 text-white px-10 py-4 rounded-full font-bold hover:shadow-xl hover:shadow-orange-500/30 transition-all disabled:opacity-50"
                      >
                        CONTINUE TO DETAILS →
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: CUSTOMER DETAILS FORM */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-8"
                  >
                    <div>
                      <span className="text-orange-500 font-bold text-xs tracking-wider uppercase">Step 3 of 3</span>
                      <h2 className="font-heading font-black text-3xl md:text-5xl text-[#0a1628] mt-1">Tell Us About Your Event</h2>
                      <p className="text-slate-600 mt-2 text-base">Fill in your details to finalize and download your custom quote estimate.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl border border-slate-100 space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Full Name *</label>
                          <input 
                            {...register('fullName')} 
                            type="text" 
                            placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                          />
                          {errors.fullName && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.fullName.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Phone Number *</label>
                          <input 
                            {...register('phone')} 
                            type="tel" 
                            placeholder="9876543210"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                          />
                          {errors.phone && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.phone.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">WhatsApp Number *</label>
                          <input 
                            {...register('whatsapp')} 
                            type="tel" 
                            placeholder="9876543210"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                          />
                          {errors.whatsapp && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.whatsapp.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address *</label>
                          <input 
                            {...register('email')} 
                            type="email" 
                            placeholder="hello@example.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                          />
                          {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.email.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Event Date *</label>
                          <input 
                            {...register('eventDate')} 
                            type="date" 
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium text-slate-700"
                          />
                          {errors.eventDate && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.eventDate.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Event Location *</label>
                          <input 
                            {...register('location')} 
                            type="text" 
                            placeholder="Ongole / Hyderabad / Venue"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                          />
                          {errors.location && <p className="text-red-500 text-xs mt-1 font-semibold">{errors.location.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Expected Guest Count (Optional)</label>
                        <input 
                          {...register('guestCount')} 
                          type="text" 
                          placeholder="e.g. 500 Guests"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Additional Requirements / Notes (Optional)</label>
                        <textarea 
                          {...register('additionalNotes')} 
                          rows={3}
                          placeholder="Tell us any specific requirements (LED wall, extra drone operator, pre-wedding album style, etc.)"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium resize-none"
                        />
                      </div>

                      <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="text-slate-600 font-bold text-sm hover:text-[#0a1628] px-6 py-3 rounded-full hover:bg-slate-200/50 transition-colors"
                        >
                          ← BACK TO SERVICES
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white px-10 py-4 rounded-full font-bold hover:shadow-xl hover:shadow-orange-500/30 transition-all disabled:opacity-50"
                        >
                          {isSubmitting ? 'GENERATING QUOTE...' : 'GENERATE QUOTE →'}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Right Quote Summary Side Panel (Only visible in Step 2 and Step 3) */}
            <QuoteSummary />

          </div>
        )}

      </div>
    </div>
  );
}
