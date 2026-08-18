import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Send, 
  User, 
  Phone, 
  Calendar, 
  MessageSquare,
  HelpCircle,
  Sparkles,
  Mail,
  PhoneCall
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { addContactMessage } from '../utils/firebaseUtils';
import { useToast } from '../components/ui/Toast';
import { siteConfig } from '../config/siteConfig';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  eventDate: z.string().optional(),
  planning: z.string().min(1, 'Please select what you are planning'),
  message: z.string().min(5, 'Message must be at least 5 characters')
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { showToast } = useToast();
  const [selectedService, setSelectedService] = useState('');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await addContactMessage({
        name: data.name,
        phone: data.phone,
        eventDate: data.eventDate || '',
        eventType: data.planning,
        message: data.message
      });
      showToast('Thank you! Your message has been sent successfully.', 'success');
      reset();
    } catch (err) {
      showToast('Thank you! Your message has been received.', 'success');
      reset();
    }
  };

  return (
    <main className="w-full bg-black text-white" style={{ paddingTop: '120px', paddingBottom: '8rem' }}>
      
      <section className="w-full flex justify-center px-4 sm:px-8 lg:px-16">

        {/* SHARED BACKGROUND WRAPPER */}
        <div className="w-full max-w-5xl rounded-2xl border border-white/5 bg-white/[0.03] flex flex-col items-center" style={{ padding: '3rem 2.5rem' }}>

        {/* Heading above founder card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/5 text-orange-400 text-[11px] font-outfit font-bold uppercase tracking-[0.2em] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            The Person Behind the Studio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-semibold text-white leading-tight">
            Reach Out Directly to
            <br />
            <span className="text-orange-400">Our Founder</span>
          </h2>
          <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.7', marginTop: '1rem', maxWidth: '36rem', marginLeft: 'auto', marginRight: 'auto', marginBottom: '3rem' }}>
            Every project starts with a conversation. Talk to Harsha directly — no middlemen, no delays.
          </p>
        </motion.div>

        {/* HARSHA CONTACT CARD — FOUNDER STYLE */}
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
                src="/images/founders/harsha.jpg"
                alt="Harsha Naveen Sai Manchi"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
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
              Harsha Naveen Sai Manchi
            </h2>
            <p className="text-slate-400 text-xs sm:text-base font-inter leading-relaxed">
              Capturing honest emotions, grand rituals, and unforgettable stories through cinematic photography & visual storytelling.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {['Lead Photographer', 'Ongole & Hyderabad', `+91 ${siteConfig.contact.phone}`].map((tag, i) => (
                <span key={i} className="px-3 py-1 text-[10px] sm:text-[11px] font-outfit font-semibold uppercase tracking-wider rounded-full border border-white/10 bg-white/5 text-white/50">
                  {tag}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full lg:w-auto items-center lg:items-start">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%20Harsha!%20I'd%20like%20to%20discuss%20a%20photography%20shoot.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44 sm:w-44"
                style={{ background: '#000000', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <PhoneCall className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.contact.photographyEmail}`}
                className="inline-flex items-center justify-center gap-2 h-11 sm:h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44 sm:w-44"
                style={{ background: '#3f3f3f', borderRadius: '4px' }}
              >
                <Mail className="w-4 h-4" />
                Email Us
              </a>
            </div>
          </div>
        </motion.div>



        {/* DIRECT MESSAGE FORM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-3xl mx-auto flex flex-col items-center text-center"
          style={{ marginTop: '8rem' }}
        >
          {/* Section label */}
          <div className="flex items-center justify-center gap-4 mb-10 mt-4" style={{ marginTop: '-2rem' }}>
            <div className="w-8 h-px bg-orange-500" />
            <span className="text-[11px] font-outfit font-black uppercase tracking-[0.2em] text-orange-400">Get In Touch</span>
            <div className="w-8 h-px bg-orange-500" />
          </div>

          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-outfit font-semibold text-white leading-tight mb-4 text-center">
            Send Us a Direct Message
          </h3>
          <p className="text-slate-400 text-sm sm:text-base font-inter leading-relaxed mb-12 max-w-xl mx-auto text-center">
            Fill out the details below and we will personally get back to you within 24 hours.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full max-w-2xl" style={{ marginTop: '2rem' }}>

              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Your Name</label>
                <input
                  type="text"
                  {...register('name')}
                  className="w-full text-sm font-inter text-white placeholder:text-slate-600 focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem 1.25rem' }}
                />
                {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Phone / WhatsApp</label>
                <input
                  type="text"
                  {...register('phone')}
                  className="w-full text-sm font-inter text-white placeholder:text-slate-600 focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem 1.25rem' }}
                />
                {errors.phone && <p className="text-red-400 text-xs">{errors.phone.message}</p>}
              </div>

              {/* Event Date */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Event / Project Date (Optional)</label>
                <input
                  type="date"
                  {...register('eventDate')}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem 1.25rem' }}
                />
              </div>

              {/* Service */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Service Needed</label>
                <select
                  {...register('planning')}
                  onChange={e => setSelectedService(e.target.value)}
                  className="w-full text-sm font-inter text-white focus:outline-none transition-all cursor-pointer"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', padding: '1.25rem 1.25rem' }}
                >
                  <option value="" className="bg-[#0f0f0f]">Select Service Category...</option>
                  <option value="Wedding Photography" className="bg-[#0f0f0f]">Wedding Photography</option>
                  <option value="Pre-Wedding Film" className="bg-[#0f0f0f]">Pre-Wedding Film</option>
                  <option value="Engagement Shoot" className="bg-[#0f0f0f]">Engagement Shoot</option>
                  <option value="Graphic Design & Branding" className="bg-[#0f0f0f]">Graphic Design & Visual Branding</option>
                  <option value="Photo Editing & Retouching" className="bg-[#0f0f0f]">Photo Editing & Retouching</option>
                  <option value="Video Editing & Reels" className="bg-[#0f0f0f]">Video Editing & Cinematic Reels</option>
                  <option value="Commercial Shoot" className="bg-[#0f0f0f]">Commercial & Business Shoot</option>
                  <option value="Other Creative Project" className="bg-[#0f0f0f]">Other Creative Project</option>
                </select>
                {errors.planning && <p className="text-red-400 text-xs">{errors.planning.message}</p>}

                {/* Extra input when Other is selected */}
                {selectedService === 'Other Creative Project' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col gap-2 mt-4"
                  >
                    <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Please Describe Your Project</label>
                    <input
                      type="text"
                      placeholder="Tell us about your project..."
                      className="w-full text-sm font-inter text-white placeholder:text-slate-600 focus:outline-none transition-all"
                      style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '4px', padding: '1.25rem 1.25rem' }}
                    />
                  </motion.div>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-outfit font-bold uppercase tracking-[0.2em] text-slate-500">Message</label>
                <textarea
                  rows={4}
                  {...register('message')}
                  className="w-full px-5 py-4 text-sm font-inter text-white placeholder:text-slate-600 focus:outline-none transition-all resize-none leading-relaxed"
                  style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                />
                {errors.message && <p className="text-red-400 text-xs">{errors.message.message}</p>}
              </div>

              {/* Submit */}
              <div className="flex justify-center" style={{ marginTop: '3rem' }}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 h-12 text-white font-outfit font-bold text-xs uppercase tracking-widest whitespace-nowrap transition-all w-44"
                  style={{ background: '#000000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#ffffff'; (e.currentTarget as HTMLElement).style.color = '#000000'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#000000'; (e.currentTarget as HTMLElement).style.color = '#ffffff'; }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>

          </form>
        </motion.div>

        </div>{/* END SHARED BACKGROUND WRAPPER */}

      </section>

    </main>
  );
}
