import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import AutoplayVideo from '../ui/AutoplayVideo';
import { videos } from '../../data/media';
import { siteConfig } from '../../data/site';
import type { InstagramMedia } from '../../data/media';

function getVideoTitle(caption: string) {
  const line = caption.split('\n')[0]?.trim();
  if (!line) return 'Lush Beauty Reel';
  return line.length > 48 ? `${line.slice(0, 48)}…` : line;
}

function VideoCard({ video, index, featured = false }: { video: InstagramMedia; index: number; featured?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-burgundy-dark/40 shadow-lg shadow-black/20 ${
        featured ? 'md:row-span-2' : ''
      }`}
    >
      {/* Video frame */}
      <div
        className={`relative overflow-hidden bg-black ${
          featured ? 'aspect-[9/14] md:aspect-auto md:flex-1 md:min-h-[420px]' : 'aspect-[9/14]'
        }`}
      >
        <AutoplayVideo src={video.src} poster={video.thumbnail} threshold={0.3} />

        {/* Top bar */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 bg-gradient-to-b from-burgundy-dark/80 to-transparent pointer-events-none">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-burgundy-dark/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
            <Play size={10} fill="currentColor" />
            Reel
          </span>
          <a
            href={video.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full border border-gold/30 bg-burgundy-dark/60 text-gold backdrop-blur-sm transition-colors hover:bg-gold hover:text-burgundy-dark"
            aria-label="View on Instagram"
          >
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Caption footer — outside video for readability */}
      <div className="border-t border-gold/10 px-4 py-3.5">
        <p className="text-sm font-medium text-cream leading-snug line-clamp-2">
          {getVideoTitle(video.caption)}
        </p>
        {video.likes > 0 && (
          <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-gold/50">
            {video.likes} likes on Instagram
          </p>
        )}
      </div>
    </motion.article>
  );
}

export default function VideoGallery() {
  if (videos.length === 0) return null;

  const [featured, ...rest] = videos;
  const topRow = rest.slice(0, 2);
  const bottomRow = rest.slice(2);

  return (
    <section className="section-padding relative overflow-hidden bg-burgundy-texture">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          label="Videos"
          title="Behind the Beauty"
          subtitle="Watch our transformations, tutorials, and academy highlights."
          light
        />

        {/* Desktop: featured + structured grid */}
        <div className="hidden md:grid md:grid-cols-3 md:grid-rows-2 gap-4 lg:gap-5">
          {featured && <VideoCard video={featured} index={0} featured />}
          {topRow.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i + 1} />
          ))}
          {bottomRow.map((video, i) => (
            <div
              key={video.id}
              className={i === 0 ? 'md:col-start-2' : 'md:col-start-3'}
            >
              <VideoCard video={video} index={i + 3} />
            </div>
          ))}
        </div>

        {/* Mobile: clean vertical stack */}
        <div className="flex flex-col gap-4 md:hidden">
          {videos.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-gold/40 px-8 py-3.5 text-sm font-medium uppercase tracking-widest text-gold transition-all hover:bg-gold hover:text-burgundy-dark"
          >
            <FaInstagram size={18} />
            Watch More on Instagram
          </a>
          <p className="text-xs text-cream/40 tracking-wide">
            {videos.length} reels from @lushbeauty.academy
          </p>
        </motion.div>
      </div>
    </section>
  );
}
