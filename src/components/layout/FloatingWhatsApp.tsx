import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { siteConfig } from '../../data/site';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:shadow-xl transition-shadow"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} className="text-white" />
      <span className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full animate-pulse" />
    </motion.a>
  );
}
