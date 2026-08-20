export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <a className="brand" href="#top"><i />MN.</a>
      <div className="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#work">WORK</a>
        <a href="#experience">EXPERIENCE</a>
        <a href="#education">EDUCATION</a>
        <a href="#contact">CONTACT</a>
      </div>
      <a className="nav-email" href="mailto:your-email@example.com">EMAIL ↗</a>
    </nav>
  )
}

