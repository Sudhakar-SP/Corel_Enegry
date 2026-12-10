import { motion } from 'framer-motion';

const styles = {
  primary: 'bg-forest text-ivory hover:bg-moss',
  gold: 'bg-gold text-forest hover:bg-[#c8a96e]',
  light: 'bg-ivory text-forest hover:bg-white',
  outline: 'border border-current/40 bg-transparent hover:bg-current/10',
  whatsapp: 'bg-[#1f7a4d] text-white hover:bg-[#186540]',
};

/** Renders a link when `href` is set (or a button otherwise). Elegant press + lift interaction. */
export default function Button({ as, href, variant = 'primary', className = '', children, ...rest }) {
  const Tag = href ? motion.a : motion.button;
  return (
    <Tag
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-wide transition-colors duration-300 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
