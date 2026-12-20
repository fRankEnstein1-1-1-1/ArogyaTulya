import { Leaf, HeartPulse, ShieldCheck, Star, Coffee, Sprout, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

const benefits = [
  [Leaf, 'Natural goodness', 'A tea experience centred on natural goodness and the simple pleasure of a well-made cup.'],
  [HeartPulse, 'A wellness-led choice', 'ArogyaTulya presents tea as part of a mindful, feel-good everyday routine.'],
  [ShieldCheck, 'Care in every cup', 'Made with care, with a focus on quality and a satisfying tea experience.'],
  [Star, 'Flavour worth sharing', 'From familiar regular tea to distinctive speciality blends, there is a cup for every mood.'],
]
export default function Benefits() {
  return <main className="inner-page benefits-page">
    <section className="inner-hero"><span className="eyebrow">WHY AROGYATULYA</span><h1>Goodness in every<br/><em>cup.</em></h1><p>Pure, healthy and delicious tea — made with care, for a better life.</p><Link className="button button-dark" to="/our-chai">Explore our chai <ArrowRight size={17}/></Link></section>
    <section className="inner-content section-pad"><Reveal><span className="eyebrow">THE AROGYATULYA PROMISE</span><h2>A little goodness<br/>in your everyday.</h2><p className="inner-lede">ArogyaTulya brings together the warmth of tea, flavour and a wellness-inspired brand philosophy.</p></Reveal>
      <div className="inner-benefit-grid">{benefits.map(([Icon,title,body],i)=><Reveal key={title} delay={i*.07} className="inner-benefit"><span className="inner-number">0{i+1}</span><Icon size={32}/><h3>{title}</h3><p>{body}</p></Reveal>)}</div>
    </section>
    <section className="inner-band"><Coffee size={34}/><div><span className="eyebrow">FIND YOUR FAVOURITE</span><h2>Eight tea varieties.<br/>One lovely ritual.</h2></div><Link className="button button-light" to="/our-chai">Discover the range <ArrowRight size={17}/></Link></section>
  </main>
}
