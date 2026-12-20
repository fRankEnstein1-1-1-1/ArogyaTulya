import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, ArrowUpRight, Leaf } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar({ count, onCart }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const links = [{ label: 'Home', to: '/' }, { label: 'Our Chai', to: '/our-chai' }, { label: 'Our Story', to: '/#story' }, { label: 'Benefits', to: '/#benefits' }, { label: 'Contact', to: '/#contact' }]
  return <header className="nav-wrap">
    <nav className="nav-shell">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><Leaf size={23}/></span>
        <span className="brand-copy"><strong>ArogyaTulya</strong><small>TEA FOR A HEALTHY LIFE</small></span>
      </Link>
      <div className="desktop-links">
        {links.map(l => <Link key={l.label} className={(location.pathname === l.to ? 'active ' : '') + 'nav-link'} to={l.to}>{l.label}</Link>)}
      </div>
      <div className="nav-actions">
        <button className="icon-button cart-trigger" aria-label="Open cart" onClick={onCart}><ShoppingBag size={20}/><span className="cart-count">{count}</span></button>
        <button className="mobile-menu icon-button" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </nav>
    <AnimatePresence>
      {open && <motion.div className="mobile-panel" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}>
        {links.map(l => <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}<ArrowUpRight size={16}/></Link>)}
        <button onClick={() => { onCart(); setOpen(false) }}>Your bag <ShoppingBag size={16}/></button>
      </motion.div>}
    </AnimatePresence>
  </header>
}
