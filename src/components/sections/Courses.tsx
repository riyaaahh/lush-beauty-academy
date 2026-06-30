import { motion } from 'framer-motion';
import { Clock, BarChart3 } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { courses } from '../../data/courses';
import { siteConfig } from '../../data/site';

export default function Courses() {
  return (
    <section id="courses" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Courses"
          title="Start Your Beauty Career"
          subtitle="Choose from our range of professional courses designed to equip you with industry-ready skills."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-cream rounded-2xl p-8 hover:bg-white border border-transparent hover:border-gold/20 hover:shadow-xl hover:shadow-gold/5 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gold/10 to-transparent rounded-tr-2xl" />

              <h3 className="font-display text-2xl text-charcoal mb-4 group-hover:text-gold transition-colors">
                {course.title}
              </h3>
              <p className="text-charcoal-light text-sm leading-relaxed mb-6">
                {course.description}
              </p>

              <div className="flex items-center gap-6 text-sm text-charcoal-light">
                <span className="flex items-center gap-2">
                  <Clock size={14} className="text-gold" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-2">
                  <BarChart3 size={14} className="text-gold" />
                  {course.level}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-4 btn-gold text-sm tracking-widest uppercase rounded-full"
          >
            Enroll Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
