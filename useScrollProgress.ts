import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import About from './components/About';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import { useMousePosition } from './hooks/useMousePosition';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { dark, toggle } = useTheme();
  const progress = useScrollProgress();
  const mouse = useMousePosition();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="noise" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none fixed z-[2] hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl md:block"
        style={{ left: mouse.x, top: mouse.y }}
      />

      <div
        className="fixed left-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden
      />

      <AnimatePresence>
        {loading && <Loader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <Navbar dark={dark} onToggleTheme={toggle} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Hero />
        <Services />
        <Portfolio />
        <Gallery />
        <About />
        <WhyUs />
        <Reviews />
        <Pricing />
        <FAQ />
        <Contact />
      </motion.main>

      <Footer />
      <FloatingActions showTop={progress > 12} />
    </>
  );
}
