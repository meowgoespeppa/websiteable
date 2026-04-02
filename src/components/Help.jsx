import React from 'react'
import { motion } from 'framer-motion'
import styles from './Help.module.css'

export default function Help() {
  return (
    <section className={styles.help}>
      <div className={`container ${styles.container}`}>
        <motion.h3 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          See how we help you progress
        </motion.h3>

        <div className={styles.imageGallery}>
          <motion.div 
            className={`${styles.imageWrapper} ${styles.imgLeft}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Office collaboration" />
            <div className={styles.redTriangle}></div>
          </motion.div>

          <motion.div 
            className={`${styles.imageWrapper} ${styles.imgRight}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Team meeting" />
            <div className={styles.greenCircle}></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
