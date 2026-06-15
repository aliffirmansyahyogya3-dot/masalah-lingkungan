import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DataRow {
  label: string;
  value: string;
  unit: string;
  highlight?: boolean;
}

const dataRows: DataRow[][] = [
  [
    { label: 'PH LEVEL', value: '5.2', unit: '', highlight: true },
    { label: 'UV INDEX', value: '9.0', unit: '', highlight: true },
  ],
  [
    { label: 'MELTING ICE SHEETS', value: '13.1', unit: '% / DECADE' },
    { label: 'TROPICAL STORMS', value: '287', unit: 'ANNUAL' },
  ],
  [
    { label: 'CO2 CONCENTRATION', value: '421', unit: 'PPM' },
    { label: 'TEMP RISE', value: '+1.48', unit: '°C' },
  ],
  [
    { label: 'DEFORESTATION', value: '10M', unit: 'HA / YEAR' },
    { label: 'SPECIES AT RISK', value: '42,100', unit: '' },
  ],
];

export default function ExposureIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rows = rowsRef.current.filter(Boolean);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    });

    rows.forEach((row, i) => {
      if (!row) return;
      const content = row.querySelector('.grid-content');
      if (!content) return;

      gsap.set(content, { x: '-100%' });
      tl.to(
        content,
        {
          x: '0%',
          duration: 0.8,
          ease: 'power3.out',
        },
        i * 0.1
      );
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden"
      style={{ zIndex: 3, backgroundColor: 'var(--void)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section title */}
        <div className="mb-16 md:mb-24">
          <h2 className="font-display text-4xl md:text-7xl text-white mb-4">
            GLOBAL EXPOSURE
          </h2>
          <p className="font-data text-sage text-lg tracking-widest">
            REAL-TIME ENVIRONMENTAL INDEX
          </p>
        </div>

        {/* Data grid */}
        <div className="space-y-4">
          {dataRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              ref={(el) => { rowsRef.current[rowIndex] = el; }}
              className="overflow-hidden"
            >
              <div className="grid-content grid grid-cols-1 md:grid-cols-2 gap-4">
                {row.map((cell, cellIndex) => (
                  <div
                    key={cellIndex}
                    className={`
                      group relative p-6 md:p-8 border transition-all duration-300
                      ${
                        cell.highlight
                          ? 'border-energy bg-energy/10 hover:bg-energy/20'
                          : 'border-white/20 bg-white/5 hover:bg-white/10'
                      }
                    `}
                    data-cursor-hover
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p
                          className={`font-body text-xs md:text-sm tracking-widest mb-2 ${
                            cell.highlight ? 'text-energy' : 'text-white/60'
                          }`}
                        >
                          {cell.label}
                        </p>
                        <p
                          className={`font-data text-3xl md:text-5xl ${
                            cell.highlight ? 'text-energy text-glow-orange' : 'text-white'
                          }`}
                        >
                          {cell.value}
                        </p>
                      </div>
                      {cell.unit && (
                        <span className="font-data text-xs text-white/40 mt-1">
                          {cell.unit}
                        </span>
                      )}
                    </div>
                    {/* Hover border effect */}
                    <div
                      className="absolute inset-0 border-2 border-magenta opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}