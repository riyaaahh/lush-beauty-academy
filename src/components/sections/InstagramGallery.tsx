import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import Lightbox from '../ui/Lightbox';
import AutoplayVideo from '../ui/AutoplayVideo';
import { instagramMedia } from '../../data/media';
import { siteConfig } from '../../data/site';

export default function InstagramGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  return (
    <section id="gallery" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Gallery"
          title="Our Work on Instagram"
          subtitle="Browse our latest creations — bridal looks, transformations, and academy moments."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {instagramMedia.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative aspect-square overflow-hidden rounded-xl border border-gold/10 cursor-pointer"
              onClick={() => openLightbox(i)}
            >
              {item.type === 'video' ? (
                <AutoplayVideo src={item.src} poster={item.thumbnail} />
              ) : (
                <img
                  src={item.src}
                  alt={item.caption || 'Lush Beauty Academy'}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              )}

              <div className="absolute inset-0 bg-burgundy-dark/0 group-hover:bg-burgundy-dark/40 transition-all duration-300 flex items-end justify-start p-3 pointer-events-none">
                {item.type === 'image' && (
                  <div className="flex items-center gap-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart size={14} />
                    <span className="text-xs font-medium">{item.likes}</span>
                  </div>
                )}
              </div>

              {item.type === 'video' && (
                <span className="absolute top-2 right-2 rounded-md bg-burgundy-dark/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-gold backdrop-blur-sm pointer-events-none">
                  Reel
                </span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-gold text-gold text-sm font-medium tracking-widest uppercase rounded-full hover:bg-gold hover:text-burgundy-dark transition-all"
          >
            <FaInstagram size={18} />
            Follow @lushbeauty.academy
          </a>
        </motion.div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={instagramMedia}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
