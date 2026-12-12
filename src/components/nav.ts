export const navLinks: { key: 'features' | 'pricing' | 'requirements' | 'docs' | 'contact'; href: string; also?: string[] }[] = [
  { key: 'features', href: '/features/' },
  { key: 'pricing', href: '/pricing/' },
  { key: 'requirements', href: '/requirements/' },
  { key: 'docs', href: '/install/', also: ['/admin/', '/guide/', '/setup/', '/developers/'] },
  { key: 'contact', href: '/contact/' },
];
