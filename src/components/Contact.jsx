import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import resumeData from '../data/resumeData';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Will connect to backend later
    alert('Message sent! (placeholder — backend integration coming soon)');
  };

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Get in Touch</span>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? I'd love to hear
            from you.
          </p>
        </motion.div>

        <motion.div
          className="contact-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="contact-info">
            <h3>
              Let's build something{' '}
              <span className="gradient-text-secondary">amazing</span> together
            </h3>
            <p>
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision. Drop me a message and
              I'll get back to you as soon as possible.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Mail size={18} />
                </div>
                <span>{resumeData.personal.email}</span>
              </div>
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Phone size={18} />
                </div>
                <span>{resumeData.personal.phone}</span>
              </div>
              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MapPin size={18} />
                </div>
                <span>{resumeData.personal.location}</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                className="form-input"
                placeholder="Your Name"
                required
                id="contact-name"
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                className="form-input"
                placeholder="Your Email"
                required
                id="contact-email"
              />
            </div>
            <div className="form-group">
              <textarea
                className="form-textarea"
                placeholder="Your Message"
                required
                id="contact-message"
              />
            </div>
            <button type="submit" className="form-submit">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
