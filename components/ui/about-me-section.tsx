'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const bioText = `I am Dhinesh Kumar B — a software developer building real-world systems across backend, machine learning, and user-facing applications. I specialize in practical solutions for constrained environments: offline-first architectures, on-device AI inference, and distributed communication where connectivity can't be assumed. My work spans computer vision, real-time data processing, and scalable backend APIs — always focused on performance, usability, and shipping things that work.`

const words = bioText.split(' ')

export default function AboutMeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.4'],
  })

  const wordRange = words.map((_, i) => {
    const start = i / words.length
    const end = (i + 1) / words.length
    return { start, end }
  })

  return (
    <section id="about" ref={sectionRef} className="about-me-section">
      {/* Section marker */}
      <motion.div
        className="about-marker"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      >
        <span className="marker-line" />
        <span className="marker-text">ABOUT ME</span>
        <span className="marker-line" />
      </motion.div>

      {/* Terminal card */}
      <motion.div
        className="terminal-card"
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      >
        {/* Terminal header */}
        <div className="terminal-header">
          <span className="terminal-dot r" />
          <span className="terminal-dot y" />
          <span className="terminal-dot g" />
          <span className="terminal-title">about_me.txt</span>
        </div>

        {/* Terminal body — word-by-word reveal driven by scroll */}
        <div className="terminal-body">
          <span className="terminal-prompt">$&nbsp;</span>
          {words.map((word, i) => (
            <ScrollWord
              key={i}
              word={word}
              progress={scrollYProgress}
              start={wordRange[i].start}
              end={wordRange[i].end}
              isLast={i === words.length - 1}
            />
          ))}
          <span className="terminal-caret" />
        </div>

        {/* Drifting accent line */}
        <motion.div
          className="terminal-accent"
          style={{
            x: useTransform(scrollYProgress, [0, 1], [-40, 40]),
          }}
        />
      </motion.div>
    </section>
  )
}

function ScrollWord({
  word,
  progress,
  start,
  end,
  isLast,
}: {
  word: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  start: number
  end: number
  isLast: boolean
}) {
  const opacity = useTransform(progress, [start, end], [0.15, 1])
  const blur = useTransform(progress, [start, end], [4, 0])
  const color = useTransform(progress, [start, end], ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.85)'])

  return (
    <motion.span
      className="scroll-word"
      style={{ opacity, filter: useTransform(blur, (v) => `blur(${v}px)`), color }}
    >
      {word}{isLast ? '' : ' '}
    </motion.span>
  )
}