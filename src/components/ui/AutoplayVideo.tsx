import { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

type AutoplayVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  threshold?: number;
};

export default function AutoplayVideo({
  src,
  poster,
  className = 'h-full w-full object-cover',
  threshold = 0.35,
}: AutoplayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref, inView } = useInView({ threshold, triggerOnce: false });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [inView]);

  return (
    <div ref={ref} className="h-full w-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
        aria-label="Lush Beauty video"
      />
    </div>
  );
}
