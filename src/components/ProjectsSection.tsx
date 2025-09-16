import React from 'react';
import './ProjectsSection.css';

const projects = [
  {
    title: 'Beauty Salon Website',
    description: 'A modern, responsive website for a local beauty salon, featuring online booking and service showcase.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    live: '#',
    github: '#',
    image: 'https://via.placeholder.com/300x180?text=Project+1',
  },
  {
    title: 'Product Dashboard',
    description: 'A dashboard for managing beauty products, with analytics and inventory tracking.',
    tech: ['React', 'Firebase', 'Chart.js'],
    live: '#',
    github: '#',
    image: 'https://via.placeholder.com/300x180?text=Project+2',
  },
  {
    title: 'Donation Website (In Progress)',
    description: 'A platform to help organizations and individuals collect donations online. Features secure payment integration and campaign management. Currently under development.',
    tech: ['React', 'TypeScript', 'Node.js'],
    live: '#',
    github: '#',
    image: 'https://via.placeholder.com/300x180?text=Donation+Website',
  },
];

const ProjectsSection: React.FC = () => (
  <section className="projects" id="projects">
    <h2 className="projects-title">Featured Projects</h2>
    <div className="projects-list">
      {projects.map((project) => (
        <div className="project-card" key={project.title}>
          <img src={project.image} alt={project.title} className="project-img" />
          <h3 className="project-name">{project.title}</h3>
          <p className="project-desc">{project.description}</p>
          <div className="project-tech">
            {project.tech.map((tech) => (
              <span className="project-badge" key={tech}>{tech}</span>
            ))}
          </div>
          <div className="project-links">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">Live Demo</a>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">GitHub</a>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ProjectsSection;
