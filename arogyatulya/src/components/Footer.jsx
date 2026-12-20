import { Link } from 'react-router-dom'
import { Instagram, Facebook, ArrowUpRight, Leaf, Phone, Mail } from 'lucide-react'
export default function Footer() {
  return <footer id="contact" className="footer">
    <div className="footer-top">
      <div className="footer-brand"><div className="brand footer-logo"><span className="brand-mark"><Leaf size={23} /></span><span className="brand-copy"><strong>ArogyaTulya</strong><small>TEA FOR A HEALTHY LIFE</small></span></div><p>Goodness in Every Sip. Health in Every Cup.</p></div>
      <div className="footer-col"><span className="eyebrow">EXPLORE</span><Link to="/">Home</Link><Link to="/our-chai">Our Chai</Link><Link to="/our-story">Our Story</Link><Link to="/benefits">Why ArogyaTulya</Link><Link to="/franchise">Franchise opportunities</Link><Link to="/contact">Contact Us</Link></div>

      <div className="footer-col">
        <span className="eyebrow">BUSINESS ENQUIRIES</span>

        <a href="tel:+919076177077">
          <Phone size={14} /> 9076177077
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=info%40arogyatulya.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Mail size={14} /> info@arogyatulya.com
        </a>

        <span>India</span>
      </div>

      <div className="footer-col"><span className="eyebrow">FOLLOW ALONG</span><a href="#contact" aria-label="Instagram">Instagram <ArrowUpRight size={14} /></a><a href="#contact" aria-label="Facebook">Facebook <ArrowUpRight size={14} /></a></div>
    </div>
    <div className="footer-bottom"><span>© 2026 ArogyaTulya. All rights reserved.</span><span>TEA FOR A HEALTHY LIFE.</span></div>
  </footer>
}
