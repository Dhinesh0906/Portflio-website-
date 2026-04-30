'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import TiltCard from './tilt-card'

const projects = [
  {
    id: 'fishnet',
    title: 'FishNet',
    tagline: 'AI-Based Fish Detection & Analysis',
    description:
      'On-device computer vision system for coastal environments. CNN model via TensorFlow Lite performs species identification and freshness estimation directly on device — no internet required. Optimized for 2–3GB RAM devices with sub-2-second inference.',
    tech: ['TensorFlow Lite', 'CNN', 'Flask', 'Firebase', 'SQLite'],
  },
  {
    id: 'ecogram',
    title: 'Eco-gram',
    tagline: 'Offline-First Farmer Communication',
    description:
      'Bluetooth mesh communication platform using store-and-forward for zero-internet messaging. Integrates on-device crop health detection via TensorFlow Lite. Multilingual, edge-first, with cloud sync when connectivity returns.',
    tech: ['TensorFlow Lite', 'Bluetooth Mesh', 'Firebase', 'On-Device Storage'],
  },
  {
    id: 'careerhub',
    title: 'Career Hub',
    tagline: 'Job Aggregation & Recommendation',
    description:
      'Backend-driven platform centralizing job listings with RESTful APIs, rule-based recommendations, resume builder with PDF generation, and chatbot interaction. Focused on scalable backend architecture.',
    tech: ['Java', 'REST APIs', 'Recommendation System', 'PDF Gen', 'Flask'],
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="projects-section">
      <motion.div
        className="about-marker"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      >
        <span className="marker-line" />
        <span className="marker-text">PROJECTS</span>
        <span className="marker-line" />
      </motion.div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <TiltCard key={project.id} delay={i * 0.15}>
            <Link href={`/projects/${project.id}`} className="project-card-link">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-tagline">{project.tagline}</span>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <span className="project-visit">
                View Project →
              </span>
            </Link>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}