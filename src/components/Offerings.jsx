import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import styles from './Offerings.module.css'

export default function Offerings() {
  const offerings = [
    "Collaborative & partnership",
    "We talk about our weight",
    "Piloting digital confidence"
  ]

  return (
    <section className={styles.offerings}>
      <div className={`container ${styles.container}`}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What we can offer you!
        </motion.h2>

        <div className={styles.list}>
          {offerings.map((item, index) => (
            <motion.div 
              className={styles.item}
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <span className={styles.itemText}>{item}</span>
              <div className={styles.iconWrapper}>
                <ArrowRight size={20} strokeWidth={2} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
