import React from 'react';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="section" style={{ position: 'relative' }}>
      <div className="bg-glow-alt" style={{ top: '20%', right: '-20%', left: 'auto' }}></div>
      <div className="container">
        <h2 className="heading-lg">Work <span className="text-gradient">Experience</span></h2>
        
        <div style={{ marginTop: '3rem', position: 'relative' }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', left: '15px', top: 0, bottom: 0, width: '2px', background: 'var(--surface-border)' }}></div>
          
          <div style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '3rem' }}>
            {/* Timeline dot */}
            <div style={{ 
              position: 'absolute', left: 0, top: '5px', width: '32px', height: '32px', 
              background: 'var(--surface-color)', border: '2px solid var(--primary)', 
              borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Briefcase size={14} color="var(--primary)" />
            </div>
            
            <div className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Software Engineering</h3>
                  <p style={{ color: 'var(--primary)', fontSize: '1.1rem', fontWeight: 500 }}>METIS TECHNOLOGIES (RECORDBAY)</p>
                </div>
                <span className="tag" style={{ background: 'rgba(255,94,58,0.1)', color: 'var(--primary)', border: '1px solid rgba(255,94,58,0.2)' }}>
                  Mar 2024 - Jul 2025
                </span>
              </div>
              
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-muted)' }}>
                <li style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                  <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                  Contributed to Varycon, a CMS-MS platform, improving maintainability and component efficiency of core modules by optimizing component structure and data flow.
                </li>
                <li style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                  <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                  Developed and optimized backend-integrated modules with efficient API communication, improving application responsiveness and reducing redundant network requests.
                </li>
                <li style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                  <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                  Designed and implemented a two-phase JavaScript automation system for Henkel's DAM, significantly reducing manual effort and improving operational efficiency.
                </li>
                <li style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                  <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                  Wrote dynamic GraphQL queries and integrated REST APIs to streamline data fetching, reduce redundant network calls, and increase data delivery speed.
                </li>
                <li style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                  <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                  Architected a dynamic, interactive SVG-based spot map with real-time updates using JavaScript, enhancing data visualization and user engagement.
                </li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Experience;
