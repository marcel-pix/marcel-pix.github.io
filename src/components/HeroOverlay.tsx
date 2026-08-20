import { motion, useScroll, useTransform } from 'motion/react'
export default function HeroOverlay() {
  const { scrollYProgress } = useScroll(); const opacity = useTransform(scrollYProgress, [0, .1, .16], [1, 1, 0]); const x = useTransform(scrollYProgress, [0, .16], [0, -100])
  return <section className="story-panel hero" id="top"><motion.div className="hero-copy" style={{ opacity, x }}><span className="eyebrow"><i /> HELLO, I'M</span><h1>MARCELINA<br /><em>NG</em></h1><p>Full-Stack Developer building useful digital products, interactive experiences and applied AI.</p><a className="primary-button" href="#about">EXPLORE MY WORK <span>↓</span></a></motion.div><div className="hero-meta"><span>PENANG, MALAYSIA</span><span className="available"><i /> OPEN TO FULL-TIME OPPORTUNITIES</span></div><div className="scroll-cue">SCROLL TO ENTER <i /></div></section>
}
