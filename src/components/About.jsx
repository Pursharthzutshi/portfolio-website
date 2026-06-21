import React from 'react';
import { Cpu, Server, Code } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Cpu size={32} color="var(--primary)" />,
      title: "AI Integration",
      description: "Building Gen AI workflows using MCP servers, RAG pipelines, and vector search to create smart applications."
    },
    {
      icon: <Code size={32} color="var(--secondary)" />,
      title: "Frontend Engineering",
      description: "Crafting beautiful, responsive, and performant user interfaces with ReactJS, NextJS, and TypeScript."
    },
    {
      icon: <Server size={32} color="#00F0FF" />,
      title: "Backend Architecture",
      description: "Designing robust APIs and database structures with NodeJS, Express, GraphQL, PostgreSQL, and MongoDB."
    }
  ];

  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 className="heading-lg">About <span className="text-gradient">Me</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem' }}>
            I am an AI-focused Full Stack Developer with around 1.5 years of experience building scalable web applications. 
            I specialize in bridging the gap between cutting-edge generative AI models and practical, user-centric software solutions.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {highlights.map((item, index) => (
            <div key={index} className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
