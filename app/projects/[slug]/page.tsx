'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const projectData: Record<string, {
  title: string
  tagline: string
  description: string
  details: string[]
  tech: string[]
  accent: string
  videoId?: string
  github?: string
  liveDemo?: string
}> = {
  fishnet: {
    title: 'FishNet',
    tagline: 'AI-Based Fish Detection & Analysis System',
    description:
      'An on-device computer vision system designed to identify fish species and estimate freshness metrics in real time, specifically for low-connectivity coastal environments.',
    details: [
      'CNN model deployed with TensorFlow Lite for on-device inference — no internet dependency',
      'Image preprocessing pipeline improves prediction reliability before inference',
      'Results stored locally via SQLite, synced to Firestore when connectivity is available',
      'Flask backend manages structured data flow, model interaction, and synchronization logic',
      'Firebase Authentication handles user management and secure access',
      'Optimized for low-end devices (2–3GB RAM) with inference times under 2 seconds per image',
    ],
    tech: ['TensorFlow Lite', 'CNN', 'Flask', 'Firebase', 'SQLite', 'Firestore', 'Python', 'Kotlin'],
    accent: '#00e5ff',
    videoId: 'Io1LXK7Xtgo',
    github: 'https://github.com/Dhinesh0906/fish-net',
  },
  ecogram: {
    title: 'Eco-gram',
    tagline: 'Offline-First Farmer Communication System',
    description:
      'An offline-first communication platform designed for farmers operating in low-connectivity environments, combining mesh networking with on-device AI.',
    details: [
      'Bluetooth-based mesh communication using store-and-forward approach',
      'Messages propagated across nearby devices with TTL control to prevent network overload',
      'On-device plant analysis module using TensorFlow Lite for real-time crop health detection',
      'Local data managed with on-device storage, cloud sync when connectivity restores',
      'Architecture supports multilingual interaction for regional accessibility',
      'Combines edge AI, distributed communication, and offline-first design',
    ],
    tech: ['TensorFlow Lite', 'Bluetooth Mesh', 'Firebase', 'On-Device Storage', 'Flask', 'Python', 'Kotlin'],
    accent: '#00e5ff',
    videoId: 'QQvQKb0OC24',
    github: 'https://github.com/Dhinesh0906/Eco-gram',
  },
  careerhub: {
    title: 'Career Hub',
    tagline: 'Job Aggregation & Recommendation System',
    description:
      'A backend-driven job aggregation platform designed to centralize job listings and provide structured job discovery with intelligent recommendations.',
    details: [
      'RESTful APIs for managing job listings, user data, and application tracking',
      'Backend logic handles filtering, search functionality, and structured data retrieval',
      'Rule-based recommendation system suggests relevant jobs based on user preferences and activity',
      'Resume builder feature with PDF generation',
      'Basic chatbot functionality for user interaction',
      'Focused on backend architecture, API design, and scalable data flow management',
    ],
    tech: ['Java', 'REST APIs', 'Recommendation System', 'PDF Generation', 'Flask', 'Python', 'Firebase'],
    accent: '#ffb86c',
    github: 'https://github.com/Dhinesh0906/Career-Hub',
    liveDemo: 'https://career-hub-rdz0.onrender.com',
  },
}

const sectionReveal = (delay: number) => ({
  initial: { opacity: 0, y: 50, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-60px' } as const,
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
})

function SectionMarker({ children }: { children: React.ReactNode }) {
  return (
    <div className="about-marker">
      <div className="marker-line" />
      <span className="marker-text">{children}</span>
      <div className="marker-line" />
    </div>
  )
}

export default function ProjectPage() {
  const params = useParams()
  const slug = params.slug as string
  const project = projectData[slug]
  const pageRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end start'],
  })

  const glowY = useTransform(scrollYProgress, [0, 1], ['-20%', '40%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 0.6, 0.4, 0.1])

  if (!project) {
    return (
      <div className="project-not-found">
        <div className="project-page-content">
          <h1>Project not found</h1>
          <Link href="/" className="back-link">← Back to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={pageRef}
      className="project-page"
      style={{ '--project-accent': project.accent } as React.CSSProperties}
    >
      {/* Parallax accent glow */}
      <motion.div
        className="project-page-glow"
        style={{ y: glowY, opacity: glowOpacity }}
      />

      {/* Ambient grid background */}
      <div className="project-page-grid" />

      <div className="project-page-content">
        <motion.div {...sectionReveal(0)}>
          <Link href="/" className="back-link">← Back</Link>
        </motion.div>

        <motion.div
          className="project-page-header"
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
        >
          <h1 className="project-page-title">{project.title}</h1>
          <motion.p
            className="project-page-tagline"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {project.tagline}
          </motion.p>
        </motion.div>

        <motion.p
          className="project-page-desc"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          {project.description}
        </motion.p>

        <motion.div className="project-page-details" {...sectionReveal(0.1)}>
          <SectionMarker>Key Features</SectionMarker>
          <ul className="details-list">
            {project.details.map((d, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {d}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="project-page-tech" {...sectionReveal(0.15)}>
          <SectionMarker>Tech Stack</SectionMarker>
          <div className="project-tech">
            {project.tech.map((t, i) => (
              <motion.span
                key={t}
                className="tech-tag"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.08, borderColor: 'rgba(0, 229, 255, 0.3)' }}
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Demo video */}
        {project.videoId && (
          <motion.div className="project-page-video" {...sectionReveal(0.2)}>
            <SectionMarker>Demo</SectionMarker>
            <div className="video-wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${project.videoId}`}
                title={`${project.title} demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}

        {/* Live demo */}
        {project.liveDemo && (
          <motion.div className="project-page-github" {...sectionReveal(0.22)}>
            <SectionMarker>Live Demo</SectionMarker>
            <a
              href={project.liveDemo}
              className="github-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span>Visit Live Site</span>
              <span className="github-arrow">↗</span>
            </a>
          </motion.div>
        )}

        {/* GitHub repo */}
        {project.github && (
          <motion.div className="project-page-github" {...sectionReveal(0.25)}>
            <SectionMarker>Source</SectionMarker>
            <a
              href={project.github}
              className="github-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              <span>View Source</span>
              <span className="github-arrow">↗</span>
            </a>
          </motion.div>
        )}
      </div>
    </div>
  )
}