import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, User, Briefcase, Mail, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CommandMenu.module.css';

const CommandMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const commands = [
    { name: 'Go to Home', icon: <Home size={18} />, action: () => { navigate('/'); setIsOpen(false); } },
    { name: 'About Me', icon: <User size={18} />, action: () => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); } },
    { name: 'View Projects', icon: <Briefcase size={18} />, action: () => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); } },
    { name: 'Contact Naveen', icon: <Mail size={18} />, action: () => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); setIsOpen(false); } },
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.overlay} onClick={() => setIsOpen(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`${styles.menu} glass`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.searchWrapper}>
              <Search size={20} className={styles.searchIcon} />
              <input
                autoFocus
                type="text"
                placeholder="Type a command or search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className={styles.escBadge}>ESC</div>
            </div>

            <div className={styles.results}>
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, idx) => (
                  <div key={idx} className={styles.commandItem} onClick={cmd.action}>
                    {cmd.icon}
                    <span>{cmd.name}</span>
                  </div>
                ))
              ) : (
                <div className={styles.noResults}>No commands found.</div>
              )}
            </div>

            <div className={styles.footer}>
              <span>Tip: Use <b>Ctrl + K</b> to open this menu anywhere.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandMenu;
