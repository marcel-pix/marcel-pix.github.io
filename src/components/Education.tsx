import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

interface EducationEntry {
  index: string; institution: string; qualification: string; period: string; focus: string
  logo: string; logoAlt: string; startYear: string; endYear: string; current?: boolean
  activity?: { title: string; description: string }
}

const education: EducationEntry[] = [
  { index: '01', institution: 'SENTRAL College Penang', qualification: 'Diploma in Computer System Technology', period: '2021 — 2023', focus: 'Web Development', logo: '/images/education/sentral-logo.png', logoAlt: 'SENTRAL College Penang logo', startYear: '2021', endYear: '2023' },
  { index: '02', institution: 'The University of Salford', qualification: "Bachelor's Degree in Software Engineering", period: 'May 2024 — Present', focus: 'Web Development', logo: '/images/education/salford-logo.png', logoAlt: 'The University of Salford logo', startYear: '2024', endYear: 'NOW', current: true, activity: { title: 'HackCamp 2024 Participant', description: 'Participated in the Software Project Agile Technique programme organised by The University of Salford.' } },
]

function InstitutionLogo({ entry }: { entry: EducationEntry }) {
  return <div className="academic-logo-wrap">
    <img src={entry.logo} alt={entry.logoAlt} className="academic-logo" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.hidden = false }} />
    <span className="academic-logo-fallback" hidden aria-hidden="true">{entry.institution === 'SENTRAL College Penang' ? 'SC' : 'US'}</span>
  </div>
}

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 })
  return <section className="section education-v3" id="education" ref={sectionRef} aria-label="Education history">
    <div className="academic-glow" aria-hidden="true" />
    <motion.header className="academic-header" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55 }}>
      <span className="eyebrow">05 / EDUCATION</span><h2><span>ACADEMIC</span><strong>JOURNEY</strong></h2>
    </motion.header>
    <div className="academic-timeline">
      <motion.div className="academic-line" initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : {}} transition={{ duration: 0.8, delay: 0.18, ease: 'easeOut' }} aria-hidden="true" />
      {education.map((entry, index) => <motion.article className={`academic-entry${entry.current ? ' academic-entry--current' : ''}`} key={entry.index} initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: 0.42 + index * 0.2 }}>
        <div className="academic-date"><span>{entry.startYear}</span></div><div className={`academic-node${entry.current ? ' academic-node--current' : ''}`} aria-hidden="true" /><span className="academic-connector" aria-hidden="true" />
        <div className="academic-content"><InstitutionLogo entry={entry} /><div className="academic-copy">
          <span className="academic-index">{entry.index} / INSTITUTION</span><h3>{entry.institution}</h3><p className="academic-qualification">{entry.qualification}</p><time dateTime={entry.startYear}>{entry.period}</time>
          <div className="academic-meta"><span>◇ {entry.focus}</span>{entry.current && <span className="academic-status"><i /> IN PROGRESS</span>}</div>
          {entry.activity && <div className="academic-activity"><span>ACTIVITIES &amp; SOCIETIES</span><h4>{entry.activity.title}</h4><p>{entry.activity.description}</p></div>}
        </div></div>
        <div className={`academic-end${entry.current ? ' academic-end--current' : ''}`}><span>{entry.endYear}</span><i aria-hidden="true" /></div>
      </motion.article>)}
    </div>
  </section>
}
