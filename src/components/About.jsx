import React, { useRef } from 'react';
import { motion as Motion, useInView } from 'framer-motion';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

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

  const skills = ['React','JavaScript','Node.js','Express','MongoDB','C++'];
  const experiences = [
    {year:'Education',title:'Computer Science graduate',company:'Computer Science & Engineering',description:'Academic coursework and hands-on software projects.'},
    {year:'Projects',title:'Full-stack development',company:'Personal projects',description:'Building web applications and learning API design, authentication and testing.'},
    {year:'Current focus',title:'Entry-level software engineering',company:'Independent learning',description:'Data structures, algorithms and reliable software development.'}
  ];

  return (
    <Motion.section
      ref={ref}
      className="about-section"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="container">
        <Motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </Motion.div>

        <div className="about-content">
          <Motion.div className="about-text" variants={itemVariants}>
            <div className="about-intro">
              <h3>Hello! I'm a passionate developer</h3>
              <p>
                I'm a Computer Science graduate focused on full-stack development, backend engineering and problem solving.
              </p>
              <p>
                I enjoy exploring how applications work, from user interfaces to APIs and databases.
              </p>
            </div>

            
          </Motion.div>

          <Motion.div className="about-skills" variants={itemVariants}>
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <Motion.div
                  key={skill}
                  className="skill-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="skill-header">
                    <div className="skill-info">
                      
                      <span className="skill-name">{skill}</span>
                    </div>
                    
                  </div>
                  
                </Motion.div>
              ))}
            </div>
          </Motion.div>
        </div>

        <Motion.div className="experience-section" variants={itemVariants}>
          <h3>Learning & Project Experience</h3>
          <div className="timeline">
            {experiences.map((exp, index) => (
              <Motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <div className="timeline-year">{exp.year}</div>
                  <h4 className="timeline-title">{exp.title}</h4>
                  <div className="timeline-company">{exp.company}</div>
                  <p className="timeline-description">{exp.description}</p>
                </div>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </div>
    </Motion.section>
  );
};

export default About;