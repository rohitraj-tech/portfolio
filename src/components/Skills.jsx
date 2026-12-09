import React, { useRef, useState } from 'react';
import { motion as Motion, useInView } from 'framer-motion';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {
      title: 'Frontend Development',
      skills: [
        { name: 'React', level: 95, icon: '⚛️' },
        { name: 'JavaScript', level: 90, icon: '🟨' },
        { name: 'TypeScript', level: 85, icon: '🔷' },
        { name: 'HTML5', level: 95, icon: '🌐' },
        { name: 'CSS3', level: 90, icon: '🎨' },
        { name: 'Sass/SCSS', level: 85, icon: '💅' },
        { name: 'Tailwind CSS', level: 80, icon: '🎯' },
        { name: 'Three.js', level: 75, icon: '🎮' }
      ]
    },
    backend: {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 90, icon: '🟢' },
        { name: 'Python', level: 85, icon: '🐍' },
        { name: 'Express.js', level: 88, icon: '🚀' },
        { name: 'Django', level: 75, icon: '🎯' },
        { name: 'PostgreSQL', level: 80, icon: '🐘' },
        { name: 'MongoDB', level: 85, icon: '🍃' },
        { name: 'Redis', level: 70, icon: '🔴' },
        { name: 'GraphQL', level: 75, icon: '📊' }
      ]
    },
    tools: {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', level: 90, icon: '📦' },
        { name: 'Docker', level: 75, icon: '🐳' },
        { name: 'AWS', level: 70, icon: '☁️' },
        { name: 'Figma', level: 85, icon: '🎨' },
        { name: 'Webpack', level: 80, icon: '📦' },
        { name: 'Jest', level: 85, icon: '🧪' },
        { name: 'Cypress', level: 75, icon: '🌲' },
        { name: 'Linux', level: 80, icon: '🐧' }
      ]
    },
    mobile: {
      title: 'Mobile Development',
      skills: [
        { name: 'React Native', level: 85, icon: '📱' },
        { name: 'Flutter', level: 70, icon: '🦋' },
        { name: 'Expo', level: 80, icon: '⚡' },
        { name: 'Firebase', level: 75, icon: '🔥' },
        { name: 'App Store', level: 70, icon: '🍎' },
        { name: 'Google Play', level: 70, icon: '🤖' }
      ]
    }
  };

  const certifications = [
    {
      name: 'AWS Certified Developer',
      issuer: 'Amazon Web Services',
      date: '2023',
      icon: '☁️'
    },
    {
      name: 'React Developer Certification',
      issuer: 'Meta',
      date: '2022',
      icon: '⚛️'
    },
    {
      name: 'JavaScript Algorithms and Data Structures',
      issuer: 'freeCodeCamp',
      date: '2021',
      icon: '🟨'
    }
  ];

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
                <div className="skill-level">
                  <div className="skill-bar">
                    <Motion.div
                      className="skill-progress"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
                    />
                  </div>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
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

