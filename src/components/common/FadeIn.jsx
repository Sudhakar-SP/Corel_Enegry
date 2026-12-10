import { motion } from 'framer-motion';

/** The site's only entrance animation: a gentle fade when content scrolls into view. */
export default function FadeIn({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
    >
      {children}
    </Tag>
  );
}
