import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import GoatStock from './components/GoatStock';
import FarmFeatures from './components/FarmFeatures';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import CustomerEnquiry from './components/CustomerEnquiry';
import Contact from './components/Contact';
import InstagramSection from './components/InstagramSection';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  useEffect(() => {
    let refineTimer = null;
    let settleTimer = null;
    let stopTimer = null;
    let active = false;

    const cancelPending = () => {
      active = false;
      clearTimeout(refineTimer);
      clearTimeout(settleTimer);
      clearTimeout(stopTimer);
    };

    const onUserInterrupt = () => {
      if (active) cancelPending();
    };

    const scrollToHash = (hash, smooth = true) => {
      if (!hash || hash === '#') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      cancelPending();
      active = true;

      const getOffset = () => {
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        if (!Number.isNaN(pad) && pad > 0) return pad;
        const nav = document.querySelector('.navbar__inner');
        return nav ? nav.getBoundingClientRect().height : 72;
      };
      const desiredTop = () => Math.max(0, target.getBoundingClientRect().top + window.scrollY - getOffset());
      const align = (smoothMode) => {
        const top = desiredTop();
        if (Math.abs(window.scrollY - top) > 2) {
          if (smoothMode) window.scrollTo({ top, behavior: 'smooth' });
          else window.scrollTo(0, top);
        }
      };

      if (smooth) window.scrollTo({ top: desiredTop(), behavior: 'smooth' });
      else window.scrollTo(0, desiredTop());

      // Re-align after web-font swap or lazy media settles if it shifted the target.
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (active) align(true);
        });
      }
      refineTimer = setTimeout(() => {
        if (!active) return;
        align(true);
        settleTimer = setTimeout(() => {
          if (active) align(false);
        }, 750);
      }, 1000);
      stopTimer = setTimeout(() => {
        active = false;
      }, 3500);
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || !document.getElementById(href.slice(1))) return;
      e.preventDefault();
      try {
        if (window.location.hash !== href) window.history.pushState(null, '', href);
      } catch {
        /* ignore environments restricting history.pushState */
      }
      scrollToHash(href, true);
    };

    const onPopState = () => {
      scrollToHash(window.location.hash || '#home', false);
    };

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });
    window.addEventListener('keydown', onUserInterrupt);

    return () => {
      cancelPending();
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      window.removeEventListener('keydown', onUserInterrupt);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <GoatStock />
        <FarmFeatures />
        <WhyChooseUs />
        <Gallery />
        <CustomerEnquiry />
        <Contact />
        <InstagramSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
