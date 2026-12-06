import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Loader from './components/Loader/Loader';
import WhatsAppButton from './components/Common/WhatsAppButton';
import Home from './pages/Home';
import './App.css';

// Lazy-load the WebGL fluid cursor
const SplashCursor = lazy(() => import('./components/Common/SplashCursor'));

// Lazy-load all sub-pages for code splitting
const Story = lazy(() => import('./pages/Story'));
const Team = lazy(() => import('./pages/Team'));
const Partners = lazy(() => import('./pages/Partners'));
const ProjectsPage = lazy(() => import('./pages/Projects'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const Integrations = lazy(() => import('./pages/Integrations'));
const FeaturesPage = lazy(() => import('./pages/Features'));
const ServicePage = lazy(() => import('./pages/services/ServicePage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

function PageSkeleton() {
  const { pathname } = useLocation();
  const isPartners = pathname === '/partners';

  return (
    <main className={`page-loading-skeleton ${isPartners ? 'is-partners' : 'is-story'}`} role="status" aria-label={`Loading ${isPartners ? 'partners' : 'story'} page`}>
      <span className="skeleton-block skeleton-eyebrow" />
      <span className="skeleton-block skeleton-title" />
      <span className="skeleton-block skeleton-description" />
      <div className="skeleton-card-row" aria-hidden="true">
        {Array.from({ length: isPartners ? 4 : 3 }, (_, index) => (
          <div className="skeleton-block skeleton-card" key={index}>
            {isPartners && <span className="skeleton-block skeleton-icon" />}
            <span className="skeleton-block skeleton-card-title" />
            <span className="skeleton-block skeleton-card-line" />
            <span className="skeleton-block skeleton-card-line short" />
          </div>
        ))}
      </div>
    </main>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 550);
    return () => clearTimeout(timer);
  }, []);

  // Enable the WebGL fluid cursor unless user prefers reduced motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const t = setTimeout(() => setShowCursor(true), 700);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: true,
      syncTouchLerp: 0.08,
      touchMultiplier: 1.08,
      touchInertiaMultiplier: 35,
      infinite: false,
    });
    
    window.lenis = lenis;
    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <div className={`app ${loading ? 'app-loading' : ''}`}>
      {/* Premium Loader Overlay */}
      <Loader isLoading={loading} />

      {/* WebGL Fluid Cursor — only on capable devices */}
      {showCursor && (
        <Suspense fallback={null}>
          <SplashCursor
            SIM_RESOLUTION={32}
            DYE_RESOLUTION={512}
            PRESSURE_ITERATIONS={8}
            DENSITY_DISSIPATION={6.0}
            VELOCITY_DISSIPATION={3.0}
            PRESSURE={0.1}
            CURL={2}
            SPLAT_RADIUS={0.1}
            SPLAT_FORCE={3000}
            COLOR_UPDATE_SPEED={10}
            SHADING
            RAINBOW_MODE={false}
            COLOR="#DCB49A"
          />
        </Suspense>
      )}

      <Navbar />
      <ScrollToTop />

      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/about" element={<Story />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/services" element={<FeaturesPage />} />
          <Route path="/features/:serviceSlug" element={<ServicePage />} />
          <Route path="/services/:serviceSlug" element={<ServicePage />} />
          <Route path="/process" element={<Story />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/team" element={<Team />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/privacy-policy" element={<LegalPage />} />
          <Route path="/terms" element={<LegalPage />} />
        </Routes>
      </Suspense>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}

export default App;
