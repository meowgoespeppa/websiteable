import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import styles from './Intro.module.css'

export default function Intro() {
  return (
    <section className={styles.intro}>
      <div className={`container ${styles.container}`}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Tomorrow should be better than <span className="pill">today</span>
        </motion.h2>

        <motion.div 
          className={styles.rightContent}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className={styles.description}>
            We add a layer of fearless insights and makers to accelerate their progress in digital, comms and social research.
          </p>
          <a href="#" className={styles.readMore}>
            Read more <ArrowRight strokeWidth={1} width={36} height={36} className={styles.arrow} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
