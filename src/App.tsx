import { Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Navbar from './components/Navbar'
import HeroOverlay from './components/HeroOverlay'
import AboutOverlay from './components/AboutOverlay'
import WhatIDo from './components/WhatIDo'
import FeaturedProject from './components/FeaturedProject'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Contact from './components/Contact'
import PortfolioScene from './three/PortfolioScene'
import { sceneState } from './three/sceneState'
import './App.css'

function App() {
  const [webglFailed, setWebglFailed] = useState(false)
  const { scrollYProgress } = useScroll()
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.88, 0.94], [1, 1, 0])

  useLayoutEffect(() => {
    // Guard: if there is no hash, ensure we always start at the very top.
    // useLayoutEffect fires synchronously after DOM mutations but BEFORE paint,
    // so no flicker is visible. The RAF handles scroll-snap re-binding.
    if (window.location.hash) return
    window.scrollTo(0, 0)
    sceneState.activeSection = 'hero'
    const raf = requestAnimationFrame(() => {
      window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    // Each section ID maps to a 3D scene state.
    // IntersectionObserver writes to the mutable sceneState module;
    // CameraRig and PortfolioScene read it every animation frame.
    const sectionMap: Array<{ id: string; section: typeof sceneState.activeSection }> = [
      { id: 'top',          section: 'hero' },
      { id: 'about',        section: 'about' },
      { id: 'capabilities', section: 'capabilities' },
      { id: 'work',         section: 'content' },
      { id: 'experience',   section: 'content' },
      { id: 'education',    section: 'content' },
      { id: 'contact',      section: 'content' },
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = sectionMap.find((s) => s.id === entry.target.id)
            if (found) sceneState.activeSection = found.section
          }
        })
      },
      { threshold: 0.5 },
    )

    sectionMap.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main>
      <Navbar />
      <motion.div className="scene-shell" style={{ opacity: sceneOpacity }} aria-hidden="true">
        {!webglFailed ? (
          <Suspense fallback={<div className="scene-loading">LOADING WORLD <i /></div>}>
            <PortfolioScene onError={() => setWebglFailed(true)} />
          </Suspense>
        ) : (
          <div className="webgl-fallback">
            Interactive 3D preview unavailable.<br />Portfolio content remains accessible below.
          </div>
        )}
      </motion.div>
      <div className="story">
        <HeroOverlay />
        <AboutOverlay />
        <WhatIDo />
      </div>
      <div className="content-world">
        <FeaturedProject />
        <Experience />
        <Education />
        <Skills />
        <Contact />
      </div>
    </main>
  )
}

export default App
