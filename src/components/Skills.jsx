import React, { useState } from 'react';
import { BrainCircuit, Layout, Database, Wrench, Terminal, Code2, Globe, Cpu, Layers, Server, Smartphone } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);

  const categories = [
    {
      id: "gen-ai",
      title: "Generative AI",
      subtitle: "Intelligent Systems & LLMs",
      icon: <BrainCircuit size={28} />,
      color: "#FF5E3A",
      bg: "rgba(255, 94, 58, 0.1)",
      skills: [
        { name: "RAG Pipelines", icon: <Layers size={18} /> },
        { name: "MCP Servers", icon: <Terminal size={18} /> },
        { name: "Vector Search", icon: <Database size={18} /> },
        { name: "LangChain.js", icon: <Code2 size={18} /> },
        { name: "OpenAI", icon: <Cpu size={18} /> },
        { name: "Gemini", icon: <BrainCircuit size={18} /> }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      subtitle: "Interfaces & Experiences",
      icon: <Layout size={28} />,
      color: "#3A86FF",
      bg: "rgba(58, 134, 255, 0.1)",
      skills: [
        { name: "ReactJS", icon: <Code2 size={18} /> },
        { name: "Next.js", icon: <Globe size={18} /> },
        { name: "TypeScript", icon: <Terminal size={18} /> },
        { name: "Storybook", icon: <Layers size={18} /> },
        { name: "HTML/CSS", icon: <Layout size={18} /> }
      ]
    },
    {
      id: "backend",
      title: "Backend & DB",
      subtitle: "Architecture & Data",
      icon: <Server size={28} />,
      color: "#00F0FF",
      bg: "rgba(0, 240, 255, 0.1)",
      skills: [
        { name: "Node.js", icon: <Terminal size={18} /> },
        { name: "Express", icon: <Server size={18} /> },
        { name: "GraphQL", icon: <Globe size={18} /> },
        { name: "PostgreSQL", icon: <Database size={18} /> },
        { name: "MongoDB", icon: <Database size={18} /> },
        { name: "REST APIs", icon: <Code2 size={18} /> }
      ]
    },
    {
      id: "tools",
      title: "Tools & Deploy",
      subtitle: "DevOps & Infrastructure",
      icon: <Wrench size={28} />,
      color: "#FF8A00",
      bg: "rgba(255, 138, 0, 0.1)",
      skills: [
        { name: "Docker", icon: <Layers size={18} /> },
        { name: "AWS", icon: <Server size={18} /> },
        { name: "GCP", icon: <Globe size={18} /> },
        { name: "GitLab", icon: <Terminal size={18} /> },
        { name: "Vercel", icon: <Cpu size={18} /> },
        { name: "Mobile Deploy", icon: <Smartphone size={18} /> }
      ]
    }
  ];

  return (
    <section id="skills" className="section" style={{ position: 'relative', background: '#050505' }}>
      <div className="bg-glow" style={{ top: '10%', left: '-10%' }}></div>
      <div className="bg-glow-alt" style={{ bottom: '10%', right: '-10%' }}></div>
      
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">Technical <span className="text-gradient">Arsenal</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            A comprehensive suite of modern technologies I use to architect robust, scalable, and AI-driven applications.
          </p>
        </div>
        
        <div className="skills-layout">
          {/* Categories Sidebar */}
          <div className="skills-sidebar">
            {categories.map((cat, index) => {
              const isActive = activeTab === index;
              return (
                <button 
                  key={cat.id}
                  onClick={() => setActiveTab(index)}
                  className={`skill-category-btn ${isActive ? 'active' : ''}`}
                  style={{
                    '--accent': cat.color,
                    '--accent-bg': cat.bg
                  }}
                >
                  <div className="skill-category-icon">
                    {cat.icon}
                  </div>
                  <div className="skill-category-text">
                    <h4 style={{ fontSize: '1.2rem', margin: 0, color: isActive ? '#fff' : 'var(--text-main)', transition: 'var(--transition)' }}>{cat.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{cat.subtitle}</p>
                  </div>
                  {isActive && (
                    <div className="active-indicator" style={{ background: cat.color }}></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Skills Grid Area */}
          <div className="skills-content glass-card" style={{ position: 'relative', minHeight: '400px', padding: '3rem', borderTop: `4px solid ${categories[activeTab].color}` }}>
            <div className="skills-content-header" style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ color: categories[activeTab].color }}>
                {categories[activeTab].icon}
              </div>
              <h3 style={{ fontSize: '1.8rem', margin: 0 }}>{categories[activeTab].title}</h3>
            </div>
            
            <div className="skills-grid" key={activeTab}>
              {categories[activeTab].skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="skill-item animate-fade-slide"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="skill-item-icon" style={{ color: categories[activeTab].color }}>
                    {skill.icon}
                  </div>
                  <span className="skill-item-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .skills-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        
        @media (min-width: 992px) {
          .skills-layout {
            grid-template-columns: 350px 1fr;
            align-items: start;
          }
        }

        .skills-sidebar {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .skill-category-btn {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--surface-border);
          border-radius: var(--radius);
          padding: 1.5rem;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          text-align: left;
          position: relative;
          overflow: hidden;
        }

        .skill-category-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateX(5px);
        }

        .skill-category-btn.active {
          background: var(--accent-bg);
          border-color: var(--accent);
          transform: translateX(10px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .skill-category-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-muted);
          transition: var(--transition);
          flex-shrink: 0;
        }

        .skill-category-btn.active .skill-category-icon {
          background: var(--accent);
          color: white;
          box-shadow: 0 0 20px var(--accent-bg);
        }

        .active-indicator {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 4px;
          border-radius: 4px 0 0 4px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 1.2rem;
        }

        .skill-item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--surface-border);
          border-radius: 12px;
          padding: 1.5rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          text-align: center;
          transition: var(--transition);
          cursor: default;
        }

        .skill-item:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }

        .skill-item-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .skill-item:hover .skill-item-icon {
          transform: scale(1.1);
        }

        .skill-item-name {
          font-weight: 500;
          font-size: 0.95rem;
          color: var(--text-main);
        }

        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-slide {
          animation: fadeSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Skills;
