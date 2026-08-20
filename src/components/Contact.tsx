export default function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="contact-pixel" />
      <span className="eyebrow">08 / CONTACT · PENANG → WORLDWIDE</span>
      <p>GOT A ROLE, PROJECT OR IDEA?</p>
      <a className="contact-title" href="mailto:your-email@example.com">
        EMAIL ME<span>.</span>
      </a>
      <p className="contact-sub">Social battery low, inbox open.</p>
      <div className="contact-links">
        <a href="mailto:your-email@example.com">EMAIL ↗</a>
        <a href="#" onClick={e => e.preventDefault()}>GITHUB ↗</a>
        <a href="#" onClick={e => e.preventDefault()}>LINKEDIN ↗</a>
        <a href="#" onClick={e => e.preventDefault()}>RESUME ↗</a>
      </div>
      <div className="contact-foot">
        <span>© 2026 MARCELINA NG</span>
        <span>REACT · TYPESCRIPT · THREE.JS</span>
      </div>
    </footer>
  )
}

