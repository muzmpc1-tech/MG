'use client';

// Cinematic page transition: a charcoal curtain lifts away and content rises in.
import { motion } from 'framer-motion';

const ease = [0.76, 0, 0.24, 1];

export default function Template({ children }) {
  return (
    <>
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.15 }}
      >
        <motion.span
          className="curtain__mark display"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          MMI
        </motion.span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
