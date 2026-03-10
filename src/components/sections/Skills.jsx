import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { TabletSmartphone, Network, Workflow, Cpu } from 'lucide-react';
import styles from '../../styles/Skills.module.css';

const Skills = () => {
  const categories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "TailwindCSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
        { name: "Responsive Design", iconComponent: <TabletSmartphone size={40} /> }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
        { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg" }
      ]
    },
    {
       title: "Programming",
       skills: [
          { name: "Data Structures", iconComponent: <Network size={40} /> },
          { name: "Algorithms", iconComponent: <Workflow size={40} /> },
          { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
          { name: "OOP", iconComponent: <Cpu size={40} /> }
       ]
    },
    {
       title: "Tools",
       skills: [
          { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
          { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
          { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
          { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
          { name: "npm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
          { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" }
       ]
    }
  ];

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.header}
        >
          <h2 className={styles.sectionTitle}>Technical <span>Skills</span></h2>
          <div className={styles.underline}></div>
          <p className={styles.description}>
            With <b>1+ year of professional experience</b> building scalable products, I've mastered a diverse range of modern tools and frameworks.
          </p>

        </motion.div>

        <div className={styles.skillsContainer}>
          {categories.map((cat, idx) => (
            <div key={idx} className={styles.category}>
              <h3 className={styles.categoryTitle}>{cat.title}</h3>
              <div className={styles.skillGrid}>
                {cat.skills.map((skill, index) => (
                  <Tilt
                    key={index}
                    glareEnable={true}
                    glareMaxOpacity={0.45}
                    glareColor="#6366f1"
                    glareBorderRadius="12px"
                    scale={1.05}
                    transitionSpeed={450}
                    className={styles.tiltCard}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className={`${styles.skillCard} glass`}
                    >
                      <div className={styles.iconWrapper}>
                        {skill.iconComponent ? (
                          <div className={styles.lucideIcon}>{skill.iconComponent}</div>
                        ) : (
                          <img src={skill.icon} alt={skill.name} />
                        )}
                      </div>
                      <p className={styles.skillName}>{skill.name}</p>
                      <div className={styles.glowEffect}></div>
                    </motion.div>
                  </Tilt>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
