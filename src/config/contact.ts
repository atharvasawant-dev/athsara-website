export const ATHARVA_WHATSAPP = '918591712972'
export const SALMAN_WHATSAPP = '917559113550'

export const contactConfig = {
  business: {
    name: 'ATHSARA',
    location: 'Mumbai, India',
    email: 'atharvasawant10@gmail.com',
  },
  team: {
    atharva: {
      name: 'Atharva Sawant',
      role: 'Developer',
      email: 'atharvasawant10@gmail.com',
      phone: '+91 85917 12972',
      whatsapp: ATHARVA_WHATSAPP,
      linkedin: 'https://www.linkedin.com/in/atharva-sawant-763153326/',
    },
    salman: {
      name: 'Salman Maredia',
      role: 'Cybersecurity',
      phone: '+91 75591 13550',
      whatsapp: SALMAN_WHATSAPP,
      linkedin: 'https://www.linkedin.com/in/salman-maredia/',
    },
  },
  services: [
    'Website Development',
    'Software Development',
    'AI Solutions & Automation',
    'Cybersecurity',
    'Cloud & Infrastructure',
    'Other',
  ],
} as const

export type ProjectEnquiry = {
  fullName: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  description: string
}

export function formatEnquiryMessage(enquiry: ProjectEnquiry) {
  return [
    'NEW PROJECT ENQUIRY — ATHSARA',
    '',
    `Client Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Company: ${enquiry.company.trim() || 'Not provided'}`,
    `Service Required: ${enquiry.service}`,
    `Budget: ${enquiry.budget.trim() || 'Not provided'}`,
    '',
    'Project Description:',
    enquiry.description,
    '',
    'Source: ATHSARA Website',
  ].join('\n')
}

export function whatsappEnquiryUrl(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
