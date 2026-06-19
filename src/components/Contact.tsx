import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, BookOpen, FileText, Send, CheckCircle, MapPin, Target } from 'lucide-react';
import { slideIn } from '../utils/animations';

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

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', purpose: '', message: '' });
    }, 1200);
  };

  return (
    <section className="contact-section" id="connect">
      {/* Background Decorative Glow */}
      <div className="contact-glow"></div>

      <div className="container contact-container">
        {/* Left Side: Contact details */}
        <motion.div
          variants={slideIn('left', 0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="contact-left"
        >
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="contact-heading font-serif">Let's Talk</h2>
          <h3 className="contact-subheading font-serif">Ready to think together?</h3>
          <p className="contact-desc">
            Whether you're an MBA admissions team, a recruiter, a collaborator, or simply someone who believes in the power of human-centered thinking — I'd love to connect.
          </p>

          {/* Quick Context Card */}
          <div className="contact-info-card glass-card">
            <div className="info-row">
              <MapPin size={18} className="info-icon" />
              <div className="info-text">
                <span className="info-label">Location</span>
                <span className="info-value">Tamil Nadu, India</span>
              </div>
            </div>
            <div className="info-row">
              <Target size={18} className="info-icon" />
              <div className="info-text">
                <span className="info-label">Admissions Focus</span>
                <span className="info-value">MBA Aspirant · IIM BLACKI & FMS</span>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div className="contact-socials-list">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn linkedin-btn" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
              <span className="social-btn-label">LinkedIn</span>
            </a>
            <a href="mailto:aishwarya@example.com" className="social-icon-btn mail-btn" aria-label="Email">
              <Mail size={20} />
              <span className="social-btn-label">Email</span>
            </a>
            <a href="https://medium.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn medium-btn" aria-label="Medium">
              <BookOpen size={20} />
              <span className="social-btn-label">Medium</span>
            </a>
            <a href="#" className="social-icon-btn resume-btn" aria-label="Resume">
              <FileText size={20} />
              <span className="social-btn-label">Resume</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Contact Form */}
        <motion.div
          variants={slideIn('right', 0.6)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="contact-right"
        >
          <div className="form-card glass-card">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name" className="form-label">Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input" 
                        placeholder="Your Name"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input" 
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="purpose" className="form-label">Purpose of Connection</label>
                      <select 
                        id="purpose" 
                        name="purpose"
                        value={formData.purpose}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option value="">Select an option...</option>
                        <option value="Admissions">MBA / Academic Admissions</option>
                        <option value="Recruitment">Consulting / Product Strategy Roles</option>
                        <option value="Speaking">Speaking / Webinar Engagement</option>
                        <option value="Other">General Discussion</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea 
                        id="message" 
                        name="message" 
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="form-textarea" 
                        placeholder="Let's discuss design thinking, strategy, or leadership..."
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="btn-primary form-submit-btn"
                  >
                    {loading ? 'Sending...' : (
                      <>
                        Send Message <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  className="form-success-box text-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="success-icon-wrapper">
                    <CheckCircle size={48} className="success-icon" />
                  </div>
                  <h3 className="success-title font-serif">Message Sent</h3>
                  <p className="success-text">
                    Thank you for connecting! I will read your message and respond shortly. Let's make things human.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary success-back-btn"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Main Footer */}
      <footer className="footer">
        <div className="container footer-container text-center">
          <p className="footer-copyright">
            © 2025 Aishwarya S &middot; Human-Centered Strategist &middot; MBA Aspirant &middot; IIM BLACKI & FMS
          </p>
        </div>
      </footer>
    </section>
  );
};
export default Contact;
