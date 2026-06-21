import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div className="bg-glow"></div>
      <div className="bg-glow-alt"></div>
      
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem', alignItems: 'center' }} className="hero-grid">
          
          <div style={{ zIndex: 1 }}>
            <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem', display: 'block' }}>
              Full Stack AI Developer
            </span>
            <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>
              Hi, I'm <br />
              <span className="text-gradient">Pursharth Zutshi</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '600px' }}>
              I build scalable web applications and integrate generative AI workflows using modern tools like ReactJS, NodeJS, and RAG pipelines.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="btn btn-primary">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="https://github.com/Pursharthzutshi" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.875rem' }}>
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/pursharth-zutshi-06b755281/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.875rem' }}>
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: '400px', 
              aspectRatio: '1', 
              borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', 
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              padding: '4px',
              animation: 'morph 8s ease-in-out infinite'
            }}>
              <img 
                src="/images/profile-photo.png" 
                alt="Pursharth Zutshi" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover', 
                  borderRadius: 'inherit' 
                }} 
              />
            </div>
          </div>
          
        </div>
      </div>
      
      <style>{`
        @media (min-width: 992px) {
          .hero-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @keyframes morph {
          0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          50% { border-radius: 70% 30% 30% 70% / 70% 70% 30% 30%; }
          100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
