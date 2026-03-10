import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Zap, Globe } from 'lucide-react';
import styles from '../../styles/About.module.css';

const About = () => {
  const experiences = [
    {
      title: "Software Development Engineer – I",
      company: "Provaantech Pvt Ltd",
      period: "Jan 2025 – Present",
      location: "Pune, MH",
      description: "Spearheading the development of high-performance MERN applications. Focused on building scalable architecture for enterprise-level B2B platforms."
    },
    {
      title: "Frontend Developer Intern",
      company: "Provaantech",
      period: "Oct 2024 – Dec 2024",
      location: "Pune",
      description: "Optimized application rendering performance and developed reusable component libraries using React and Atomic Design principles."
    },
    {
      title: "Frontend Developer Intern",
      company: "DCRYPT",
      period: "Aug 2024 – Oct 2024",
      location: "Remote",
      description: "Implemented modern dashboard interfaces with complex data visualization and real-time state management."
    }
  ];

  const expertise = [
    { icon: <Layers size={24} />, title: 'Scalable MERN', desc: 'Expert in architecting full-stack applications with Node.js and MongoDB.' },
    { icon: <Zap size={24} />, title: 'Real-time Apps', desc: 'Integrating WebRTC and Socket.io for low-latency interactive experiences.' },
    { icon: <ShieldCheck size={24} />, title: 'Performance', desc: 'Deep understanding of React rendering cycles and server-side optimization.' },
    { icon: <Globe size={24} />, title: 'Cloud Basics', desc: 'Deployment and basic management on AWS, Vercel, and modern CI/CD pipelines.' }
  ];

  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className={styles.bioArea}
          >
            <div className={styles.tag}>About Me</div>
            <h2 className={styles.title}>Software Development <span>Engineer</span></h2>
            <p className={styles.bioText}>
              I'm <span className={styles.highlight}>Naveen Sharma</span>, a results-driven MERN Stack developer with over a year of professional experience in crafting high-impact digital products. 
            </p>
            <p className={styles.bioText}>
              My specialty lies in creating robust, reusable component libraries and architecting complex B2B platforms that solve real-world business challenges. I'm passionate about clean code, performance, and building seamless user experiences.
            </p>

            <div className={styles.expertiseGrid}>
              {expertise.map((item, idx) => (
                <div key={idx} className={styles.expertiseItem}>
                   <div className={styles.icon}>{item.icon}</div>
                   <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className={styles.timelineArea}
          >
            <h3 className={styles.timelineTitle}>The Journey</h3>
            <div className={styles.timeline}>
              {experiences.map((exp, index) => (
                <div key={index} className={styles.timelineItem}>
                  <div className={styles.dot}></div>
                  <div className={styles.card}>
                    <span className={styles.date}>{exp.period}</span>
                    <h4 className={styles.role}>{exp.title}</h4>
                    <p className={styles.company}>{exp.company} • {exp.location}</p>
                    <p className={styles.details}>{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
