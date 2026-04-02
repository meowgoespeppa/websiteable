import React from 'react'
import { motion } from 'framer-motion'
import styles from './Hero.module.css'

export default function Hero() {
  const avatars = [
    'https://i.pravatar.cc/150?img=32',
    'https://i.pravatar.cc/150?img=12',
    'https://i.pravatar.cc/150?img=5',
    'https://i.pravatar.cc/150?img=47',
    'https://i.pravatar.cc/150?img=25',
  ]

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          The thinkers and doers were changing <span className="pill">Status Quo</span> with
        </motion.h1>

        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          strategists, designers communicators, researchers. Together, progress only happens when you refuse to play things safe.
        </motion.p>

        <motion.button 
          className={styles.cta}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Talk to us
        </motion.button>

        <motion.div 
          className={styles.avatarGallery}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {avatars.map((src, i) => (
            <img key={i} src={src} alt="Team member" className={styles.avatar} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
