import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'

const services = [
  {
    num: '01',
    title: 'FULL-STACK DEVELOPMENT',
    text: 'Building responsive interfaces, backend workflows, databases and complete web applications.',
    tech: ['React', 'TypeScript', 'Laravel', 'PHP', 'MySQL'],
  },
  {
    num: '02',
    title: 'AI + AUTOMATION',
    text: 'Exploring useful AI integrations, local models, OCR, computer vision and workflow automation.',
    tech: ['Python', 'Ollama', 'Playwright', 'OCR', 'Local AI'],
  },
  {
    num: '03',
    title: 'PRODUCT + UI',
    text: 'Turning rough ideas into clear interfaces and usable digital products.',
    tech: ['UI / UX', 'Figma', 'Responsive Design', 'Product Thinking'],
  },
]

export default function WhatIDo() {
  const [active, setActive] = useState(0)
  const containerRef = useRef<HTMLElement>(null)
  const inView = useInView(containerRef, { once: false, amount: 0.25 })

  return (
    <section className="story-panel services-panel" id="capabilities" ref={containerRef}>
      <div className="sticky-viewport">
        <motion.div
          className="service-wrap"
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 24 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="eyebrow">03 / CAPABILITIES</span>
          <h2>WHAT I DO</h2>
          <div className="accordion">
            {services.map((item, index) => {
              const isOpen = active === index
              return (
                <div className={`accordion-item ${isOpen ? 'open' : ''}`} key={item.title}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActive(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActive(index)
                      }
                    }}
                  >
                    <span>{item.num}</span>
                    <strong>{item.title}</strong>
                    <b>{isOpen ? '−' : '+'}</b>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="accordion-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p>{item.text}</p>
                        <div className="tags">
                          {item.tech.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
