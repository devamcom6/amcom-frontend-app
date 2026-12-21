import { config } from '@/config/env'

export const COMPANY = {
  name: 'Amcom',
  tagline: 'Your trusted real estate partner',
  description:
    'Amcom is your trusted partner in real estate. We connect buyers, sellers, and renters with exceptional properties through innovative technology and personalized service.',
  address: "#36B Ada-George Road, First Floor, Hellen's Plaza, by Pepperoni Junction, Rumuepirikom, Port Harcourt, Rivers State",
  /** `label` is what visitors see; `tel` is the international format phones dial when the link is tapped. */
  phones: [
    { label: '0707 469 3320', tel: '+2347074693320' },
    { label: '0707 469 3325', tel: '+2347074693325' },
  ],
  email: 'admin@amcomglobal.com',
  supportEmail: config.supportEmail,
  supportPhone: config.supportPhone,
  parentGroup: 'Houvincity Group',
}

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com' },
  { label: 'Twitter', icon: 'twitter', href: 'https://twitter.com' },
] as const
