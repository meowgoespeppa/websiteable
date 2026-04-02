import React from 'react'
import styles from './Header.module.css'
import { motion } from 'framer-motion'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerInner}`}>
        <motion.div 
          className={styles.logo}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Studio.
        </motion.div>
        
        <motion.nav 
          className={styles.nav}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Portfolio</a>
        </motion.nav>
      </div>
    </header>
  )
}
