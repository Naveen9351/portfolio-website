import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';
import styles from '../../styles/Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Constructing the mailto link for a total frontend solution
    const subject = `Portfolio Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    
    window.location.href = `mailto:naveensdlp123@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    
    alert("This will open your default email client to send the message. Thank you!");
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.header}
        >
          <h2 className={styles.sectionTitle}>Get In <span>Touch</span></h2>
          <div className={styles.underline}></div>
          <p className={styles.description}>
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className={styles.contactContent}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={styles.contactInfo}
          >
            <div className={`${styles.infoCard} glass`}>
              <div className={styles.iconCircle}>
                <Mail size={24} />
              </div>
              <div className={styles.infoText}>
                <h4>Email</h4>
                <p>naveensdlp123@gmail.com</p>
              </div>
            </div>

            <div className={`${styles.infoCard} glass`}>
              <div className={styles.iconCircle}>
                <Phone size={24} />
              </div>
              <div className={styles.infoText}>
                <h4>Phone</h4>
                <p>+91 9351862675</p>
              </div>
            </div>

            <div className={styles.socialButtons}>
              <motion.a 
                whileHover={{ y: -5 }} 
                href="https://github.com/Naveen9351" 
                target="_blank" 
                className={`${styles.socialLink} glass`}
              >
                <Github size={24} />
              </motion.a>
              <motion.a 
                whileHover={{ y: -5 }} 
                href="https://www.linkedin.com/in/naveensharma0/" 
                target="_blank" 
                className={`${styles.socialLink} glass`}
              >
                <Linkedin size={24} />
              </motion.a>
            </div>
          </motion.div>

          <motion.form
             onSubmit={handleSubmit}
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className={`${styles.contactForm} glass`}
          >
            <div className={styles.inputGroup}>
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="Naveen Sharma" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                placeholder="naveen@example.com" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                placeholder="Tell me about your project..." 
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className={`${styles.submitBtn} bg-gradient-animate`}
            >
              Send Message <Send size={18} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
