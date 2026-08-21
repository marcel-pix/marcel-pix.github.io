import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

interface ExperienceItem {
  id: string
  marker: string
  subYear?: string
  isNow?: boolean
  title: string
  company: string
  period: string
  description: string
  tech?: string[]
  confidentialNote?: string
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'intern-2026',
    marker: 'NOW',
    subYear: '2026',
    isNow: true,
    title: 'WEB DEVELOPMENT INTERN',
    company: 'Kode Digital',
    period: 'Jun 2026 — Present',
    description:
      'Working across internal web applications, frontend interfaces, backend workflows, databases and system improvements.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Git'],
    confidentialNote:
      'Selected professional work is not displayed publicly due to confidentiality.',
  },
  {
    id: 'freelance-2024',
    marker: '2024 — PRESENT',
    title: 'FREELANCE WEB DEVELOPER',
    company: 'Independent / Freelance',
    period: 'During my Software Engineering degree',
    description:
      'Designing and developing websites for real clients, turning requirements into responsive, usable digital products.',
    tech: ['Frontend', 'Responsive Development', 'UI/UX', 'Deployment'],
  },
  {
    id: 'designer-2023',
    marker: '2023 — 2024',
    title: 'GRAPHIC DESIGNER',
    company: 'Kode Digital · Apprenticeship',
    period: 'Dec 2023 — Aug 2024',
    description:
      'Worked on visual communication, digital design and creative assets while developing a stronger understanding of layout, branding and user-facing design.',
  },
  {
    id: 'frontend-2023',
    marker: '2023',
    title: 'FRONTEND DEVELOPER INTERN',
    company: 'Kode Digital',
    period: 'Aug 2023 — Nov 2023',
    description:
      'Built and refined frontend interfaces while gaining practical experience in responsive web development and production workflows.',
  },
]

export default function Experience() {
  const containerRef = useRef<HTMLElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.15 })

  return (
    <section className="section experience-v2" id="experience" ref={containerRef}>
      {/* Background ambient lighting glow */}
      <div className="exp-glow" aria-hidden="true" />

      {/* Header */}
      <motion.div
        className="exp-header"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span className="eyebrow">04 / EXPERIENCE</span>
        <h2 className="exp-title">
          <span className="exp-title-muted">MY CAREER &amp;</span>
          <span className="exp-title-bright">EXPERIENCE</span>
        </h2>
      </motion.div>

      {/* Main Timeline Grid */}
      <div className="exp-timeline-container">
        {/* Continuous background glowing line */}
        <motion.div
          className="exp-timeline-line-bg"
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        />

        {EXPERIENCES.map((item, index) => (
          <motion.div
            key={item.id}
            className={`exp-row ${item.isNow ? 'is-now' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 + index * 0.12, ease: 'easeOut' }}
          >
            {/* Left Column: Role, Company & Period */}
            <div className="exp-col-left">
              <h3 className="exp-role">{item.title}</h3>
              <p className="exp-subtitle">{item.company}</p>
              <span className="exp-period">{item.period}</span>
            </div>

            {/* Center Column: Elegant Small Date Label & Node */}
            <div className="exp-col-center">
              <div className="exp-marker-wrap">
                <span className={`exp-marker-badge ${item.isNow ? 'status-green' : ''}`}>
                  {item.isNow && <i className="exp-status-dot" />}
                  {item.marker}
                  {item.subYear && <small className="exp-sub-year">{item.subYear}</small>}
                </span>
                <span className="exp-marker-connector" aria-hidden="true" />
                <div className={`exp-node ${item.isNow ? 'exp-node-active' : ''}`} />
              </div>
            </div>

            {/* Right Column: Description, Tech Tags & Notes */}
            <div className="exp-col-right">
              <p className="exp-desc">{item.description}</p>

              {item.tech && (
                <div className="exp-tags">
                  {item.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}

              {item.confidentialNote && (
                <div className="exp-confidential">
                  <span className="exp-lock-icon" aria-hidden="true">▣</span>
                  <p>{item.confidentialNote}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
