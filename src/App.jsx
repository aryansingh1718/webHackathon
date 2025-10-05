import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

import Loader from "./components/Loader";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import Timeline from "./components/Timeline";
import Stats from "./components/Stats";
import Showcase from "./components/Showcase";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function AnimatedSection({ children, duration = 0.5, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once: true,
    margin: "-100px"
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        duration, 
        delay,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="w-full"
    >
      {children}
    </motion.section>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black text-white overflow-x-hidden scroll-smooth">
      {loading ? (
        <Loader />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }} 
        >
          <AnimatedSection duration={0.7}>
            <Hero />
          </AnimatedSection>

          <AnimatedSection duration={0.4}>
            <Brands />
          </AnimatedSection>

          <AnimatedSection duration={0.5}>
            <Timeline />
          </AnimatedSection>

          <AnimatedSection duration={0.45}>
            <Stats />
          </AnimatedSection>

          <AnimatedSection duration={0.5}>
            <Showcase />
          </AnimatedSection>

          <AnimatedSection duration={0.5}>
            <Testimonials />
          </AnimatedSection>

          <AnimatedSection duration={0.4}>
            <Footer />
          </AnimatedSection>
        </motion.div>
      )}
    </div>
  );
}

export default App;