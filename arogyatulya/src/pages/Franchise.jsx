import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BadgeCheck, Building2, ChartNoAxesCombined, CheckCircle2, Coffee, CookingPot, GraduationCap, Handshake, Headset, MapPin, Megaphone, PackageCheck, Phone, Store, TrainFront, Truck, Users, Wallet, Wheat } from 'lucide-react'
import Reveal from '../components/Reveal'

const packages = [
  { name: 'Taluka City', type: 'Compact setup package', price: '₹3,50,000', note: 'For neighbourhood markets and growing towns', featured: false },
  { name: 'District City', type: 'Standard setup package', price: '₹4,25,000', note: 'For busier town centres and commercial areas', featured: true },
  { name: 'Metro City', type: 'Full setup package', price: '₹5,00,000', note: 'For high-footfall urban locations', featured: false },
]
const support = [
  [Store, 'Complete store setup', 'A ready-to-open store setup as described in the franchise offering.'],
  [PackageCheck, 'Tea powder & masala supply', 'Core tea ingredients supplied by the company.'],
  [BadgeCheck, 'Product display support', 'Support to present the ArogyaTulya menu and products in-store.'],
  [Users, 'Training & guidance', 'Guidance to help partners get started and operate their outlet.'],
  [Headset, 'Dedicated company support', 'A point of contact for ongoing business support.'],
  [Megaphone, 'Marketing & growth support', 'Promotional and business growth support highlighted in the supplied material.'],
]
const locations = [
  [Building2, 'Residential areas'], [Users, 'Office & IT hubs'], [GraduationCap, 'Colleges & coaching centres'],
  [Store, 'Markets & shopping streets'], [TrainFront, 'Railway & bus stations'], [Truck, 'Highways & industrial areas'],
]
const menu = [['Regular Tea', '₹10'], ['Special Tea', '₹20'], ['Coffee', '₹40']]
const expenses = [['Shop rent', '₹8,000', '₹15,000', '₹25,000'], ['2 staff salaries', '₹18,000', '₹22,000', '₹26,000'], ['Utilities', '₹2,000', '₹3,000', '₹5,000'], ['Maintenance', '₹1,000', '₹1,500', '₹2,000'], ['Marketing', '₹2,000', '₹2,500', '₹3,000'], ['Total monthly expenses', '₹31,000', '₹44,000', '₹61,000']]
const market = [['1.2B kg', 'Annual tea consumption in India'], ['83%', 'Household reach stated in the poster'], ['₹253B', 'Tea market size stated for FY2025'], ['9.3%', 'Annual growth rate stated in the poster']]

export default function Franchise() {
  return <main className="franchise-page">
    <section className="franchise-hero">
      <div className="franchise-hero-copy">
        <span className="franchise-eyebrow"><span /> AROGYATULYA FRANCHISE OPPORTUNITY</span>
        <h1>Make chai<br />your <em>next chapter.</em></h1>
        <p>Bring a familiar daily ritual to your neighbourhood with an ArogyaTulya Tea Store. Explore the advertised packages, support and business details.</p>
        <div className="franchise-hero-actions"><a className="franchise-btn franchise-btn-gold" href="tel:+919076177077">Talk to our team <Phone size={18} /></a><a className="franchise-text-link" href="#packages">Explore packages <ArrowRight size={17} /></a></div>
        <div className="franchise-hero-proof"><strong>₹0</strong><span>Royalty advertised<br />in the franchise material</span><i /><strong>3</strong><span>Franchise package<br />options</span></div>
      </div>
      <div className="franchise-hero-art" aria-label="A cup of Indian chai"><img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1200&q=90" alt="Freshly prepared Indian chai" /><div className="franchise-roundel"><span>HEALTHY TEA</span><strong>WEALTHY<br />BUSINESS</strong><small>TOGETHER FOR A HEALTHIER TOMORROW</small></div><div className="franchise-art-caption"><Coffee size={19} /><span>One tea store.<br /><b>Many sales opportunities.</b></span></div></div>
    </section>

    <section className="franchise-market section-pad">
      <div className="franchise-section-intro"><span className="eyebrow">A DAILY CHAI HABIT</span><h2>A familiar ritual.<br /><em>A business opportunity.</em></h2><p>The supplied franchise material presents tea as a daily habit with opportunities for repeat visits and add-on sales.</p></div>
      <div className="franchise-market-grid">{market.map(([value, label]) => <div className="franchise-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      <p className="franchise-source-note">Market figures reproduced from the supplied ArogyaTulya franchise material. Please verify the figures and their original sources before public advertising.</p>
      <div className="franchise-cycle"><span>DAILY CHAI HABIT</span><ArrowRight /><span>MORNING & EVENING VISITS</span><ArrowRight /><span>REPEAT CUSTOMERS</span><ArrowRight /><span>ADD-ON FOOD SALES</span><ArrowRight /><span>MORE STORE OPPORTUNITIES</span></div>
    </section>

    <section id="packages" className="franchise-packages-section section-pad">
      <div className="franchise-section-intro centered"><span className="eyebrow">CHOOSE YOUR FORMAT</span><h2>Three ways to<br /><em>get started.</em></h2><p>Choose the package tier that matches your target location. The prices below are as listed in the supplied franchise details.</p></div>
      <div className="franchise-package-grid">{packages.map((item, i) => <article className={`franchise-package-card ${item.featured ? 'is-featured' : ''}`} key={item.name}>{item.featured && <span className="franchise-popular">STANDARD PACKAGE</span>}<div className="franchise-package-icon"><Store size={25} /></div><span className="franchise-package-index">0{i + 1} / FRANCHISE</span><h3>{item.name}</h3><p>{item.type}</p><strong className="franchise-price">{item.price}</strong><small className="franchise-package-note">{item.note}</small><a href={`mailto:info@arogyatulya.com?subject=${encodeURIComponent(item.name + ' franchise enquiry')}`} className="franchise-package-link">Enquire about this package <ArrowUpRight size={17} /></a></article>)}</div>
      <div className="franchise-royalty"><div><span>THE ADVERTISED ROYALTY MODEL</span><strong>₹0 <small>royalty</small></strong></div><p>The supplied material advertises zero royalty. Confirm the complete commercial terms, inclusions and any recurring charges directly with ArogyaTulya before signing.</p></div>
    </section>

    <section className="franchise-support-section section-pad">
      <div className="franchise-section-intro"><span className="eyebrow">WE HELP YOU GET STARTED</span><h2>Support from<br /><em>setup to growth.</em></h2><p>The franchise material lists practical support intended to help partners launch and grow their tea store.</p></div>
      <div className="franchise-support-grid">{support.map(([Icon, title, body], i) => <Reveal key={title} delay={i * .05} className="franchise-support-card"><span className="franchise-support-number">0{i + 1}</span><Icon size={29} /><h3>{title}</h3><p>{body}</p></Reveal>)}</div>
      <div className="franchise-supply-strip"><Wheat size={24} /><p><strong>Company supply:</strong> Tea powder and tea masala supply from ArogyaTulya is a key part of the advertised model.</p></div>
    </section>

    <section className="franchise-menu-section">
      <div className="franchise-menu-copy"><span className="eyebrow">ONE TEA STORE. MANY SALES OPPORTUNITIES.</span><h2>More than<br /><em>a cup of chai.</em></h2><p>Build your menu around tea and coffee, with additional food and beverage options listed in the franchise material.</p><div className="franchise-menu-pills"><span>Snacks</span><span>Bakery</span><span>Poha & upma</span><span>Local breakfast</span><span>Cold drinks</span></div></div>
      <div className="franchise-menu-prices">{menu.map(([name, price]) => <div key={name}><span>{name}</span><strong>{price}</strong></div>)}<small>Serving prices shown in the supplied material.</small></div>
    </section>

    <section className="franchise-numbers section-pad">
      <div className="franchise-section-intro"><span className="eyebrow">UNDERSTAND THE NUMBERS</span><h2>Know the model<br /><em>before you invest.</em></h2><p>The following operating figures are reproduced from the supplied franchise document to support an informed discussion with the company.</p></div>
      <div className="franchise-margin-card"><div><span>EXAMPLE: REGULAR TEA</span><strong>₹10</strong><small>Illustrative selling price per cup</small></div><div className="franchise-margin-breakdown"><p><span>Listed cost per cup</span><b>₹6.78</b></p><p><span>Contribution margin</span><b>32.2%</b></p><p><span>Tea powder</span><b>₹1.50</b></p><p><span>Milk</span><b>₹3.72</b></p><p><span>Tea masala</span><b>₹0.25</b></p><p><span>Sugar</span><b>₹0.61</b></p><p><span>Gas & water</span><b>₹0.50</b></p><p><span>Cleaning & waste</span><b>₹0.20</b></p></div></div>
      <div className="franchise-table-wrap"><div className="franchise-table-heading"><h3>Approx. monthly expenses</h3><span>As listed in the supplied material</span></div><table className="franchise-table"><thead><tr><th>Expense</th><th>Taluka</th><th>District</th><th>Metro</th></tr></thead><tbody>{expenses.map(row => <tr key={row[0]} className={row[0].startsWith('Total') ? 'total-row' : ''}>{row.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></table></div>
      <div className="franchise-table-wrap"><div className="franchise-table-heading"><h3>Break-even reference</h3><span>Daily cups needed, as stated in the poster</span></div><div className="franchise-break-even"><div><span>TALUKA</span><strong>321</strong><small>cups / day</small></div><div><span>DISTRICT</span><strong>456</strong><small>cups / day</small></div><div><span>METRO</span><strong>632</strong><small>cups / day</small></div></div></div>
      <div className="franchise-roi-wrap"><div className="franchise-table-heading"><h3>Illustrative monthly snapshot</h3><span>500 cups/day · ₹10 regular tea only</span></div><div className="franchise-roi-grid"><div><span>Taluka City</span><strong>₹17,300</strong><small>Monthly profit · 20.2 months recovery</small></div><div><span>District City</span><strong>₹4,300</strong><small>Monthly profit · 98.8 months recovery</small></div><div className="roi-warning"><span>Metro City</span><strong>−₹12,700</strong><small>Monthly result · listed as not feasible</small></div></div><p className="franchise-disclaimer">Important: These are estimates reproduced from the supplied material, before GST, tax and other charges. The poster's example shows a negative Metro result at 500 cups/day on ₹10 tea alone, while its stated Metro break-even is 632 cups/day. Actual results depend on location, rent, sales mix, operating costs and other factors. These figures are not a guarantee or investment advice; request a current, itemised financial model from the company before making a decision.</p></div>
      <div className="franchise-raw-material"><div><Wheat size={27} /><h3>Raw material planning</h3><p>Poster reference for 100 cups daily and a 30-day month.</p></div><div className="franchise-raw-grid"><span>Tea powder<strong>500g / 15kg</strong><small>Daily / monthly</small></span><span>Milk<strong>6L / 180L</strong><small>Daily / monthly</small></span><span>Tea masala<strong>50g / 1.5kg</strong><small>Daily / monthly</small></span><span>Sugar<strong>1kg / 30kg</strong><small>Daily / monthly</small></span></div></div>
    </section>

    <section className="franchise-locations section-pad"><div className="franchise-section-intro"><span className="eyebrow">FIND YOUR NEIGHBOURHOOD</span><h2>Where could your<br /><em>tea store thrive?</em></h2><p>Explore the location types highlighted in the ArogyaTulya franchise material.</p></div><div className="franchise-location-grid">{locations.map(([Icon, label]) => <div key={label}><Icon size={25} /><strong>{label}</strong></div>)}</div></section>

    <section className="franchise-journey section-pad"><div className="franchise-section-intro centered"><span className="eyebrow">YOUR PARTNER JOURNEY</span><h2>From first hello<br /><em>to your own store.</em></h2></div><div className="franchise-steps"><div><span>01</span><Handshake /><strong>Partner with us</strong></div><ArrowRight /><div><span>02</span><Store /><strong>Start your tea store</strong></div><ArrowRight /><div><span>03</span><ChartNoAxesCombined /><strong>Grow your business</strong></div><ArrowRight /><div><span>04</span><Wallet /><strong>Work towards your goals</strong></div></div></section>

    <section className="franchise-final-cta">
      <div>
        <span className="eyebrow">
          TOGETHER FOR A HEALTHIER TOMORROW
        </span>

        <h2>
          Ready to start
          <br />
          a <em>chai story?</em>
        </h2>

        <p>
          Speak with the ArogyaTulya team to confirm package inclusions,
          availability, location suitability and the latest financial details.
        </p>

        <div className="franchise-cta-actions">
          <a
            className="franchise-btn franchise-btn-dark"
            href="tel:+919076177077"
          >
            <Phone size={17} /> 9076177077
          </a>

          <a
            className="franchise-btn franchise-btn-outline"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=info%40arogyatulya.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Email franchise team <ArrowUpRight size={17} />
          </a>
        </div>
      </div>

      <div className="franchise-final-stamp">
        AT
        <span>
          TEA FOR
          <br />
          A HEALTHY LIFE
        </span>
      </div>
    </section>

  </main>
}
