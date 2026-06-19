import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Compass, MessageCircle, Users, Lightbulb, PenTool, Sparkles } from 'lucide-react';
import { slideIn } from '../utils/animations';

interface Pillar {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  insight: string;
  color: string;
}

const pillars: Pillar[] = [
  {
    id: 'design',
    name: 'Design Thinking',
    icon: <Lightbulb size={20} className="pillar-icon-joyful" />,
    description: 'Empathy-first problem framing & iterative prototyping.',
    insight: 'Top 2% national selection in NPTEL Design Thinking. Applied HCD methodology to redesign digital learning experiences for deaf students at IIT Madras (AuralApp).',
    color: 'var(--accent-joy)'
  },
  {
    id: 'strategy',
    name: 'Strategy',
    icon: <Compass size={20} className="pillar-icon-joyful" />,
    description: 'Navigating ambiguity with structured consulting frameworks.',
    insight: 'Targeting consulting and product strategy roles. Approaching organizational and technical bottlenecks with a consulting-first methodology.',
    color: 'var(--accent-teal)'
  },
  {
    id: 'communication',
    name: 'Communication',
    icon: <MessageCircle size={20} className="pillar-icon-joyful" />,
    description: 'Translating technical complexity into human understanding.',
    insight: 'Multiple public speaking wins and top speaker recognitions. Study audience psychology to structure concepts so they travel and inspire.',
    color: 'var(--accent-gold)'
  },
  {
    id: 'leadership',
    name: 'Leadership',
    icon: <Users size={20} className="pillar-icon-joyful" />,
    description: 'Directing strategy, execution, and student organizations.',
    insight: 'Managed 200+ member clubs, coordinated 10+ inter-institutional technical events, and coached emerging public speakers in safe-to-learn environments.',
    color: 'var(--accent-teal)'
  },
  {
    id: 'product',
    name: 'Product',
    icon: <PenTool size={20} className="pillar-icon-joyful" />,
    description: 'Designing at the intersection of UX and cognitive science.',
    insight: 'Co-led FlashLearn product sprint, structuring gamified layouts using spaced repetition principles to solve passive learning churn.',
    color: 'var(--accent-joy)'
  },
  {
    id: 'storytelling',
    name: 'Storytelling',
    icon: <Award size={20} className="pillar-icon-joyful" />,
    description: 'Engaging audiences across podcasts, articles, and personal brand.',
    insight: 'Building a consistent personal brand on LinkedIn (1K+ followers), publishing essays on Medium, and producing podcasts on development.',
    color: 'var(--accent-gold)'
  }
];

export const About: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<Pillar>(pillars[0]);

  return (
    <section className="about-section" id="about" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Glow Blob Shades */}
      <div className="glow-blob glow-blob-peach"></div>
      <div className="glow-blob glow-blob-teal"></div>

      <div className="container about-container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Left Column: Story & Bio */}
        <motion.div
          variants={slideIn('left', 0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="about-left"
        >
          <span className="section-eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            Aishwarya's Story <Sparkles size={14} className="sparkle-icon" />
          </span>
          
          <h2 className="about-heading font-serif">
            Engineering Human <span className="joy-gradient-text font-bold">Impact</span>
          </h2>
          
          <div>
            <span className="playful-intro-text">Hello! I'm Aishwarya S ✨</span>
          </div>

          <div className="about-body" style={{ marginTop: '1.25rem' }}>
            <p>
              I am a final-year Information Technology student at heart, but my instincts have always lived at the boundary between systems and people. I am drawn to questions that engineering alone cannot answer — why does a product fail despite working perfectly? Why does a team stall despite having the best strategy? Why does a message land with one audience and disappear with another?
            </p>
            <p>
              These questions led me to design thinking, leadership, and communication — not as side pursuits, but as the primary lens through which I understand technology. Interning with <strong>AuralApp at IIT Madras</strong>, I didn't just build prototypes; I sat with deaf students, mapped their frustrations, and designed learning experiences around empathy. That experience permanently changed how I think about solutions.
            </p>
            <p>
              Alongside this, I have led student organizations, coordinated cross-functional events, built a personal brand on LinkedIn, launched a podcast, and published reflections that explore the psychology of communication — because I believe that the most powerful skill anyone can develop is the ability to make complex things human.
            </p>
            <p>
              I am pursuing an MBA targeting <strong>IIM BLACKI and FMS</strong>, with the goal of bringing this rare blend of analytical depth, emotional intelligence, and execution capability into the world of consulting and product strategy.
            </p>

            {/* Coffee & Joyful highlight footer */}
            <div style={{ marginTop: '1.5rem', borderTop: '1px dashed var(--border-color)', paddingTop: '1.25rem' }}>
              <p style={{ fontStyle: 'italic', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                <span style={{ marginRight: '0.5rem' }}>☕</span>
                <strong>Fun footprint:</strong> Coached 20+ public speakers, drank 400+ cups of filter coffee, and read countless books on cognitive design!
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Pillars Interactive Framework */}
        <motion.div
          variants={slideIn('right', 0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="about-right"
        >
          <div className="pillars-grid-title">
            <span className="pillars-label">Click a pillar to inspect framework:</span>
          </div>

          {/* Pillars Grid */}
          <div className="pillars-grid">
            {pillars.map((pillar) => {
              const isSelected = selectedPillar.id === pillar.id;
              return (
                <motion.button
                  key={pillar.id}
                  onClick={() => setSelectedPillar(pillar)}
                  className={`pillar-card glass-card joy-card ${isSelected ? 'active' : ''}`}
                  style={{
                    borderLeft: isSelected ? `3px solid ${pillar.color}` : '1px solid var(--border-color)'
                  }}
                  whileHover={{ scale: 1.04, rotate: isSelected ? 0 : -0.5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <div className="pillar-header">
                    <span 
                      className="pillar-icon"
                      style={{ color: isSelected ? pillar.color : 'var(--text-secondary)' }}
                    >
                      {pillar.icon}
                    </span>
                    <span className="pillar-name">{pillar.name}</span>
                  </div>
                  <p className="pillar-desc">{pillar.description}</p>
                </motion.button>
              );
            })}
          </div>

          {/* Dynamic Insight display */}
          <div className="insight-display glass-card" style={{ borderTop: `2px solid ${selectedPillar.color}` }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPillar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="insight-content"
              >
                <div className="insight-header">
                  <span 
                    className="insight-badge badge"
                    style={{ 
                      borderColor: selectedPillar.color, 
                      color: selectedPillar.color,
                      background: `${selectedPillar.color}10` 
                    }}
                  >
                    {selectedPillar.name} Highlight
                  </span>
                </div>
                <h4 className="insight-title font-serif">Pillar Integration</h4>
                <p className="insight-text">{selectedPillar.insight}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default About;
