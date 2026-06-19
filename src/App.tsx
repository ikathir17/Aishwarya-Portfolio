import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CaseStudies from './components/CaseStudies';
import Leadership from './components/Leadership';
import Impact from './components/Impact';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import { fadeUp } from './utils/animations';

const App: React.FC = () => {
  return (
    <>
      {/* Sticky Top Header */}
      <Navbar />

      {/* Main Sections Wrapper */}
      <main style={{ width: '100%' }}>
        {/* Hero Banner Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Standalone Philosophy Strip Banner */}
        <section className="philosophy-strip">
          <div className="container">
            <motion.div 
              variants={fadeUp(0.8)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="philosophy-container text-center"
            >
              <blockquote className="philosophy-quote-text">
                "The most powerful skill is not intelligence. It is the ability to make complexity feel simple — and people feel seen."
              </blockquote>
              <cite className="philosophy-author">
                &mdash; Aishwarya S
              </cite>
            </motion.div>
          </div>
        </section>

        {/* Case Studies Section */}
        <CaseStudies />

        {/* Leadership Section */}
        <Leadership />

        {/* Impact Section */}
        <Impact />

        {/* Credentials & thought leadership tab panels */}
        <Credentials />

        {/* Contact form & Social links */}
        <Contact />
      </main>
    </>
  );
};
export default App;
