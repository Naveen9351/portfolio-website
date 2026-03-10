import React from 'react';
import styles from '../../styles/Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.logoArea}>
             <h3 className={styles.logo}>Naveen <span>Sharma</span></h3>
             <p className={styles.tagline}>Building the future of the web, one component at a time.</p>
          </div>
          <div className={styles.copyrightArea}>
             <p>&copy; {new Date().getFullYear()} Naveen Sharma. All rights reserved.</p>
            
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
