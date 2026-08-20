import { motion, useScroll, useSpring, useTransform } from 'motion/react'

export default function HeroOverlay() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 26, mass: 0.5 })
  const opacity = useTransform(smoothProgress, [0, 0.10, 0.20], [1, 1, 0])
  const x = useTransform(smoothProgress, [0, 0.20], [0, -80])

  return (
    <section className="story-panel hero" id="top">
      <motion.div className="hero-copy" style={{ opacity, x }}>
        <span className="eyebrow"><i /> HELLO, I'M</span>
        <h1>MARCELINA<br /><em>NG</em></h1>
        <p>Full-Stack Developer building useful digital products, interactive experiences and applied AI.</p>
        <a className="primary-button" href="#about">EXPLORE MY WORK <span>↓</span></a>
      </motion.div>
      <div className="hero-meta">
        <span>PENANG, MALAYSIA</span>
        <span className="available"><i /> OPEN TO FULL-TIME OPPORTUNITIES</span>
      </div>
      <div className="scroll-cue">SCROLL TO ENTER <i /></div>
    </section>
  )
}

