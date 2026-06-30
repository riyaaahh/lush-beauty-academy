import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  Scissors,
  Gem,
  Sparkles,
  Palette,
  Flower2,
  Droplets,
  Leaf,
  Eye,
  Paintbrush,
  Hand,
  Footprints,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { services } from '../../data/services';

const iconMap: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  Scissors,
  Gem,
  Sparkles,
  Palette,
  Flower2,
  Droplets,
  Leaf,
  Eye,
  Paintbrush,
  Hand,
  Footprints,
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-cream relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Our Services"
          title="Premium Beauty Services"
          subtitle="Indulge in our comprehensive range of luxury beauty treatments, crafted with precision and care."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-gold/10 transition-all duration-500 border border-transparent hover:border-gold/20"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-soft-beige to-light-pink flex items-center justify-center mb-6 group-hover:from-gold/15 group-hover:to-gold-light/15 transition-colors duration-500 border border-gold/10">
                  {Icon && <Icon size={24} className="text-gold" />}
                </div>
                <h3 className="font-display text-xl font-medium text-charcoal mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  {service.description}
                </p>
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
