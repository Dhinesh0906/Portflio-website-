'use client'

import { useEffect, useRef, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import CybercoreBackground from '@/components/ui/cybercore-section-hero'
import AboutMeSection from '@/components/ui/about-me-section'
import ProjectsSection from '@/components/ui/projects-section'
import SkillsSection from '@/components/ui/skills-section'
import ContactSection from '@/components/ui/contact-section'

const qualities = [
  'Backend Systems',
  'Machine Learning',
  'UI/UX Design',
]

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 50, damping: 20, mass: 1 }

  const layer0X = useSpring(useTransform(mouseX, [-0.5, 0.5], [8, -8]), springConfig)
  const layer0Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig)
  const layer1X = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, -20]), springConfig)
  const layer1Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig)
  const layer2X = useSpring(useTransform(mouseX, [-0.5, 0.5], [35, -35]), springConfig)
  const layer2Y = useSpring(useTransform(mouseY, [-0.5, 0.5], [18, -18]), springConfig)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }, [mouseX, mouseY])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  return (
    <main>
      <div ref={containerRef} className="hero-viewport">
        <motion.nav
          className="hero-nav"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
        >
          <div className="hero-nav-inner">
            <span className="hero-nav-corner tl" />
            <span className="hero-nav-corner tr" />
            <span className="hero-nav-corner bl" />
            <span className="hero-nav-corner br" />
            {navItems.map((item, i) => (
              <span key={item.href} style={{ display: 'contents' }}>
                {i > 0 && <span className="hero-nav-sep" />}
                <a href={item.href} className="hero-nav-link">
                  {item.label}
                </a>
              </span>
            ))}
          </div>
        </motion.nav>

        <motion.div
          className="parallax-layer layer-0"
          style={{ x: layer0X, y: layer0Y }}
        >
          <CybercoreBackground beamCount={70} />
        </motion.div>

        <motion.div
          className="parallax-layer layer-1"
          style={{ x: layer1X, y: layer1Y }}
        >
          <div className="hero-name">
            <motion.div
              className="name-line"
              initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            >
              DHINESH
            </motion.div>
            <motion.div
              className="name-line"
              initial={{ opacity: 0, scale: 0.92, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            >
              KUMAR B
            </motion.div>
            <motion.div
              className="name-ruler"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            />
          </div>
        </motion.div>

        <motion.div
          className="parallax-layer layer-2"
          style={{ x: layer2X, y: layer2Y }}
        >
          <div className="hero-tagline">
            {qualities.map((q, i) => (
              <motion.span
                key={q}
                className="tagline-segment"
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.8,
                  delay: 1.2 + i * 0.25,
                  ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                }}
              >
                {q}
                {i < qualities.length - 1 && (
                  <span className="tagline-dot"> · </span>
                )}
              </motion.span>
            ))}
          </div>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            Building real-world systems where connectivity, accessibility,
            and efficiency are critical.
          </motion.p>
        </motion.div>

        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <motion.div
            className="scroll-line"
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      <AboutMeSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}