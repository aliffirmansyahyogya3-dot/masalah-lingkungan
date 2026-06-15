import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface EcoMetric {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
}

const metrics: EcoMetric[] = [
  { label: 'DROUGHTS', value: '+47%', trend: 'up', color: '#FF6600' },
  { label: 'FOREST FIRES', value: '+23%', trend: 'up', color: '#FF6600' },
  { label: 'GLACIERS', value: '-13%', trend: 'down', color: '#66CDAA' },
  { label: 'CLIMATE', value: '+1.5°C', trend: 'up', color: '#FF6600' },
  { label: 'SPECIES', value: '-68%', trend: 'down', color: '#FF00CC' },
  { label: 'DISASTERS', value: '+5x', trend: 'up', color: '#FF6600' },
];

export default function EcoGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const globeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const globe = globeRef.current;
    if (!section) return;

    const cards = cardsRef.current.filter(Boolean);

    // Staggered entrance with flip animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 50%',
        toggleActions: 'play none none reverse',
      },
    });

    cards.forEach((card, i) => {
      if (!card) return;
      gsap.set(card, {
        rotateX: 90,
        opacity: 0,
        transformOrigin: 'center bottom',
      });
      tl.to(
        card,
        {
          rotateX: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
        },
        i * 0.08
      );
    });

    // Globe rotation
    if (globe) {
      gsap.to(globe, {
        rotateY: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
      });
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden"
      style={{ zIndex: 6, backgroundColor: 'var(--void)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="font-display text-4xl md:text-7xl text-white mb-4">
            ECO-GRID
          </h2>
          <p className="font-data text-sage text-lg tracking-widest">
            LIVE ENVIRONMENTAL DASHBOARD
          </p>
        </div>

        {/* Grid with center globe */}
        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6" style={{ perspective: '1000px' }}>
            {metrics.map((metric, i) => (
              <div
                key={metric.label}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="group relative p-6 md:p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
                data-cursor-hover
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-body text-xs text-white/50 tracking-widest">
                    {metric.label}
                  </span>
                  <span
                    className="font-data text-xs px-2 py-1"
                    style={{
                      color: metric.color,
                      backgroundColor: `${metric.color}15`,
                    }}
                  >
                    {metric.trend === 'up' ? '▲' : metric.trend === 'down' ? '▼' : '—'}
                  </span>
                </div>
                <p
                  className="font-data text-3xl md:text-5xl"
                  style={{
                    color: metric.color,
                    textShadow: `0 0 20px ${metric.color}40`,
                  }}
                >
                  {metric.value}
                </p>
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `inset 0 0 30px ${metric.color}20`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Center globe decoration */}
          <div
            className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 items-center justify-center pointer-events-none"
            style={{ perspective: '800px', zIndex: 10 }}
          >
            <div
              ref={globeRef}
              className="w-24 h-24 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 30% 30%, rgba(102, 205, 170, 0.6), rgba(5, 5, 8, 0.8))',
                boxShadow:
                  '0 0 40px rgba(102, 205, 170, 0.4), inset 0 0 20px rgba(102, 205, 170, 0.2)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Grid lines */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'repeating-linear-gradient(0deg, transparent, transparent 9px, rgba(102,205,170,0.1) 9px, rgba(102,205,170,0.1) 10px)',
                }}
              />
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, transparent, transparent 9px, rgba(102,205,170,0.1) 9px, rgba(102,205,170,0.1) 10px)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}