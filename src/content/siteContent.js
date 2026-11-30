const logo = {
  src: '/images/logo/ncaia-logo.jpeg',
  alt: 'NCAIA logo — circular emblem with US and Indian flags and US Capitol dome',
};

export const navbarContent = {
  brand: 'NCAIA',
  brandFull: 'The National Council of Asian Indian Associations',
  logo,
  homeLink: { label: 'Home', to: '/' },
  pageLinks: [
    { label: 'About', to: '/about' },
    { label: 'Events', to: '/events' },
  ],
  anchorLinks: [
    { label: 'Get Involved', to: '/get-involved' },
    { label: 'Contact', to: '/contact' },
  ],
  cta: { label: 'Join Our Community', to: '/get-involved' },
};

export const footerContent = {
  brand: 'NCAIA',
  logo,
  description:
    'The National Council of Asian Indian Associations — preserving Indian heritage, building community, and promoting cultural unity across the United States.',
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Mission', to: '/about#mission' },
    { label: 'What We Do', to: '/about#whatwedo' },
    { label: 'Get Involved', to: '/get-involved' },
    { label: 'Contact', to: '/contact' },
  ],
  socialLinks: [
    { label: 'Facebook', url: 'https://www.facebook.com' },
    { label: 'Instagram', url: 'https://www.instagram.com' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com' },
    { label: 'YouTube', url: 'https://www.youtube.com' },
  ],
  legal: ['Privacy Policy', 'Terms of Service'],
  copyright: '© 2026 National Council of Asian Indian Associations (NCAIA). All Rights Reserved.',
};