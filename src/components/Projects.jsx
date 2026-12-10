import React, { useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'web',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: '3D Portfolio Website',
      description: 'Interactive portfolio website built with Three.js and React. Features 3D animations, particle effects, and smooth transitions.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Three.js', 'Framer Motion', 'CSS3'],
      category: 'web',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Mobile Banking App',
      description: 'Cross-platform mobile banking application with secure authentication, transaction management, and real-time notifications.',
      image: '/api/placeholder/400/300',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'JWT'],
      category: 'mobile',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 4,
      title: 'AI Chat Assistant',
      description: 'Intelligent chat assistant powered by machine learning. Provides natural language processing and context-aware responses.',
      image: '/api/placeholder/400/300',
      technologies: ['Python', 'TensorFlow', 'Flask', 'OpenAI API'],
      category: 'ai',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Real-time Dashboard',
      description: 'Analytics dashboard with real-time data visualization, interactive charts, and customizable widgets for business intelligence.',
      image: '/api/placeholder/400/300',
      technologies: ['Vue.js', 'D3.js', 'WebSocket', 'Express'],
      category: 'web',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'ai', label: 'AI/ML' },
    { id: 'blockchain', label: 'Blockchain' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <Motion.section
      ref={ref}
      className="projects-section"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="container">
        <Motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">A showcase of my recent work</p>
        </Motion.div>

        <Motion.div className="project-filters" variants={itemVariants}>
          {categories.map((category) => (
            <Motion.button
              key={category.id}
              className={`filter-btn ${filter === category.id ? 'active' : ''}`}
              onClick={() => setFilter(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </Motion.button>
          ))}
        </Motion.div>

        <Motion.div 
          className="projects-grid"
          variants={containerVariants}
          key={filter}
        >
          {filteredProjects.map((project) => (
            <Motion.div
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="project-image">
                <div className="project-placeholder">
                  <span>{project.title}</span>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <Motion.a
                      href={project.liveUrl}
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span>Live Demo</span>
                    </Motion.a>
                    <Motion.a
                      href={project.githubUrl}
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span>GitHub</span>
                    </Motion.a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        <Motion.div 
          className="projects-cta"
          variants={itemVariants}
        >
          <p>Interested in working together?</p>
          <Motion.button
            className="btn btn-primary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Discuss Your Project
          </Motion.button>
        </Motion.div>
      </div>
    </Motion.section>
  );
};

export default Projects;

