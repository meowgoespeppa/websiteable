import React from 'react'
import { motion } from 'framer-motion'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  const testimonials = [
    {
      text: "Elemental delivered the site with intro timeline as they requested... found a 20% increase in traffic in just the first month.",
      name: "Sarah Jenkins",
      role: "CEO, InnovateTech",
      avatar: "https://i.pravatar.cc/150?img=43"
    },
    {
      text: "Their strategic insight and fearless approach to design helped us rebrand and reach a completely new demographic.",
      name: "Michael Ross",
      role: "Marketing Director",
      avatar: "https://i.pravatar.cc/150?img=11"
    }
  ]

  return (
    <section className={styles.testimonials}>
      <div className={`container`}>
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What our customer says <span className={styles.highlight}>About Us</span>
        </motion.h2>

        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <motion.div 
              className={styles.card}
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <p className={styles.quote}>"{t.text}"</p>
              <div className={styles.author}>
                <img src={t.avatar} alt={t.name} className={styles.avatar} />
                <div className={styles.authorInfo}>
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
