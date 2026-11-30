import ContactSection from '../components/ContactSection.jsx'
import Icon from '../components/Icon.jsx'

const faqs = [
  { q: 'Do I need a visa to visit Sri Lanka?', a: 'Most visitors need an ETA (Electronic Travel Authorisation), which you apply for online before you fly. If you book a package with us, we’ll send you the official link and help if you get stuck.' },
  { q: 'When is the best time to visit?', a: 'It depends where you want to go. The south and west coasts are best from December to April, and the east coast from May to September. Because the monsoons hit different sides at different times, somewhere is always dry. Tell us your dates and we’ll plan around it.' },
  { q: 'Can I cancel or change my booking?', a: 'Most day trips can be cancelled for free up to 24 hours before. For round tours we can usually move your dates. Each tour page shows its own policy.' },
  { q: 'Are your guides and drivers licensed?', a: 'Yes. All our guides are licensed by the Sri Lanka Tourism Development Authority, and our cars are insured and air-conditioned.' },
  { q: 'Can you arrange airport pickup?', a: 'Yes. Pickup from Colombo airport (CMB) is included in every round tour, and you can add it to any other booking.' },
]

export default function Contact() {
  return (
    <div className="page">
      <div className="container">
        <ContactSection />

        <section className="section faq">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Before you ask</span>
              <h2>Questions we get a lot</h2>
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
