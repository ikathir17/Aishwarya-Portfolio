import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Globe, MessageSquareCode, Award } from 'lucide-react';
import { fadeUp, staggerContainer, scaleUp } from '../utils/animations';

interface ImpactItem {
  title: string;
  body: string;
  icon: React.ReactNode;
  accent: string;
}

const impactItems: ImpactItem[] = [
  {
    title: 'Teaching as Social Infrastructure',
    body: 'As a Peer Tutor and Volunteer Teacher at an NGO, I worked directly with students from underserved communities — not simply delivering content, but building the confidence and curiosity that formal education often forgets to cultivate. Teaching revealed to me that the most important thing any leader can do is make people believe in their own capability.',
    icon: <Heart size={20} />,
    accent: 'var(--accent-gold)'
  },
  {
    title: 'Research Grounded in Humanity',
    body: "Working with deaf students at AuralApp was a masterclass in listening without sound. The research I conducted wasn't academic — it was deeply personal for the participants. Every data point represented a real gap between how learning tools are designed and how people actually experience them. That distance is where my work lives.",
    icon: <Globe size={20} />,
    accent: 'var(--accent-teal)'
  },
  {
    title: 'Building a Voice in Public',
    body: 'Building a LinkedIn presence of 1,000+ organic followers, publishing on Medium, and launching a podcast were not content marketing exercises. They were deliberate practices in intellectual honesty — figuring out what I actually believed about communication, leadership, and design, and testing those beliefs in the open.',
    icon: <MessageSquareCode size={20} />,
    accent: 'var(--accent-gold)'
  },
  {
    title: 'Communication as Leadership',
    body: 'Multiple public speaking wins and Top Speaker recognitions reflect something deeper than rhetorical skill. They reflect the belief that the way you frame an idea determines whether it creates change or disappears into noise. I study this not to win competitions, but to understand how ideas travel.',
    icon: <Award size={20} />,
    accent: 'var(--accent-teal)'
  }
];

const stats = [
  { value: '1K+', label: 'LinkedIn Audience' },
  { value: '500+', label: 'Students Reached' },
  { value: '20+', label: 'Events Coordinated' },
  { value: 'Top 2%', label: 'NPTEL Selection' }
];

export const Impact: React.FC = () => {
  return (
    <section className="impact-section" id="impact">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="section-eyebrow">Real World Footprint</span>
          <h2 className="section-title font-serif">Beyond the Classroom</h2>
        </div>

        {/* Highlight Stats Row */}
        <motion.div 
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="impact-stats-row"
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              variants={scaleUp(0.5)}
              className="impact-stat-card glass-card"
              whileHover={{ scale: 1.05, y: -4, borderColor: "var(--accent-gold)", boxShadow: "0 10px 20px rgba(251, 191, 36, 0.15)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <span className="impact-stat-value">{stat.value}</span>
              <span className="impact-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Impact Cards Grid */}
        <motion.div 
          variants={staggerContainer(0.2, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="impact-grid"
        >
          {impactItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp(0.6)}
              className="impact-card glass-card"
              whileHover={{ y: -5, borderColor: item.accent, boxShadow: `0 15px 30px -5px ${item.accent}15` }}
              transition={{ duration: 0.2 }}
            >
              <div 
                className="impact-card-icon-box"
                style={{ 
                  color: item.accent,
                  backgroundColor: `${item.accent}08`
                }}
              >
                {item.icon}
              </div>
              <h3 className="impact-card-title">{item.title}</h3>
              <p className="impact-card-body-text">{item.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default Impact;
