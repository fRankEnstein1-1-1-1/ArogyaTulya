import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Home from './pages/Home'
import OurChai from './pages/OurChai'
import Benefits from './pages/Benefits'
import OurStory from './pages/OurStory'
import Contact from './pages/Contact'
import Franchise from './pages/Franchise'

function Site() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('arogyatulya-theme') || 'light' }
    catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#111e16' : '#f5f1e8')
    try { localStorage.setItem('arogyatulya-theme', theme) } catch {}
  }, [theme])
  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')
  const [cart,setCart] = useState({})
  const [cartOpen,setCartOpen] = useState(false)
  const location = useLocation()
  const count = Object.values(cart).reduce((s,p)=>s+p.qty,0)
  const add = product => { setCart(old=>({...old,[product.id]:{...product,qty:(old[product.id]?.qty||0)+1}})); setCartOpen(true) }
  const change = (id,delta) => setCart(old=>{const next={...old}; if(!next[id]) return old; const qty=next[id].qty+delta; if(qty<=0) delete next[id]; else next[id]={...next[id],qty}; return next})
  return <div className="site-shell">
    <Navbar count={count} onCart={()=>setCartOpen(true)} theme={theme} onToggleTheme={toggleTheme}/>
    <AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22}}>
      <Routes><Route path="/" element={<Home onAdd={add}/>}/><Route path="/our-chai" element={<OurChai onAdd={add}/>}/><Route path="/benefits" element={<Benefits/>}/><Route path="/our-story" element={<OurStory/>}/><Route path="/contact" element={<Contact/>}/><Route path="/franchise" element={<Franchise/>}/></Routes>
    </motion.div></AnimatePresence>
    <Footer/>
    <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} onChange={change}/>
  </div>
}
export default function App(){return <BrowserRouter><Site/></BrowserRouter>}
