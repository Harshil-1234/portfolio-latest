import { Github, Linkedin, Twitter, Heart } from 'lucide-react';
import resumeData from '../data/resumeData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          © {year} {resumeData.personal.name}. Built with{' '}
          <Heart size={14} className="heart" fill="currentColor" style={{ display: 'inline', verticalAlign: '-2px', color: '#ec4899' }} />{' '}
          and React
        </p>

        <div className="footer-links">
          <a
            href={resumeData.social.github}
            className="footer-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={resumeData.social.linkedin}
            className="footer-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={resumeData.social.twitter}
            className="footer-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
