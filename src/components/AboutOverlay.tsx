import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

export default function AboutOverlay() {
  const panelRef = useRef<HTMLDivElement>(null)
  // Trigger when 25 % of the panel is in the viewport — fires reliably after snap
  const inView = useInView(panelRef, { once: false, amount: 0.25 })

  return (
    <section className="story-panel about-panel" id="about">
      <div className="sticky-viewport">
        <motion.div
          ref={panelRef}
          className="glass-copy"
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 24 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="eyebrow">02 / IDENTITY</span>
          <h2 className="decorative-heading">ABOUT ME</h2>
          <div className="about-body">
            <p>I'm a full-stack developer based in Penang, Malaysia.</p>
            <p>I enjoy turning complicated workflows into clear, useful digital products.</p>
            <p>My interests sit between software engineering, product design and applied AI. I care about building things that are useful first and clever second.</p>
          </div>
          <div className="about-meta">
            <div>
              <span>LOCATION</span>
              <strong>Penang, Malaysia</strong>
            </div>
            <div>
              <span>FOCUS</span>
              <strong>Full Stack + Applied AI</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong className="available">Open to opportunities</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
