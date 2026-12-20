import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Sprout,
  HeartPulse,
  ShieldCheck,
  Flame,
  Star,
  Coffee,
  CookingPot,
  Factory,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import PouringAnimation from '../components/PouringAnimation'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { Handshake } from 'lucide-react'

const benefits = [
  { icon: Leaf, n: '01', title: '100% Natural Tea', body: 'Natural goodness is at the heart of the ArogyaTulya tea experience.' },
  { icon: HeartPulse, n: '02', title: 'Boosts Immunity', body: 'A benefit highlighted in the ArogyaTulya brand material.' },
  { icon: ShieldCheck, n: '03', title: 'Rich in Antioxidants', body: 'A tea choice that brings antioxidant-rich goodness to the cup.' },
  { icon: Star, n: '04', title: 'Great Taste', body: 'A delicious cup made to be enjoyed by every family.' },
]

const preparation = [
  { icon: CookingPot, number: '01', title: 'Traditional Bhatti', subtitle: 'Authentic taste with rich aroma', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85' },
  { icon: Flame, number: '02', title: 'Gas Stove', subtitle: 'Consistent quality and taste', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85' },
  { icon: Factory, number: '03', title: 'Advanced Machine', subtitle: 'High hygiene and premium quality', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85' },
]

export default function Home({ onAdd }) {
  return <main>
    <section className="hero hero-premium">
      <div className="hero-background">
        <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1800&q=90" alt="A freshly brewed cup of Indian chai" />
      </div>
      <div className="hero-gradient" />

      <div className="hero-main-content">
        <span className="eyebrow"><Leaf size={16} /> TEA FOR A HEALTHY LIFE</span>
        <h1>Goodness in<br />every <em>sip.</em></h1>
        <p className="hero-lede">Health in every cup. Discover the warmth, flavour and everyday comfort of ArogyaTulya tea.</p>
        <div className="hero-buttons">
          <Link to="/our-chai" className="button button-dark">Explore Our Chai <ArrowRight size={18} /></Link>
          <a href="#story" className="button button-outline">Our Story <ArrowUpRight size={17} /></a>
        </div>
        <div className="hero-note">
          <div className="note-stamp"><Sprout size={22} /></div>
          <div><strong>Choose ArogyaTulya</strong><span>For a healthier tomorrow.</span></div>
        </div>
      </div>

      <div className="hero-highlights">
        <div className="hero-highlight"><span><Leaf /></span><div><strong>100% Natural Tea</strong><small>Natural goodness in every cup.</small></div></div>
        <div className="hero-highlight"><span><HeartPulse /></span><div><strong>Boosts Immunity</strong><small>A benefit featured by the brand.</small></div></div>
        <div className="hero-highlight"><span><ShieldCheck /></span><div><strong>Rich in Antioxidants</strong><small>Goodness in every sip.</small></div></div>
        <div className="hero-highlight"><span><Star /></span><div><strong>Great Taste</strong><small>A cup for every family.</small></div></div>
      </div>

      <div className="hero-product">
        <div className="hero-product-image">
          <img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1000&q=90" alt="A warm cup of chai" />
        </div>
        <div className="chai-package">
          <div className="package-logo"><Leaf size={30} /><strong>ArogyaTulya</strong><small>TEA FOR A HEALTHY LIFE</small></div>
          <div className="package-title">GOODNESS<strong>IN EVERY SIP</strong></div>
          <div className="package-bottom"><span>MADE WITH CARE</span><span>MADE FOR EVERYDAY</span></div>
        </div>
      </div>

      <div className="hero-bottom-strip">
        <div className="strip-item"><Leaf /><div><strong>Natural Goodness</strong><small>Tea for a healthy life</small></div></div>
        <div className="strip-item"><Coffee /><div><strong>Delicious Taste</strong><small>A satisfying cup</small></div></div>
        <div className="strip-item"><Sprout /><div><strong>Premium Quality</strong><small>Made with care</small></div></div>
        <div className="strip-item"><Users /><div><strong>For Every Family</strong><small>Share the chai moment</small></div></div>
      </div>
    </section>

    <section id="pour" className="pour-section section-pad">
      <div className="section-intro">
        <Reveal><span className="eyebrow">GOODNESS IN EVERY SIP</span><h2>Every cup has<br /><em>a little magic.</em></h2><p>From the first pour to the final sip, make a little room for the warmth and comfort of ArogyaTulya chai.</p></Reveal>
      </div>
      <PouringAnimation />
      <div className="pour-side-note"><span>02 — THE DAILY CHAI RITUAL</span><p>Pour generously.<br />Share the goodness.</p></div>
    </section>

    <section id="benefits" className="benefits-section section-pad">
      <Reveal className="section-heading-row"><div><span className="eyebrow">WHY AROGYATULYA</span><h2>Goodness in every<br /><em>cup.</em></h2></div><p>Natural tea, delicious taste and the goodness of tea traditions — discover what makes ArogyaTulya special.</p></Reveal>
      <div className="benefit-grid">{benefits.map((b, i) => <Reveal delay={i * .08} className="benefit-item" key={b.n}><div className="benefit-top"><span>{b.n}</span><b.icon size={27} strokeWidth={1.5} /></div><h3>{b.title}</h3><p>{b.body}</p></Reveal>)}</div>
    </section>

    <section className="collection-section section-pad">
      <div className="collection-head"><Reveal><span className="eyebrow">EXPLORE THE AROGYATULYA RANGE</span><h2>Find your kind<br /><em>of chai.</em></h2></Reveal><Reveal><Link to="/our-chai" className="text-link">View all 8 varieties <ArrowUpRight size={17} /></Link></Reveal></div>
      <div className="product-grid home-products">{products.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} onAdd={onAdd} index={i} />)}</div>
    </section>

    <section id="story" className="story-section">
      <div className="story-image"><img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85" alt="A cup of tea prepared for sharing" loading="lazy" /></div>
      <div className="story-copy"><span className="eyebrow">AROGYATULYA — TEA FOR A HEALTHY LIFE</span><h2>Pure, healthy<br />& <em>delicious tea.</em></h2><p>Goodness in every sip. Health in every cup. ArogyaTulya brings together the everyday love for chai and a brand philosophy centred on natural goodness, taste and quality.</p><p>Whether it is a familiar regular tea or a refreshing speciality, there is an ArogyaTulya cup for the moments you love.</p><Link to="/our-chai" className="button button-light">Discover our varieties <ArrowRight size={17} /></Link><span className="story-watermark">AT.</span></div>
    </section>

    <section className="preparation-section section-pad">
      <Reveal className="preparation-heading"><span className="eyebrow">THE AROGYATULYA WAY</span><h2>How our tea<br /><em>is made.</em></h2><p>Three preparation approaches featured in the ArogyaTulya story, each bringing its own character to the cup.</p></Reveal>
      <div className="preparation-grid">{preparation.map((item, i) => <Reveal className="preparation-card" delay={i * .1} key={item.number}><div className="preparation-image"><img src={item.image} alt={item.title} loading="lazy"/><span>{item.number}</span></div><div className="preparation-copy"><item.icon size={25}/><h3>{item.title}</h3><p>{item.subtitle}</p></div></Reveal>)}</div>
    </section>

    <section className="menu-highlight">
      <div><span className="eyebrow">A CUP FOR EVERY MOMENT</span><h2>Chai, coffee<br />& good company.</h2><p>Explore the everyday menu featured by ArogyaTulya.</p></div>
      <div className="menu-price-list"><div><span>Regular Tea</span><strong>₹10</strong></div><div><span>Special Tea</span><strong>₹20</strong></div><div><span>Coffee</span><strong>₹40</strong></div><small>Serving prices as shown in the client's franchise poster.</small></div>
    </section>

    <section className="franchise-section section-pad">
      <div className="franchise-copy"><span className="eyebrow">GROW WITH AROGYATULYA</span><h2>Healthy tea.<br/><em>Wealthy business.</em></h2><p>Bring the ArogyaTulya chai experience to your neighbourhood. Explore our advertised partnership packages and receive support from setup to day-to-day operations.</p><Link to="/contact" className="button button-light">Enquire about a franchise <ArrowRight size={17}/></Link></div>
      <div className="franchise-packages"><span className="package-kicker">FRANCHISE OPTIONS</span><div><span>Taluka City</span><strong>₹3.50 lakh</strong></div><div><span>District City</span><strong>₹4.25 lakh</strong></div><div><span>Metro City</span><strong>₹5.00 lakh</strong></div><p>₹0 royalty advertised by the brand.</p><small>Package figures and terms are subject to confirmation by ArogyaTulya.</small></div>
      <div className="franchise-support"><span>PARTNER SUPPORT</span><p>Store setup · Product display · Training · Tea powder &amp; masala supply · Marketing support</p></div>
    </section>

    <section className="home-franchise-callout section-pad">
      <div className="home-franchise-mark"><Handshake size={42}/><span>GROW WITH<br/>AROGYATULYA</span></div>
      <div className="home-franchise-copy"><span className="eyebrow">A BUSINESS OPPORTUNITY</span><h2>Love chai? Make it<br/><em>your business.</em></h2><p>Explore three advertised franchise packages, company support and the details to consider before opening your ArogyaTulya Tea Store.</p></div>
      <Link to="/franchise" className="button button-dark">Explore franchise <ArrowRight size={18}/></Link>
    </section>

    <section className="testimonial-section section-pad">
      <Reveal><span className="eyebrow">MADE FOR CHAI LOVERS</span><h2>Everyday moments,<br /><em>made warmer.</em></h2></Reveal>
      <div className="testimonial-grid">
        {[['“A lovely little ritual to look forward to. The flavour feels familiar in the best way.”', 'Sample customer', '01'], ['“The kind of chai that makes you put your phone down and enjoy the moment.”', 'Sample customer', '02'], ['“A comforting cup to share with family and friends.”', 'Sample customer', '03']].map(([q, n, num]) => <Reveal className="quote-card" key={num}><div className="quote-stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>{q}</blockquote><div className="quote-by"><span>{num}</span><strong>{n}</strong><small>PROTOTYPE TESTIMONIAL</small></div></Reveal>)}
      </div><p className="sample-note">Testimonials shown are sample copy for prototype presentation.</p>
    </section>
    <section className="closing-cta"><span className="eyebrow">TEA FOR A HEALTHY LIFE</span><h2>Choose ArogyaTulya<br /><em>for a healthier tomorrow.</em></h2><Link className="button button-light" to="/our-chai">Explore our chai <ArrowRight size={17} /></Link><div className="closing-seal">A<br />T</div></section>
  </main>
}
