
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  ShoppingBag,
  ArrowUpRight,
  Leaf,
  Sun,
  Moon
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar({
  count,
  onCart,
  theme = 'light',
  onToggleTheme
}) {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Our Chai', to: '/our-chai' },
    { label: 'Our Story', to: '/our-story' },
    { label: 'Benefits', to: '/benefits' },
    { label: 'Franchise', to: '/franchise' },
    { label: 'Contact Us', to: '/contact' }
  ]

  const ThemeButton = () => (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
      <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  )

  return (
    <header className="nav-wrap">
      <nav className="nav-shell">

        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">
            <Leaf size={23} />
          </span>

          <span className="brand-copy">
            <strong>ArogyaTulya</strong>
            <small>TEA FOR A HEALTHY LIFE</small>
          </span>
        </Link>

        <div className="desktop-links">
          {links.map(link => (
            <Link
              key={link.label}
              className={
                (location.pathname === link.to ? 'active ' : '') +
                'nav-link'
              }
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <ThemeButton />

          <button
            className="icon-button cart-trigger"
            aria-label="Open cart"
            onClick={onCart}
          >
            <ShoppingBag size={20} />
            <span className="cart-count">{count}</span>
          </button>

          <button
            className="mobile-menu icon-button"
            aria-label="Toggle menu"
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {links.map(link => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setOpen(false)}
              >
                {link.label}
                <ArrowUpRight size={16} />
              </Link>
            ))}

            <div className="mobile-theme-row">
              <span>Appearance</span>
              <ThemeButton />
            </div>

            <button
              onClick={() => {
                onCart()
                setOpen(false)
              }}
            >
              Your bag <ShoppingBag size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
