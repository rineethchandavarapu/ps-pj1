import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { PageLoader } from './components/ui/LoadingState';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Photography = lazy(() => import('./pages/Photography'));
const Videography = lazy(() => import('./pages/Videography'));
const DesigningStudio = lazy(() => import('./pages/DesigningStudio'));
const PhotoEditing = lazy(() => import('./pages/PhotoEditing'));
const VideoEditing = lazy(() => import('./pages/VideoEditing'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const BuildYourQuote = lazy(() => import('./pages/BuildYourQuote'));
const Blog = lazy(() => import('./pages/Blog'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollManager() {
  const { pathname } = useLocation();

  // Save scroll position before page unloads (refresh / tab close)
  useEffect(() => {
    const saveScroll = () => {
      sessionStorage.setItem(`scroll_${pathname}`, String(window.scrollY));
    };
    window.addEventListener('beforeunload', saveScroll);
    return () => window.removeEventListener('beforeunload', saveScroll);
  }, [pathname]);

  // On mount / route change: restore if same page refresh, else scroll to top
  useEffect(() => {
    const saved = sessionStorage.getItem(`scroll_${pathname}`);
    if (saved !== null) {
      // Small delay to let the page render before restoring
      const y = parseInt(saved, 10);
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: 'instant' });
      });
      sessionStorage.removeItem(`scroll_${pathname}`);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollManager />
      {!isAdminRoute && <Navbar />}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/photography" element={<Photography />} />
              <Route path="/videography" element={<Videography />} />
              <Route path="/designing-studio" element={<DesigningStudio />} />
              <Route path="/photo-editing" element={<PhotoEditing />} />
              <Route path="/video-editing" element={<VideoEditing />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/build-your-quote" element={<BuildYourQuote />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}
