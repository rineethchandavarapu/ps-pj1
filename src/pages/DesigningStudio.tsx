import React from 'react';
import { motion } from 'framer-motion';
import { 
  PenTool, 
  Palette, 
  Layout, 
  Smartphone, 
  Sparkles, 
  CheckCircle2, 
  PhoneCall,
  Send,
  Mail
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../components/ui/Button';
import { designServices } from '../data/designServices';
import { addDesignEnquiry } from '../utils/firebaseUtils';
import { useToast } from '../components/ui/Toast';
import { siteConfig } from '../config/siteConfig';
import MinimalServiceCard from '../components/ui/MinimalServiceCard';

const designEnquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  companyName: z.string().optional(),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  email: z.string().email('Enter a valid email address').optional().or(z.literal('')),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().optional(),
  message: z.string().min(5, 'Description must be at least 5 characters')
});

type DesignEnquiryData = z.infer<typeof designEnquirySchema>;

export default function DesigningStudio() {
  const { showToast } = useToast();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<DesignEnquiryData>({
    resolver: zodResolver(designEnquirySchema)
  });

  const onSubmit = async (data: DesignEnquiryData) => {
    try {
      await addDesignEnquiry({
        name: data.name,
        companyName: data.companyName || '',
        phone: data.phone,
        email: data.email || '',
        service: data.service,
        budget: data.budget || '',
        description: data.message
      });
      showToast('Thank you! Your design enquiry has been submitted.', 'success');
      reset();
    } catch (err) {
      showToast('Enquiry received! We will contact you shortly.', 'success');
      reset();
    }
  };

  return (
    <main className="w-full overflow-hidden pb-20 bg-black text-white" style={{ paddingTop: '120px' }}>

      <section className="w-full flex justify-center px-4 sm:px-8 lg:px-16">
        <div className="w-full max-w-5xl rounded-2xl border border-white/5 bg-white/[0.03] flex flex-col items-center" style={{ padding: '3rem 2.5rem' }}>

          {/* Heading */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-400 text-[11px] font-outfit font-bold uppercase tracking-[0.2em] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              The Creative Mind Behind the Studio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-semibold text-white leading-tight">
              Reach Out Directly to
              <br />
              <span className="text-purple-400">Our Designer</span>
            </h2>
            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.7', marginTop: '1rem', maxWidth: '36rem', marginLeft: 'auto', marginRight: 'auto', marginBottom: '3rem' }}>
              Every great design starts with a conversation. Talk to Purvish directly — no middlemen, no delays.
            </p>
          </motion.div>

          {/* PURVISH FOUNDER CARD */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center mb-32 w-full"
          >
            {/* Image */}
            <div className="w-3/4 sm:w-full lg:w-4/12 relative group mx-auto">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-[2/3] shadow-2xl border border-white/10">
                <img
                  src="/images/founders/purvish.jpg"
                  alt="Purvish Penumaka"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: 'center 90%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-7/12 flex flex-col gap-4 sm:gap-6 items-center text-center lg:items-start lg:text-left">
              <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500">
                Founder, Pixoriva Studio
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-outfit font-semibold text-white leading-tight">
                Purvish Penumaka
              </h2>
              <p className="text-slate-400 text-xs sm:text-base font-inter leading-relaxed">
                From stunning visuals to powerful brand identities — every design has a story, and every frame has a purpose.
              </p>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {['Lead Designer', 'Ongole & Hyderabad', `+91 ${siteConfig.contact.designPhone}`].map((tag, i) => (
                  <span key={i} className="px-3 py-1 text-[10px] sm:text-[11px] font-outfit font-semibold uppercase tracking-wider rounded-full border border-white/10 bg-white/5 text-white/50">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full lg:w-auto items-center lg:items-start">
                <a
                  href={`https://wa.me/${siteConfig.contact.designWhatsapp}?text=Hi%20Purvish!%20I'm%20interested%20in%20your%20design%20services.`}
                  target="_blank" rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44"
                  style={{ background: '#000000', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <PhoneCall className="w-4 h-4" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${siteConfig.contact.designEmail}`}
                  className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44"
                  style={{ background: '#3f3f3f', borderRadius: '4px' }}
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-3xl mx-auto flex flex-col items-center text-center"
            style={{ marginTop: '8rem' }}
          >
            <div className="flex items-center justify-center gap-4 mb-10" style={{ marginTop: '-2rem' }}>
              <div className="w-8 h-px bg-purple-500" />
              <span className="text-[11px] font-outfit font-black uppercase tracking-[0.2em] text-purple-400">Get In Touch</span>
              <div className="w-8 h-px bg-purple-500" />
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-semibold text-white leading-tight mb-4 text-center">
              Send Us a Design Enquiry
            </h3>
            <p className="text-slate-400 text-sm sm:text-base font-inter leading-relaxed mb-12 max-w-xl mx-auto text-center">
              Fill out your design project details and Purvish will personally get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full max-w-2xl" style={{ marginTop: '2rem' }}>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Your Name</label>
                <input type="text" {...register('name')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem' }} />
                {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Phone / WhatsApp</label>
                <input type="text" {...register('phone')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem' }} />
                {errors.phone && <p className="text-red-400 text-xs">{errors.phone.message}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Company / Brand Name (Optional)</label>
                <input type="text" {...register('companyName')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem' }} />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Email Address (Optional)</label>
                <input type="email" {...register('email')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem' }} />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Service Needed</label>
                <select {...register('service')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all cursor-pointer"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem' }}>
                  <option value="" className="bg-[#0f0f0f]">Select Design Service...</option>
                  <option value="Logo & Brand Identity" className="bg-[#0f0f0f]">Logo & Brand Identity Design</option>
                  <option value="Social Media Creatives" className="bg-[#0f0f0f]">Social Media Creatives & Post Design</option>
                  <option value="Posters & Flyers" className="bg-[#0f0f0f]">Poster & Flyer Design</option>
                  <option value="Brochure & Menu Design" className="bg-[#0f0f0f]">Brochure & Menu Card Design</option>
                  <option value="YouTube Thumbnail & Covers" className="bg-[#0f0f0f]">YouTube Thumbnail & Reels Cover</option>
                  <option value="Ad Creative Design" className="bg-[#0f0f0f]">Ad Creative & Banner Design</option>
                  <option value="Motion Graphics" className="bg-[#0f0f0f]">Motion Graphics & Animation</option>
                  <option value="Video Editing" className="bg-[#0f0f0f]">Video Editing & Reels Production</option>
                  <option value="Custom Graphic Design" className="bg-[#0f0f0f]">Other Custom Design Service</option>
                </select>
                {errors.service && <p className="text-red-400 text-xs">{errors.service.message}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Expected Budget (Optional)</label>
                <select {...register('budget')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all cursor-pointer"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem' }}>
                  <option value="" className="bg-[#0f0f0f]">Select Expected Budget...</option>
                  <option value="₹2,000 - ₹5,000" className="bg-[#0f0f0f]">₹2,000 - ₹5,000</option>
                  <option value="₹5,000 - ₹15,000" className="bg-[#0f0f0f]">₹5,000 - ₹15,000</option>
                  <option value="₹15,000 - ₹30,000" className="bg-[#0f0f0f]">₹15,000 - ₹30,000</option>
                  <option value="₹30,000+" className="bg-[#0f0f0f]">₹30,000+</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Project Description</label>
                <textarea rows={4} {...register('message')}
                  className="w-full px-5 py-4 text-sm font-inter text-white focus:outline-none transition-all resize-none leading-relaxed"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }} />
                {errors.message && <p className="text-red-400 text-xs">{errors.message.message}</p>}
              </div>

              <div className="flex justify-center" style={{ marginTop: '3rem' }}>
                <button type="submit" disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44"
                  style={{ background: '#000000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; (e.currentTarget as HTMLElement).style.color = '#000000'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#000000'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                </button>
              </div>

            </form>
          </motion.div>

        </div>
      </section>

      {/* OVERVIEW / HERO HEADER */}
      <section className="relative py-24 bg-black border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-600/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="w-full flex justify-center px-4 sm:px-8 lg:px-16 relative z-10">
          <div className="w-full max-w-5xl rounded-2xl border border-white/5 bg-white/[0.03] flex flex-col items-center text-center" style={{ padding: '3rem 2.5rem' }}>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-8 h-px bg-purple-500" />
              <span className="text-[11px] font-outfit font-black uppercase tracking-[0.2em] text-purple-400">Creative Design Studio</span>
              <div className="w-8 h-px bg-purple-500" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-outfit font-black text-white leading-tight mb-4">
              Design That Defines
              <br />
              <span className="text-purple-400">Your Brand</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg font-inter leading-relaxed max-w-xl mx-auto">
              19 specialized design services crafted to elevate your business, social media presence, and brand identity.
            </p>
          </div>
        </div>
      </section>
      {/* SERVICES GRID */}
      <section className="py-16 bg-black border-t border-white/5">
        <div className="w-full flex justify-center px-4 sm:px-8 lg:px-16">
          <div className="w-full max-w-5xl rounded-2xl border border-white/5 bg-white/[0.03]" style={{ padding: '2.5rem' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {designServices.map((service, index) => (
                <MinimalServiceCard
                  key={service.id}
                  title={service.name}
                  description={service.description}
                  icon={service.icon}
                  image={service.image}
                  href={`https://wa.me/${siteConfig.contact.designWhatsapp}?text=Hi%20Purvish!%20I'd%20like%20to%20enquire%20about%20${encodeURIComponent(service.name)}.`}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE OUR DESIGN STUDIO (CTA-style matching About page with background glows and blue footer-style button) */}
      <section className="relative border-t border-white/5 bg-[#0f0f0f] py-20 sm:py-24 min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center w-full text-white overflow-hidden">
        {/* Large background glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-16 md:px-32 flex flex-col md:flex-row items-start justify-between gap-10 md:gap-16"
        >
          {/* Left */}
          <div className="flex-1 max-w-lg">
            <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500 mb-4 sm:mb-5">
              WHY PIXORIVA DESIGN
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-outfit font-semibold text-white leading-tight">
              Visual Communication That Drives Results
            </h2>
          </div>

          {/* Right */}
          <div className="flex-1 max-w-xl flex flex-col items-start justify-center gap-6 sm:gap-8">
            <p className="text-slate-400 text-sm font-inter leading-relaxed">
              Great design isn't just about looking pretty. It's about communicating your value, building trust, and turning viewers into customers. At PIXORIVA STUDIO, led by Purvish Penumaka, we combine strategic thinking with creative design to deliver graphics that elevate your brand.
            </p>

            <div className="space-y-3 w-full">
              {[
                '100% original, tailor-made designs built for your brand',
                'High-resolution vector assets & source files delivered',
                'Fast turnaround times with clear revision rounds',
                'Optimized formats for print, web, social media & mobile'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="font-inter">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 w-full">
              <a 
                href={`https://wa.me/${siteConfig.contact.designWhatsapp}?text=Hi%20Purvish!%20I'd%20like%20to%20start%20a%20design%20project.`}
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '8px', 
                  fontFamily: 'Outfit, sans-serif', 
                  fontWeight: 700, 
                  fontSize: '12px', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.1em', 
                  color: 'white', 
                  padding: '14px 28px', 
                  background: 'linear-gradient(to right, #0284c7, #2563eb)', 
                  textDecoration: 'none',
                  borderRadius: '4px',
                  boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
                }}
                className="w-full sm:w-auto text-center hover:opacity-90 transition-all duration-300"
              >
                START YOUR DESIGN PROJECT
              </a>
            </div>
          </div>
        </motion.div>
      </section>

    </main>
  );
}
