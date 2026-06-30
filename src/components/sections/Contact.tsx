import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import { siteConfig } from '../../data/site';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-cream relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="Contact"
          title="Get in Touch"
          subtitle="Book your appointment or inquire about our academy courses. We'd love to hear from you."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: Phone,
                label: 'Phone',
                value: siteConfig.phone,
                href: `tel:${siteConfig.phone}`,
              },
              {
                icon: Mail,
                label: 'Email',
                value: siteConfig.email,
                href: `mailto:${siteConfig.email}`,
              },
              {
                icon: MapPin,
                label: 'Location',
                value: siteConfig.location,
                href: siteConfig.maps,
              },
              {
                icon: Clock,
                label: 'Hours',
                value: 'Mon – Sat: 9:00 AM – 7:00 PM',
                href: undefined,
              },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                  <item.icon size={20} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-charcoal-light mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-charcoal font-medium hover:text-gold transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-charcoal font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white text-sm font-medium rounded-full hover:shadow-lg hover:shadow-[#25D366]/30 transition-all"
              >
                <FaWhatsapp size={20} />
                WhatsApp Us
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 border border-gold text-gold text-sm font-medium rounded-full hover:bg-gold hover:text-burgundy-dark transition-all"
              >
                <FaInstagram size={18} />
                Instagram
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl h-[400px] lg:h-auto min-h-[400px]"
          >
            <iframe
              title="Lush Beauty Academy Location"
              src={`https://maps.google.com/maps?q=${siteConfig.coordinates.lat},${siteConfig.coordinates.lng}&z=15&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
