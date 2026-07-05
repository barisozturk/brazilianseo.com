import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 8000, suffix: '+', label: 'Brazilian Keywords Ranked' },
  { value: 150, suffix: '+', label: 'High-Authority .br Backlinks' },
  { value: 92, suffix: '%', label: 'Client Retention Rate' },
  { value: 35, suffix: '+', label: 'Countries Reached' },
];

function animateValue(
  start: number,
  end: number,
  duration: number,
  onUpdate: (val: number) => void
) {
  const startTime = performance.now();
  const step = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    onUpdate(Math.floor(start + (end - start) * eased));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          stats.forEach((stat, i) => {
            animateValue(0, stat.value, 2000, (val) => {
              setCounts((prev) => {
                const next = [...prev];
                next[i] = val;
                return next;
              });
            });
          });
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="text-center p-6 rounded-2xl bg-white border border-brazil-green/10 glow-green"
        >
          <div className="font-serif text-3xl lg:text-4xl font-bold text-brazil-green">
            {counts[i].toLocaleString()}
            {stat.suffix}
          </div>
          <p className="font-sans text-sm text-muted mt-2">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
