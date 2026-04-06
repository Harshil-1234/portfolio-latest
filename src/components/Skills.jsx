import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import resumeData from '../data/resumeData';

const folderColors = [
  { base: '#8b5cf6', light: '#c4b5fd', gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)' },
  { base: '#ec4899', light: '#f9a8d4', gradient: 'linear-gradient(135deg, #db2777, #f472b6)' },
  { base: '#06b6d4', light: '#67e8f9', gradient: 'linear-gradient(135deg, #0891b2, #22d3ee)' },
  { base: '#10b981', light: '#6ee7b7', gradient: 'linear-gradient(135deg, #059669, #34d399)' },
  { base: '#3b82f6', light: '#93c5fd', gradient: 'linear-gradient(135deg, #2563eb, #60a5fa)' },
];

const folderEmojis = ['⚙️', '🗄️', '🤖', '🎨', '☁️'];

const skillIcons = {
  'DSA': '🧩', 'System Design': '📐', 'C++': '⚡', 'Python': '🐍',
  'Java': '☕', 'JavaScript': '🟨', 'SQL': '🗃️', 'REST APIs': '🔗',
  'FastAPI': '⚡', 'Spring Boot': '🍃', 'Microservices': '🧱', 'API Design': '📡',
  'MongoDB': '🍃', 'Firebase': '🔥',
  'Gemini LLM': '✨', 'HuggingFace Transformers': '🤗', 'LangChain': '🔗',
  'LangGraph': '📊', 'TensorFlow': '🧠', 'PyTorch': '🔥',
  'React': '⚛️', 'Next.js': '▲', 'Tailwind CSS': '🎨', 'HTML5': '🌐',
  'CSS3': '🎭', 'Framer Motion': '🎬',
  'Docker': '🐳', 'Google Cloud Platform': '☁️', 'Azure': '🔷',
  'Git/GitHub': '🐙', 'Postman': '📮',
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openFolder, setOpenFolder] = useState(null);

  const openFinderWindow = (idx) => {
    setOpenFolder(idx);
  };

  const closeFinderWindow = () => {
    setOpenFolder(null);
  };

  return (
    <>
    <section className="skills" id="skills" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">// Tech Stack</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Double-click a folder to explore my toolkit.
          </p>
        </motion.div>

        {/* Desktop-style folder grid */}
        <div className="folders-desktop">
          {resumeData.skills.map((category, idx) => {
            const color = folderColors[idx % folderColors.length];

            return (
              <motion.div
                key={category.category}
                className="folder-wrapper"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <motion.button
                  className={`folder-icon ${openFolder === idx ? 'folder-open' : ''}`}
                  onDoubleClick={() => openFinderWindow(idx)}
                  onClick={() => openFinderWindow(idx)}
                  whileHover={{ scale: 1.08, y: -6 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    '--folder-color': color.base,
                    '--folder-light': color.light,
                    '--folder-gradient': color.gradient,
                  }}
                >
                  <div className="folder-tab" />
                  <div className="folder-body">
                    <span className="folder-emoji">{folderEmojis[idx]}</span>
                    <span className="folder-count">{category.items.length} items</span>
                  </div>
                  {/* Glow effect on hover */}
                  <div className="folder-glow" style={{ background: color.base }} />
                </motion.button>
                <span className="folder-label">{category.category}</span>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>

    {/* macOS Finder-style Window Overlay — portalled to body to escape stacking context */}
    {createPortal(
      <AnimatePresence>
        {openFolder !== null && (
          <motion.div
            className="finder-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeFinderWindow}
          >
            {/* Finder Window */}
            <motion.div
              className="finder-window"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                '--finder-color': folderColors[openFolder].base,
                '--finder-light': folderColors[openFolder].light,
                '--finder-gradient': folderColors[openFolder].gradient,
              }}
            >
              {/* Title bar */}
              <div className="finder-titlebar">
                <div className="finder-traffic-lights">
                  <button
                    className="finder-traffic-light finder-close"
                    onClick={closeFinderWindow}
                    aria-label="Close"
                  >
                    <X size={8} />
                  </button>
                  <span className="finder-traffic-light finder-minimize" />
                  <span className="finder-traffic-light finder-maximize" />
                </div>
                <div className="finder-title">
                  <span className="finder-title-icon">{folderEmojis[openFolder]}</span>
                  <span>{resumeData.skills[openFolder].category}</span>
                </div>
                <div className="finder-titlebar-spacer" />
              </div>

              {/* Toolbar */}
              <div className="finder-toolbar">
                <span className="finder-breadcrumb">
                  <span className="finder-breadcrumb-root">Skills</span>
                  <span className="finder-breadcrumb-sep">›</span>
                  <span className="finder-breadcrumb-current">
                    {resumeData.skills[openFolder].category}
                  </span>
                </span>
                <span className="finder-item-count">
                  {resumeData.skills[openFolder].items.length} items
                </span>
              </div>

              {/* Contents */}
              <div className="finder-contents">
                {resumeData.skills[openFolder].items.map((skill, i) => (
                  <motion.div
                    key={skill}
                    className="finder-skill-item"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <span className="finder-skill-icon">
                      {skillIcons[skill] || '📄'}
                    </span>
                    <div className="finder-skill-info">
                      <span className="finder-skill-name">{skill}</span>
                      <span className="finder-skill-type">Technology</span>
                    </div>
                    <div
                      className="finder-skill-bar"
                      style={{ '--bar-color': folderColors[openFolder].base }}
                    >
                      <motion.div
                        className="finder-skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.6, delay: i * 0.05 + 0.2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Status bar */}
              <div className="finder-statusbar">
                <span>{resumeData.skills[openFolder].items.length} items</span>
                <span className="finder-statusbar-tag" style={{ color: folderColors[openFolder].base }}>
                  {folderEmojis[openFolder]} {resumeData.skills[openFolder].category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  );
}
