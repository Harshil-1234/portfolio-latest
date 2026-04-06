import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import resumeData from '../data/resumeData';

const badgeTypes = {
  'Full Stack Developer (Specialist)': 'FULL-TIME',
  'Software Engineering Intern': 'INTERNSHIP',
  'Backend Developer Intern': 'INTERNSHIP',
};

const companyTechs = {
  'Full Stack Developer (Specialist)': ['React', 'FastAPI', 'Gemini LLM', 'C++', 'Python', 'GCP'],
  'Software Engineering Intern': ['React', 'FastAPI', 'JavaScript', 'Google Design System'],
  'Backend Developer Intern': ['Spring Boot', 'Java', 'SQL', 'Android', 'Microservices'],
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Career Path</span>
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            A timeline of my professional journey and the impact I've driven.
          </p>
        </motion.div>

        <div className="exp-list">
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={i}
              className="exp-entry"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              {/* Left side — number + date */}
              <div className="exp-entry-left">
                <span className="exp-number">{String(i + 1).padStart(2, '0')}</span>
                <span className="exp-date">{exp.duration}</span>
              </div>

              {/* Connector line */}
              {i < resumeData.experience.length - 1 && (
                <div className="exp-connector" />
              )}

              {/* Right side — card */}
              <div className="exp-entry-card glass-card">
                <div className="exp-entry-top">
                  <div className="exp-entry-heading">
                    <h3 className="exp-entry-role">{exp.role}</h3>
                    <div className="exp-entry-company">
                      <span className="exp-company-icon">🏢</span>
                      <span className="exp-company-name">{exp.company.split('(')[0].trim()}</span>
                      {exp.company.includes('(') && (
                        <span className="exp-company-sub">
                          ({exp.company.split('(')[1]}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={`exp-badge ${badgeTypes[exp.role] === 'INTERNSHIP' ? 'exp-badge-intern' : 'exp-badge-full'}`}>
                    {badgeTypes[exp.role] || 'FULL-TIME'}
                  </span>
                </div>

                <ul className="exp-entry-bullets">
                  {exp.description.map((bullet, j) => (
                    <li key={j}>{bullet}</li>
                  ))}
                </ul>

                {companyTechs[exp.role] && (
                  <div className="exp-entry-techs">
                    {companyTechs[exp.role].map((t) => (
                      <span key={t} className="exp-tech-tag">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
