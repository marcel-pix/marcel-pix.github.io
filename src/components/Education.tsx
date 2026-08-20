import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

interface EducationEntry {
  index: string
  institution: string
  qualification: string
  period: string
  focus: string
  logo: string
  logoAlt: string
  current?: boolean
  startYear: string
  endYear: string
}

const education: EducationEntry[] = [
  {
    index: '01',
    institution: 'SENTRAL College Penang',
    qualification: 'Diploma in Computer System Technology',
    period: '2021 — 2023',
    focus: 'Web Development',
    logo: '/images/education/sentral-logo.png',
    logoAlt: 'SENTRAL College Penang logo',
    startYear: '2021',
    endYear: '2023',
  },
  {
    index: '02',
    institution: 'The University of Salford',
    qualification: "Bachelor's Degree in Software Engineering",
    period: 'May 2024 — Present',
    focus: 'Web Development',
    logo: '/images/education/salford-logo.png',
    logoAlt: 'The University of Salford logo',
    current: true,
    startYear: '2024',
    endYear: 'NOW',
  },
]

function EntryCard({ entry, progress }: { entry: EducationEntry; progress: ReturnType<typeof useSpring> }) {
  const cardRef = useRef<HTMLElement>(null)
  const { scrollYProgress: cardScroll } = useScroll({
    target: cardRef,
    offset: ['start 85%', 'start 35%'],
  })
  const cardSpring = useSpring(cardScroll, { stiffness: 60, damping: 22 })
  const cardOpacity = useTransform(cardSpring, [0, 1], [0, 1])
  const cardY = useTransform(cardSpring, [0, 1], [36, 0])

  return (
    <motion.article
      ref={cardRef as React.Ref<HTMLElement>}
      className={`edu-entry${entry.current ? ' edu-entry--current' : ''}`}
      style={{ opacity: cardOpacity, y: cardY }}
      aria-label={`${entry.institution} — ${entry.qualification}`}
    >
      {/* Year band */}
      <div className="edu-years">
        <span className="edu-year-start">{entry.startYear}</span>
        <span className="edu-year-end">{entry.endYear}</span>
      </div>

      {/* Timeline row */}
      <div className="edu-track" aria-hidden="true">
        <span className={`edu-node${entry.current ? ' edu-node--pulse' : ''}`} />
        <motion.span
          className="edu-line"
          style={{ scaleX: progress }}
        />
        <span className={`edu-node edu-node--end${entry.current ? ' edu-node--open edu-node--pulse' : ''}`} />
      </div>

      {/* Content */}
      <div className="edu-content">
        {/* Logo */}
        <div className="edu-logo-wrap">
          <img
            src={entry.logo}
            alt={entry.logoAlt}
            className="edu-logo"
            loading="lazy"
            onError={(e) => {
              // Show pixel placeholder if logo is missing
              const el = e.currentTarget
              el.style.display = 'none'
              const fallback = el.nextElementSibling as HTMLElement | null
              if (fallback) fallback.style.display = 'flex'
            }}
          />
          {/* Pixel fallback shown only when logo fails to load */}
          <div className="edu-logo-fallback" style={{ display: 'none' }} aria-hidden="true">
            <span className="edu-pixel-cap">◈</span>
          </div>
        </div>

        <div className="edu-text">
          <span className="edu-index">{entry.index} /</span>
          <h3 className="edu-institution">{entry.institution}</h3>
          <p className="edu-qualification">{entry.qualification}</p>
          <time className="edu-period" dateTime={entry.startYear}>{entry.period}</time>
          <p className="edu-focus">
            <span className="edu-diamond" aria-hidden="true">◇</span>
            {entry.focus}
          </p>
          {entry.current && (
            <span className="edu-badge" aria-label="Currently enrolled">
              <i className="edu-badge-dot" aria-hidden="true" />
              IN PROGRESS
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end end'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 22 })

  // Header reveal
  const headerOpacity = useTransform(smooth, [0, 0.12], [0, 1])
  const headerY = useTransform(smooth, [0, 0.12], [20, 0])

  // Pixel decoration
  const decoOpacity = useTransform(smooth, [0.05, 0.2], [0, 1])
  const decoRotate = useTransform(smooth, [0.05, 0.8], [0, 25])

  return (
    <section
      className="section education-v2"
      id="education"
      ref={sectionRef}
      aria-label="Education history"
    >
      {/* Pixel academic decoration */}
      <motion.div
        className="edu-deco"
        style={{ opacity: decoOpacity, rotate: decoRotate }}
        aria-hidden="true"
      >
        <div className="edu-deco-cap">▣</div>
        <div className="edu-deco-dots">
          <i /><i /><i /><i />
        </div>
      </motion.div>

      {/* Section header */}
      <motion.header
        className="section-heading"
        style={{ opacity: headerOpacity, y: headerY }}
      >
        <span>06 / EDUCATION</span>
        <span>ACADEMIC JOURNEY</span>
      </motion.header>

      {/* Timeline entries */}
      <div className="edu-entries">
        {education.map((entry) => (
          <EntryCard key={entry.index} entry={entry} progress={smooth} />
        ))}
      </div>
    </section>
  )
}
