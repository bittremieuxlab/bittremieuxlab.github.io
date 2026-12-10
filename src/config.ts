export const SITE = {
  //   website:
  //   author:
  //   description:
  //   title:
  //   ogImage:
  lightAndDarkMode: true,
  //   postPerPage:
  //   scheduledPostMargin:

  // Lab Info
  labName: 'Bittremieux Lab',
  university: 'University of Antwerp',
  //   logo: , // Logo path
  //   avatar: , // Avatar for SEO/Schema
  //   email: , // Contact email for Join Us page

  // Home page
  heroTitle: 'Decoding the molecular complexity of life',
  heroSubtitle:
    'We develop AI and computational mass spectrometry methods to drive biological discovery in proteomics and metabolomics.',
};

export const navLinks = [
  { href: '/research', label: 'Research' },
  { href: '/people', label: 'People' },
  { href: '/publications', label: 'Publications' },
  { href: '/softwareTools', label: 'Software & Tools' },
  {
    label: 'Career',
    children: [
      { href: '/positions', label: 'Positions' },
      { href: '/thesis', label: 'Thesis' },
    ],
  },
  { href: '/news', label: 'News' },
  { href: '/collaborate', label: 'Collaborate' },
  { href: '/contact', label: 'Contact' },
];
