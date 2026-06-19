import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, CheckCircle, HelpCircle, Lightbulb, TrendingUp } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/animations';

interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  challengeLabel: string;
  challengeText: string;
  approachLabel: string;
  approachText: string;
  insightLabel: string;
  insightText: string;
  metrics: string[];
  accentColor: string;
}

const cases: CaseStudy[] = [
  {
    id: 'auralapp',
    title: 'AuralApp × IIT Madras',
    subtitle: 'Human-Centered Design Research',
    tags: ['Human-Centered Design', 'User Research', 'Prototyping'],
    challengeLabel: 'The Challenge',
    challengeText: 'Deaf students face significant barriers in conventional digital learning environments — tools designed for hearing users, with audio-first UX and minimal visual engagement. How might we rethink learning for a community whose needs have been consistently overlooked?',
    approachLabel: 'The HCD Approach',
    approachText: 'Selected among the Top 2% of NPTEL Design Thinking participants, I conducted structured user research sessions, built empathy maps, and facilitated ideation sprints. I designed and tested gamified learning prototypes incorporating spaced repetition and visual-first interaction, iterating based on user feedback loops.',
    insightLabel: 'Key Strategic Learning',
    insightText: 'Empathy is not a soft skill — it is a research methodology. Sitting with users, suspending assumptions, and letting their frustrations shape your ideation is the most rigorous form of problem-solving. Good design is invisible precisely because it started by listening.',
    metrics: ['Top 2% NPTEL Selection', '3+ Prototype Iterations', 'IIT Madras Partner', 'HCD Framework Applied'],
    accentColor: 'var(--accent-gold)'
  },
  {
    id: 'flashlearn',
    title: 'FlashLearn Product Strategy',
    subtitle: 'EdTech Cognitive Retention Platform',
    tags: ['Product Strategy', 'EdTech', 'Team Leadership'],
    challengeLabel: 'The Problem',
    challengeText: 'Passive learning environments produce passive learners. Traditional flashcard tools optimize for memorization without addressing engagement, motivation, or the cognitive science behind effective retention — resulting in high dropout rates and low impact.',
    approachLabel: 'The Product Approach',
    approachText: 'I co-led a cross-functional sprint to design FlashLearn — a gamified flashcard platform built on spaced repetition principles. My role spanned product ideation, user experience framing, team coordination, and sprint delivery. We structured learning flows around behavioral psychology, not just content delivery.',
    insightLabel: 'Strategic Product Insight',
    insightText: 'Retention is a design problem before it is a content problem. The gap between platforms that users return to and platforms they abandon is not about features — it is about whether the product respects how human memory actually works.',
    metrics: ['Spaced Repetition Engine', 'Agile Sprint Managed', 'Cross-Functional Team', 'EdTech Domain'],
    accentColor: 'var(--accent-teal)'
  },
  {
    id: 'heatstress',
    title: 'Livestock Heat Stress System',
    subtitle: 'IoT Research for Climate Resilience',
    tags: ['IoT', 'Research', 'Social Impact'],
    challengeLabel: 'The Context',
    challengeText: 'Heat stress in livestock is a mounting welfare and economic crisis exacerbated by climate change — yet most monitoring systems remain reactive, expensive, or inaccessible to small-scale farmers. We asked: can IoT make prevention affordable?',
    approachLabel: 'The Solution',
    approachText: 'Designed and developed an IoT-based real-time monitoring and alert system that tracks environmental variables to predict heat stress events before they occur. Presented findings at symposiums and academic conferences, communicating technical work to multi-disciplinary audiences.',
    insightLabel: 'The Broader Lens',
    insightText: "Technology's highest-leverage applications are not in luxury verticals — they are in places where access, equity, and welfare intersect. This project sharpened my belief that engineers with social imagination build the most enduring systems.",
    metrics: ['2+ Conferences Presented', 'Real-time Alert System', 'Climate Resilience Focus', 'Welfare-Centered Design'],
    accentColor: 'var(--accent-gold)'
  }
];

export const CaseStudies: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('auralapp');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="work-section" id="work">
      <div className="container">
        {/* Section Title */}
        <div className="section-header text-center">
          <span className="section-eyebrow">Strategic Projects</span>
          <h2 className="section-title font-serif">Case Studies</h2>
          <p className="section-desc max-w-700">
            Each project is approached as a consulting brief — starting with the human problem, navigating ambiguity, and arriving at solutions that work at the intersection of empathy and execution.
          </p>
        </div>

        {/* Case Studies Grid/List */}
        <motion.div 
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="cases-list"
        >
          {cases.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.div 
                key={project.id}
                variants={fadeUp(0.6)}
                className={`case-card glass-card ${isExpanded ? 'expanded' : ''}`}
                style={{
                  borderTop: isExpanded ? `3px solid ${project.accentColor}` : '1px solid var(--border-color)'
                }}
                whileHover={isExpanded ? {} : { y: -5, borderColor: project.accentColor, boxShadow: `0 15px 30px rgba(0, 0, 0, 0.3)` }}
                transition={{ duration: 0.2 }}
              >
                {/* Card Header (Always visible) */}
                <div 
                  className="case-card-header" 
                  onClick={() => toggleExpand(project.id)}
                >
                  <div className="header-text-group">
                    <span className="case-subtitle">{project.subtitle}</span>
                    <h3 className="case-title">{project.title}</h3>
                    <div className="case-tags">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="case-tag-badge">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="header-action-group">
                    {/* Metrics preview */}
                    <div className="metrics-preview-chips">
                      <span className="metric-chip-primary">{project.metrics[0]}</span>
                    </div>
                    <button className="expand-toggle-btn" aria-label="Toggle details">
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                  </div>
                </div>

                {/* Card Body (Collapsible) */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="case-card-body"
                    >
                      <div className="case-body-divider"></div>

                      <div className="case-brief-grid">
                        {/* Column 1: Challenge & Approach */}
                        <div className="brief-main-content">
                          <div className="brief-section">
                            <h4 className="brief-section-title font-serif">
                              <HelpCircle size={16} className="title-icon icon-teal" /> {project.challengeLabel}
                            </h4>
                            <p className="brief-text">{project.challengeText}</p>
                          </div>

                          <div className="brief-section">
                            <h4 className="brief-section-title font-serif">
                              <CheckCircle size={16} className="title-icon icon-gold" /> {project.approachLabel}
                            </h4>
                            <p className="brief-text">{project.approachText}</p>
                          </div>
                        </div>

                        {/* Column 2: Insight & Metrics */}
                        <div className="brief-sidebar">
                          <div className="brief-section sidebar-insight">
                            <h4 className="brief-section-title font-serif">
                              <Lightbulb size={16} className="title-icon icon-gold" /> {project.insightLabel}
                            </h4>
                            <p className="brief-text italic-insight font-serif">
                              {project.insightText}
                            </p>
                          </div>

                          <div className="brief-section">
                            <h4 className="brief-section-title font-serif">
                              <TrendingUp size={16} className="title-icon icon-teal" /> Impact Metrics
                            </h4>
                            <ul className="metrics-list">
                              {project.metrics.map((metric, i) => (
                                <li key={i} className="metric-item">
                                  <span className="metric-bullet" style={{ backgroundColor: project.accentColor }}></span>
                                  <span className="metric-text">{metric}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
export default CaseStudies;
