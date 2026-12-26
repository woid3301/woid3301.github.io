export interface NavItem {
  label: string;
  href: string;
  newTab?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Posts', href: '/posts/' },
  // CV file location: public/files/cv.pdf
  // { label: 'CV', href: '/files/cv.pdf', newTab: true },
  { label: 'Miscellaneous', href: '/misc/' },
];
