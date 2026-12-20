import { motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'

export default function ProductCard({ product, onAdd, index = 0 }) {
  return <motion.article className="product-card" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay:index*.08}}>
    <div className="product-image-wrap">
      <img src={product.image} alt={product.name} loading="lazy" onError={e => {e.currentTarget.src='https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=80'}}/>
      <span className="product-tag">{product.tag}</span>
      <button className="quick-add" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to your enquiry bag`}><Plus size={18}/></button>
    </div>
    <div className="product-meta"><span>{product.category}</span><span>{product.size}</span></div>
    <div className="product-title-row"><h3>{product.name}</h3><span>{product.price == null ? 'Enquire' : `₹${product.price}`}</span></div>
    <p>{product.note}</p>
    <button className="text-link" onClick={() => onAdd(product)}>Add to bag <ArrowUpRight size={15}/></button>
  </motion.article>
}
