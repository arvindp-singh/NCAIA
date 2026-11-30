// Centralized SEO metadata for the NCAIA site.
// Site-wide defaults are merged with per-page overrides by the <Seo /> component.

export const SITE_URL = 'https://ncaiausa.org';
export const DEFAULT_IMAGE = `${SITE_URL}/images/logo/ncaia-logo.jpeg`;

export const seoDefaults = {
  siteName: 'NCAIA',
  title: 'National Council of Asian Indian Associations | NCAIA',
  description:
    'NCAIA is a nonprofit organization headquartered in Virginia dedicated to preserving Indian heritage, promoting cultural unity, community leadership, education, and service across the United States.',
  keywords:
    'NCAIA, Indian Association, Virginia, Indian American, Nonprofit, Culture, Community, Festivals, Holi, Diwali, Education, Volunteer, India, USA',
  image: DEFAULT_IMAGE,
  imageAlt: 'NCAIA logo',
  type: 'website',
  locale: 'en_US',
  themeColor: '#0A2342',
};

// Per-page overrides. `path` is used for the canonical URL and og:url.
export const pages = {
  home: {
    path: '/',
    title: 'National Council of Asian Indian Associations | NCAIA',
    description:
      'NCAIA is a nonprofit organization headquartered in Virginia dedicated to preserving Indian heritage, promoting cultural unity, community leadership, education, and service across the United States.',
  },
  about: {
    path: '/about',
    title: 'About NCAIA | Mission, Values & Leadership',
    description:
      'Learn about the National Council of Asian Indian Associations — our mission to preserve Indian heritage, our core values, community impact, and the leadership team guiding NCAIA.',
  },
  events: {
    path: '/events',
    title: 'Events & Community Galleries | NCAIA',
    description:
      'Explore NCAIA community events and cultural celebrations through photo galleries — festivals, gatherings, and service activities across the United States.',
  },
  getInvolved: {
    path: '/get-involved',
    title: 'Get Involved | NCAIA',
    description:
      'Join NCAIA — volunteer, donate, partner, or become a member. Discover ways to support the Indian American community and help preserve our shared heritage.',
  },
  contact: {
    path: '/contact',
    title: 'Contact NCAIA',
    description:
      'Connect with the National Council of Asian Indian Associations. Find our organizational details, location, and social channels.',
  },
};