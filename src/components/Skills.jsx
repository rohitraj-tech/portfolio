import React, { useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {title:'Frontend',skills:[{name:'React',icon:'⚛️'},{name:'JavaScript',icon:'🟨'},{name:'HTML',icon:'🌐'},{name:'CSS',icon:'🎨'},{name:'Tailwind CSS',icon:'🎯'}]},
    backend: {title:'Backend & databases',skills:[{name:'Node.js',icon:'🟢'},{name:'Express',icon:'🚀'},{name:'MongoDB',icon:'🍃'},{name:'MySQL',icon:'🐬'}]},
    tools: {title:'Tools & languages',skills:[{name:'Git',icon:'📦'},{name:'GitHub',icon:'🐙'},{name:'C++',icon:'⚙️'},{name:'C',icon:'🔧'},{name:'Postman',icon:'📮'}]}
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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
      className="skills-section"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="container">
        <Motion.div className="section-header" variants={itemVariants}>
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </Motion.div>

        <Motion.div className="skills-categories" variants={itemVariants}>
          {Object.keys(skillCategories).map((category) => (
            <Motion.button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {skillCategories[category].title}
            </Motion.button>
          ))}
        </Motion.div>

        <Motion.div 
          className="skills-content"
          variants={itemVariants}
          key={activeCategory}
        >
          <div className="skills-grid">
            {skillCategories[activeCategory].skills.map((skill, index) => (
              <Motion.div
                key={skill.name}
                className="skill-card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h4 className="skill-name">{skill.name}</h4>
                
              </Motion.div>
            ))}
          </div>
        </Motion.div>

        <Motion.div className="certifications-section" variants={itemVariants}>
          <h3>Certifications & Achievements</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <Motion.div
                key={cert.name}
                className="certification-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="cert-icon">{cert.icon}</div>
                <div className="cert-content">
                  <h4 className="cert-name">{cert.name}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <span className="cert-date">{cert.date}</span>
                </div>
              </Motion.div>
            ))}
          </div>
        </Motion.div>

        <Motion.div className="skills-stats" variants={itemVariants}>
          <div className="stat-item">
            <span className="stat-number">5+</span>
            <span className="stat-label">Years Coding</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">20+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100+</span>
            <span className="stat-label">Projects Built</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">Certifications</span>
          </div>
        </Motion.div>
      </div>
    </Motion.section>
  );
};

export default Skills;

