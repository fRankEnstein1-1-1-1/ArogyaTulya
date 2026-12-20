import { Link } from 'react-router-dom'
import { Instagram, Facebook, ArrowUpRight } from 'lucide-react'
export default function Footer() {
  return <footer id="contact" className="footer">
    <div className="footer-top"><div className="footer-brand"><div className="brand footer-logo"><span className="brand-mark"><span>अ</span></span><span className="brand-copy"><strong>ArogyaTulya</strong><small>THE EVERYDAY CHAI RITUAL</small></span></div><p>Rooted in tradition. Made for the way we live today.</p></div>
      <div className="footer-col"><span className="eyebrow">EXPLORE</span><Link to="/">Home</Link><Link to="/our-chai">Our Chai</Link><a href="/#story">Our Story</a><a href="/#benefits">Our Philosophy</a></div>
      <div className="footer-col"><span className="eyebrow">SAY HELLO</span><a href="mailto:hello@arogyatulya.example">hello@arogyatulya.example</a><span>+91 XXXXX XXXXX</span><span>India</span></div>
      <div className="footer-col"><span className="eyebrow">FOLLOW ALONG</span><a href="#" aria-label="Instagram">Instagram <ArrowUpRight size={14}/></a><a href="#" aria-label="Facebook">Facebook <ArrowUpRight size={14}/></a></div>
    </div><div className="footer-bottom"><span>© 2026 ArogyaTulya. Prototype concept.</span><span>BREW SLOW. LIVE WELL.</span></div>
  </footer>
}
