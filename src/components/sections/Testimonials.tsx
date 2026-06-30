import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import SectionHeading from '../ui/SectionHeading';
import { testimonials } from '../../data/testimonials';
import 'swiper/css';
import 'swiper/css/navigation';

export default function Testimonials() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients Say"
          subtitle="Real stories from clients and students who experienced the Lush difference."
        />

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={32}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          navigation
          className="!pb-4"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-cream rounded-2xl p-8 h-full flex flex-col relative"
              >
                <Quote size={32} className="text-gold/20 absolute top-6 right-6" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-charcoal-light text-sm leading-relaxed flex-1 mb-6">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-medium text-charcoal">{t.name}</p>
                  <p className="text-xs text-gold tracking-wide uppercase mt-1">{t.role}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
