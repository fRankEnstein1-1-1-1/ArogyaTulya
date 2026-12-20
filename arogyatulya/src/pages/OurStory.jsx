import { Link } from 'react-router-dom'
import { ArrowRight, CookingPot, Flame, Factory } from 'lucide-react'
import Reveal from '../components/Reveal'

const methods = [
  [
    CookingPot,
    'Traditional Bhatti',
    'Authentic taste with rich aroma.',
    'https://images.unsplash.com/photo-1762999001283-3148b4bfc0ab?q=80&w=1200&h=800&fit=crop&auto=format',
    'A pot cooking over an open fire representing traditional bhatti brewing',
    'center 40%'
  ],
  [
    Flame,
    'Gas Stove',
    'Consistent quality and taste.',
    'https://images.unsplash.com/photo-1607324772107-8ad6740ca195?q=80&w=1200&h=800&fit=crop&auto=format',
    'A gas stove representing controlled chai preparation',
    'center center'
  ],
  [
    Factory,
    'Advanced Machine',
    'A focus on hygiene and premium quality.',
    'https://images.unsplash.com/photo-1768319303666-6cc0373b5424?q=80&w=1200&h=800&fit=crop&auto=format',
    'Tea brewing and ceremony equipment on a counter representing machine-assisted preparation',
    'center 35%'
  ]
]

export default function OurStory() {
  return (
    <main className="inner-page story-page">
      <section className="inner-hero story-hero">
        <span className="eyebrow">OUR STORY · AROGYATULYA</span>
        <h1>
          Tea for a<br />
          <em>healthy life.</em>
        </h1>
        <p>Goodness in every sip. Health in every cup.</p>
        <a href="#story-details" className="button button-dark">
          Discover our story <ArrowRight size={17} />
        </a>
      </section>

      <section id="story-details" className="story-detail section-pad">
        <div className="story-detail-image">
          <img
            src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85"
            alt="A freshly brewed cup of chai"
          />
        </div>
        <Reveal className="story-detail-copy">
          <span className="eyebrow">MADE WITH CARE</span>
          <h2>
            Pure, healthy
            <br />
            &amp; <em>delicious tea.</em>
          </h2>
          <p>
            ArogyaTulya celebrates the everyday love for chai through a range of tea varieties and a
            focus on taste, care and quality.
          </p>
          <p>
            From the comfort of regular tea to the refreshing character of green, tulsi, ginger and
            mint, the range is made for the moments worth sharing.
          </p>
          <Link to="/our-chai" className="text-link">
            Meet the tea varieties <ArrowRight size={17} />
          </Link>
        </Reveal>
      </section>

      <section className="story-methods section-pad">
        <Reveal>
          <span className="eyebrow">THE AROGYATULYA WAY</span>
          <h2>
            Different ways to
            <br />
            <em>make a good cup.</em>
          </h2>
          <p>Three preparation methods featured in the ArogyaTulya brand material.</p>
        </Reveal>

        <div className="story-method-grid">
          {methods.map(([Icon, title, body, imageUrl, alt, objectPosition], i) => (
            <div className="story-method" key={title}>
              <div className="story-method-media">
                <img
                  src={imageUrl}
                  alt={alt}
                  loading="lazy"
                  style={{ objectPosition }}
                />
              </div>
              <div className="story-method-header">
                <span>0{i + 1}</span>
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}