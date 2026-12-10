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

  const skills = [
    { name: 'React', level: 90, icon: '⚛️' },
    { name: 'JavaScript', level: 95, icon: '🟨' },
    { name: 'Node.js', level: 85, icon: '🟢' },
    { name: 'Python', level: 80, icon: '🐍' },
    { name: 'Three.js', level: 75, icon: '🎮' },
    { name: 'CSS3', level: 90, icon: '🎨' },
    { name: 'HTML', level: 95, icon: '🌐' },
    { name: 'C', level: 85, icon: '⚙️' },
    { name: 'C++', level: 80, icon: '🔧' }
  ];

  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Full Stack Developer',
      company: 'Tech Company',
      description: 'Leading development of scalable web applications and mentoring junior developers.'
    },
    {
      year: '2021 - 2023',
      title: 'Full Stack Developer',
      company: 'Startup Inc',
      description: 'Developed full-stack applications using React, Node.js, and modern web technologies.'
    },
    {
      year: '2020 - 2021',
      title: 'Frontend Developer',
      company: 'Digital Agency',
      description: 'Created responsive and interactive user interfaces for various client projects.'
    }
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
                I'm a creative and detail-oriented full-stack developer with over 3 years of experience 
                building digital experiences that are both beautiful and functional. I specialize in 
                modern web technologies and have a passion for creating interactive 3D experiences.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or working on personal creative projects. I believe in continuous learning and 
                staying up-to-date with the latest industry trends.
              </p>
            </div>

            <Motion.div className="about-stats" variants={itemVariants}>
              <div className="stat-item">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">20+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
            </Motion.div>
          </Motion.div>

          <Motion.div className="about-skills" variants={itemVariants}>
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <Motion.div
                  key={skill.name}
                  className="skill-item"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="skill-header">
                    <div className="skill-info">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <Motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                    />
                  </div>
                </Motion.div>
              ))}
            </div>
          </Motion.div>
        </div>

        <Motion.div className="experience-section" variants={itemVariants}>
          <h3>Professional Experience</h3>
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