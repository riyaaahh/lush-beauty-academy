import { motion } from 'framer-motion';
import { GraduationCap, Award, Users, BookOpen } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { academyTimeline } from '../../data/courses';
import { images } from '../../data/media';

const features = [
  { icon: GraduationCap, title: 'Expert Faculty', desc: 'Industry professionals with years of experience' },
  { icon: Award, title: 'Certification', desc: 'Recognized certificates upon course completion' },
  { icon: Users, title: 'Small Batches', desc: 'Personalized attention for every student' },
  { icon: BookOpen, title: 'Modern Curriculum', desc: 'Updated techniques and industry trends' },
];

export default function Academy() {
  return (
    <section id="academy" className="section-padding bg-burgundy-texture relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src={images[3]?.src || images[0]?.src}
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-burgundy-dark/90 via-burgundy/95 to-burgundy-dark" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Beauty Academy"
          title="Professional Beauty Courses"
          subtitle="Launch your career in the beauty industry with our comprehensive training programs."
          light
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-dark rounded-2xl p-6 text-center"
            >
              <f.icon size={32} className="text-gold mx-auto mb-4" />
              <h3 className="text-white font-medium mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-gold-light/30 to-transparent" />

          <div className="space-y-12 md:space-y-0">
            {academyTimeline.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative md:flex items-center ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } md:mb-16`}
              >
                <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className="glass-dark rounded-2xl p-8 inline-block">
                    <span className="text-gold text-sm font-semibold tracking-widest">
                      STEP {item.step}
                    </span>
                    <h3 className="font-display text-2xl text-white mt-2 mb-3">{item.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold-gradient items-center justify-center z-10 shadow-lg shadow-gold/30">
                  <span className="text-burgundy-dark font-display text-lg font-semibold">{item.step}</span>
                </div>

                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
