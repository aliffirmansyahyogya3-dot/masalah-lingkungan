import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  '/images/air-grid-1.jpg',
  '/images/air-grid-2.jpg',
  '/images/air-grid-3.jpg',
];

export default function BigBreath() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const grid = gridRef.current;
    const overlay = overlayRef.current;
    if (!section || !text || !grid || !overlay) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=200%',
        pin: true,
        scrub: 0.5,
      },
    });

    // Grid flattens from 3D perspective
    tl.fromTo(
      grid,
      {
        rotateX: 45,
        rotateY: 0,
        scale: 0.8,
        opacity: 0.5,
      },
      {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
      },
      0
    );

    // Green overlay sweeps across
    tl.fromTo(
      overlay,
      { x: '-100%', opacity: 0.8 },
      { x: '100%', opacity: 0, duration: 0.5, ease: 'power2.inOut' },
      0.3
    );

    // Text fades in
    tl.fromTo(
      text,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
      0.1
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ zIndex: 4, backgroundColor: 'var(--void)' }}
    >
      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <div ref={textRef} className="relative z-10">
            <h2
              className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-none"
              style={{
                textShadow:
                  '0 0 40px rgba(102, 205, 170, 0.5), 0 0 80px rgba(102, 205, 170, 0.2)',
              }}
            >
              TAKE A
              <br />
              <span className="text-sage">BIG</span>
              <br />
              BREATH
            </h2>
            <p className="mt-8 font-body text-white/70 text-lg max-w-md leading-relaxed">
              Every breath connects you to the atmosphere. Air quality isn't just data — it's the
              invisible thread between your lungs and the planet's pulse.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="font-data text-sage text-2xl">AQI: 42</div>
              <div className="w-px h-8 bg-white/20" />
              <div className="font-data text-white/50 text-sm">GOOD</div>
            </div>
          </div>

          {/* 3D Grid side */}
          <div className="perspective-1000 relative" style={{ perspective: '1000px' }}>
            <div
              ref={gridRef}
              className="preserve-3d grid grid-cols-2 gap-4 relative"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {images.map((src, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden group ${
                    i === 0 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'
                  }`}
                  data-cursor-hover
                >
                  <img
                    src={src}
                    alt={`Air quality visual ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
                </div>
              ))}

              {/* Green clearing overlay */}
              <div
                ref={overlayRef}
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(102, 205, 170, 0.6) 0%, rgba(102, 205, 170, 0.3) 50%, transparent 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}