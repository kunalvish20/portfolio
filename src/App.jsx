import { Suspense, useEffect } from 'react';
import { LazyMotion } from 'motion/react';
import { ReactLenis, useLenis } from 'lenis/react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Experiences from './sections/Experiences';
import Testimonial from './sections/Testimonial';
import Faq from './sections/Faq';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import FluidCursor from './components/animations/FluidCursor';
import ScrollToTop from './components/ui/ScrollToTop';

const scrollOptions = { autoRaf: true, anchors: { offset: -80 }, lerp: 0.11 };

const loadMotionFeatures = () => import('./motionFeatures').then((module) => module.default);

const AppContent = () => {
  const lenis = useLenis();

  useEffect(() => {
    if (!window.location.hash || !lenis) return;
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const timer = window.setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) lenis.scrollTo(target, { offset: -80, immediate: true });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [lenis]);

  return (
    <>
      <FluidCursor />
      <ScrollToTop />

      <div className="container mx-auto max-w-7xl">
        <Navbar />
        {/* Suspense boundaries let React hydrate each section in its own short task. */}
        <main>
          <Hero />
          <Suspense><About /></Suspense>
          <Suspense><Projects /></Suspense>
          <Suspense><Experiences /></Suspense>
          <Suspense><Testimonial /></Suspense>
          <Suspense><Faq /></Suspense>
          <Suspense><Contact /></Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
};

const App = () => (
  <ReactLenis root options={scrollOptions}>
    <LazyMotion features={loadMotionFeatures} strict>
      <AppContent />
    </LazyMotion>
  </ReactLenis>
);

export default App;
