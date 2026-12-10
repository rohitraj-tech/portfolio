import React, { useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [filter, setFilter] = useState('all');

  const projects = [
    {id:1,title:'ResumeAI Prototype',description:'Interactive resume review UI with simulated authentication and analysis.',technologies:['HTML','CSS','JavaScript'],category:'web',githubUrl:'https://github.com/rohitraj-tech/AI---Resume',featured:true},
    {id:2,title:'TechFlow',description:'Responsive business landing page with mobile navigation and simulated contact form.',technologies:['HTML','CSS','JavaScript'],category:'web',githubUrl:'https://github.com/rohitraj-tech/Landing-page',featured:true},
    {id:3,title:'Algorithm Lab',description:'Academic C implementations of sorting, graph algorithms and backtracking.',technologies:['C','Algorithms'],category:'algorithms',githubUrl:'https://github.com/rohitraj-tech/DAA-for-VTU-Exam',featured:false}
  ];
  const categories = [{id:'all',label:'All Projects'},{id:'web',label:'Web Development'},{id:'algorithms',label:'Algorithms'}];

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
                      href={project.githubUrl} target="_blank" rel="noopener noreferrer"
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

