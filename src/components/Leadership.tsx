import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, Radio, Presentation } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

interface LeadershipRole {
  role: string;
  organization: string;
  description: string;
  metrics: { label: string; value: string }[];
  icon: React.ReactNode;
  accent: string;
}

const roles: LeadershipRole[] = [
  {
    role: 'Vice Chairperson',
    organization: 'English Club',
    description: "Directed strategy, programming, and member engagement for the college's premier English communication club. Led cross-disciplinary events spanning debate, writing, and public speaking — building a community of confident, articulate communicators.",
    metrics: [
      { label: 'Events Led', value: '15+' },
      { label: 'Participants', value: '200+' }
    ],
    icon: <Radio size={22} />,
    accent: 'var(--accent-gold)'
  },
  {
    role: 'Overall Student Coordinator',
    organization: 'IE(I) IT Chapter',
    description: 'Coordinated the Institution of Engineers India IT chapter — managing technical events, inter-institutional workshops, and external engagements. Served as the primary liaison between student members and faculty leadership, ensuring execution quality across all chapter activities.',
    metrics: [
      { label: 'Technical Events', value: '10+' },
      { label: 'Members Reached', value: '300+' }
    ],
    icon: <Users size={22} />,
    accent: 'var(--accent-teal)'
  },
  {
    role: 'Coordinator',
    organization: 'Speakers Forum',
    description: 'Orchestrated a structured platform for public speaking development — curating sessions, coaching emerging speakers, and creating a psychologically safe environment for skill-building. Delivered a standalone Design Thinking webinar to 50+ attendees.',
    metrics: [
      { label: 'Webinar Attendees', value: '50+' },
      { label: 'Sessions Curated', value: '8+' }
    ],
    icon: <Presentation size={22} />,
    accent: 'var(--accent-gold)'
  },
  {
    role: 'Brand Strategist',
    organization: 'CodexConquer & Callzo',
    description: "Contributing to content strategy, positioning, and audience engagement for two startups simultaneously — bringing a consultant's analytical lens to brand communication, while managing execution and cross-functional alignment in dynamic, resource-constrained environments.",
    metrics: [
      { label: 'Startups Supported', value: '2' },
      { label: 'Strategy Status', value: 'Live Execution' }
    ],
    icon: <Zap size={22} />,
    accent: 'var(--accent-teal)'
  }
];

export const Leadership: React.FC = () => {
  return (
    <section className="leadership-section" id="leadership">
      {/* Background Decorative Element */}
      <div className="leadership-wave-bg"></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="section-eyebrow">Taking Responsibility</span>
          <h2 className="section-title font-serif">Leading from the Front</h2>
        </div>

        {/* Roles Grid */}
        <motion.div 
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="roles-grid"
        >
          {roles.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp(0.6)}
              className="role-card glass-card"
              whileHover={{ y: -6, borderColor: item.accent, boxShadow: `0 15px 30px -5px ${item.accent}15` }}
              transition={{ duration: 0.2 }}
            >
              {/* Card Accent Border */}
              <div 
                className="role-accent-bar" 
                style={{ backgroundColor: item.accent }}
              ></div>

              <div className="role-card-content">
                {/* Header */}
                <div className="role-card-header">
                  <div 
                    className="role-icon-box"
                    style={{ 
                      color: item.accent,
                      background: `${item.accent}08`,
                      borderColor: `${item.accent}20`
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="role-titles">
                    <h3 className="role-name">{item.role}</h3>
                    <span className="role-org">{item.organization}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="role-description">{item.description}</p>

                {/* Metrics Footer */}
                <div className="role-metrics-container">
                  {item.metrics.map((metric, mi) => (
                    <div key={mi} className="role-metric-box">
                      <span className="role-metric-value" style={{ color: item.accent }}>
                        {metric.value}
                      </span>
                      <span className="role-metric-label">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default Leadership;
