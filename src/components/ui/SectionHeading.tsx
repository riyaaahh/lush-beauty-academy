import { motion } from 'framer-motion';

type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
};

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 md:mb-20 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      <span
        className={`inline-block text-xs md:text-sm font-semibold tracking-[0.3em] uppercase mb-4 ${
          light ? 'text-gold-light' : 'text-gold'
        }`}
      >
        {label}
      </span>
      <h2
        className={`font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight ${
          light ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg max-w-2xl leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-white/70' : 'text-charcoal-light'}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px w-16 bg-gradient-to-r from-gold-dark via-gold to-gold-light ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  );
}
