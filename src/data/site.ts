export const siteConfig = {
  name: 'Lush Beauty Academy',
  tagline: 'Enhancing Beauty. Empowering Careers.',
  motto: 'Glow With Us',
  phone: '8606503000',
  email: 'lushbeautty@gmail.com',
  location: 'Down Hill, Malappuram',
  instagram: 'https://www.instagram.com/lushbeauty.academy/',
  whatsapp: 'https://wa.me/918606503000',
  maps: 'https://maps.app.goo.gl/X77fvpKBDMXrEfpV6',
  coordinates: { lat: 11.03513, lng: 76.06781 },
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Academy', href: '#academy' },
  { label: 'Courses', href: '#courses' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export const stats = [
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 200, suffix: '+', label: 'Students Trained' },
  { value: 11, suffix: '+', label: 'Premium Services' },
  { value: 5, suffix: '+', label: 'Years Experience' },
] as const;
