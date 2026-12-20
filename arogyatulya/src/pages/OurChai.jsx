import { useMemo, useState } from 'react'
import { ArrowDown, SlidersHorizontal, Leaf } from 'lucide-react'
import Reveal from '../components/Reveal'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function OurChai({ onAdd }) {
  const [category, setCategory] = useState('All Chai')
  const visible = useMemo(() => category === 'All Chai' ? products : products.filter(p => p.category === category), [category])
  return <main className="shop-page">
    <section className="shop-hero">
      <div className="shop-hero-bg" />
      <div className="shop-hero-copy"><span className="eyebrow"><Leaf size={15}/> THE AROGYATULYA COLLECTION</span><h1>Eight ways<br />to enjoy <em>chai.</em></h1><p>From everyday favourites to refreshing speciality varieties, find the ArogyaTulya cup that feels just right.</p><a href="#catalogue" className="shop-scroll">DISCOVER OUR VARIETIES <ArrowDown size={16}/></a></div>
      <div className="shop-hero-photo"><img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1100&q=85" alt="A freshly brewed cup of tea" /></div>
      <span className="shop-side-caption">GOODNESS IN EVERY SIP</span>
    </section>
    <section id="catalogue" className="catalogue section-pad">
      <Reveal className="catalogue-heading"><div><span className="eyebrow">FIND YOUR FAVOURITE</span><h2>Our chai <em>varieties.</em></h2></div><p>Explore the eight tea varieties featured in the ArogyaTulya collection.</p></Reveal>
      <div className="filter-bar"><div className="filter-label"><SlidersHorizontal size={17}/> FILTER BY</div><div className="filter-pills">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? 'selected' : ''}>{c}</button>)}</div><span className="result-count">{visible.length} VARIETIES</span></div>
      <div className="product-grid catalogue-grid">{visible.map((p, i) => <ProductCard key={p.id} product={p} onAdd={onAdd} index={i}/>)}</div>
      <div className="catalogue-footnote">Product images are representative visuals for this prototype. Product prices and pack sizes can be added when supplied by the client.</div>
    </section>
  </main>
}
