import ContactSection from '../components/ContactSection.jsx'
import Icon from '../components/Icon.jsx'

const faqs = [
  { q: 'Do I need a visa to visit Sri Lanka?', a: 'Most nationalities need an Electronic Travel Authorisation (ETA) before arrival. We’ll send you the official link and guidance after booking a package.' },
  { q: 'When is the best time to visit?', a: 'December to April is best for the south and west coasts and hill country; May to September suits the east coast (Arugam Bay, Trincomalee). Sri Lanka is a year-round destination — we’ll plan around the weather.' },
  { q: 'Can I cancel or change my booking?', a: 'Most experiences offer free cancellation up to 24 hours before the start. Multi-day packages have flexible date changes — the exact policy is shown on each tour page.' },
  { q: 'Are your guides and drivers licensed?', a: 'Yes. Every guide is licensed by the Sri Lanka Tourism Development Authority, and our vehicles are insured, air-conditioned and regularly inspected.' },
  { q: 'Can you arrange airport pickup?', a: 'Absolutely. Airport transfers from Bandaranaike International Airport (CMB) are included in all packages and can be added to any booking.' },
]

export default function Contact() {
  return (
    <div className="page">
      <div className="container">
        <ContactSection />

        <section className="section faq">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Quick answers</span>
              <h2>Frequently asked questions</h2>
            </div>
          </div>
          <div className="faq__list">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq__item reveal" style={{ '--d': `${i * 60}ms` }}>
                <summary>
                  {f.q}
                  <span className="faq__toggle"><Icon name="plus" size={18} /></span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
