import { motion, useScroll, useTransform } from 'motion/react'
export default function AboutOverlay() {
  const { scrollYProgress } = useScroll(); const opacity = useTransform(scrollYProgress, [.1, .18, .28, .34], [0, 1, 1, 0]); const x = useTransform(scrollYProgress, [.1, .2], [90, 0])
  return <section className="story-panel about-panel" id="about"><motion.div className="glass-copy" style={{ opacity, x }}><span className="eyebrow">02 / IDENTITY</span><h2>ABOUT<br />ME</h2><p>I'm a full-stack developer based in Penang, Malaysia.</p><p>I enjoy turning complicated workflows into clear, useful digital products.</p><p>My interests sit between software engineering, product design and applied AI. I care about building things that are useful first and clever second.</p></motion.div></section>
}
