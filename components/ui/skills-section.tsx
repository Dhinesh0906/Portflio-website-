'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    accent: '#00e5ff',
    skills: ['Java', 'Python', 'Swift', 'C'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Tech',
    accent: '#00e5ff',
    skills: ['TensorFlow Lite', 'Flask', 'Firebase'],
  },
  {
    id: 'backend',
    label: 'Systems & Backend',
    accent: '#00e5ff',
    skills: ['REST APIs', 'Backend Architecture', 'Data Flow Mgmt'],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    accent: '#ffb86c',
    skills: ['Computer Vision (CNN)', 'On-device Inference', 'Model Optimization'],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: '#00e5ff',
    skills: ['Git', 'Xcode'],
  },
  {
    id: 'design',
    label: 'Design',
    accent: '#ffb86c',
    skills: ['UI/UX', 'SwiftUI', 'Wireframing', 'Prototyping'],
  },
]

export default function SkillsSection() {
  const [focused, setFocused] = useState<string | null>(null)

  return (
    <section id="skills" className="skills-section">
      <motion.div
        className="about-marker"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      >
        <span className="marker-line" />
        <span className="marker-text">SKILLS</span>
        <span className="marker-line" />
      </motion.div>

      <div className="skills-focus-grid">
        {skillCategories.map((cat, ci) => {
          const isFocused = focused === cat.id
          const isBlurred = focused !== null && !isFocused

          return (
            <motion.div
              key={cat.id}
              className="skills-focus-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              animate={{
                scale: isFocused ? 1.05 : 1,
                filter: isBlurred ? 'blur(3px)' : 'blur(0px)',
                opacity: isBlurred ? 0.35 : 1,
              }}
              transition={{
                duration: isFocused || isBlurred ? 0.35 : 0.5,
                delay: isFocused || isBlurred ? 0 : ci * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              onMouseEnter={() => setFocused(cat.id)}
              onMouseLeave={() => setFocused(null)}
            >
              <div className="skills-card-inner" data-accent={cat.accent}>
                <div className="skills-category-header">
                  <span
                    className="skills-category-dot"
                    style={{ background: cat.accent, boxShadow: `0 0 8px ${cat.accent}80` }}
                  />
                  <h3 className="skills-category-label">{cat.label}</h3>
                </div>
                <div className="skills-tags">
                  {cat.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      className="skill-tag"
                      style={{ '--tag-accent': cat.accent } as React.CSSProperties}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-20px' }}
                      transition={{
                        duration: 0.35,
                        delay: ci * 0.08 + si * 0.04,
                        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                      }}
                      whileHover={{ scale: 1.06 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}