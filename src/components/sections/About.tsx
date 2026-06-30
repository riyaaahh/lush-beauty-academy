import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeading from '../ui/SectionHeading';
import Counter from '../ui/Counter';
import { stats } from '../../data/site';
import { instagramProfile } from '../../data/media';
import { images } from '../../data/media';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-soft-beige/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="About Us"
          title="Where Beauty Meets Excellence"
          subtitle="Lush Beauty Academy & Beauty Parlour is Malappuram's destination for premium beauty services and professional training."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src={images[0]?.src || instagramProfile.profilePic || ''}
                alt="Lush Beauty Academy salon"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/40 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 md:-right-10 glass rounded-2xl p-6 shadow-xl border border-gold/20"
            >
              <p className="font-display text-3xl text-gold font-semibold">5+</p>
              <p className="text-sm text-charcoal-light mt-1">Years of Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="font-display text-3xl md:text-4xl font-light text-charcoal mb-6 leading-snug">
              Crafting Beauty, <span className="italic text-gold">Building Futures</span>
            </h3>
            <p className="text-charcoal-light leading-relaxed mb-6">
              Located in Down Hill, Malappuram, Lush Beauty Academy offers a complete range of
              premium salon services alongside professional training in hair, makeup, and skincare.
              Our expert team combines artistry with technique to deliver exceptional results.
            </p>
            <p className="text-charcoal-light leading-relaxed mb-8">
              Whether you're preparing for your special day, seeking a rejuvenating treatment, or
              launching your career in the beauty industry — Lush Beauty is your trusted partner
              for excellence.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <Counter
                  key={stat.label}
                  end={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
