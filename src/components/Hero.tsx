import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MessageSquare, Briefcase } from 'lucide-react';
import { fadeUp, staggerContainer, scaleUp } from '../utils/animations';
import portraitImg from '../assets/aishwarya_portrait.png';

export const Hero: React.FC = () => {
  return (
    <section className="hero-section" id="home">
      {/* Background Decorative Glows */}
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container hero-container">
        <motion.div 
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          animate="visible"
          className="hero-content"
        >
          {/* Eyebrow */}
          <motion.span 
            variants={fadeUp(0.6)}
            className="hero-eyebrow"
          >
            Human-Centered Strategist
          </motion.span>

          {/* Name */}
          <motion.h1 
            variants={fadeUp(0.6)}
            className="hero-title"
          >
            Aishwarya S
          </motion.h1>

          {/* Tagline */}
          <motion.p 
            variants={fadeUp(0.6)}
            className="hero-tagline"
          >
            Building at the intersection of <span className="highlight-gold">technology</span>, <span className="highlight-teal">communication</span>, and <span className="highlight-gold-teal">strategy</span>.
          </motion.p>

          {/* Philosophy Quote */}
          <motion.div 
            variants={fadeUp(0.6)}
            className="hero-quote-box"
          >
            <p className="hero-quote">
              "Technology solves problems. Understanding people creates impact."
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div 
            variants={fadeUp(0.6)}
            className="hero-actions"
          >
            <a href="#work" className="btn-primary">
              <Briefcase size={18} /> Explore My Work
            </a>
            <a href="#connect" className="btn-secondary">
              <MessageSquare size={18} /> Let's Connect
            </a>
          </motion.div>

          {/* Stat Pills */}
          <motion.div 
            variants={staggerContainer(0.1, 0.6)}
            className="hero-stats"
          >
            {[
              { label: '9.1+ CGPA', sub: 'Academic Rigor' },
              { label: '1K+ LinkedIn', sub: 'Thought Leadership' },
              { label: 'Top 2% NPTEL', sub: 'Design Thinking' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                variants={scaleUp(0.5)}
                className="stat-pill"
                whileHover={{ y: -4, boxShadow: 'var(--shadow-glow-gold)' }}
              >
                <span className="stat-value">{stat.label}</span>
                <span className="stat-label">{stat.sub}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Hero Interactive Visual - Speaker Portrait with background Voice Waves */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="hero-visual"
        >
          <div className="visual-wrapper">
            {/* SVG Background Voice Projection */}
            <div className="visual-svg-bg">
              <svg 
                viewBox="0 0 500 500" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="abstract-speaker-svg"
              >
                {/* Glowing background circle */}
                <circle cx="250" cy="250" r="180" fill="url(#circle-glow)" />

                {/* Radial spoke lines (Voice projection concept) */}
                {[...Array(12)].map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x1 = 250 + 80 * Math.cos(angle);
                  const y1 = 250 + 80 * Math.sin(angle);
                  const x2 = 250 + 200 * Math.cos(angle);
                  const y2 = 250 + 200 * Math.sin(angle);
                  return (
                    <line 
                      key={i} 
                      x1={x1} 
                      y1={y1} 
                      x2={x2} 
                      y2={y2} 
                      stroke="rgba(255, 255, 255, 0.04)" 
                      strokeWidth="1.5" 
                    />
                  );
                })}

                {/* Wave 1 - Speaker Frequencies */}
                <path 
                  d="M 100 250 C 180 150, 320 350, 400 250" 
                  stroke="url(#gradient-gold)" 
                  strokeWidth="3" 
                  strokeLinecap="round" 
                  className="animated-wave wave-1"
                />
                {/* Wave 2 - Strategy Intersection */}
                <path 
                  d="M 120 280 C 200 380, 300 120, 380 220" 
                  stroke="url(#gradient-teal)" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  className="animated-wave wave-2"
                />
                {/* Wave 3 - Technology Bridge */}
                <path 
                  d="M 150 200 C 220 280, 280 280, 350 200" 
                  stroke="rgba(255,255,255,0.3)" 
                  strokeWidth="1" 
                  strokeDasharray="4 4"
                  className="animated-wave wave-3"
                />

                {/* Intersecting Core Nodes */}
                <circle cx="250" cy="250" r="45" fill="var(--bg-secondary)" stroke="var(--accent-gold)" strokeWidth="2" className="node-center" />
                <circle cx="190" cy="210" r="8" fill="var(--accent-teal)" className="node-dot" />
                <circle cx="310" cy="290" r="12" fill="var(--accent-gold)" className="node-dot" />
                <circle cx="280" cy="170" r="6" fill="#fff" className="node-dot" />

                {/* Definitions */}
                <defs>
                  <radialGradient id="circle-glow" cx="250" cy="250" r="180" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--accent-teal)" stopOpacity="0.12" />
                    <stop offset="60%" stopColor="var(--accent-gold)" stopOpacity="0.04" />
                    <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="gradient-gold" x1="100" y1="250" x2="400" y2="250" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="var(--accent-gold)" />
                    <stop offset="100%" stopColor="var(--accent-gold-hover)" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id="gradient-teal" x1="120" y1="280" x2="380" y2="220" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--accent-teal)" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="var(--accent-teal)" />
                    <stop offset="100%" stopColor="var(--accent-teal-hover)" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Portrait Photo Card */}
            <motion.div 
              className="portrait-frame-container"
              whileHover={{ scale: 1.03, rotate: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <div className="portrait-glow-border"></div>
              <img 
                src={portraitImg} 
                alt="Aishwarya S" 
                className="hero-portrait-img" 
              />
            </motion.div>
            
            {/* Soft decorative elements floating */}
            <motion.div 
              className="visual-badge design-badge"
              animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              whileHover={{ scale: 1.1, color: "var(--accent-teal)" }}
            >
              HCD
            </motion.div>
            <motion.div 
              className="visual-badge speech-badge"
              animate={{ y: [0, -8, 0], rotate: [0, -2, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              whileHover={{ scale: 1.1, color: "var(--accent-gold)" }}
            >
              MBA
            </motion.div>
            <motion.div 
              className="visual-badge strategy-badge"
              animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
              whileHover={{ scale: 1.1, color: "#fff" }}
            >
              Strategy
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        <a href="#about" className="scroll-btn" aria-label="Scroll down">
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
};
export default Hero;
