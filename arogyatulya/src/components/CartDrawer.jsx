import { AnimatePresence, motion } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'

export default function CartDrawer({ open, onClose, cart, onChange }) {
  const items = Object.values(cart)
  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const pricedItems = items.filter(item => item.price != null)
  const subtotal = pricedItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const enquiryText = encodeURIComponent(['Hello ArogyaTulya, I would like to enquire about:', ...items.map(item => `${item.name} x ${item.qty}`)].join('\n'))
  const enquiryUrl = `https://wa.me/919076177077?text=${enquiryText}`

  return <AnimatePresence>
    {open && <>
      <motion.div className="drawer-scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}/>
      <motion.aside className="cart-drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:28,stiffness:260}}>
        <div className="drawer-head"><div><span className="eyebrow">YOUR AROGYATULYA SELECTION</span><h2>Your bag <span>({count})</span></h2></div><button className="icon-button" onClick={onClose} aria-label="Close cart"><X/></button></div>
        {items.length === 0 ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={27}/></div><h3>Your chai selection starts here.</h3><p>Add a variety to enquire about it.</p><button className="button button-dark" onClick={onClose}>Explore our chai <ArrowRight size={16}/></button></div> :
          <><div className="cart-items">{items.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt=""/><div className="cart-item-info"><h3>{item.name}</h3><span>{item.price == null ? 'Price on enquiry' : `₹${item.price} · ${item.size}`}</span><div className="quantity"><button onClick={()=>onChange(item.id,-1)} aria-label="Decrease quantity"><Minus size={13}/></button><span>{item.qty}</span><button onClick={()=>onChange(item.id,1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div>{item.price != null && <strong>₹{item.price*item.qty}</strong>}</div>)}</div>
          <div className="drawer-bottom">{pricedItems.length > 0 && <div className="subtotal"><span>Subtotal</span><strong>₹{subtotal}</strong></div>}<p>Product pricing can be confirmed directly with ArogyaTulya.</p><a className="button button-dark full" href={enquiryUrl} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowRight size={17}/></a><button className="continue-link" onClick={onClose}>Continue exploring</button></div></>}
      </motion.aside>
    </>}
  </AnimatePresence>
}
