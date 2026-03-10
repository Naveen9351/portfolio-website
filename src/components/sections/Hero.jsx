import React, { useCallback, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { loadSlim } from "@tsparticles/slim";
import Particles from "@tsparticles/react";
import { MoveRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import styles from '../../styles/Hero.module.css';

// Import local assets
import lightImage from '../../assets/light.jpeg';
import darkImage from '../../assets/dark.jpeg';

const Hero = () => {
  const [currentTheme, setCurrentTheme] = useState(document.documentElement.getAttribute('data-theme') || 'light');

  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          setCurrentTheme(document.documentElement.getAttribute('data-theme'));
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const particlesOptions = {
    background: { color: { value: "transparent" } },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: { enable: true, mode: "repulse" },
        resize: true,
      },
      modes: {
        repulse: { distance: 150, duration: 0.4 },
      },
    },
    particles: {
      color: { value: "#6366f1" },
      links: {
        color: "#6366f1",
        distance: 150,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "bounce" },
        random: false,
        speed: 0.8,
        straight: false,
      },
      number: {
        density: { enable: true, area: 800 },
        value: 100,
      },
      opacity: { value: 0.2 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 2 } },
    },
    detectRetina: true,
  };

  return (
    <section className={styles.heroSection}>
      <div className={styles.particlesWrapper}>
        <Particles id="tsparticles" init={particlesInit} options={particlesOptions} className={styles.particles} />
      </div>

      <div className={`${styles.content} container`}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={styles.intro}
        >


          <h1 className={styles.name}>Naveen <span>Sharma</span></h1>

          <div className={styles.titleContainer}>
            <h2 className={styles.title}>
              <span className={styles.gradientText}>
                <Typewriter
                  words={['MERN Stack Developer', 'React Specialist', 'UI/UX Focused Engineer', 'Open Source Creator']}
                  loop={true}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </span>
            </h2>
          </div>

          <p className={styles.description}>
            Software Development Engineer with a passion for building high-performance, scalable web applications. Based in Pune, India.
          </p>

          <div className={styles.ctaGroup}>
            <MagneticButton onClick={scrollToProjects} className={styles.ctaPrimary}>
              View Projects 
            </MagneticButton>

            <MagneticButton
               as="a"
               href="/resume.pdf"
               download="Naveen_Sharma_Resume.pdf"
               className={styles.ctaSecondary}
            >
               Get Resume 
            </MagneticButton>
          </div>


          <div className={styles.socials}>
            <a href="https://github.com/Naveen9351" target="_blank" className={styles.socialIcon}><Github size={20} /></a>
            <a href="https://www.linkedin.com/in/naveensharma0/" target="_blank" className={styles.socialIcon}><Linkedin size={20} /></a>
            <a href="mailto:naveensdlp123@gmail.com" className={styles.socialIcon}><Mail size={20} /></a>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className={styles.visualContainer}
        >
          <div className={styles.imageWrapper}>
            <div className={styles.glowBg}></div>
            <div className={`${styles.profilePlaceholder} glass`}>
               <img
                 src={currentTheme === 'dark' ? darkImage : lightImage}
                 alt="Naveen Sharma"
                 key={currentTheme} // Force re-animation on theme change
               />
            </div>

            {/* Floating Tech Badges */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className={`${styles.floatingTech} ${styles.react}`}
            >
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
              <span>React</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
              className={`${styles.floatingTech} ${styles.node}`}
            >
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node" />
              <span>Node.js</span>
            </motion.div>

            <motion.div
              animate={{ x: [0, 15, 0], y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
              className={`${styles.floatingTech} ${styles.mongo}`}
            >
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="Mongo" />
              <span>MongoDB</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className={styles.scrollIndicator}
      >
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
