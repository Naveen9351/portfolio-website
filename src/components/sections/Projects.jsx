import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Terminal, Star, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/Projects.module.css';
import { projectData } from '../../data/projects';

const ProjectCard = ({ project, index }) => {
  const navigate = useNavigate();
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`${styles.projectCard} glass`}
    >
      <div className={styles.imageWrapper}>
        <img src={project.image || `https://placehold.co/600x400/6366f1/ffffff?text=${project.title}`} alt={project.title} />
        <div className={styles.overlay}>
          <div className={styles.overlayLinks}>
            {project.github && project.github !== '#' && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
                <Github size={20} />
              </a>
            )}
            {project.demo && project.demo !== '#' && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
      
      <div className={styles.projectInfo}>
        <div className={styles.techStack}>
          {project.stack.map((tech, idx) => (
            <span key={idx} className={styles.badge}>{tech}</span>
          ))}
        </div>
        <h3 className={styles.projectTitle}>{project.title}</h3>
        <p className={styles.projectDesc}>{project.description}</p>
        
        <div className={styles.cardActions}>
          <motion.button
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={() => navigate(`/project/${project.id}`)}
             className={styles.viewDetails}
          >
            Case Study <Terminal size={14} />
          </motion.button>
          
          <div className={styles.repoLinks}>
            {project.github && project.github !== '#' && (
              <a href={project.github} target="_blank" className={styles.actionBtn}>
                {project.beGithub ? 'FE' : 'Repo'}
              </a>
            )}
             {project.beGithub && project.beGithub !== '#' && (
              <a href={project.beGithub} target="_blank" className={styles.actionBtn}>
                BE
              </a>
            )}
            {project.demo && project.demo !== '#' && (
              <a href={project.demo} target="_blank" className={styles.actionBtn} style={{background: 'var(--primary)', color: 'white'}}>
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const openSource = {
    name: "Naveen UI",
    repoName: "naveen-ui",
    description: "A reusable React component library designed for high-performance and scalable UI development. Published to npm with interactive documentation.",
    npmLink: "https://www.npmjs.com/package/naveen-ui",
    docLink: "https://docs-naveen-ui.vercel.app/",
    githubLink: "https://github.com/Naveen9351/naveen-ui",
    docsGithub: "https://github.com/Naveen9351/Docs_naveen-ui"
  };

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className="container">
        
        {/* Open Source Highlight */}
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className={`${styles.osContainer} glass`}
        >
          <div className={styles.osGrid}>
            <div className={styles.osContent}>
              <div className={styles.tagLine}>Featured Open Source</div>
              <h2 className={styles.osTitle}>{openSource.name}</h2>
              <p className={styles.osDesc}>{openSource.description}</p>
              
              <div className={styles.osStats}>
                 <div className={styles.stat}>
                    <Star size={18} fill="var(--primary)" /> <span>40+ Stars</span>
                 </div>
                 <div className={styles.stat}>
                    <Package size={18} /> <span>{openSource.repoName}</span>
                 </div>
              </div>

              <div className={styles.osActions}>
                <motion.a whileHover={{ scale: 1.05 }} href={openSource.docLink} target="_blank" className={`${styles.osBtnPrimary} bg-gradient-animate`}>
                   Live Docs
                </motion.a>
                <motion.a whileHover={{ scale: 1.05 }} href={openSource.githubLink} target="_blank" className={styles.osBtnSecondary}>
                   Library Repo
                </motion.a>
                <motion.a whileHover={{ scale: 1.05 }} href={openSource.docsGithub} target="_blank" className={styles.osBtnSecondary}>
                   Docs Repo
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className={styles.header}
        >
          <h2 className={styles.sectionTitle}>Featured <span>Projects</span></h2>
          <div className={styles.underline}></div>
          <p className={styles.description}>
            A curated list of my technical work, showcasing full-stack capabilities and architectural expertise.
          </p>
        </motion.div>

        <div className={styles.projectsGrid}>
          {projectData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
