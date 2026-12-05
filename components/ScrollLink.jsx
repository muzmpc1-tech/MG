'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { scrollToId } from '@/lib/scroll';

/** Link to a homepage section that smooth-scrolls on the homepage and navigates from other pages. */
export default function ScrollLink({ to, children, onClick, ...rest }) {
  const pathname = usePathname();

  const handle = (e) => {
    onClick?.(e);
    if (pathname === '/') {
      e.preventDefault();
      if (scrollToId(to)) window.history.replaceState(null, '', to === 'top' ? '/' : `#${to}`);
    }
  };

  return (
    <Link href={to === 'top' ? '/' : `/#${to}`} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
