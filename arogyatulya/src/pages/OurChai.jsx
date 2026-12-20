import { useMemo, useState } from 'react'
import { ArrowDown, ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function OurChai({ onAdd }) {
  const [category, setCategory] = useState('All Chai')
  const visible = useMemo(()=>category==='All Chai'?products:products.filter(p=>p.category===category),[category])
  return <main className="shop-page">
    <section className="shop-hero">
      <div className="shop-hero-bg"/>
      <div className="shop-hero-copy"><span className="eyebrow">THE AROGYATULYA COLLECTION</span><h1>Find the chai<br/>that feels like <em>you.</em></h1><p>Familiar favourites and fragrant discoveries. Find a blend for your kind of day.</p><a href="#catalogue" className="shop-scroll">DISCOVER THE COLLECTION <ArrowDown size={15}/></a></div>
      <div className="shop-hero-photo"><img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1100&q=85" alt="A warm cup of tea with tea leaves" /></div>
      <span className="shop-side-caption">A THOUGHTFUL CUP, EVERY TIME</span>
    </section>
    <section id="catalogue" className="catalogue section-pad">
      <Reveal className="catalogue-heading"><div><span className="eyebrow">BROWSE THE BLENDS</span><h2>Our chai <em>collection.</em></h2></div><p>Small moments deserve a beautiful brew. Explore our range of sample blends.</p></Reveal>
      <div className="filter-bar"><div className="filter-label"><SlidersHorizontal size={16}/> FILTER BY</div><div className="filter-pills">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'selected':''}>{c}</button>)}</div><span className="result-count">{visible.length} BLENDS</span></div>
      <div className="product-grid catalogue-grid">{visible.map((p,i)=><ProductCard key={p.id} product={p} onAdd={onAdd} index={i}/>)}</div>
      <div className="catalogue-footnote">Product names, descriptions and prices are illustrative placeholders and can be replaced with the client's final catalogue.</div>
    </section>
  </main>
}
