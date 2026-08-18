import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, Share2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const Footer = () => {
  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: 'PIXORIVA STUDIO',
        text: 'PIXORIVA STUDIO | Capture. Feel. Remember.',
        url: window.location.origin,
      }).catch(() => { });
    } else {
      navigator.clipboard.writeText(window.location.origin);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <footer style={{ background: '#000000', color: 'white', position: 'relative', overflow: 'hidden' }}>

      {/* Top Brand Band */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingTop: '40px', paddingBottom: '36px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 10 }}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">

            {/* Brand Statement */}
            <div style={{ maxWidth: '480px' }}>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', marginBottom: '16px', textDecoration: 'none' }}>
                <img src="/pix-removebg-preview.png" alt="Icon" style={{ width: '32px', height: '32px', objectFit: 'contain', marginRight: '8px' }} />
                <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '24px', letterSpacing: '-0.025em', background: 'linear-gradient(to bottom, #fb923c, #ea580c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>PIX</span>
                <img src="/circle_PM-removebg-preview.png" alt="O" style={{ width: '32px', height: '32px', objectFit: 'contain', marginLeft: '-5px', marginRight: '-5px' }} />
                <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '24px', letterSpacing: '-0.025em', background: 'linear-gradient(to bottom, #22d3ee, #2563eb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>RIVA</span>
              </Link>

              <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: '28px', color: 'white', lineHeight: 1.2, marginBottom: '10px' }}>
                Capture.{' '}
                <span style={{ background: 'linear-gradient(to right, #fb923c, #f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Feel.</span>
                {' '}Remember.
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: 1.6, maxWidth: '360px' }}>
                Premium photography and creative studio based in Ongole & Hyderabad. We specialize in capturing your most precious moments with artistic elegance.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-3 w-full md:w-[200px] md:items-end">
              <Link
                to="/contact"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'white', padding: '12px 24px', background: 'linear-gradient(to right, #f97316, #f43f5e)', textDecoration: 'none', width: '100%', boxSizing: 'border-box' }}
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>
              <button
                onClick={handleShare}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', padding: '10px 24px', width: '100%', boxSizing: 'border-box' }}
              >
                <Share2 size={14} />
                Share Studio
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 40px' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Quick Links */}
          <div>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#64748b', marginBottom: '20px' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/photography' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Build Your Quote', to: '/build-your-quote' },
                { label: 'Contact', to: '/contact', grey: true },
              ].map(({ label, to, grey }) => (
                <li key={label}>
                  <Link to={to} style={{ color: grey ? '#64748b' : '#94a3b8', fontSize: '13px', fontFamily: 'Inter, sans-serif', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fb923c')}
                    onMouseLeave={e => (e.currentTarget.style.color = grey ? '#64748b' : '#94a3b8')}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#64748b', marginBottom: '20px' }}>Our Services</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'Photography', to: '/photography' },
                { label: 'Videography', to: '/videography' },
                { label: 'Designing Studio', to: '/designing-studio' },
                { label: 'Photo Editing', to: '/photo-editing' },
                { label: 'Video Editing', to: '/video-editing' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} style={{ color: '#94a3b8', fontSize: '13px', fontFamily: 'Inter, sans-serif', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#22d3ee')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — spans 2 cols */}
          <div className="lg:col-span-2">
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#64748b', marginBottom: '20px' }}>Contact Us</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#94a3b8', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>
                <MapPin size={14} style={{ color: '#fb923c', flexShrink: 0, marginTop: '2px' }} />
                <span>Ongole, Andhra Pradesh<br />Hyderabad, Telangana</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#94a3b8', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>
                <Phone size={14} style={{ color: '#fb923c', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <a href={`tel:+91${siteConfig.contact.phone}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>+91 {siteConfig.contact.phone} <span style={{ color: '#475569' }}>(Photography)</span></a>
                  <a href={`tel:+91${siteConfig.contact.designPhone}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>+91 {siteConfig.contact.designPhone} <span style={{ color: '#475569' }}>(Design Studio)</span></a>
                </div>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#94a3b8', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>
                <Mail size={14} style={{ color: '#fb923c', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <a href={`mailto:${siteConfig.contact.photographyEmail}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{siteConfig.contact.photographyEmail}</a>
                  <a href={`mailto:${siteConfig.contact.designEmail}`} style={{ color: '#94a3b8', textDecoration: 'none' }}>{siteConfig.contact.designEmail}</a>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3" style={{ maxWidth: '1280px', margin: '0 auto', padding: '20px 40px' }}>
          <p style={{ color: '#475569', fontSize: '12px', fontFamily: 'Inter, sans-serif', margin: 0 }} className="text-center sm:text-left">© 2026 PIXORIVA STUDIO. All Rights Reserved.</p>
          <p style={{ color: '#475569', fontSize: '12px', fontFamily: 'Inter, sans-serif', margin: 0 }} className="text-center sm:text-right">Designed and Developed by <span style={{ color: '#38bdf8' }}>OurFirstCode Pvt Ltd</span></p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
