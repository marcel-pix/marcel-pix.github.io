import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
const services = [
  { title: 'FULL-STACK DEVELOPMENT', text: 'Building responsive interfaces, backend workflows, databases and complete web applications.', tech: ['React','TypeScript','Laravel','PHP','MySQL'] },
  { title: 'AI + AUTOMATION', text: 'Exploring practical AI integrations, local models, OCR and automation that improve real workflows.', tech: ['Python','Ollama','Playwright','OCR','Local AI'] },
  { title: 'PRODUCT + UI', text: 'Designing usable interfaces and turning rough ideas into clear product experiences.', tech: ['UI/UX','Figma','Responsive Design','Product Thinking'] },
]
export default function WhatIDo() {
  const [active, setActive] = useState(0); const { scrollYProgress } = useScroll(); const opacity = useTransform(scrollYProgress, [.28, .37, .46, .5], [0, 1, 1, 0]); const x = useTransform(scrollYProgress, [.28, .38], [100, 0])
  return <section className="story-panel services-panel"><motion.div className="service-wrap" style={{ opacity, x }}><span className="eyebrow">03 / CAPABILITIES</span><h2>WHAT I DO</h2><div className="accordion">{services.map((item, index) => <div className={`accordion-item ${active === index ? 'open' : ''}`} key={item.title}><button type="button" aria-expanded={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{item.title}<b>{active === index ? '−' : '+'}</b></button><AnimatePresence initial={false}>{active === index && <motion.div className="accordion-content" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{item.text}</p><div className="tags">{item.tech.map(tag => <span key={tag}>{tag}</span>)}</div></motion.div>}</AnimatePresence></div>)}</div></motion.div></section>
}
