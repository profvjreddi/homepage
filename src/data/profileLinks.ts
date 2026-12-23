import type { IconType } from 'react-icons';
import { FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiDblp, SiGooglescholar } from 'react-icons/si';

// Profiles elsewhere, shown in the footer and on the Contact page. index.html
// lists the same URLs as `sameAs` in its Person structured data; keep them in step.
export interface ProfileLink {
  label: string;
  href: string;
  Icon: IconType;
}

export const PROFILE_LINKS: ProfileLink[] = [
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?hl=en&user=gy4UVGcAAAAJ&view_op=list_works&sortby=pubdate',
    Icon: SiGooglescholar,
  },
  { label: 'DBLP', href: 'https://dblp.org/pid/88/2610.html', Icon: SiDblp },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vijay-janapa-reddi-63a6a173/', Icon: FaLinkedin },
  { label: 'X', href: 'https://x.com/profvjreddi', Icon: FaXTwitter },
];
