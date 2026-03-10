import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github, Code, CheckCircle } from 'lucide-react';
import styles from '../styles/ProjectDetails.module.css';
import { projectData } from '../data/projects';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const project = projectData.find(p => p.id === id);

  // Scroll to top when page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className={styles.errorPage}>
        <div className="container">
          <h1>Project Not Found</h1>
          <Link to="/" className={styles.backBtn}>Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={styles.detailsPage}
    >
      <div className="container">
        <div className={styles.header}>
          <Link to="/" className={styles.backBtn}>
            <ArrowLeft size={18} /> Back to Projects
          </Link>
          <h1 className={styles.title}>{project.title}</h1>
          <div className={styles.techStack}>
             {project.stack.map((t, idx) => (
               <span key={idx} className={styles.badge}>{t}</span>
             ))}
          </div>
        </div>

        <div className={`${styles.heroImage} glass`}>
          <img src={project.image || `https://placehold.co/1200x600/6366f1/ffffff?text=${project.title}`} alt={project.title} />
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.mainContent}>
            <section className={styles.section}>
              <h2>The Problem</h2>
              <p>{project.problem}</p>
            </section>

            <section className={styles.section}>
              <h2>The Solution</h2>
              <p>{project.solution}</p>
            </section>

            <section className={styles.section}>
              <h2>Key Features</h2>
              <ul className={styles.featureList}>
                {project.features?.map((f, idx) => (
                  <li key={idx}><CheckCircle size={18} /> {f}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className={styles.sidebar}>
            <div className={`${styles.sidebarCard} glass`}>
               <h3>Project Info</h3>
               <div className={styles.sidebarLinks}>
                  {project.demo && project.demo !== '#' && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`${styles.btnPrimary} bg-gradient-animate`}>
                      Try Live Demo <ExternalLink size={16} />
                    </a>
                  )}
                  {project.github && project.github !== '#' && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.btnSecondary}>
                      View Source <Github size={16} />
                    </a>
                  )}
               </div>
            </div>

            <div className={`${styles.sidebarCard} glass`}>
               <h3>Technical Architecture</h3>
               <p>{project.architecture}</p>
            </div>
          </aside>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetails;
