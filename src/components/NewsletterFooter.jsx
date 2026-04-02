import React from 'react'
import { motion } from 'framer-motion'
import styles from './NewsletterFooter.module.css'

export default function NewsletterFooter() {
  return (
    <footer className={styles.footerWrapper}>
      <div className={`container ${styles.newsletter}`}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Subscribe to our newsletter
        </motion.h2>

        <motion.form 
          className={styles.form}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <input type="email" placeholder="Your email address" className={styles.input} />
          <button type="button" className={styles.button}>Subscribe Now</button>
        </motion.form>
      </div>

      <div className={`container ${styles.footerContent}`}>
        <div className={styles.logoCol}>
          <div className={styles.logo}>Studio.</div>
          <p className={styles.copyright}>© 2026 Studio. All rights reserved.</p>
        </div>

        <div className={styles.linksCol}>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Portfolio</a></li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
