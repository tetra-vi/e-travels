// Business contact details used across the site.
// TODO: replace the placeholder numbers/addresses with the client's real details.
export const contact = {
  whatsapp: '94770000000', // international format, digits only (no +, spaces or leading 0)
  whatsappDisplay: '+94 77 000 0000',
  phone: '+94110000000',
  phoneDisplay: '+94 11 000 0000',
  email: 'hello@ezytravels.lk',
  address: 'Galle Road, Colombo 03, Sri Lanka',
  hours: 'Every day, 8:00–20:00 (GMT+5:30)',
}

export const whatsappLink = (text = 'Hi EzyTravels! I’d like help planning a trip to Sri Lanka.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`
