import { Link } from 'react-router-dom'
import { ArrowUpRight, BookOpen, Send } from 'lucide-react'
import Logo from '../Logo'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" aria-label="BlogNest home"><Logo width="126px" /></Link>
          <p>Thoughtful writing for a world that moves a little too fast.</p>
        </div>
        <div className="footer-note">
          <span>Made for curious minds.</span>
          <div className="footer-socials" aria-label="Explore BlogNest">
            <a href="/#newsletter" aria-label="Join the newsletter"><Send size={17} /></a>
            <a href="/#articles" aria-label="Browse articles"><BookOpen size={17} /></a>
            <a href="/#about" aria-label="About BlogNest"><ArrowUpRight size={17} /></a>
          </div>
          <small>© 2026 BlogNest. All rights reserved.</small>
        </div>
      </div>
    </footer>
  )
}

export default Footer