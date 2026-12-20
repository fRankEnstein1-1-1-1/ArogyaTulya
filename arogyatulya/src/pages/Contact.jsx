
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'

const CONTACT_EMAIL = 'info@arogyatulya.com'

const GMAIL_LINK =
  'https://mail.google.com/mail/?view=cm&fs=1&to=info%40arogyatulya.com'

const colors = {
  green: 'var(--at-green, #07552A)',
  dark: 'var(--at-text, #123B25)',
  cream: 'var(--at-page, #FFF5D9)',
  yellow: 'var(--at-gold, #F4C526)',
  sage: 'var(--at-section, #EAF0DF)',
  muted: 'var(--at-muted, #596B54)',
}

const styles = {
  page: {
    background: 'var(--at-surface, #FFF5D9)',
    color: colors.dark,
    minHeight: '100vh',
    overflow: 'hidden',
  },
  hero: {
    padding: 'clamp(90px, 12vw, 150px) 8% 75px',
    background: '#07552A',
    color: '#FFF5D9',
  },
  eyebrow: {
    display: 'block',
    fontSize: '13px',
    fontWeight: 700,
    letterSpacing: '3px',
    marginBottom: '22px',
    color: colors.yellow,
  },
  heroTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(48px, 8vw, 90px)',
    lineHeight: 1.05,
    fontWeight: 600,
    margin: '0 0 25px',
    color: '#FFF5D9',
  },
  heroText: {
    fontSize: 'clamp(16px, 2vw, 19px)',
    lineHeight: 1.8,
    maxWidth: '570px',
    color: '#E4EEDC',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
    gap: 'clamp(35px, 6vw, 90px)',
    alignItems: 'center',
    padding: 'clamp(55px, 8vw, 100px) 8%',
  },
  heading: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(38px, 5vw, 58px)',
    lineHeight: 1.15,
    color: colors.green,
    margin: '0 0 20px',
  },
  description: {
    fontSize: '17px',
    lineHeight: 1.8,
    color: colors.muted,
    maxWidth: '520px',
    marginBottom: '35px',
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: '15px',
  },
  card: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    padding: '24px 20px',
    background: 'var(--at-card, #FFFFFF)',
    border: '1px solid var(--at-border, #E1E8D9)',
    borderRadius: '14px',
    textDecoration: 'none',
    color: colors.dark,
    minWidth: 0,
  },
  cardIcon: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    display: 'grid',
    placeItems: 'center',
    background: colors.sage,
    color: colors.green,
    marginBottom: '5px',
  },
  cardLabel: {
    fontSize: '11px',
    letterSpacing: '2px',
    fontWeight: 700,
    color: colors.muted,
  },
  cardValue: {
    fontSize: '17px',
    fontWeight: 700,
    overflowWrap: 'anywhere',
    color: colors.dark,
  },
  panel: {
    background: colors.sage,
    border: '1px solid var(--at-border, #D7E3CE)',
    borderRadius: '22px',
    padding: 'clamp(28px, 5vw, 55px)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '18px',
  },
  panelIcon: {
    width: '65px',
    height: '65px',
    display: 'grid',
    placeItems: 'center',
    borderRadius: '50%',
    background: colors.green,
    color: 'var(--at-green-text, #FFF5D9)',
    margin: '5px 0',
  },
  panelHeading: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(30px, 4vw, 43px)',
    lineHeight: 1.15,
    color: colors.green,
    margin: 0,
  },
  panelText: {
    fontSize: '16px',
    lineHeight: 1.8,
    color: colors.muted,
    margin: 0,
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    padding: '16px 26px',
    background: colors.green,
    color: 'var(--at-green-text, #FFFFFF)',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '15px',
    borderRadius: '50px',
    marginTop: '8px',
    transition: 'background 0.2s ease',
  },
  note: {
    color: colors.muted,
    fontSize: '13px',
    lineHeight: 1.6,
  },
}

export default function Contact() {
  return (
    <main style={styles.page}>

      {/* Hero */}
      <section style={styles.hero}>
        <span style={styles.eyebrow}>LET'S CONNECT</span>

        <h1 style={styles.heroTitle}>
          Good things
          <br />
          start with <em style={{ color: colors.yellow }}>hello.</em>
        </h1>

        <p style={styles.heroText}>
          Questions about ArogyaTulya tea, products or business
          opportunities? Reach out to the team.
        </p>
      </section>

      {/* Contact Details */}
      <section style={styles.content}>

        <div>
          <span style={styles.eyebrow}>CONTACT AROGYATULYA</span>

          <h2 style={styles.heading}>
            We'd love to
            <br />
            <em>hear from you.</em>
          </h2>

          <p style={styles.description}>
            Get in touch for product enquiries, franchise opportunities
            or simply to know more about ArogyaTulya.
          </p>

          <div style={styles.cards}>

            <a href="tel:+919076177077" style={styles.card}>
              <span style={styles.cardIcon}>
                <Phone size={21} />
              </span>
              <small style={styles.cardLabel}>CALL US</small>
              <strong style={styles.cardValue}>9076177077</strong>
              <ArrowUpRight
                size={18}
                style={{ position: 'absolute', right: 18, top: 22 }}
              />
            </a>

            <a
              href={GMAIL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.card}
            >
              <span style={styles.cardIcon}>
                <Mail size={21} />
              </span>
              <small style={styles.cardLabel}>EMAIL US</small>
              <strong style={styles.cardValue}>{CONTACT_EMAIL}</strong>
              <ArrowUpRight
                size={18}
                style={{ position: 'absolute', right: 18, top: 22 }}
              />
            </a>

            <div style={styles.card}>
              <span style={styles.cardIcon}>
                <MapPin size={21} />
              </span>
              <small style={styles.cardLabel}>FIND US</small>
              <strong style={styles.cardValue}>India</strong>
              <span style={{ fontSize: '14px', color: colors.muted }}>
                Connect with us for details.
              </span>
            </div>

          </div>
        </div>

        {/* Gmail Panel */}
        <div style={styles.panel}>
          <span style={styles.eyebrow}>WRITE TO US</span>

          <div style={styles.panelIcon}>
            <Mail size={30} />
          </div>

          <h3 style={styles.panelHeading}>
            Let's start a conversation.
          </h3>

          <p style={styles.panelText}>
            Have something in mind? Open Gmail and write to our team.
            You can enter your own subject and message.
          </p>

          <a
            href={GMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.button}
          >
            Open Gmail <ArrowUpRight size={18} />
          </a>

          <small style={styles.note}>
            Opens Gmail in a new browser tab. Sign in if prompted.
          </small>
        </div>

      </section>
    </main>
  )
}
