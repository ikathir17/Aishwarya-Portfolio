import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Mic, FileText, Award, GraduationCap, Briefcase, Star } from 'lucide-react';
import { fadeUp, staggerContainer, scaleUp } from '../utils/animations';

const LinkedinIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface WritingItem {
  type: 'Essay' | 'Podcast' | 'LinkedIn';
  category: string;
  title: string;
  body: string;
  icon: React.ReactNode;
  link: string;
}

const writings: WritingItem[] = [
  {
    type: 'Essay',
    category: 'Medium',
    title: 'Why Every Leader Needs to Understand Audience Psychology',
    body: 'The gap between a good idea and a good outcome is rarely about the idea itself. It is about whether the right people understood it at the right moment — and that is entirely a communication design problem.',
    icon: <FileText size={18} />,
    link: '#'
  },
  {
    type: 'Podcast',
    category: 'Episode',
    title: 'On Learning to Speak Before You Are Ready',
    body: 'Most people wait until they feel ready to speak up, lead, or put their ideas into the world. This episode explores why waiting for readiness is itself the barrier — and what happens when you choose discomfort over delay.',
    icon: <Mic size={18} />,
    link: '#'
  },
  {
    type: 'LinkedIn',
    category: 'Reflection',
    title: 'What a Deaf Student Taught Me About Designing for Empathy',
    body: 'Sitting across from a student who couldn\'t hear the pitch of my voice changed how I think about every design problem. When you cannot rely on the obvious, you start listening in a completely different way.',
    icon: <LinkedinIcon size={18} />,
    link: '#'
  },
  {
    type: 'Essay',
    category: 'Leadership',
    title: 'The Hidden Architecture of Influence',
    body: 'Leadership is not about having the loudest voice in the room. It is about structuring conversations so that the right ideas surface, the right people feel heard, and decisions are made with genuine clarity rather than social momentum.',
    icon: <BookOpen size={18} />,
    link: '#'
  }
];

interface CredentialGroup {
  title: string;
  icon: React.ReactNode;
  items: { title: string; desc: string }[];
}

const credentialGroups: CredentialGroup[] = [
  {
    title: 'Academic Excellence',
    icon: <GraduationCap size={20} />,
    items: [
      { title: 'CGPA 9.1+ · BTech IT', desc: 'Consistent academic performance reflecting discipline and intellectual rigor' },
      { title: 'NPTEL Discipline Star', desc: 'Recognized for outstanding performance across NPTEL coursework' },
      { title: 'Top 2% · NPTEL Design Thinking', desc: 'Selected for internship based on national ranking' }
    ]
  },
  {
    title: 'Leadership & Communication',
    icon: <Award size={20} />,
    items: [
      { title: 'Best Outgoing Female Student', desc: 'Institution-level recognition for holistic contribution across academics, leadership, and community impact' },
      { title: 'Multiple Public Speaking Wins', desc: 'Top Speaker recognitions across inter-collegiate competitions' },
      { title: 'Design Thinking Webinar · Speaker', desc: 'Delivered standalone webinar on HCD to 50+ participants' }
    ]
  },
  {
    title: 'Professional & Startup',
    icon: <Briefcase size={20} />,
    items: [
      { title: 'Design Thinker Intern · AuralApp', desc: 'Applied HCD methodology in research-grade internship at IIT Madras-affiliated startup' },
      { title: 'Content Strategy · Startups', desc: 'Live startup contributions (CodexConquer & Callzo) in brand strategy and audience growth' },
      { title: 'Podcast Host & Author', desc: 'Building a consistent intellectual brand on communication and leadership' }
    ]
  }
];

interface Achievement {
  symbol: string;
  title: string;
  desc: string;
  color: string;
}

const achievements: Achievement[] = [
  {
    symbol: '★',
    title: 'Best Outgoing Female Student',
    desc: 'Holistic recognition for academic, leadership, and community contribution across the final year',
    color: 'var(--accent-gold)'
  },
  {
    symbol: '◆',
    title: 'NPTEL Discipline Star',
    desc: 'Awarded for exceptional performance and consistency across NPTEL online courses',
    color: 'var(--accent-teal)'
  },
  {
    symbol: '⬡',
    title: 'Top Speaker · Multiple Events',
    desc: 'Recognized as top performer in debate, public speaking, and communication competitions',
    color: 'var(--accent-gold)'
  },
  {
    symbol: '∞',
    title: 'Top 2% · NPTEL Design Thinking',
    desc: 'National selection basis that earned the IIT Madras internship placement',
    color: 'var(--accent-teal)'
  }
];

export const Credentials: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'writings' | 'credentials'>('writings');

  return (
    <section className="credentials-section" id="credentials">
      <div className="container">
        {/* Toggle navigation for sections */}
        <div className="credentials-tabs flex justify-center gap-4">
          <button 
            className={`tab-btn btn-secondary ${activeTab === 'writings' ? 'active' : ''}`}
            onClick={() => setActiveTab('writings')}
          >
            Thought Leadership & Writing
          </button>
          <button 
            className={`tab-btn btn-secondary ${activeTab === 'credentials' ? 'active' : ''}`}
            onClick={() => setActiveTab('credentials')}
          >
            Credentials & Achievements
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'writings' ? (
            <motion.div
              key="writings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="tab-pane-content"
            >
              <div className="section-header text-center">
                <span className="section-eyebrow">Intellectual Footprint</span>
                <h2 className="section-title font-serif">Thought Leadership & Writing</h2>
                <p className="section-desc max-w-700">
                  Writing is thinking made visible. These reflections explore communication, leadership, and the psychology of how people connect with ideas.
                </p>
              </div>

              <motion.div 
                variants={staggerContainer(0.15, 0.1)}
                initial="hidden"
                animate="visible"
                className="writings-grid"
              >
                {writings.map((writing, index) => (
                  <motion.a
                    href={writing.link}
                    key={index}
                    variants={fadeUp(0.6)}
                    className="writing-card glass-card"
                    whileHover={{ y: -5, borderColor: 'var(--accent-teal)', boxShadow: 'var(--shadow-glow-teal)' }}
                  >
                    <div className="writing-header">
                      <span className="writing-badge-icon">{writing.icon}</span>
                      <span className="writing-category">{writing.type} &middot; {writing.category}</span>
                    </div>
                    <h3 className="writing-title">{writing.title}</h3>
                    <p className="writing-body-text">{writing.body}</p>
                    <div className="writing-footer">
                      <span className="read-more">Read reflection &rarr;</span>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="credentials"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="tab-pane-content"
            >
              <div className="section-header text-center">
                <span className="section-eyebrow">Validating Capabilities</span>
                <h2 className="section-title font-serif">Credentials & Validation</h2>
              </div>

              <div className="credentials-layout-grid">
                {/* Left Column: Grouped Credentials */}
                <motion.div 
                  variants={staggerContainer(0.15, 0.1)}
                  initial="hidden"
                  animate="visible"
                  className="credentials-groups-list"
                >
                  {credentialGroups.map((group, gi) => (
                    <motion.div 
                      key={gi}
                      variants={fadeUp(0.6)}
                      className="credential-group-box"
                      whileHover={{ y: -4, borderColor: 'var(--accent-gold)' }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 className="credential-group-title font-serif">
                        <span className="group-title-icon">{group.icon}</span>
                        {group.title}
                      </h3>
                      <div className="credential-items-list">
                        {group.items.map((item, ii) => (
                          <div key={ii} className="credential-item-row">
                            <h4 className="credential-item-title">{item.title}</h4>
                            <p className="credential-item-desc">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Right Column: Moments of Validation */}
                <div className="achievements-column">
                  <h3 className="credential-group-title font-serif">
                    <span className="group-title-icon"><Star size={20} /></span>
                    Moments of Validation
                  </h3>
                  
                  <motion.div 
                    variants={staggerContainer(0.1, 0.2)}
                    initial="hidden"
                    animate="visible"
                    className="achievements-list"
                  >
                    {achievements.map((ach, ai) => (
                      <motion.div
                        key={ai}
                        variants={scaleUp(0.5)}
                        className="achievement-row-card glass-card"
                        whileHover={{ x: 6, borderColor: 'var(--accent-teal)', boxShadow: 'var(--shadow-glow-teal)' }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <div 
                          className="achievement-symbol"
                          style={{ color: ach.color }}
                        >
                          {ach.symbol}
                        </div>
                        <div className="achievement-details">
                          <h4 className="achievement-title">{ach.title}</h4>
                          <p className="achievement-desc">{ach.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
export default Credentials;
