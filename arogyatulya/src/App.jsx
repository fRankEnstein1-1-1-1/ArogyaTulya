import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Home from './pages/Home'
import OurChai from './pages/OurChai'

function Site() {
  const [cart,setCart] = useState({})
  const [cartOpen,setCartOpen] = useState(false)
  const location = useLocation()
  const count = Object.values(cart).reduce((s,p)=>s+p.qty,0)
  const add = product => { setCart(old=>({...old,[product.id]:{...product,qty:(old[product.id]?.qty||0)+1}})); setCartOpen(true) }
  const change = (id,delta) => setCart(old=>{const next={...old}; if(!next[id]) return old; const qty=next[id].qty+delta; if(qty<=0) delete next[id]; else next[id]={...next[id],qty}; return next})
  return <div className="site-shell">
    <Navbar count={count} onCart={()=>setCartOpen(true)}/>
    <AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.22}}>
      <Routes><Route path="/" element={<Home onAdd={add}/>}/><Route path="/our-chai" element={<OurChai onAdd={add}/>}/></Routes>
    </motion.div></AnimatePresence>
    <Footer/>
    <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} onChange={change}/>
  </div>
}
export default function App(){return <BrowserRouter><Site/></BrowserRouter>}
