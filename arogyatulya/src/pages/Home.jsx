import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Sprout,
  Heart,
  Flame,
  Star,
  ShieldCheck,
  Truck,
  RefreshCw,
  Flower2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import PouringAnimation from '../components/PouringAnimation'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const benefits = [
  { icon: Leaf, n: '01', title: 'Thoughtful ingredients', body: 'A considered blend of tea, spices and botanicals, chosen for flavour and character.' },
  { icon: Flame, n: '02', title: 'A ritual worth keeping', body: 'Inspired by the familiar comfort of a freshly brewed cup, made for everyday moments.' },
  { icon: Sprout, n: '03', title: 'Rooted in tradition', body: 'A contemporary expression of the chai culture that brings people together.' },
  { icon: Heart, n: '04', title: 'Made to be shared', body: 'A little warmth for slow mornings, long conversations and everything between.' },
]

export default function Home({ onAdd }) {
  return <main>
    <section className="hero hero-premium">

      {/* Background */}
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1800&q=90"
          alt="Freshly brewed Indian chai"
        />
      </div>

      <div className="hero-gradient" />

      {/* Main content */}
      <div className="hero-main-content">

        <span className="eyebrow">
          <Leaf size={15} />
          THE ART OF INDIAN CHAI
        </span>

        <h1>
          A little warmth.
          <br />
          A lot of <em>tradition.</em>
        </h1>

        <p className="hero-lede">
          Discover the comforting taste of authentic Indian chai.
          Thoughtfully imagined for the little moments that
          make every day special.
        </p>

        <div className="hero-buttons">
          <Link to="/our-chai" className="button button-dark">
            Explore Our Chai <ArrowRight size={17} />
          </Link>

          <a href="#story" className="button button-outline">
            Our Story <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="hero-note">
          <div className="note-stamp">
            <Leaf size={20} />
          </div>
          <div>
            <strong>Rooted in Indian traditions</strong>
            <span>Made for today's chai lovers.</span>
          </div>
        </div>

      </div>

      {/* Floating feature cards */}
      <div className="hero-highlights">

        <div className="hero-highlight">
          <span><Leaf /></span>
          <div>
            <strong>Thoughtful Ingredients</strong>
            <small>Carefully selected blends.</small>
          </div>
        </div>

        <div className="hero-highlight">
          <span><Sprout /></span>
          <div>
            <strong>Traditional Roots</strong>
            <small>Inspired by Indian chai culture.</small>
          </div>
        </div>

        <div className="hero-highlight">
          <span><Flame /></span>
          <div>
            <strong>Rich Flavours</strong>
            <small>Spices, aroma and warmth.</small>
          </div>
        </div>

        <div className="hero-highlight">
          <span><Heart /></span>
          <div>
            <strong>Everyday Rituals</strong>
            <small>A little pause, every day.</small>
          </div>
        </div>

      </div>

      {/* Product packaging */}
      <div className="hero-product">

        <div className="hero-product-image">
          <img
            src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1000&q=90"
            alt="A cup of Indian chai"
          />
        </div>

        <div className="chai-package">
          <div className="package-logo">
            <Leaf size={30} />
            <strong>ArogyaTulya</strong>
            <small>THE EVERYDAY CHAI RITUAL</small>
          </div>

          <div className="package-title">
            MASALA
            <strong>CHAI</strong>
          </div>

          <div className="package-bottom">
            <span>AN EVERYDAY FAVOURITE</span>
            <span>100 g · SAMPLE PACK</span>
          </div>
        </div>

      </div>

      {/* Bottom benefits strip */}
      <div className="hero-bottom-strip">

        <div className="strip-item">
          <Truck />
          <div>
            <strong>Free Shipping</strong>
            <small>Placeholder benefit</small>
          </div>
        </div>

        <div className="strip-item">
          <Leaf />
          <div>
            <strong>Thoughtful Blends</strong>
            <small>Made with care</small>
          </div>
        </div>

        <div className="strip-item">
          <ShieldCheck />
          <div>
            <strong>Quality First</strong>
            <small>Every cup matters</small>
          </div>
        </div>

        <div className="strip-item">
          <RefreshCw />
          <div>
            <strong>Chai, Your Way</strong>
            <small>Find your favourite</small>
          </div>
        </div>

      </div>

    </section>

    <section id="pour" className="pour-section section-pad">
      <div className="section-intro">
        <Reveal><span className="eyebrow">THE BEAUTY IS IN THE BREW</span><h2>Hear that? That's<br /><em>your moment</em> brewing.</h2><p>Before the first sip, there's the pour. The aroma. The pause. We believe the little things make a day feel whole.</p></Reveal>
      </div>
      <PouringAnimation />
      <div className="pour-side-note"><span>02 — THE DAILY RITUAL</span><p>Pour generously.<br />Stay a little longer.</p></div>
    </section>

    <section id="benefits" className="benefits-section section-pad">
      <Reveal className="section-heading-row"><div><span className="eyebrow">OUR WAY OF MAKING CHAI</span><h2>Good things,<br /><em>in every cup.</em></h2></div><p>Not a promise of miracles. Just a thoughtful approach to the ingredients, flavours and rituals we bring together.</p></Reveal>
      <div className="benefit-grid">{benefits.map((b, i) => <Reveal delay={i * .08} className="benefit-item" key={b.n}><div className="benefit-top"><span>{b.n}</span><b.icon size={25} strokeWidth={1.35} /></div><h3>{b.title}</h3><p>{b.body}</p></Reveal>)}</div>
    </section>

    <section className="collection-section section-pad">
      <div className="collection-head"><Reveal><span className="eyebrow">A CUP FOR EVERY KIND OF DAY</span><h2>Meet your new<br /><em>favourite ritual.</em></h2></Reveal><Reveal><Link to="/our-chai" className="text-link">Explore all chai <ArrowUpRight size={16} /></Link></Reveal></div>
      <div className="product-grid home-products">{products.slice(0, 3).map((p, i) => <ProductCard key={p.id} product={p} onAdd={onAdd} index={i} />)}</div>
    </section>

    <section id="story" className="story-section">
      <div className="story-image"><img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85" alt="Tea being prepared with natural ingredients" loading="lazy" /></div>
      <div className="story-copy"><span className="eyebrow">A STORY STEEPED IN FEELING</span><h2>From our roots<br />to <em>your routine.</em></h2><p>Chai has always been more than what's in the cup. It's the first welcome at home, the conversation that runs late, the familiar comfort of someone asking, “Ek chai?”</p><p>ArogyaTulya is imagined around that feeling — bringing the richness of Indian chai culture into a thoughtful, contemporary experience.</p><Link to="/our-chai" className="button button-light">Find your chai <ArrowRight size={16} /></Link><span className="story-watermark">AT.</span></div>
    </section>

    <section className="testimonial-section section-pad">
      <Reveal><span className="eyebrow">KIND WORDS, WARM CUPS</span><h2>A little love<br /><em>from the chai table.</em></h2></Reveal>
      <div className="testimonial-grid">
        {[['“A lovely little ritual to look forward to. The flavour feels familiar in the best way.”', 'Sample customer', '01'], ['“The kind of chai that makes you put your phone down and enjoy the moment.”', 'Sample customer', '02'], ['“Beautifully presented and a comforting cup. Looking forward to trying more.”', 'Sample customer', '03']].map(([q, n, num]) => <Reveal className="quote-card" key={num}><div className="quote-stars"><Star /><Star /><Star /><Star /><Star /></div><blockquote>{q}</blockquote><div className="quote-by"><span>{num}</span><strong>{n}</strong><small>PROTOTYPE TESTIMONIAL</small></div></Reveal>)}
      </div><p className="sample-note">Testimonials shown are sample copy for prototype presentation.</p>
    </section>
    <section className="closing-cta"><span className="eyebrow">MAKE ROOM FOR A BETTER PAUSE</span><h2>Your next favourite<br /><em>cup is waiting.</em></h2><Link className="button button-light" to="/our-chai">Explore the collection <ArrowRight size={16} /></Link><div className="closing-seal">A<br />T</div></section>
  </main>
}