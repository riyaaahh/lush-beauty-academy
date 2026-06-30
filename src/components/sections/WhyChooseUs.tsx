import { motion } from 'framer-motion';
import { Shield, Heart, Star, Sparkles } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';

const reasons = [
  {
    icon: Shield,
    title: 'Premium Quality',
    description: 'Finest products and techniques for exceptional results.',
    num: '01',
  },
  {
    icon: Heart,
    title: 'Personalized Care',
    description: 'Tailored treatments designed for your unique needs.',
    num: '02',
  },
  {
    icon: Star,
    title: 'Expert Team',
    description: 'Certified professionals with years of experience.',
    num: '03',
  },
  {
    icon: Sparkles,
    title: 'Modern Techniques',
    description: 'Latest beauty trends and cutting-edge methods.',
    num: '04',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.06),transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="Why Choose Us"
          title="The Lush Difference"
          subtitle="Experience the perfect blend of luxury, expertise, and genuine care."
        />

        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="flex h-full flex-col rounded-xl border border-gold/10 bg-white p-5 shadow-sm transition-shadow hover:border-gold/25 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-burgundy-dark">
                  <reason.icon size={20} className="text-gold" strokeWidth={1.5} />
                </div>
                <span className="font-display text-sm text-gold/50">{reason.num}</span>
              </div>
              <h3 className="font-display text-lg text-burgundy-dark mb-2">{reason.title}</h3>
              <p className="text-xs text-charcoal-light leading-relaxed flex-1">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-gold/20 shadow-sm">
          <div className="grid grid-cols-3 divide-x divide-gold/15 bg-burgundy-dark">
            {[
              { value: '500+', label: 'Happy Clients' },
              { value: '200+', label: 'Students Trained' },
              { value: '5+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-5 text-center">
                <p className="font-display text-2xl md:text-3xl text-gold">{stat.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
