'use client';

import { MotionConfig } from 'framer-motion';
import SmoothScroll from './SmoothScroll';

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
