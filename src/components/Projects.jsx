import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import resumeData from '../data/resumeData';

import readdioImg from '../assets/images/readdio.png';
import emotunesImg from '../assets/images/emotunes.png';

const projectImages = {
  readdio: readdioImg,
  emotunes: emotunesImg,
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of projects that showcase my passion for building
            innovative solutions.
          </p>
        </motion.div>

        <div className="projects-grid">
          {resumeData.projects
            .filter((p) => p.featured)
            .map((project, i) => (
              <motion.div
                key={project.title}
                className="project-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -5 }}
              >
                {/* Project Image with Hover Overlay */}
                {project.image && projectImages[project.image] && (
                  <div className="project-image-wrapper">
                    <img
                      src={projectImages[project.image]}
                      alt={project.title}
                      className="project-image"
                    />
                    <div className="project-image-overlay" />

                    {/* Hover action buttons */}
                    <div className="project-hover-actions">
                      {project.live && (
                        <a
                          href={project.live}
                          className="project-action-btn project-action-primary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          className="project-action-btn project-action-secondary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={16} />
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="project-card-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        {/* View More Projects CTA */}
        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href={resumeData.social.github}
            className="projects-cta-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Explore more of my work on GitHub</span>
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
