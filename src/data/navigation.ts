export type IconName = 'welcome' | 'about' | 'portfolio' | 'cv' | 'photos' | 'testimonials' | 'contact' | 'blog';

export const navigation: Array<{ href: string; label: string; icon: IconName; keywords?: string }> = [
  { href: '/', label: 'Welcome', icon: 'welcome', keywords: 'home' },
  { href: '/about', label: 'About', icon: 'about' },
  { href: '/portfolio', label: 'Portfolio', icon: 'portfolio', keywords: 'projects work' },
  { href: '/cv', label: 'CV', icon: 'cv', keywords: 'resume curriculum vitae skills experience education' },
  { href: '/photos', label: 'Photos', icon: 'photos' },
  { href: '/testimonials', label: 'Testimonials', icon: 'testimonials', keywords: 'reviews quotes clients' },
  { href: '/blog', label: 'Blog', icon: 'blog' },
  { href: '/contact', label: 'Contact', icon: 'contact', keywords: 'email book call meet' },
];
