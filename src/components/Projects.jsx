import React from 'react';
import { ExternalLink, LayoutDashboard, FileText, Users, Smartphone, ShoppingBag, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Repo Analyzer Dashboard",
      description: "AI-powered GitHub Repository Analyzer Dashboard visualizing code architecture, file structures, and repository insights. Features a RAG-based AI assistant for semantic search and codebase Q&A.",
      tech: ["NextJS", "RAG", "Postgres", "LangChain", "OpenRouter"],
      link: "https://github-repository-analyzer-dashboar-azure.vercel.app/",
      icon: <LayoutDashboard size={80} className="project-thumbnail-icon" color="var(--primary)" />,
      bg: "linear-gradient(135deg, rgba(255, 94, 58, 0.1) 0%, rgba(255, 94, 58, 0.01) 100%)"
    },
    {
      title: "BlogStudio",
      description: "Implemented a Retrieval-Augmented Generation (RAG) pipeline for context-aware AI blog querying. Built server-side rendering workflows to improve backend performance.",
      tech: ["NextJS", "TypeScript", "MCP", "RAG", "MongoDB"],
      link: "https://blog-website-swart-theta.vercel.app/AllBlogsPage",
      icon: <FileText size={80} className="project-thumbnail-icon" color="var(--secondary)" />,
      bg: "linear-gradient(135deg, rgba(58, 134, 255, 0.1) 0%, rgba(58, 134, 255, 0.01) 100%)"
    },
    {
      title: "Admin Management Dashboard",
      description: "Full-stack employee management dashboard using React, Apollo Client/Server, and GraphQL. Integrated JWT-based role authentication and embedded authorization flow.",
      tech: ["ReactJS", "TypeScript", "GraphQL", "Apollo"],
      link: "https://employee-managment-dashboard-client.vercel.app/",
      icon: <Users size={80} className="project-thumbnail-icon" color="#00F0FF" />,
      bg: "linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(0, 240, 255, 0.01) 100%)"
    },
    {
      title: "TapTapCreate Apps",
      description: "Created and deployed AI-powered mobile applications including AI Notes, Money Manager, and To-Do List on major app stores. Enabled RevenueCat for subscriptions.",
      tech: ["React Native", "Express", "Gen AI", "Revenue Cat", "GCP"],
      link: null,
      icon: <Smartphone size={80} className="project-thumbnail-icon" color="#FF8A00" />,
      bg: "linear-gradient(135deg, rgba(255, 138, 0, 0.1) 0%, rgba(255, 138, 0, 0.01) 100%)"
    },
    {
      title: "Food Ordering Website",
      description: "Built a full-stack food ordering platform supporting complete e-commerce flow. Configured Razorpay payment gateway with HMAC SHA-256 verification.",
      tech: ["ReactJS", "ExpressJS", "MySQL", "Razorpay"],
      link: null,
      icon: <ShoppingBag size={80} className="project-thumbnail-icon" color="#9D4EDD" />,
      bg: "linear-gradient(135deg, rgba(157, 78, 221, 0.1) 0%, rgba(157, 78, 221, 0.01) 100%)"
    }
  ];

  return (
    <section id="projects" className="section" style={{ background: 'rgba(26, 27, 30, 0.3)' }}>
      <div className="container">
        <h2 className="heading-lg" style={{ textAlign: 'center' }}>Featured <span className="text-gradient-alt">Projects</span></h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginTop: '4rem' }}>
          {projects.map((project, index) => (
            <div key={index} className="glass-card project-card">
              <div className="project-thumbnail" style={{ background: project.bg }}>
                {project.icon}
              </div>
              
              <div className="project-content">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>
                  {project.title}
                </h3>
                
                <p style={{ color: 'var(--text-muted)', flexGrow: 1, marginBottom: '2rem', lineHeight: 1.6 }}>
                  {project.description}
                </p>
                
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {project.tech.map((t, i) => (
                    <span key={i} style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--surface-border)', color: 'var(--text-main)', borderRadius: '15px' }}>
                      {t}
                    </span>
                  ))}
                </div>
                
                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--surface-border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500, color: 'var(--text-main)' }} className="hover-text-primary">
                      View Project
                    </a>
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Private / Store</span>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-link-btn">
                      <ArrowUpRight size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .hover-text-primary:hover { color: var(--primary) !important; }
      `}</style>
    </section>
  );
};

export default Projects;
