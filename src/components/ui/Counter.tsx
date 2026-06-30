import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

type CounterProps = {
  end: number;
  suffix?: string;
  label: string;
};

function useAnimatedCounter(target: number, active: boolean, duration = 2500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };

    const frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
}

export default function Counter({ end, suffix = '', label }: CounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const count = useAnimatedCounter(end, inView);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-gold">
        {count}
        {suffix}
      </div>
      <p className="mt-2 text-sm md:text-base text-charcoal-light tracking-wide uppercase">
        {label}
      </p>
    </div>
  );
}
