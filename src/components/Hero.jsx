import React, { useRef } from 'react';
import { motion as Motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';

const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Motion.div
      ref={ref}
      className="hero-content"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <Motion.div
        className="hero-text"
        style={{ y }}
      >
        <Motion.h1 
          className="hero-title"
          variants={itemVariants}
        >
          <span className="greeting">Hello, I'm</span>
          <span className="name">Rohit Raj</span>
          <span className="title">Full Stack Developer</span>
        </Motion.h1>

        <Motion.p 
          className="hero-description"
          variants={itemVariants}
        >
          I create beautiful, functional, and user-centered digital experiences 
          that bring ideas to life through code and creativity.
        </Motion.p>

        <Motion.div 
          className="hero-buttons"
          variants={itemVariants}
        >
          <Motion.button
            className="btn btn-primary"
            onClick={scrollToContact}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(0,123,255,0.3)" }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            Get In Touch
          </Motion.button>
          
          <Motion.button
            className="btn btn-secondary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            View My Work
          </Motion.button>
        </Motion.div>

        <Motion.div 
          className="hero-stats"
          variants={itemVariants}
        >
          <div className="stat">
            <span className="stat-number">MERN</span>
            <span className="stat-label">Web development</span>
          </div>
          <div className="stat">
            <span className="stat-number">C++</span>
            <span className="stat-label">Problem solving</span>
          </div>
          <div className="stat">
            <span className="stat-number">SDE</span>
            <span className="stat-label">Entry-level focus</span>
          </div>
        </Motion.div>
      </Motion.div>

      <Motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <Motion.div
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ↓
        </Motion.div>
        <span>Scroll to explore</span>
      </Motion.div>
    </Motion.div>
  );
};

export default Hero;

