import { Phone, Mail, MapPin } from 'lucide-react';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { siteConfig, navLinks } from '../../data/site';

export default function Footer() {
  return (
    <footer className="bg-burgundy-texture text-cream border-t border-gold/10">
      <div className="section-padding pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <img
              src="/assets/logo.png"
              alt="Lush Beauty Academy"
              className="h-20 w-auto mb-5 object-contain"
            />
            <p className="text-cream/60 text-sm leading-relaxed mb-6">
              Premium beauty salon and professional academy in Malappuram.
              Enhancing beauty and empowering careers since day one.
            </p>
            <div className="flex gap-4">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-gold/30 hover:border-gold hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-gold/30 hover:border-gold hover:text-gold transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-6">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-cream/60">
              <li>Bridal Makeup</li>
              <li>Hair Styling</li>
              <li>Skin Care</li>
              <li>Beauty Training</li>
              <li>Nail Art</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-gold mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-cream/60">
                <Phone size={16} className="mt-0.5 text-gold shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-gold transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-cream/60">
                <Mail size={16} className="mt-0.5 text-gold shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-cream/60">
                <MapPin size={16} className="mt-0.5 text-gold shrink-0" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} Lush Beauty Academy. All rights reserved.
          </p>
          <p className="text-xs text-cream/30 text-center max-w-lg">
            Demo website concept created for presentation purposes only. Images and videos
            belong to Lush Beauty Academy and are used only for demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
}
