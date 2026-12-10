const variants = {
  primary: 'bg-forest text-white hover:bg-[#2b5240] border border-forest hover:border-[#2b5240]',
  gold: 'bg-gold text-forest hover:bg-[#c7a76b] border border-gold hover:border-[#c7a76b]',
  outline: 'border border-forest/40 text-forest hover:bg-forest hover:text-white',
  outlineLight: 'border border-white/50 text-white hover:bg-white hover:text-forest',
  whatsapp: 'bg-[#1f7a4d] text-white hover:bg-[#186540] border border-[#1f7a4d] hover:border-[#186540]',
};

/** A link when `href` is given, otherwise a button. Hover = simple colour change. */
export default function Button({ href, variant = 'primary', className = '', children, ...rest }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-[0.95rem] font-semibold transition-colors duration-200 ${variants[variant]} ${className}`;
  if (href) {
    return <a href={href} className={classes} {...rest}>{children}</a>;
  }
  return <button className={classes} {...rest}>{children}</button>;
}
