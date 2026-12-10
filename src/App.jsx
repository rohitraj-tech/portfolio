import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
const HeroScene = lazy(() => import('./components/HeroScene'));
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <Navigation 
        activeSection={activeSection} 
        scrollToSection={scrollToSection} 
      />
      
      <main>
        {/* Hero Section with 3D Background */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <Hero />
          </div>
          <div className="hero-3d">
            <Suspense fallback={null}><HeroScene /></Suspense>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <About />
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <Projects />
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <Skills />
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <Contact />
        </section>
      </main>
    </div>
  );
}

export default App;