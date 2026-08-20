import { Suspense, useState } from 'react'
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
import './App.css'

function App() {
  const [webglFailed, setWebglFailed] = useState(false)
  const { scrollYProgress } = useScroll()
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.43, 0.5], [1, 1, 0])
  return <main>
    <Navbar />
    <motion.div className="scene-shell" style={{ opacity: sceneOpacity }} aria-hidden="true">
      {!webglFailed ? <Suspense fallback={<div className="scene-loading">LOADING WORLD <i /></div>}>
        <PortfolioScene onError={() => setWebglFailed(true)} />
      </Suspense> : <div className="webgl-fallback">Interactive 3D preview unavailable.<br />Portfolio content remains accessible below.</div>}
    </motion.div>
    <div className="story"><HeroOverlay /><AboutOverlay /><WhatIDo /></div>
    <div className="content-world"><FeaturedProject /><Experience /><Education /><Skills /><Contact /></div>
  </main>
}
export default App
