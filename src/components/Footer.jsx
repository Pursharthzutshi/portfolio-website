import React from 'react';
import { Mail, Phone, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#050505', paddingTop: '4rem', paddingBottom: '2rem', borderTop: '1px solid var(--surface-border)', position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          <div>
            <a href="#" style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-heading)', display: 'inline-block', marginBottom: '1rem' }}>
              P<span className="text-gradient">Z.</span>
            </a>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', maxWidth: '300px' }}>
              AI-focused Full Stack Developer building scalable web applications and integrating generative AI workflows.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li>
                <a href="mailto:13phz@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }} className="hover-text-primary">
                  <Mail size={18} /> 13phz@gmail.com
                </a>
              </li>

              <li>
                <a href="tel:+918260569922" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }} className="hover-text-primary">
                  <Phone size={18} /> +91 8260569922
                </a>
              </li>
              <li style={{ color: 'var(--text-muted)' }}>
                Amritsar, India
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Social</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://github.com/Pursharthzutshi" target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '0.75rem', borderRadius: '50%', display: 'flex' }}>
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/pursharth-zutshi-06b755281/" target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '0.75rem', borderRadius: '50%', display: 'flex' }}>
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '2rem', borderTop: '1px solid var(--surface-border)', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} Pursharth Zutshi. All rights reserved.
          </p>

          <button onClick={scrollToTop} style={{
            background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)',
            color: 'white', width: '40px', height: '40px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'var(--transition)'
          }} className="hover-bg-primary">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>

      <style>{`
        .hover-text-primary:hover { color: var(--primary) !important; }
        .hover-bg-primary:hover { background: var(--primary) !important; border-color: var(--primary) !important; }
      `}</style>
    </footer>
  );
};

export default Footer;
